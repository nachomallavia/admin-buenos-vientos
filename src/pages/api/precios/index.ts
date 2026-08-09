import type { APIRoute } from "astro";
import { actualizarPrecio } from "@/lib/domain/precios";
import { productoFriendlyPath, withSearch } from "@/lib/routing/friendly";
import { createSupabaseServerClient } from "@/lib/supabase/server";

async function productoDetailPath(
	supabase: ReturnType<typeof createSupabaseServerClient>,
	productoId: string,
	extra: Record<string, string>,
) {
	const { data } = await supabase
		.from("productos")
		.select("nombre")
		.eq("id", productoId)
		.maybeSingle();
	return withSearch(productoFriendlyPath(data?.nombre ?? "producto", productoId), extra);
}

export const POST: APIRoute = async ({ request, cookies, redirect }) => {
	const form = await request.formData();
	const productoId = form.get("producto_id")?.toString();
	const presentacionId = form.get("presentacion_id")?.toString();
	const tipoVenta = form.get("tipo_venta")?.toString() as "publico" | "mayorista";
	const precio = Number(form.get("precio"));
	const incluyeIva = form.get("incluye_iva") === "true" || form.get("incluye_iva") === "on";

	const supabase = createSupabaseServerClient(request, cookies);

	if (!productoId || !presentacionId || !tipoVenta || !Number.isFinite(precio) || precio < 0) {
		if (!productoId) return redirect("/productos?error=precio");
		return redirect(await productoDetailPath(supabase, productoId, { error: "precio" }));
	}
	if (tipoVenta !== "publico" && tipoVenta !== "mayorista") {
		return redirect(await productoDetailPath(supabase, productoId, { error: "precio" }));
	}

	try {
		await actualizarPrecio(supabase, {
			presentacionId,
			tipoVenta,
			precio,
			incluyeIva: tipoVenta === "publico" ? true : incluyeIva,
		});
	} catch (err) {
		console.error("[precios.update]", err);
		return redirect(await productoDetailPath(supabase, productoId, { error: "precio_save" }));
	}

	return redirect(await productoDetailPath(supabase, productoId, { ok: "precio" }));
};
