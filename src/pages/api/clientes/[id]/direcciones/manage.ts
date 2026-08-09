import type { APIRoute } from "astro";
import { clienteFriendlyPath, withSearch } from "@/lib/routing/friendly";
import { createSupabaseServerClient } from "@/lib/supabase/server";

async function clearPredeterminada(
	supabase: ReturnType<typeof createSupabaseServerClient>,
	clienteId: string,
	exceptId?: string,
) {
	let query = supabase
		.from("direcciones_entrega")
		.update({ predeterminada: false })
		.eq("cliente_id", clienteId);
	if (exceptId) query = query.neq("id", exceptId);
	await query;
}

async function clienteDetailPath(
	supabase: ReturnType<typeof createSupabaseServerClient>,
	clienteId: string,
	extra: Record<string, string>,
) {
	const { data } = await supabase
		.from("clientes")
		.select("razon_social")
		.eq("id", clienteId)
		.maybeSingle();
	return withSearch(
		clienteFriendlyPath(data?.razon_social ?? "cliente", clienteId),
		extra,
		"direcciones",
	);
}

export const POST: APIRoute = async ({ params, request, cookies, redirect }) => {
	const clienteId = params.id;
	if (!clienteId) return new Response("Missing id", { status: 400 });

	const form = await request.formData();
	const action = form.get("action")?.toString() ?? "create";
	const supabase = createSupabaseServerClient(request, cookies);

	if (action === "delete") {
		const direccionId = form.get("direccion_id")?.toString();
		if (!direccionId) {
			return redirect(await clienteDetailPath(supabase, clienteId, { error: "missing" }));
		}

		const { error } = await supabase
			.from("direcciones_entrega")
			.delete()
			.eq("id", direccionId)
			.eq("cliente_id", clienteId);

		if (error) {
			console.error("[direcciones.delete]", error.message);
			return redirect(await clienteDetailPath(supabase, clienteId, { error: "save" }));
		}
		return redirect(await clienteDetailPath(supabase, clienteId, { ok: "1" }));
	}

	if (action === "update") {
		const direccionId = form.get("direccion_id")?.toString();
		const alias = form.get("alias")?.toString()?.trim() || null;
		const direccion = form.get("direccion")?.toString()?.trim();
		const localidad = form.get("localidad")?.toString()?.trim() || null;
		const predeterminada = form.get("predeterminada") === "on";

		if (!direccionId || !direccion) {
			return redirect(await clienteDetailPath(supabase, clienteId, { error: "missing" }));
		}

		if (predeterminada) {
			await clearPredeterminada(supabase, clienteId, direccionId);
		}

		const { error } = await supabase
			.from("direcciones_entrega")
			.update({ alias, direccion, localidad, predeterminada })
			.eq("id", direccionId)
			.eq("cliente_id", clienteId);

		if (error) {
			console.error("[direcciones.update]", error.message);
			return redirect(await clienteDetailPath(supabase, clienteId, { error: "save" }));
		}
		return redirect(await clienteDetailPath(supabase, clienteId, { ok: "1" }));
	}

	// create
	const alias = form.get("alias")?.toString()?.trim() || null;
	const direccion = form.get("direccion")?.toString()?.trim();
	const localidad = form.get("localidad")?.toString()?.trim() || null;
	const predeterminada = form.get("predeterminada") === "on";

	if (!direccion) {
		return redirect(await clienteDetailPath(supabase, clienteId, { error: "missing" }));
	}

	if (predeterminada) {
		await clearPredeterminada(supabase, clienteId);
	}

	const { error } = await supabase.from("direcciones_entrega").insert({
		cliente_id: clienteId,
		alias,
		direccion,
		localidad,
		predeterminada,
	});

	if (error) {
		console.error("[direcciones.create]", error.message);
		return redirect(await clienteDetailPath(supabase, clienteId, { error: "save" }));
	}

	return redirect(await clienteDetailPath(supabase, clienteId, { ok: "1" }));
};
