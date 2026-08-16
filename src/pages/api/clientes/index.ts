import type { APIRoute } from "astro";
import { createCliente } from "@/lib/clientes/create";
import {
	CATEGORIAS_CLIENTE,
	CONDICIONES_PAGO,
	TIPOS_CLIENTE,
} from "@/lib/domain/clientes";
import { clienteFriendlyPath, withSearch } from "@/lib/routing/friendly";
import { createSupabaseServerClient } from "@/lib/supabase/server";

type ClienteChange = {
	id: string;
	tipo_cliente?: string;
	categoria?: string;
	condicion_pago?: string;
	contacto_telefono?: string | null;
	activo?: boolean;
};

export const PATCH: APIRoute = async ({ request, cookies, locals }) => {
	if (!locals.user) {
		return Response.json({ error: "unauthorized" }, { status: 401 });
	}

	let body: { changes?: ClienteChange[] };
	try {
		body = (await request.json()) as { changes?: ClienteChange[] };
	} catch {
		return Response.json({ error: "invalid_body" }, { status: 400 });
	}

	const changes = body.changes ?? [];
	if (changes.length === 0) {
		return Response.json({ saved: [], failed: [] });
	}

	const supabase = createSupabaseServerClient(request, cookies);
	const saved: string[] = [];
	const failed: { id: string; error: string }[] = [];

	for (const change of changes) {
		if (!change.id) {
			failed.push({ id: "", error: "missing_id" });
			continue;
		}

		const patch: Record<string, unknown> = {};
		if (change.tipo_cliente !== undefined) {
			if (!TIPOS_CLIENTE.includes(change.tipo_cliente as (typeof TIPOS_CLIENTE)[number])) {
				failed.push({ id: change.id, error: "tipo_cliente_invalid" });
				continue;
			}
			patch.tipo_cliente = change.tipo_cliente;
		}
		if (change.categoria !== undefined) {
			if (!CATEGORIAS_CLIENTE.includes(change.categoria as (typeof CATEGORIAS_CLIENTE)[number])) {
				failed.push({ id: change.id, error: "categoria_invalid" });
				continue;
			}
			patch.categoria = change.categoria;
		}
		if (change.condicion_pago !== undefined) {
			if (
				!CONDICIONES_PAGO.includes(change.condicion_pago as (typeof CONDICIONES_PAGO)[number])
			) {
				failed.push({ id: change.id, error: "condicion_pago_invalid" });
				continue;
			}
			patch.condicion_pago = change.condicion_pago;
		}
		if (change.contacto_telefono !== undefined) {
			patch.contacto_telefono = change.contacto_telefono?.trim() || null;
		}
		if (change.activo !== undefined) {
			patch.activo = Boolean(change.activo);
		}

		if (Object.keys(patch).length === 0) {
			failed.push({ id: change.id, error: "empty_change" });
			continue;
		}

		const { error } = await supabase.from("clientes").update(patch).eq("id", change.id);

		if (error) {
			console.error("[clientes.batch]", change.id, error.message);
			failed.push({ id: change.id, error: "save_failed" });
		} else {
			saved.push(change.id);
		}
	}

	return Response.json({ saved, failed });
};

export const POST: APIRoute = async ({ request, cookies, redirect, locals }) => {
	if (!locals.user) {
		if ((request.headers.get("content-type") ?? "").includes("application/json")) {
			return Response.json({ error: "unauthorized" }, { status: 401 });
		}
		return redirect("/login");
	}

	const contentType = request.headers.get("content-type") ?? "";
	const supabase = createSupabaseServerClient(request, cookies);

	if (contentType.includes("application/json")) {
		let body: Record<string, unknown>;
		try {
			body = (await request.json()) as Record<string, unknown>;
		} catch {
			return Response.json({ error: "invalid_body" }, { status: 400 });
		}

		const { cliente, error } = await createCliente(supabase, {
			razon_social: String(body.razon_social ?? ""),
			tipo_cliente: body.tipo_cliente != null ? String(body.tipo_cliente) : undefined,
			categoria: body.categoria != null ? String(body.categoria) : undefined,
			condicion_pago:
				body.condicion_pago != null ? String(body.condicion_pago) : undefined,
			condicion_iva: body.condicion_iva != null ? String(body.condicion_iva) : undefined,
			cuit_dni: body.cuit_dni != null ? String(body.cuit_dni) : null,
			direccion: body.direccion != null ? String(body.direccion) : null,
			localidad: body.localidad != null ? String(body.localidad) : null,
			contacto_nombre: body.contacto_nombre != null ? String(body.contacto_nombre) : null,
			contacto_telefono: body.contacto_telefono != null ? String(body.contacto_telefono) : null,
			contacto_email: body.contacto_email != null ? String(body.contacto_email) : null,
		});

		if (error || !cliente) {
			return Response.json({ error: error ?? "save" }, { status: error === "save" ? 500 : 400 });
		}

		return Response.json({ cliente });
	}

	const form = await request.formData();
	const { cliente, error } = await createCliente(supabase, {
		razon_social: form.get("razon_social")?.toString() ?? "",
		tipo_cliente: form.get("tipo_cliente")?.toString(),
		categoria: form.get("categoria")?.toString(),
		condicion_pago: form.get("condicion_pago")?.toString(),
		condicion_iva: form.get("condicion_iva")?.toString(),
		cuit_dni: form.get("cuit_dni")?.toString() || null,
		direccion: form.get("direccion")?.toString() || null,
		localidad: form.get("localidad")?.toString() || null,
		contacto_nombre: form.get("contacto_nombre")?.toString() || null,
		contacto_telefono: form.get("contacto_telefono")?.toString() || null,
		contacto_email: form.get("contacto_email")?.toString() || null,
	});

	if (error === "missing") return redirect("/clientes/nuevo?error=missing");
	if (error === "tipo") return redirect("/clientes/nuevo?error=tipo");
	if (error === "categoria") return redirect("/clientes/nuevo?error=categoria");
	if (error === "condicion_pago") return redirect("/clientes/nuevo?error=condicion_pago");
	if (error === "condicion_iva") return redirect("/clientes/nuevo?error=condicion_iva");
	if (error || !cliente) return redirect("/clientes/nuevo?error=save");

	return redirect(
		withSearch(clienteFriendlyPath(cliente.razon_social, cliente.id), { ok: "1" }),
	);
};
