import { r as __exportAll } from "./rolldown-runtime_BMI-E3GI.mjs";
import { t as createSupabaseServerClient } from "./server_so6g2NWX.mjs";
import { n as ORIGENES, t as CATEGORIAS } from "./productos_B-6cGPoM.mjs";
//#region src/pages/api/productos/[id].ts
var _id__exports = /* @__PURE__ */ __exportAll({ POST: () => POST });
var POST = async ({ params, request, cookies, redirect }) => {
	const id = params.id;
	if (!id) return new Response("Missing id", { status: 400 });
	const form = await request.formData();
	const nombre = form.get("nombre")?.toString()?.trim();
	const categoria = form.get("categoria")?.toString()?.trim();
	const origen = form.get("origen")?.toString()?.trim();
	const activo = form.get("activo") === "on" || form.get("activo") === "true";
	if (!nombre || !categoria || !origen) return redirect(`/productos/${id}?error=missing`);
	if (!CATEGORIAS.includes(categoria)) return redirect(`/productos/${id}?error=categoria`);
	if (!ORIGENES.includes(origen)) return redirect(`/productos/${id}?error=origen`);
	const { error } = await createSupabaseServerClient(request, cookies).from("productos").update({
		nombre,
		categoria,
		origen,
		activo
	}).eq("id", id);
	if (error) {
		console.error("[productos.update]", error.message);
		return redirect(`/productos/${id}?error=save`);
	}
	return redirect(`/productos/${id}?ok=1`);
};
//#endregion
//#region \0virtual:astro:page:src/pages/api/productos/[id]@_@ts
var page = () => _id__exports;
//#endregion
export { page };
