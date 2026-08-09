import type { SupabaseClient } from "@supabase/supabase-js";
import { DIRECCION_PRINCIPAL_ID, formatDireccion } from "@/lib/clientes/direcciones";

export type DireccionEntregaInput = {
	alias?: string | null;
	direccion: string;
	localidad?: string | null;
	predeterminada?: boolean;
};

export type DireccionEntregaDetail = {
	id: string;
	alias: string | null;
	direccion: string;
	localidad: string | null;
	predeterminada: boolean;
	is_principal: boolean;
	formatted: string;
};

export async function clearPredeterminada(
	supabase: SupabaseClient,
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

function toDetail(
	row: {
		id: string;
		alias: string | null;
		direccion: string;
		localidad: string | null;
		predeterminada: boolean;
	},
	isPrincipal: boolean,
): DireccionEntregaDetail {
	return {
		id: row.id,
		alias: row.alias,
		direccion: row.direccion,
		localidad: row.localidad,
		predeterminada: row.predeterminada,
		is_principal: isPrincipal,
		formatted: formatDireccion(row.direccion, row.localidad),
	};
}

export async function fetchDireccionDetail(
	supabase: SupabaseClient,
	clienteId: string,
	direccionId: string,
): Promise<{ direccion: DireccionEntregaDetail | null; error: string | null }> {
	if (direccionId === DIRECCION_PRINCIPAL_ID) {
		const { data, error } = await supabase
			.from("clientes")
			.select("direccion, localidad")
			.eq("id", clienteId)
			.single();

		if (error || !data?.direccion?.trim()) {
			return { direccion: null, error: "not_found" };
		}

		const { data: extras } = await supabase
			.from("direcciones_entrega")
			.select("predeterminada")
			.eq("cliente_id", clienteId)
			.eq("predeterminada", true)
			.limit(1);

		return {
			direccion: toDetail(
				{
					id: DIRECCION_PRINCIPAL_ID,
					alias: "Principal",
					direccion: data.direccion.trim(),
					localidad: data.localidad?.trim() || null,
					predeterminada: !(extras ?? []).length,
				},
				true,
			),
			error: null,
		};
	}

	const { data, error } = await supabase
		.from("direcciones_entrega")
		.select("id, alias, direccion, localidad, predeterminada")
		.eq("id", direccionId)
		.eq("cliente_id", clienteId)
		.single();

	if (error || !data) {
		return { direccion: null, error: "not_found" };
	}

	return {
		direccion: toDetail(
			{
				id: data.id,
				alias: data.alias?.trim() || null,
				direccion: data.direccion.trim(),
				localidad: data.localidad?.trim() || null,
				predeterminada: Boolean(data.predeterminada),
			},
			false,
		),
		error: null,
	};
}

export async function createDireccionEntrega(
	supabase: SupabaseClient,
	clienteId: string,
	input: DireccionEntregaInput,
): Promise<{ direccion: DireccionEntregaDetail | null; error: string | null }> {
	const direccion = input.direccion?.trim();
	if (!direccion) return { direccion: null, error: "missing" };

	const predeterminada = Boolean(input.predeterminada);
	if (predeterminada) {
		await clearPredeterminada(supabase, clienteId);
	}

	const { data, error } = await supabase
		.from("direcciones_entrega")
		.insert({
			cliente_id: clienteId,
			alias: input.alias?.trim() || null,
			direccion,
			localidad: input.localidad?.trim() || null,
			predeterminada,
		})
		.select("id, alias, direccion, localidad, predeterminada")
		.single();

	if (error || !data) {
		console.error("[direcciones.create]", error?.message);
		return { direccion: null, error: "save" };
	}

	return {
		direccion: toDetail(
			{
				id: data.id,
				alias: data.alias?.trim() || null,
				direccion: data.direccion.trim(),
				localidad: data.localidad?.trim() || null,
				predeterminada: Boolean(data.predeterminada),
			},
			false,
		),
		error: null,
	};
}

export async function updateDireccionEntrega(
	supabase: SupabaseClient,
	clienteId: string,
	direccionId: string,
	input: DireccionEntregaInput,
): Promise<{ direccion: DireccionEntregaDetail | null; error: string | null }> {
	const direccion = input.direccion?.trim();
	if (!direccion) return { direccion: null, error: "missing" };

	if (direccionId === DIRECCION_PRINCIPAL_ID) {
		const { data, error } = await supabase
			.from("clientes")
			.update({
				direccion,
				localidad: input.localidad?.trim() || null,
			})
			.eq("id", clienteId)
			.select("direccion, localidad")
			.single();

		if (error || !data) {
			console.error("[direcciones.updatePrincipal]", error?.message);
			return { direccion: null, error: "save" };
		}

		const { data: extras } = await supabase
			.from("direcciones_entrega")
			.select("predeterminada")
			.eq("cliente_id", clienteId)
			.eq("predeterminada", true)
			.limit(1);

		return {
			direccion: toDetail(
				{
					id: DIRECCION_PRINCIPAL_ID,
					alias: "Principal",
					direccion: data.direccion?.trim() ?? direccion,
					localidad: data.localidad?.trim() || null,
					predeterminada: !(extras ?? []).length,
				},
				true,
			),
			error: null,
		};
	}

	const predeterminada = Boolean(input.predeterminada);
	if (predeterminada) {
		await clearPredeterminada(supabase, clienteId, direccionId);
	}

	const { data, error } = await supabase
		.from("direcciones_entrega")
		.update({
			alias: input.alias?.trim() || null,
			direccion,
			localidad: input.localidad?.trim() || null,
			predeterminada,
		})
		.eq("id", direccionId)
		.eq("cliente_id", clienteId)
		.select("id, alias, direccion, localidad, predeterminada")
		.single();

	if (error || !data) {
		console.error("[direcciones.update]", error?.message);
		return { direccion: null, error: "save" };
	}

	return {
		direccion: toDetail(
			{
				id: data.id,
				alias: data.alias?.trim() || null,
				direccion: data.direccion.trim(),
				localidad: data.localidad?.trim() || null,
				predeterminada: Boolean(data.predeterminada),
			},
			false,
		),
		error: null,
	};
}
