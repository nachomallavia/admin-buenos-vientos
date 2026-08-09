import { r as __exportAll } from "./rolldown-runtime_BMI-E3GI.mjs";
import { t as createSupabaseServerClient } from "./server_so6g2NWX.mjs";
import { n as fetchDireccionDetail, r as updateDireccionEntrega } from "./direcciones-crud_BM173hbo.mjs";
//#region src/pages/api/clientes/[id]/direcciones/[direccionId].ts
var _direccionId__exports = /* @__PURE__ */ __exportAll({
	GET: () => GET,
	PATCH: () => PATCH
});
var GET = async ({ params, request, cookies, locals }) => {
	if (!locals.user) return Response.json({ error: "unauthorized" }, { status: 401 });
	const clienteId = params.id;
	const direccionId = params.direccionId;
	if (!clienteId || !direccionId) return Response.json({ error: "missing_id" }, { status: 400 });
	const supabase = createSupabaseServerClient(request, cookies);
	const { direccion, error } = await fetchDireccionDetail(supabase, clienteId, direccionId);
	if (error || !direccion) return Response.json({ error: "not_found" }, { status: 404 });
	return Response.json({ direccion });
};
var PATCH = async ({ params, request, cookies, locals }) => {
	if (!locals.user) return Response.json({ error: "unauthorized" }, { status: 401 });
	const clienteId = params.id;
	const direccionId = params.direccionId;
	if (!clienteId || !direccionId) return Response.json({ error: "missing_id" }, { status: 400 });
	let body;
	try {
		body = await request.json();
	} catch {
		return Response.json({ error: "invalid_body" }, { status: 400 });
	}
	const supabase = createSupabaseServerClient(request, cookies);
	const { direccion, error } = await updateDireccionEntrega(supabase, clienteId, direccionId, {
		alias: body.alias != null ? String(body.alias) : null,
		direccion: String(body.direccion ?? ""),
		localidad: body.localidad != null ? String(body.localidad) : null,
		predeterminada: body.predeterminada === true
	});
	if (error || !direccion) return Response.json({ error: error ?? "save" }, { status: error === "save" ? 500 : 400 });
	return Response.json({ direccion });
};
//#endregion
//#region \0virtual:astro:page:src/pages/api/clientes/[id]/direcciones/[direccionId]@_@ts
var page = () => _direccionId__exports;
//#endregion
export { page };
