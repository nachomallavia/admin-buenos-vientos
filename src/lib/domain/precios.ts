import type { SupabaseClient } from "@supabase/supabase-js";

export async function getPrecioVigente(
	supabase: SupabaseClient,
	presentacionId: string,
	tipoVenta: "publico" | "mayorista",
) {
	const { data, error } = await supabase
		.from("precios")
		.select("id, precio, incluye_iva, iva_pct, vigente_desde")
		.eq("presentacion_id", presentacionId)
		.eq("tipo_venta", tipoVenta)
		.is("vigente_hasta", null)
		.maybeSingle();

	if (error) throw error;
	return data;
}

/** Cierra el precio vigente e inserta uno nuevo. */
export async function actualizarPrecio(
	supabase: SupabaseClient,
	input: {
		presentacionId: string;
		tipoVenta: "publico" | "mayorista";
		precio: number;
		incluyeIva: boolean;
		ivaPct?: number;
	},
) {
	const hoy = new Date().toISOString().slice(0, 10);

	const { error: closeError } = await supabase
		.from("precios")
		.update({ vigente_hasta: hoy })
		.eq("presentacion_id", input.presentacionId)
		.eq("tipo_venta", input.tipoVenta)
		.is("vigente_hasta", null);

	if (closeError) throw closeError;

	const { data, error } = await supabase
		.from("precios")
		.insert({
			presentacion_id: input.presentacionId,
			tipo_venta: input.tipoVenta,
			precio: input.precio,
			incluye_iva: input.incluyeIva,
			iva_pct: input.ivaPct ?? 21,
			vigente_desde: hoy,
			vigente_hasta: null,
		})
		.select("id, precio, tipo_venta, vigente_desde")
		.single();

	if (error) throw error;
	return data;
}
