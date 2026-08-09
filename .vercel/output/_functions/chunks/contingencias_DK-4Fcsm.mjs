import { r as __exportAll } from "./rolldown-runtime_BMI-E3GI.mjs";
import { r as tienePermisoCompleto } from "./perfil_0DGZiZDo.mjs";
import { t as createSupabaseServerClient } from "./server_so6g2NWX.mjs";
import { i as TIPOS_CONTINGENCIA, t as ESTADOS_CONTINGENCIA } from "./pedidos_G3-vgaE4.mjs";
//#region src/pages/api/pedidos/contingencias.ts
var contingencias_exports = /* @__PURE__ */ __exportAll({ POST: () => POST });
var POST = async ({ request, cookies, redirect, locals }) => {
	if (!locals.user) return redirect("/login");
	if (!tienePermisoCompleto(locals.perfil, "pedidos")) return redirect("/sin-acceso");
	const form = await request.formData();
	const action = form.get("action")?.toString() ?? "crear";
	const pedidoId = form.get("pedido_id")?.toString();
	const redirectTo = form.get("redirect")?.toString() || `/pedidos/${pedidoId}`;
	if (!pedidoId) return redirect("/pedidos?error=contingencia");
	const supabase = createSupabaseServerClient(request, cookies);
	if (action === "eliminar") {
		const id = form.get("id")?.toString();
		if (!id) return redirect(`${redirectTo}?error=contingencia`);
		const { error } = await supabase.from("contingencias").delete().eq("id", id).eq("pedido_id", pedidoId);
		if (error) {
			console.error("[contingencias.delete]", error.message);
			return redirect(`${redirectTo}?error=contingencia_save`);
		}
		return redirect(redirectTo);
	}
	if (action === "actualizar") {
		const id = form.get("id")?.toString();
		const tipo = form.get("tipo")?.toString();
		const estado = form.get("estado")?.toString();
		const descripcion = form.get("descripcion")?.toString()?.trim() || null;
		if (!id || !tipo || !estado) return redirect(`${redirectTo}?error=contingencia`);
		if (!TIPOS_CONTINGENCIA.includes(tipo)) return redirect(`${redirectTo}?error=contingencia`);
		if (!ESTADOS_CONTINGENCIA.includes(estado)) return redirect(`${redirectTo}?error=contingencia`);
		const patch = {
			tipo,
			estado,
			descripcion
		};
		if (estado === "resuelta") {
			patch.resuelto_por = locals.user.id;
			patch.resuelto_at = (/* @__PURE__ */ new Date()).toISOString();
		} else {
			patch.resuelto_por = null;
			patch.resuelto_at = null;
		}
		const { error } = await supabase.from("contingencias").update(patch).eq("id", id).eq("pedido_id", pedidoId);
		if (error) {
			console.error("[contingencias.update]", error.message);
			return redirect(`${redirectTo}?error=contingencia_save`);
		}
		return redirect(redirectTo);
	}
	if (action === "resolver") {
		const id = form.get("id")?.toString();
		if (!id) return redirect(`${redirectTo}?error=contingencia`);
		const { error } = await supabase.from("contingencias").update({
			estado: "resuelta",
			resuelto_por: locals.user.id,
			resuelto_at: (/* @__PURE__ */ new Date()).toISOString()
		}).eq("id", id).eq("pedido_id", pedidoId);
		if (error) {
			console.error("[contingencias.resolve]", error.message);
			return redirect(`${redirectTo}?error=contingencia_save`);
		}
		return redirect(redirectTo);
	}
	const tipo = form.get("tipo")?.toString();
	const descripcion = form.get("descripcion")?.toString()?.trim() || null;
	if (!tipo || !TIPOS_CONTINGENCIA.includes(tipo)) return redirect(`${redirectTo}?error=contingencia`);
	const { error } = await supabase.from("contingencias").insert({
		pedido_id: pedidoId,
		tipo,
		descripcion,
		estado: "abierta",
		reportado_por: locals.user.id
	});
	if (error) {
		console.error("[contingencias.create]", error.message);
		return redirect(`${redirectTo}?error=contingencia_save`);
	}
	return redirect(redirectTo);
};
//#endregion
//#region \0virtual:astro:page:src/pages/api/pedidos/contingencias@_@ts
var page = () => contingencias_exports;
//#endregion
export { page };
