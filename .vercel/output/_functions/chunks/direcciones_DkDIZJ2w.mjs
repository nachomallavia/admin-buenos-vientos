import { r as __exportAll } from "./rolldown-runtime_BMI-E3GI.mjs";
import { t as createSupabaseServerClient } from "./server_so6g2NWX.mjs";
import { i as fetchDireccionesCliente, t as createDireccionEntrega } from "./direcciones-crud_BM173hbo.mjs";
//#region src/pages/api/clientes/[id]/direcciones.ts
var direcciones_exports = /* @__PURE__ */ __exportAll({
	GET: () => GET,
	POST: () => POST
});
var GET = async ({ params, request, cookies, locals }) => {
	if (!locals.user) return Response.json({ error: "unauthorized" }, { status: 401 });
	const id = params.id;
	if (!id) return Response.json({ error: "missing_id" }, { status: 400 });
	const supabase = createSupabaseServerClient(request, cookies);
	const { direcciones, error } = await fetchDireccionesCliente(supabase, id);
	if (error) return Response.json({ error }, { status: 500 });
	return Response.json({ direcciones });
};
var POST = async ({ params, request, cookies, locals }) => {
	if (!locals.user) return Response.json({ error: "unauthorized" }, { status: 401 });
	const clienteId = params.id;
	if (!clienteId) return Response.json({ error: "missing_id" }, { status: 400 });
	let body;
	try {
		body = await request.json();
	} catch {
		return Response.json({ error: "invalid_body" }, { status: 400 });
	}
	const supabase = createSupabaseServerClient(request, cookies);
	const { direccion, error } = await createDireccionEntrega(supabase, clienteId, {
		alias: body.alias != null ? String(body.alias) : null,
		direccion: String(body.direccion ?? ""),
		localidad: body.localidad != null ? String(body.localidad) : null,
		predeterminada: body.predeterminada === true
	});
	if (error || !direccion) return Response.json({ error: error ?? "save" }, { status: error === "save" ? 500 : 400 });
	return Response.json({ direccion });
};
//#endregion
//#region \0virtual:astro:page:src/pages/api/clientes/[id]/direcciones@_@ts
var page = () => direcciones_exports;
//#endregion
export { page };
