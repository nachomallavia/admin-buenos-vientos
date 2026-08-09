import { r as __exportAll } from "./rolldown-runtime_BMI-E3GI.mjs";
import { t as createSupabaseServerClient } from "./server_so6g2NWX.mjs";
import { i as TIPOS_CLIENTE, n as CONDICIONES_IVA, r as CONDICIONES_PAGO, t as CATEGORIAS_CLIENTE } from "./clientes_BrM_i5Bq.mjs";
import { n as validateCreateClienteInput } from "./create_CVMb4otF.mjs";
//#region src/lib/clientes/update-pedido.ts
async function fetchClienteModalDetail(supabase, id) {
	const { data, error } = await supabase.from("clientes").select("id, razon_social, cuit_dni, tipo_cliente, categoria, direccion, localidad, contacto_telefono").eq("id", id).single();
	if (error || !data) return {
		cliente: null,
		error: error?.message ?? "not_found"
	};
	return {
		cliente: data,
		error: null
	};
}
async function updateClientePedido(supabase, id, input) {
	const validationError = validateCreateClienteInput(input);
	if (validationError) return {
		cliente: null,
		error: validationError
	};
	const { data, error } = await supabase.from("clientes").update({
		razon_social: input.razon_social.trim(),
		tipo_cliente: input.tipo_cliente?.trim() ?? "minorista",
		categoria: input.categoria?.trim() ?? "particular",
		cuit_dni: input.cuit_dni?.trim() || null,
		direccion: input.direccion?.trim() || null,
		localidad: input.localidad?.trim() || null,
		contacto_telefono: input.contacto_telefono?.trim() || null
	}).eq("id", id).select("id, razon_social, localidad, tipo_cliente").single();
	if (error) {
		console.error("[clientes.updatePedido]", error.message);
		return {
			cliente: null,
			error: "save"
		};
	}
	return {
		cliente: data,
		error: null
	};
}
//#endregion
//#region src/pages/api/clientes/[id]/index.ts
var _id__exports = /* @__PURE__ */ __exportAll({
	GET: () => GET,
	PATCH: () => PATCH,
	POST: () => POST
});
var GET = async ({ params, request, cookies, locals }) => {
	if (!locals.user) return Response.json({ error: "unauthorized" }, { status: 401 });
	const id = params.id;
	if (!id) return Response.json({ error: "missing_id" }, { status: 400 });
	const { cliente, error } = await fetchClienteModalDetail(createSupabaseServerClient(request, cookies), id);
	if (error || !cliente) return Response.json({ error: "not_found" }, { status: 404 });
	return Response.json({ cliente });
};
var PATCH = async ({ params, request, cookies, locals }) => {
	if (!locals.user) return Response.json({ error: "unauthorized" }, { status: 401 });
	const id = params.id;
	if (!id) return Response.json({ error: "missing_id" }, { status: 400 });
	let body;
	try {
		body = await request.json();
	} catch {
		return Response.json({ error: "invalid_body" }, { status: 400 });
	}
	const { cliente, error } = await updateClientePedido(createSupabaseServerClient(request, cookies), id, {
		razon_social: String(body.razon_social ?? ""),
		tipo_cliente: body.tipo_cliente != null ? String(body.tipo_cliente) : void 0,
		categoria: body.categoria != null ? String(body.categoria) : void 0,
		cuit_dni: body.cuit_dni != null ? String(body.cuit_dni) : null,
		direccion: body.direccion != null ? String(body.direccion) : null,
		localidad: body.localidad != null ? String(body.localidad) : null,
		contacto_telefono: body.contacto_telefono != null ? String(body.contacto_telefono) : null
	});
	if (error || !cliente) return Response.json({ error: error ?? "save" }, { status: error === "save" ? 500 : 400 });
	return Response.json({ cliente });
};
var POST = async ({ params, request, cookies, redirect }) => {
	const id = params.id;
	if (!id) return new Response("Missing id", { status: 400 });
	const form = await request.formData();
	const razonSocial = form.get("razon_social")?.toString()?.trim();
	const cuitDni = form.get("cuit_dni")?.toString()?.trim() || null;
	const condicionIva = form.get("condicion_iva")?.toString()?.trim() ?? "consumidor_final";
	const tipoCliente = form.get("tipo_cliente")?.toString()?.trim() ?? "minorista";
	const categoria = form.get("categoria")?.toString()?.trim() ?? "particular";
	const condicionPago = form.get("condicion_pago")?.toString()?.trim() ?? "contado";
	const contactoNombre = form.get("contacto_nombre")?.toString()?.trim() || null;
	const contactoTelefono = form.get("contacto_telefono")?.toString()?.trim() || null;
	const contactoEmail = form.get("contacto_email")?.toString()?.trim() || null;
	const direccion = form.get("direccion")?.toString()?.trim() || null;
	const localidad = form.get("localidad")?.toString()?.trim() || null;
	const activo = form.get("activo") === "on" || form.get("activo") === "true";
	if (!razonSocial) return redirect(`/clientes/${id}?error=missing`);
	if (!TIPOS_CLIENTE.includes(tipoCliente)) return redirect(`/clientes/${id}?error=tipo`);
	if (!CATEGORIAS_CLIENTE.includes(categoria)) return redirect(`/clientes/${id}?error=categoria`);
	if (!CONDICIONES_PAGO.includes(condicionPago)) return redirect(`/clientes/${id}?error=pago`);
	if (!CONDICIONES_IVA.includes(condicionIva)) return redirect(`/clientes/${id}?error=iva`);
	const { error } = await createSupabaseServerClient(request, cookies).from("clientes").update({
		razon_social: razonSocial,
		cuit_dni: cuitDni,
		condicion_iva: condicionIva,
		tipo_cliente: tipoCliente,
		categoria,
		condicion_pago: condicionPago,
		contacto_nombre: contactoNombre,
		contacto_telefono: contactoTelefono,
		contacto_email: contactoEmail,
		direccion,
		localidad,
		activo
	}).eq("id", id);
	if (error) {
		console.error("[clientes.update]", error.message);
		return redirect(`/clientes/${id}?error=save`);
	}
	return redirect(`/clientes/${id}?ok=1`);
};
//#endregion
//#region \0virtual:astro:page:src/pages/api/clientes/[id]/index@_@ts
var page = () => _id__exports;
//#endregion
export { page };
