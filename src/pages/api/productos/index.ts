import type { APIRoute } from "astro";
import { CATEGORIAS, ORIGENES } from "@/lib/domain/productos";
import { productoFriendlyPath, withSearch } from "@/lib/routing/friendly";
import { createSupabaseServerClient } from "@/lib/supabase/server";

type ProductoChange = {
	id: string;
	nombre?: string;
	categoria?: string;
	origen?: string;
	activo?: boolean;
};

export const PATCH: APIRoute = async ({ request, cookies, locals }) => {
	if (!locals.user) {
		return Response.json({ error: "unauthorized" }, { status: 401 });
	}

	let body: { changes?: ProductoChange[] };
	try {
		body = (await request.json()) as { changes?: ProductoChange[] };
	} catch {
		return Response.json({ error: "invalid_body" }, { status: 400 });
	}

	const changes = body.changes ?? [];
	if (changes.length === 0) {
		return Response.json({ saved: [], failed: [] });
	}

	const supabase = createSupabaseServerClient(request, cookies);
	const saved: string[] = [];
	const failed: { id: string; error: string }[] = [];

	for (const change of changes) {
		if (!change.id) {
			failed.push({ id: "", error: "missing_id" });
			continue;
		}

		const patch: Record<string, unknown> = {};
		if (change.nombre !== undefined) {
			const nombre = change.nombre.trim();
			if (!nombre) {
				failed.push({ id: change.id, error: "nombre_invalid" });
				continue;
			}
			patch.nombre = nombre;
		}
		if (change.categoria !== undefined) {
			if (!CATEGORIAS.includes(change.categoria as (typeof CATEGORIAS)[number])) {
				failed.push({ id: change.id, error: "categoria_invalid" });
				continue;
			}
			patch.categoria = change.categoria;
		}
		if (change.origen !== undefined) {
			if (!ORIGENES.includes(change.origen as (typeof ORIGENES)[number])) {
				failed.push({ id: change.id, error: "origen_invalid" });
				continue;
			}
			patch.origen = change.origen;
		}
		if (change.activo !== undefined) {
			patch.activo = Boolean(change.activo);
		}

		if (Object.keys(patch).length === 0) {
			failed.push({ id: change.id, error: "empty_change" });
			continue;
		}

		const { error } = await supabase.from("productos").update(patch).eq("id", change.id);

		if (error) {
			console.error("[productos.batch]", change.id, error.message);
			failed.push({ id: change.id, error: "save_failed" });
		} else {
			saved.push(change.id);
		}
	}

	return Response.json({ saved, failed });
};

export const POST: APIRoute = async ({ request, cookies, redirect }) => {
	const form = await request.formData();
	const codigo = form.get("codigo")?.toString()?.trim();
	const nombre = form.get("nombre")?.toString()?.trim();
	const categoria = form.get("categoria")?.toString()?.trim();
	const origen = form.get("origen")?.toString()?.trim();

	if (!codigo || !nombre || !categoria || !origen) {
		return redirect("/productos?error=missing");
	}
	if (!CATEGORIAS.includes(categoria as (typeof CATEGORIAS)[number])) {
		return redirect("/productos?error=categoria");
	}
	if (!ORIGENES.includes(origen as (typeof ORIGENES)[number])) {
		return redirect("/productos?error=origen");
	}

	const supabase = createSupabaseServerClient(request, cookies);
	const { data, error } = await supabase
		.from("productos")
		.insert({
			codigo,
			nombre,
			categoria,
			origen,
			activo: true,
		})
		.select("id, nombre")
		.single();

	if (error || !data) {
		console.error("[productos.create]", error?.message);
		return redirect("/productos?error=save");
	}

	return redirect(withSearch(productoFriendlyPath(data.nombre, data.id), { ok: "1" }));
};
