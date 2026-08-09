import type { APIRoute } from "astro";
import { CATEGORIAS, ORIGENES } from "@/lib/domain/productos";
import { createProductoConPresentacionYPrecios } from "@/lib/productos/create";
import { productoFriendlyPath, withSearch } from "@/lib/routing/friendly";
import { createSupabaseServerClient } from "@/lib/supabase/server";

type ProductoChange = {
	id: string;
	nombre?: string;
	categoria?: string;
	origen?: string;
	activo?: boolean;
};

function parseOptionalPrice(value: FormDataEntryValue | null): number | null {
	if (value == null) return null;
	const raw = value.toString().trim();
	if (!raw) return null;
	const n = Number(raw);
	return Number.isFinite(n) ? n : Number.NaN;
}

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

export const POST: APIRoute = async ({ request, cookies, redirect, locals }) => {
	if (!locals.user) {
		return redirect("/login");
	}

	const form = await request.formData();
	const precioPublico = parseOptionalPrice(form.get("precio_publico"));
	const precioMayorista = parseOptionalPrice(form.get("precio_mayorista"));

	if (Number.isNaN(precioPublico) || Number.isNaN(precioMayorista)) {
		return redirect("/productos/nuevo?error=precio");
	}

	const supabase = createSupabaseServerClient(request, cookies);
	const { producto, error } = await createProductoConPresentacionYPrecios(supabase, {
		codigo: form.get("codigo")?.toString() ?? "",
		nombre: form.get("nombre")?.toString() ?? "",
		categoria: form.get("categoria")?.toString() ?? "",
		origen: form.get("origen")?.toString() ?? "",
		tipo_envase: form.get("tipo_envase")?.toString() ?? "",
		peso_g: Number(form.get("peso_g")),
		codigo_origen: form.get("codigo_origen")?.toString() || null,
		precio_publico: precioPublico,
		precio_mayorista: precioMayorista,
	});

	if (error || !producto) {
		return redirect(`/productos/nuevo?error=${encodeURIComponent(error ?? "save")}`);
	}

	return redirect(withSearch(productoFriendlyPath(producto.nombre, producto.id), { ok: "1" }));
};
