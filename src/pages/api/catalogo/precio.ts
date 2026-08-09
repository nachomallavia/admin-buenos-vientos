import type { APIRoute } from "astro";
import { tipoVentaToPrecio, type TipoVenta } from "@/lib/domain/pedidos";
import { getPrecioVigente } from "@/lib/domain/precios";
import { createSupabaseServerClient } from "@/lib/supabase/server";

export const GET: APIRoute = async ({ request, cookies, url }) => {
	const presentacionId = url.searchParams.get("presentacion_id");
	const tipoVenta = url.searchParams.get("tipo_venta") as TipoVenta | null;

	if (!presentacionId || !tipoVenta || (tipoVenta !== "minorista" && tipoVenta !== "mayorista")) {
		return Response.json({ error: "invalid" }, { status: 400 });
	}

	const supabase = createSupabaseServerClient(request, cookies);
	try {
		const precio = await getPrecioVigente(
			supabase,
			presentacionId,
			tipoVentaToPrecio(tipoVenta),
		);
		if (!precio) return Response.json({ precio: null });
		return Response.json({
			precio: Number(precio.precio),
			incluye_iva: precio.incluye_iva,
			iva_pct: Number(precio.iva_pct),
		});
	} catch (err) {
		console.error("[catalogo.precio]", err);
		return Response.json({ error: "server" }, { status: 500 });
	}
};
