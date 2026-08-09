import type { APIRoute } from "astro";
import { fetchClienteModalDetail, updateClientePedido } from "@/lib/clientes/update-pedido";
import {
	CATEGORIAS_CLIENTE,
	CONDICIONES_IVA,
	CONDICIONES_PAGO,
	TIPOS_CLIENTE,
} from "@/lib/domain/clientes";
import { clienteFriendlyPath, withSearch } from "@/lib/routing/friendly";
import { createSupabaseServerClient } from "@/lib/supabase/server";

export const GET: APIRoute = async ({ params, request, cookies, locals }) => {
	if (!locals.user) {
		return Response.json({ error: "unauthorized" }, { status: 401 });
	}

	const id = params.id;
	if (!id) {
		return Response.json({ error: "missing_id" }, { status: 400 });
	}

	const supabase = createSupabaseServerClient(request, cookies);
	const { cliente, error } = await fetchClienteModalDetail(supabase, id);

	if (error || !cliente) {
		return Response.json({ error: "not_found" }, { status: 404 });
	}

	return Response.json({ cliente });
};

export const PATCH: APIRoute = async ({ params, request, cookies, locals }) => {
	if (!locals.user) {
		return Response.json({ error: "unauthorized" }, { status: 401 });
	}

	const id = params.id;
	if (!id) {
		return Response.json({ error: "missing_id" }, { status: 400 });
	}

	let body: Record<string, unknown>;
	try {
		body = (await request.json()) as Record<string, unknown>;
	} catch {
		return Response.json({ error: "invalid_body" }, { status: 400 });
	}

	const supabase = createSupabaseServerClient(request, cookies);
	const { cliente, error } = await updateClientePedido(supabase, id, {
		razon_social: String(body.razon_social ?? ""),
		tipo_cliente: body.tipo_cliente != null ? String(body.tipo_cliente) : undefined,
		categoria: body.categoria != null ? String(body.categoria) : undefined,
		condicion_pago:
			body.condicion_pago != null ? String(body.condicion_pago) : undefined,
		cuit_dni: body.cuit_dni != null ? String(body.cuit_dni) : null,
		direccion: body.direccion != null ? String(body.direccion) : null,
		localidad: body.localidad != null ? String(body.localidad) : null,
		contacto_telefono: body.contacto_telefono != null ? String(body.contacto_telefono) : null,
	});

	if (error || !cliente) {
		return Response.json({ error: error ?? "save" }, { status: error === "save" ? 500 : 400 });
	}

	return Response.json({ cliente });
};

export const POST: APIRoute = async ({ params, request, cookies, redirect }) => {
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

	const supabase = createSupabaseServerClient(request, cookies);
	const detail = async (extra: Record<string, string>) => {
		const label =
			razonSocial ||
			(
				await supabase.from("clientes").select("razon_social").eq("id", id).maybeSingle()
			).data?.razon_social ||
			"cliente";
		return withSearch(clienteFriendlyPath(label, id), extra);
	};

	if (!razonSocial) {
		return redirect(await detail({ error: "missing" }));
	}
	if (!TIPOS_CLIENTE.includes(tipoCliente as (typeof TIPOS_CLIENTE)[number])) {
		return redirect(await detail({ error: "tipo" }));
	}
	if (!CATEGORIAS_CLIENTE.includes(categoria as (typeof CATEGORIAS_CLIENTE)[number])) {
		return redirect(await detail({ error: "categoria" }));
	}
	if (!CONDICIONES_PAGO.includes(condicionPago as (typeof CONDICIONES_PAGO)[number])) {
		return redirect(await detail({ error: "pago" }));
	}
	if (!CONDICIONES_IVA.includes(condicionIva as (typeof CONDICIONES_IVA)[number])) {
		return redirect(await detail({ error: "iva" }));
	}

	const { error } = await supabase
		.from("clientes")
		.update({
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
			activo,
		})
		.eq("id", id);

	if (error) {
		console.error("[clientes.update]", error.message);
		return redirect(await detail({ error: "save" }));
	}

	return redirect(await detail({ ok: "1" }));
};
