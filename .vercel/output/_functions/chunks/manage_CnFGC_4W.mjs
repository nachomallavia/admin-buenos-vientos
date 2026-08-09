import { r as __exportAll } from "./rolldown-runtime_BMI-E3GI.mjs";
import { t as createSupabaseServerClient } from "./server_so6g2NWX.mjs";
//#region src/pages/api/clientes/[id]/direcciones/manage.ts
var manage_exports = /* @__PURE__ */ __exportAll({ POST: () => POST });
async function clearPredeterminada(supabase, clienteId, exceptId) {
	let query = supabase.from("direcciones_entrega").update({ predeterminada: false }).eq("cliente_id", clienteId);
	if (exceptId) query = query.neq("id", exceptId);
	await query;
}
var POST = async ({ params, request, cookies, redirect }) => {
	const clienteId = params.id;
	if (!clienteId) return new Response("Missing id", { status: 400 });
	const form = await request.formData();
	const action = form.get("action")?.toString() ?? "create";
	const supabase = createSupabaseServerClient(request, cookies);
	if (action === "delete") {
		const direccionId = form.get("direccion_id")?.toString();
		if (!direccionId) return redirect(`/clientes/${clienteId}#direcciones?error=missing`);
		const { error } = await supabase.from("direcciones_entrega").delete().eq("id", direccionId).eq("cliente_id", clienteId);
		if (error) {
			console.error("[direcciones.delete]", error.message);
			return redirect(`/clientes/${clienteId}#direcciones?error=save`);
		}
		return redirect(`/clientes/${clienteId}#direcciones?ok=1`);
	}
	if (action === "update") {
		const direccionId = form.get("direccion_id")?.toString();
		const alias = form.get("alias")?.toString()?.trim() || null;
		const direccion = form.get("direccion")?.toString()?.trim();
		const localidad = form.get("localidad")?.toString()?.trim() || null;
		const predeterminada = form.get("predeterminada") === "on";
		if (!direccionId || !direccion) return redirect(`/clientes/${clienteId}#direcciones?error=missing`);
		if (predeterminada) await clearPredeterminada(supabase, clienteId, direccionId);
		const { error } = await supabase.from("direcciones_entrega").update({
			alias,
			direccion,
			localidad,
			predeterminada
		}).eq("id", direccionId).eq("cliente_id", clienteId);
		if (error) {
			console.error("[direcciones.update]", error.message);
			return redirect(`/clientes/${clienteId}#direcciones?error=save`);
		}
		return redirect(`/clientes/${clienteId}#direcciones?ok=1`);
	}
	const alias = form.get("alias")?.toString()?.trim() || null;
	const direccion = form.get("direccion")?.toString()?.trim();
	const localidad = form.get("localidad")?.toString()?.trim() || null;
	const predeterminada = form.get("predeterminada") === "on";
	if (!direccion) return redirect(`/clientes/${clienteId}#direcciones?error=missing`);
	if (predeterminada) await clearPredeterminada(supabase, clienteId);
	const { error } = await supabase.from("direcciones_entrega").insert({
		cliente_id: clienteId,
		alias,
		direccion,
		localidad,
		predeterminada
	});
	if (error) {
		console.error("[direcciones.create]", error.message);
		return redirect(`/clientes/${clienteId}#direcciones?error=save`);
	}
	return redirect(`/clientes/${clienteId}#direcciones?ok=1`);
};
//#endregion
//#region \0virtual:astro:page:src/pages/api/clientes/[id]/direcciones/manage@_@ts
var page = () => manage_exports;
//#endregion
export { page };
