import { r as __exportAll } from "./rolldown-runtime_BMI-E3GI.mjs";
import { t as createSupabaseServerClient } from "./server_so6g2NWX.mjs";
import { r as TIPOS_ENVASE } from "./productos_B-6cGPoM.mjs";
//#region src/pages/api/presentaciones/index.ts
var presentaciones_exports = /* @__PURE__ */ __exportAll({ POST: () => POST });
var POST = async ({ request, cookies, redirect }) => {
	const form = await request.formData();
	const productoId = form.get("producto_id")?.toString();
	const tipoEnvase = form.get("tipo_envase")?.toString()?.trim();
	const pesoG = Number(form.get("peso_g"));
	const codigoOrigen = form.get("codigo_origen")?.toString()?.trim() || null;
	const activo = form.get("activo") !== "false";
	if (!productoId || !tipoEnvase || !Number.isFinite(pesoG) || pesoG <= 0) return redirect(`/productos/${productoId ?? ""}?error=presentacion`);
	if (!TIPOS_ENVASE.includes(tipoEnvase)) return redirect(`/productos/${productoId}?error=envase`);
	const supabase = createSupabaseServerClient(request, cookies);
	const { data: producto } = await supabase.from("productos").select("codigo").eq("id", productoId).single();
	const sku = `${producto?.codigo ?? "XX"}-${tipoEnvase}-${pesoG}`;
	const { error } = await supabase.from("presentaciones").insert({
		producto_id: productoId,
		sku,
		tipo_envase: tipoEnvase,
		peso_g: pesoG,
		codigo_origen: codigoOrigen,
		activo
	});
	if (error) {
		console.error("[presentaciones.create]", error.message);
		return redirect(`/productos/${productoId}?error=presentacion_save`);
	}
	return redirect(`/productos/${productoId}?ok=presentacion`);
};
//#endregion
//#region \0virtual:astro:page:src/pages/api/presentaciones/index@_@ts
var page = () => presentaciones_exports;
//#endregion
export { page };
