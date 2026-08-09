import { r as __exportAll } from "./rolldown-runtime_BMI-E3GI.mjs";
import { r as tienePermisoCompleto } from "./perfil_0DGZiZDo.mjs";
import { t as createSupabaseServerClient } from "./server_so6g2NWX.mjs";
import { n as ESTADOS_PEDIDO } from "./pedidos_G3-vgaE4.mjs";
//#region src/pages/api/pedidos/index.ts
var pedidos_exports = /* @__PURE__ */ __exportAll({ PATCH: () => PATCH });
var PATCH = async ({ request, cookies, locals }) => {
	if (!locals.user) return Response.json({ error: "unauthorized" }, { status: 401 });
	if (!tienePermisoCompleto(locals.perfil, "pedidos")) return Response.json({ error: "forbidden" }, { status: 403 });
	let body;
	try {
		body = await request.json();
	} catch {
		return Response.json({ error: "invalid_body" }, { status: 400 });
	}
	const changes = body.changes ?? [];
	if (changes.length === 0) return Response.json({
		saved: [],
		failed: []
	});
	const supabase = createSupabaseServerClient(request, cookies);
	const saved = [];
	const failed = [];
	for (const change of changes) {
		if (!change.id) {
			failed.push({
				id: "",
				error: "missing_id"
			});
			continue;
		}
		const patch = {};
		if (change.estado !== void 0) {
			if (!ESTADOS_PEDIDO.includes(change.estado)) {
				failed.push({
					id: change.id,
					error: "estado_invalid"
				});
				continue;
			}
			patch.estado = change.estado;
		}
		if (change.vendedor_id !== void 0) patch.vendedor_id = change.vendedor_id || null;
		if (change.fecha_entrega_estimada !== void 0) patch.fecha_entrega_estimada = change.fecha_entrega_estimada?.trim() || null;
		if (Object.keys(patch).length === 0) {
			failed.push({
				id: change.id,
				error: "empty_change"
			});
			continue;
		}
		patch.updated_at = (/* @__PURE__ */ new Date()).toISOString();
		const { error } = await supabase.from("pedidos").update(patch).eq("id", change.id);
		if (error) {
			console.error("[pedidos.batch]", change.id, error.message);
			failed.push({
				id: change.id,
				error: "save_failed"
			});
		} else saved.push(change.id);
	}
	return Response.json({
		saved,
		failed
	});
};
//#endregion
//#region \0virtual:astro:page:src/pages/api/pedidos/index@_@ts
var page = () => pedidos_exports;
//#endregion
export { page };
