import type { SupabaseClient } from "@supabase/supabase-js";

export const DIRECCION_PRINCIPAL_ID = "principal";
export const DIRECCION_LEGACY_ID = "__legacy__";

export type DireccionCliente = {
	id: string;
	alias: string | null;
	direccion: string;
	localidad: string | null;
	predeterminada: boolean;
	formatted: string;
};

export function formatDireccion(direccion: string, localidad: string | null | undefined): string {
	const dir = direccion.trim();
	const loc = localidad?.trim();
	if (!dir) return loc ?? "";
	if (!loc) return dir;
	return `${dir}, ${loc}`;
}

function labelForOption(d: Pick<DireccionCliente, "id" | "alias" | "direccion">): string {
	if (d.alias?.trim()) return d.alias.trim();
	if (d.id === DIRECCION_PRINCIPAL_ID) return "Principal";
	const short = d.direccion.trim();
	return short.length > 40 ? `${short.slice(0, 37)}…` : short;
}

export function optionLabel(d: DireccionCliente): string {
	return labelForOption(d);
}

export async function fetchDireccionesCliente(
	supabase: SupabaseClient,
	clienteId: string,
): Promise<{ direcciones: DireccionCliente[]; error: string | null }> {
	const [{ data: cliente, error: clienteError }, { data: extras, error: extrasError }] =
		await Promise.all([
			supabase
				.from("clientes")
				.select("direccion, localidad")
				.eq("id", clienteId)
				.single(),
			supabase
				.from("direcciones_entrega")
				.select("id, alias, direccion, localidad, predeterminada")
				.eq("cliente_id", clienteId)
				.order("predeterminada", { ascending: false })
				.order("alias"),
		]);

	if (clienteError) {
		return { direcciones: [], error: clienteError.message };
	}
	if (extrasError) {
		return { direcciones: [], error: extrasError.message };
	}

	const direcciones: DireccionCliente[] = [];

	if (cliente?.direccion?.trim()) {
		direcciones.push({
			id: DIRECCION_PRINCIPAL_ID,
			alias: "Principal",
			direccion: cliente.direccion.trim(),
			localidad: cliente.localidad?.trim() || null,
			predeterminada: !(extras ?? []).some((e) => e.predeterminada),
			formatted: formatDireccion(cliente.direccion, cliente.localidad),
		});
	}

	for (const extra of extras ?? []) {
		direcciones.push({
			id: extra.id,
			alias: extra.alias?.trim() || null,
			direccion: extra.direccion.trim(),
			localidad: extra.localidad?.trim() || null,
			predeterminada: Boolean(extra.predeterminada),
			formatted: formatDireccion(extra.direccion, extra.localidad),
		});
	}

	direcciones.sort((a, b) => {
		if (a.predeterminada !== b.predeterminada) return a.predeterminada ? -1 : 1;
		if (a.id === DIRECCION_PRINCIPAL_ID) return -1;
		if (b.id === DIRECCION_PRINCIPAL_ID) return 1;
		return (a.alias ?? a.direccion).localeCompare(b.alias ?? b.direccion, "es");
	});

	return { direcciones, error: null };
}

export function defaultDireccionId(direcciones: DireccionCliente[]): string | null {
	if (direcciones.length === 0) return null;
	const pred = direcciones.find((d) => d.predeterminada);
	return pred?.id ?? direcciones[0]?.id ?? null;
}

export function matchDireccionGuardada(
	formatted: string | null | undefined,
	options: DireccionCliente[],
): string | null {
	const saved = formatted?.trim();
	if (!saved) return defaultDireccionId(options);

	const exact = options.find((d) => d.formatted === saved);
	if (exact) return exact.id;

	const normalized = saved.toLowerCase();
	const fuzzy = options.find((d) => d.formatted.toLowerCase() === normalized);
	if (fuzzy) return fuzzy.id;

	return DIRECCION_LEGACY_ID;
}

export function direccionById(
	id: string,
	options: DireccionCliente[],
	legacyFormatted?: string | null,
): DireccionCliente | null {
	if (id === DIRECCION_LEGACY_ID && legacyFormatted?.trim()) {
		return {
			id: DIRECCION_LEGACY_ID,
			alias: "Dirección del pedido",
			direccion: legacyFormatted.trim(),
			localidad: null,
			predeterminada: false,
			formatted: legacyFormatted.trim(),
		};
	}
	return options.find((d) => d.id === id) ?? null;
}
