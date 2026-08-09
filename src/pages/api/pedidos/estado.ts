import type { APIRoute } from "astro";
import { ESTADOS_PEDIDO } from "@/lib/domain/pedidos";
import { createSupabaseServerClient } from "@/lib/supabase/server";
import { tienePermisoCompleto } from "@/lib/auth/perfil";

export const POST: APIRoute = async ({ request, cookies, redirect, locals }) => {
	if (!locals.user) {
		return redirect("/login");
	}
	if (!tienePermisoCompleto(locals.perfil, "pedidos")) {
		return redirect("/sin-acceso");
	}

	const form = await request.formData();
	const id = form.get("id")?.toString();
	const estado = form.get("estado")?.toString();
	const redirectTo = form.get("redirect")?.toString() || "/pedidos";

	if (!id || !estado || !ESTADOS_PEDIDO.includes(estado as (typeof ESTADOS_PEDIDO)[number])) {
		return redirect(`${redirectTo}?error=estado`);
	}

	const supabase = createSupabaseServerClient(request, cookies);
	const { error } = await supabase
		.from("pedidos")
		.update({ estado, updated_at: new Date().toISOString() })
		.eq("id", id);

	if (error) {
		console.error("[pedidos.estado]", error.message);
		return redirect(`${redirectTo}?error=estado_save`);
	}

	return redirect(redirectTo.startsWith("/") ? redirectTo : "/pedidos");
};
