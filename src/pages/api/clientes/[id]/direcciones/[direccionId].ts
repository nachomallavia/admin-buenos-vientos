import type { APIRoute } from "astro";
import {
	fetchDireccionDetail,
	updateDireccionEntrega,
} from "@/lib/clientes/direcciones-crud";
import { createSupabaseServerClient } from "@/lib/supabase/server";

export const GET: APIRoute = async ({ params, request, cookies, locals }) => {
	if (!locals.user) {
		return Response.json({ error: "unauthorized" }, { status: 401 });
	}

	const clienteId = params.id;
	const direccionId = params.direccionId;
	if (!clienteId || !direccionId) {
		return Response.json({ error: "missing_id" }, { status: 400 });
	}

	const supabase = createSupabaseServerClient(request, cookies);
	const { direccion, error } = await fetchDireccionDetail(supabase, clienteId, direccionId);

	if (error || !direccion) {
		return Response.json({ error: "not_found" }, { status: 404 });
	}

	return Response.json({ direccion });
};

export const PATCH: APIRoute = async ({ params, request, cookies, locals }) => {
	if (!locals.user) {
		return Response.json({ error: "unauthorized" }, { status: 401 });
	}

	const clienteId = params.id;
	const direccionId = params.direccionId;
	if (!clienteId || !direccionId) {
		return Response.json({ error: "missing_id" }, { status: 400 });
	}

	let body: Record<string, unknown>;
	try {
		body = (await request.json()) as Record<string, unknown>;
	} catch {
		return Response.json({ error: "invalid_body" }, { status: 400 });
	}

	const supabase = createSupabaseServerClient(request, cookies);
	const { direccion, error } = await updateDireccionEntrega(supabase, clienteId, direccionId, {
		alias: body.alias != null ? String(body.alias) : null,
		direccion: String(body.direccion ?? ""),
		localidad: body.localidad != null ? String(body.localidad) : null,
		predeterminada: body.predeterminada === true,
	});

	if (error || !direccion) {
		return Response.json({ error: error ?? "save" }, { status: error === "save" ? 500 : 400 });
	}

	return Response.json({ direccion });
};
