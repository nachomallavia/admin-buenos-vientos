import type { APIRoute } from "astro";
import { createDireccionEntrega } from "@/lib/clientes/direcciones-crud";
import { fetchDireccionesCliente } from "@/lib/clientes/direcciones";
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
	const { direcciones, error } = await fetchDireccionesCliente(supabase, id);

	if (error) {
		return Response.json({ error }, { status: 500 });
	}

	return Response.json({ direcciones });
};

export const POST: APIRoute = async ({ params, request, cookies, locals }) => {
	if (!locals.user) {
		return Response.json({ error: "unauthorized" }, { status: 401 });
	}

	const clienteId = params.id;
	if (!clienteId) {
		return Response.json({ error: "missing_id" }, { status: 400 });
	}

	let body: Record<string, unknown>;
	try {
		body = (await request.json()) as Record<string, unknown>;
	} catch {
		return Response.json({ error: "invalid_body" }, { status: 400 });
	}

	const supabase = createSupabaseServerClient(request, cookies);
	const { direccion, error } = await createDireccionEntrega(supabase, clienteId, {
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
