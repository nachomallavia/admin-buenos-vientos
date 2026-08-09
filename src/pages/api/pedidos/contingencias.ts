import type { APIRoute } from "astro";
import { tienePermisoCompleto } from "@/lib/auth/perfil";
import {
	ESTADOS_CONTINGENCIA,
	TIPOS_CONTINGENCIA,
} from "@/lib/domain/pedidos";
import { pedidoFriendlyPath, withSearch } from "@/lib/routing/friendly";
import { createSupabaseServerClient } from "@/lib/supabase/server";

export const POST: APIRoute = async ({ request, cookies, redirect, locals }) => {
	if (!locals.user) {
		return redirect("/login");
	}
	if (!tienePermisoCompleto(locals.perfil, "pedidos")) {
		return redirect("/sin-acceso");
	}

	const form = await request.formData();
	const action = form.get("action")?.toString() ?? "crear";
	const pedidoId = form.get("pedido_id")?.toString();
	const redirectHint = form.get("redirect")?.toString();

	if (!pedidoId) return redirect("/pedidos?error=contingencia");

	const supabase = createSupabaseServerClient(request, cookies);
	const { data: pedidoRow } = await supabase
		.from("pedidos")
		.select("numero")
		.eq("id", pedidoId)
		.maybeSingle();
	const defaultRedirect = pedidoRow?.numero != null
		? pedidoFriendlyPath(pedidoRow.numero)
		: `/pedidos/${pedidoId}`;
	const redirectTo =
		redirectHint && redirectHint.startsWith("/") ? redirectHint : defaultRedirect;

	const redirectWith = (extra?: Record<string, string>) =>
		extra ? redirect(withSearch(redirectTo, extra)) : redirect(redirectTo);

	if (action === "eliminar") {
		const id = form.get("id")?.toString();
		if (!id) return redirectWith({ error: "contingencia" });

		const { error } = await supabase
			.from("contingencias")
			.delete()
			.eq("id", id)
			.eq("pedido_id", pedidoId);

		if (error) {
			console.error("[contingencias.delete]", error.message);
			return redirectWith({ error: "contingencia_save" });
		}
		return redirectWith();
	}

	if (action === "actualizar") {
		const id = form.get("id")?.toString();
		const tipo = form.get("tipo")?.toString();
		const estado = form.get("estado")?.toString();
		const descripcion = form.get("descripcion")?.toString()?.trim() || null;

		if (!id || !tipo || !estado) return redirectWith({ error: "contingencia" });
		if (!TIPOS_CONTINGENCIA.includes(tipo as (typeof TIPOS_CONTINGENCIA)[number])) {
			return redirectWith({ error: "contingencia" });
		}
		if (!ESTADOS_CONTINGENCIA.includes(estado as (typeof ESTADOS_CONTINGENCIA)[number])) {
			return redirectWith({ error: "contingencia" });
		}

		const patch: Record<string, unknown> = {
			tipo,
			estado,
			descripcion,
		};

		if (estado === "resuelta") {
			patch.resuelto_por = locals.user.id;
			patch.resuelto_at = new Date().toISOString();
		} else {
			patch.resuelto_por = null;
			patch.resuelto_at = null;
		}

		const { error } = await supabase
			.from("contingencias")
			.update(patch)
			.eq("id", id)
			.eq("pedido_id", pedidoId);

		if (error) {
			console.error("[contingencias.update]", error.message);
			return redirectWith({ error: "contingencia_save" });
		}
		return redirectWith();
	}

	if (action === "resolver") {
		const id = form.get("id")?.toString();
		if (!id) return redirectWith({ error: "contingencia" });

		const { error } = await supabase
			.from("contingencias")
			.update({
				estado: "resuelta",
				resuelto_por: locals.user.id,
				resuelto_at: new Date().toISOString(),
			})
			.eq("id", id)
			.eq("pedido_id", pedidoId);

		if (error) {
			console.error("[contingencias.resolve]", error.message);
			return redirectWith({ error: "contingencia_save" });
		}
		return redirectWith();
	}

	const tipo = form.get("tipo")?.toString();
	const descripcion = form.get("descripcion")?.toString()?.trim() || null;

	if (!tipo || !TIPOS_CONTINGENCIA.includes(tipo as (typeof TIPOS_CONTINGENCIA)[number])) {
		return redirectWith({ error: "contingencia" });
	}

	const { error } = await supabase.from("contingencias").insert({
		pedido_id: pedidoId,
		tipo,
		descripcion,
		estado: "abierta",
		reportado_por: locals.user.id,
	});

	if (error) {
		console.error("[contingencias.create]", error.message);
		return redirectWith({ error: "contingencia_save" });
	}

	return redirectWith();
};
