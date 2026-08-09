import { r as __exportAll } from "./rolldown-runtime_BMI-E3GI.mjs";
import { t as createSupabaseServerClient } from "./server_so6g2NWX.mjs";
import { l as tipoVentaToPrecio } from "./pedidos_G3-vgaE4.mjs";
import { n as getPrecioVigente } from "./precios_D3RjWAgm.mjs";
//#region src/pages/api/catalogo/precio.ts
var precio_exports = /* @__PURE__ */ __exportAll({ GET: () => GET });
var GET = async ({ request, cookies, url }) => {
	const presentacionId = url.searchParams.get("presentacion_id");
	const tipoVenta = url.searchParams.get("tipo_venta");
	if (!presentacionId || !tipoVenta || tipoVenta !== "minorista" && tipoVenta !== "mayorista") return Response.json({ error: "invalid" }, { status: 400 });
	const supabase = createSupabaseServerClient(request, cookies);
	try {
		const precio = await getPrecioVigente(supabase, presentacionId, tipoVentaToPrecio(tipoVenta));
		if (!precio) return Response.json({ precio: null });
		return Response.json({
			precio: Number(precio.precio),
			incluye_iva: precio.incluye_iva,
			iva_pct: Number(precio.iva_pct)
		});
	} catch (err) {
		console.error("[catalogo.precio]", err);
		return Response.json({ error: "server" }, { status: 500 });
	}
};
//#endregion
//#region \0virtual:astro:page:src/pages/api/catalogo/precio@_@ts
var page = () => precio_exports;
//#endregion
export { page };
