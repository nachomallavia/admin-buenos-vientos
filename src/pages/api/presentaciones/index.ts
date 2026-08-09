import type { APIRoute } from "astro";
import { TIPOS_ENVASE } from "@/lib/domain/productos";
import { productoFriendlyPath, withSearch } from "@/lib/routing/friendly";
import { createSupabaseServerClient } from "@/lib/supabase/server";

async function loadProducto(
	supabase: ReturnType<typeof createSupabaseServerClient>,
	productoId: string,
) {
	const { data } = await supabase
		.from("productos")
		.select("nombre, codigo")
		.eq("id", productoId)
		.maybeSingle();
	return data;
}

function detailPath(
	productoId: string,
	nombre: string | null | undefined,
	extra: Record<string, string>,
) {
	return withSearch(productoFriendlyPath(nombre ?? "producto", productoId), extra);
}

export const POST: APIRoute = async ({ request, cookies, redirect }) => {
	const form = await request.formData();
	const productoId = form.get("producto_id")?.toString();
	const tipoEnvase = form.get("tipo_envase")?.toString()?.trim();
	const pesoG = Number(form.get("peso_g"));
	const codigoOrigen = form.get("codigo_origen")?.toString()?.trim() || null;
	const activo = form.get("activo") !== "false";

	const supabase = createSupabaseServerClient(request, cookies);

	if (!productoId || !tipoEnvase || !Number.isFinite(pesoG) || pesoG <= 0) {
		if (!productoId) return redirect("/productos?error=presentacion");
		const producto = await loadProducto(supabase, productoId);
		return redirect(detailPath(productoId, producto?.nombre, { error: "presentacion" }));
	}
	if (!TIPOS_ENVASE.includes(tipoEnvase as (typeof TIPOS_ENVASE)[number])) {
		const producto = await loadProducto(supabase, productoId);
		return redirect(detailPath(productoId, producto?.nombre, { error: "envase" }));
	}

	const producto = await loadProducto(supabase, productoId);
	const sku = `${producto?.codigo ?? "XX"}-${tipoEnvase}-${pesoG}`;

	const { error } = await supabase.from("presentaciones").insert({
		producto_id: productoId,
		sku,
		tipo_envase: tipoEnvase,
		peso_g: pesoG,
		codigo_origen: codigoOrigen,
		activo,
	});

	if (error) {
		console.error("[presentaciones.create]", error.message);
		return redirect(detailPath(productoId, producto?.nombre, { error: "presentacion_save" }));
	}

	return redirect(detailPath(productoId, producto?.nombre, { ok: "presentacion" }));
};
