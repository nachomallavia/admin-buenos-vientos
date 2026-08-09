import type { APIRoute } from "astro";
import { CATEGORIAS, ORIGENES } from "@/lib/domain/productos";
import { productoFriendlyPath, withSearch } from "@/lib/routing/friendly";
import { createSupabaseServerClient } from "@/lib/supabase/server";

export const POST: APIRoute = async ({ params, request, cookies, redirect }) => {
	const id = params.id;
	if (!id) return new Response("Missing id", { status: 400 });

	const form = await request.formData();
	const nombre = form.get("nombre")?.toString()?.trim();
	const categoria = form.get("categoria")?.toString()?.trim();
	const origen = form.get("origen")?.toString()?.trim();
	const activo = form.get("activo") === "on" || form.get("activo") === "true";
	const detail = (extra: Record<string, string>) =>
		withSearch(productoFriendlyPath(nombre || "producto", id), extra);

	if (!nombre || !categoria || !origen) {
		return redirect(detail({ error: "missing" }));
	}
	if (!CATEGORIAS.includes(categoria as (typeof CATEGORIAS)[number])) {
		return redirect(detail({ error: "categoria" }));
	}
	if (!ORIGENES.includes(origen as (typeof ORIGENES)[number])) {
		return redirect(detail({ error: "origen" }));
	}

	const supabase = createSupabaseServerClient(request, cookies);
	const { error } = await supabase
		.from("productos")
		.update({ nombre, categoria, origen, activo })
		.eq("id", id);

	if (error) {
		console.error("[productos.update]", error.message);
		return redirect(detail({ error: "save" }));
	}

	return redirect(detail({ ok: "1" }));
};
