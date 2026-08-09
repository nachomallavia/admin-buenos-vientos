import { r as __exportAll } from "./rolldown-runtime_BMI-E3GI.mjs";
import { r as tienePermisoCompleto } from "./perfil_0DGZiZDo.mjs";
import { t as createSupabaseServerClient } from "./server_so6g2NWX.mjs";
import { n as ESTADOS_PEDIDO } from "./pedidos_G3-vgaE4.mjs";
//#region src/pages/api/pedidos/estado.ts
var estado_exports = /* @__PURE__ */ __exportAll({ POST: () => POST });
var POST = async ({ request, cookies, redirect, locals }) => {
	if (!locals.user) return redirect("/login");
	if (!tienePermisoCompleto(locals.perfil, "pedidos")) return redirect("/sin-acceso");
	const form = await request.formData();
	const id = form.get("id")?.toString();
	const estado = form.get("estado")?.toString();
	const redirectTo = form.get("redirect")?.toString() || "/pedidos";
	if (!id || !estado || !ESTADOS_PEDIDO.includes(estado)) return redirect(`${redirectTo}?error=estado`);
	const { error } = await createSupabaseServerClient(request, cookies).from("pedidos").update({
		estado,
		updated_at: (/* @__PURE__ */ new Date()).toISOString()
	}).eq("id", id);
	if (error) {
		console.error("[pedidos.estado]", error.message);
		return redirect(`${redirectTo}?error=estado_save`);
	}
	return redirect(redirectTo.startsWith("/") ? redirectTo : "/pedidos");
};
//#endregion
//#region \0virtual:astro:page:src/pages/api/pedidos/estado@_@ts
var page = () => estado_exports;
//#endregion
export { page };
