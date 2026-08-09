import type { APIRoute } from "astro";
import { tienePermisoCompleto } from "@/lib/auth/perfil";
import { ESTADOS_PEDIDO } from "@/lib/domain/pedidos";
import { createSupabaseServerClient } from "@/lib/supabase/server";

type PedidoChange = {
	id: string;
	estado?: string;
	vendedor_id?: string | null;
	fecha_entrega_estimada?: string | null;
};

export const PATCH: APIRoute = async ({ request, cookies, locals }) => {
	if (!locals.user) {
		return Response.json({ error: "unauthorized" }, { status: 401 });
	}
	if (!tienePermisoCompleto(locals.perfil, "pedidos")) {
		return Response.json({ error: "forbidden" }, { status: 403 });
	}

	let body: { changes?: PedidoChange[] };
	try {
		body = (await request.json()) as { changes?: PedidoChange[] };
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

		if (change.estado !== undefined) {
			if (!ESTADOS_PEDIDO.includes(change.estado as (typeof ESTADOS_PEDIDO)[number])) {
				failed.push({ id: change.id, error: "estado_invalid" });
				continue;
			}
			patch.estado = change.estado;
		}

		if (change.vendedor_id !== undefined) {
			patch.vendedor_id = change.vendedor_id || null;
		}

		if (change.fecha_entrega_estimada !== undefined) {
			patch.fecha_entrega_estimada = change.fecha_entrega_estimada?.trim() || null;
		}

		if (Object.keys(patch).length === 0) {
			failed.push({ id: change.id, error: "empty_change" });
			continue;
		}

		patch.updated_at = new Date().toISOString();

		const { error } = await supabase.from("pedidos").update(patch).eq("id", change.id);

		if (error) {
			console.error("[pedidos.batch]", change.id, error.message);
			failed.push({ id: change.id, error: "save_failed" });
		} else {
			saved.push(change.id);
		}
	}

	return Response.json({ saved, failed });
};
