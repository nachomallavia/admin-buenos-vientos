import { r as __exportAll } from "./rolldown-runtime_BMI-E3GI.mjs";
import { t as createSupabaseServerClient } from "./server_so6g2NWX.mjs";
import { i as TIPOS_CLIENTE, r as CONDICIONES_PAGO, t as CATEGORIAS_CLIENTE } from "./clientes_BrM_i5Bq.mjs";
import { t as createCliente } from "./create_CVMb4otF.mjs";
//#region src/pages/api/clientes/index.ts
var clientes_exports = /* @__PURE__ */ __exportAll({
	PATCH: () => PATCH,
	POST: () => POST
});
var PATCH = async ({ request, cookies, locals }) => {
	if (!locals.user) return Response.json({ error: "unauthorized" }, { status: 401 });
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
		if (change.tipo_cliente !== void 0) {
			if (!TIPOS_CLIENTE.includes(change.tipo_cliente)) {
				failed.push({
					id: change.id,
					error: "tipo_cliente_invalid"
				});
				continue;
			}
			patch.tipo_cliente = change.tipo_cliente;
		}
		if (change.categoria !== void 0) {
			if (!CATEGORIAS_CLIENTE.includes(change.categoria)) {
				failed.push({
					id: change.id,
					error: "categoria_invalid"
				});
				continue;
			}
			patch.categoria = change.categoria;
		}
		if (change.condicion_pago !== void 0) {
			if (!CONDICIONES_PAGO.includes(change.condicion_pago)) {
				failed.push({
					id: change.id,
					error: "condicion_pago_invalid"
				});
				continue;
			}
			patch.condicion_pago = change.condicion_pago;
		}
		if (change.contacto_telefono !== void 0) patch.contacto_telefono = change.contacto_telefono?.trim() || null;
		if (change.activo !== void 0) patch.activo = Boolean(change.activo);
		if (Object.keys(patch).length === 0) {
			failed.push({
				id: change.id,
				error: "empty_change"
			});
			continue;
		}
		const { error } = await supabase.from("clientes").update(patch).eq("id", change.id);
		if (error) {
			console.error("[clientes.batch]", change.id, error.message);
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
var POST = async ({ request, cookies, redirect, locals }) => {
	if (!locals.user) {
		if ((request.headers.get("content-type") ?? "").includes("application/json")) return Response.json({ error: "unauthorized" }, { status: 401 });
		return redirect("/login");
	}
	const contentType = request.headers.get("content-type") ?? "";
	const supabase = createSupabaseServerClient(request, cookies);
	if (contentType.includes("application/json")) {
		let body;
		try {
			body = await request.json();
		} catch {
			return Response.json({ error: "invalid_body" }, { status: 400 });
		}
		const { cliente, error } = await createCliente(supabase, {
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
	}
	const form = await request.formData();
	const { cliente, error } = await createCliente(supabase, {
		razon_social: form.get("razon_social")?.toString() ?? "",
		tipo_cliente: form.get("tipo_cliente")?.toString(),
		categoria: form.get("categoria")?.toString()
	});
	if (error === "missing") return redirect("/clientes?error=missing");
	if (error === "tipo") return redirect("/clientes?error=tipo");
	if (error === "categoria") return redirect("/clientes?error=categoria");
	if (error || !cliente) return redirect("/clientes?error=save");
	return redirect("/clientes?ok=1");
};
//#endregion
//#region \0virtual:astro:page:src/pages/api/clientes/index@_@ts
var page = () => clientes_exports;
//#endregion
export { page };
