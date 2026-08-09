import type { APIRoute } from "astro";
import { tienePermisoCompleto } from "@/lib/auth/perfil";
import { updatePedido, type UpdatePedidoInput } from "@/lib/pedidos/update";
import { createSupabaseServerClient } from "@/lib/supabase/server";

export const PATCH: APIRoute = async ({ params, request, cookies, locals }) => {
	if (!locals.user) {
		return Response.json({ error: "unauthorized" }, { status: 401 });
	}
	if (!tienePermisoCompleto(locals.perfil, "pedidos")) {
		return Response.json({ error: "forbidden" }, { status: 403 });
	}

	const id = params.id;
	if (!id) {
		return Response.json({ error: "missing_id" }, { status: 400 });
	}

	let body: UpdatePedidoInput;
	try {
		body = (await request.json()) as UpdatePedidoInput;
	} catch {
		return Response.json({ error: "invalid_body" }, { status: 400 });
	}

	const supabase = createSupabaseServerClient(request, cookies);
	const result = await updatePedido(supabase, id, body, locals.user.id);

	if (!result.ok) {
		return Response.json({ error: result.error }, { status: result.status });
	}

	return Response.json(result);
};
