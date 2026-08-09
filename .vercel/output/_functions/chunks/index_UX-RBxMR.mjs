import { r as __exportAll } from "./rolldown-runtime_BMI-E3GI.mjs";
import { t as createSupabaseServerClient } from "./server_so6g2NWX.mjs";
import { t as actualizarPrecio } from "./precios_D3RjWAgm.mjs";
//#region src/pages/api/precios/index.ts
var precios_exports = /* @__PURE__ */ __exportAll({ POST: () => POST });
var POST = async ({ request, cookies, redirect }) => {
	const form = await request.formData();
	const productoId = form.get("producto_id")?.toString();
	const presentacionId = form.get("presentacion_id")?.toString();
	const tipoVenta = form.get("tipo_venta")?.toString();
	const precio = Number(form.get("precio"));
	const incluyeIva = form.get("incluye_iva") === "true" || form.get("incluye_iva") === "on";
	if (!productoId || !presentacionId || !tipoVenta || !Number.isFinite(precio) || precio < 0) return redirect(`/productos/${productoId ?? ""}?error=precio`);
	if (tipoVenta !== "publico" && tipoVenta !== "mayorista") return redirect(`/productos/${productoId}?error=precio`);
	const supabase = createSupabaseServerClient(request, cookies);
	try {
		await actualizarPrecio(supabase, {
			presentacionId,
			tipoVenta,
			precio,
			incluyeIva: tipoVenta === "publico" ? true : incluyeIva
		});
	} catch (err) {
		console.error("[precios.update]", err);
		return redirect(`/productos/${productoId}?error=precio_save`);
	}
	return redirect(`/productos/${productoId}?ok=precio`);
};
//#endregion
//#region \0virtual:astro:page:src/pages/api/precios/index@_@ts
var page = () => precios_exports;
//#endregion
export { page };
