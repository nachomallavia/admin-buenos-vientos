import type { SupabaseClient } from "@supabase/supabase-js";
import type { SortState } from "@/stores/create-list-store";

export type PedidoListFilters = {
	estado?: string;
	tipo_venta?: string;
	desde?: string;
	hasta?: string;
	/** Exact cliente id when picking from the search combobox. */
	clienteId?: string;
	/** Free-text match against cliente nombre while typing in the combobox. */
	clienteQ?: string;
};

export type PedidoListRow = {
	id: string;
	numero: number;
	estado: string;
	tipo_venta: string;
	total: number | null;
	tiene_contingencias_activas: boolean | null;
	created_at: string;
	fecha_entrega_estimada: string | null;
	cliente_id: string | null;
	cliente_nombre: string | null;
	vendedor_id: string | null;
	vendedor_nombre: string | null;
};

export type PedidoClienteOption = {
	id: string;
	razon_social: string;
};

export type PedidoSortKey =
	| "numero"
	| "created_at"
	| "cliente_nombre"
	| "tipo_venta"
	| "estado"
	| "vendedor_nombre"
	| "fecha_entrega_estimada"
	| "total";

type RawPedido = {
	id: string;
	numero: number;
	estado: string;
	tipo_venta: string;
	total: number | null;
	tiene_contingencias_activas: boolean | null;
	created_at: string;
	fecha_entrega_estimada: string | null;
	cliente_id: string | null;
	clientes: { razon_social: string } | { razon_social: string }[] | null;
	vendedor_id: string | null;
	vendedores: { nombre: string } | { nombre: string }[] | null;
};

function unwrapOne<T>(value: T | T[] | null | undefined): T | null {
	if (!value) return null;
	return Array.isArray(value) ? (value[0] ?? null) : value;
}

export function normalizePedidoRow(row: RawPedido): PedidoListRow {
	const cliente = unwrapOne(row.clientes);
	const vendedor = unwrapOne(row.vendedores);
	return {
		id: row.id,
		numero: row.numero,
		estado: row.estado,
		tipo_venta: row.tipo_venta,
		total: row.total,
		tiene_contingencias_activas: row.tiene_contingencias_activas,
		created_at: row.created_at,
		fecha_entrega_estimada: row.fecha_entrega_estimada,
		cliente_id: row.cliente_id,
		cliente_nombre: cliente?.razon_social ?? null,
		vendedor_id: row.vendedor_id,
		vendedor_nombre: vendedor?.nombre ?? null,
	};
}

export async function fetchAllPedidos(
	supabase: SupabaseClient,
): Promise<{ rows: PedidoListRow[]; error: string | null }> {
	const { data, error } = await supabase
		.from("pedidos")
		.select(
			`
			id,
			numero,
			estado,
			tipo_venta,
			total,
			tiene_contingencias_activas,
			created_at,
			fecha_entrega_estimada,
			cliente_id,
			vendedor_id,
			clientes ( razon_social ),
			vendedores ( nombre )
		`,
		)
		.order("created_at", { ascending: false })
		.limit(1000);

	if (error) {
		console.error("[pedidos.fetchAll]", error.message);
		return { rows: [], error: error.message };
	}

	return {
		rows: ((data ?? []) as RawPedido[]).map(normalizePedidoRow),
		error: null,
	};
}

/** @deprecated use fetchAllPedidos — kept for any remaining imports */
export const listPedidos = fetchAllPedidos;

export function uniquePedidoClientes(rows: PedidoListRow[]): PedidoClienteOption[] {
	const map = new Map<string, string>();
	for (const row of rows) {
		if (!row.cliente_id || !row.cliente_nombre) continue;
		if (!map.has(row.cliente_id)) map.set(row.cliente_id, row.cliente_nombre);
	}
	return [...map.entries()]
		.map(([id, razon_social]) => ({ id, razon_social }))
		.sort((a, b) => a.razon_social.localeCompare(b.razon_social, "es"));
}

export function filterPedidos(rows: PedidoListRow[], filters: PedidoListFilters): PedidoListRow[] {
	const clienteQ = filters.clienteQ?.toLowerCase().trim();
	return rows.filter((row) => {
		if (filters.clienteId && row.cliente_id !== filters.clienteId) return false;
		if (
			!filters.clienteId &&
			clienteQ &&
			!(row.cliente_nombre ?? "").toLowerCase().includes(clienteQ)
		) {
			return false;
		}
		if (filters.estado && row.estado !== filters.estado) return false;
		if (filters.tipo_venta && row.tipo_venta !== filters.tipo_venta) return false;
		if (filters.desde) {
			const desde = new Date(`${filters.desde}T00:00:00`);
			if (new Date(row.created_at) < desde) return false;
		}
		if (filters.hasta) {
			const hasta = new Date(`${filters.hasta}T23:59:59`);
			if (new Date(row.created_at) > hasta) return false;
		}
		return true;
	});
}

function compareNullable(a: string | number | null, b: string | number | null, dir: "asc" | "desc") {
	const av = a ?? "";
	const bv = b ?? "";
	const cmp =
		typeof av === "number" && typeof bv === "number"
			? av - bv
			: String(av).localeCompare(String(bv), "es");
	return dir === "asc" ? cmp : -cmp;
}

export function sortPedidos(rows: PedidoListRow[], sort: SortState): PedidoListRow[] {
	const sorted = [...rows];
	const key = sort.key as PedidoSortKey;
	sorted.sort((a, b) => {
		switch (key) {
			case "numero":
				return compareNullable(a.numero, b.numero, sort.dir);
			case "created_at":
				return compareNullable(a.created_at, b.created_at, sort.dir);
			case "cliente_nombre":
				return compareNullable(a.cliente_nombre, b.cliente_nombre, sort.dir);
			case "tipo_venta":
				return compareNullable(a.tipo_venta, b.tipo_venta, sort.dir);
			case "estado":
				return compareNullable(a.estado, b.estado, sort.dir);
			case "vendedor_nombre":
				return compareNullable(a.vendedor_nombre, b.vendedor_nombre, sort.dir);
			case "fecha_entrega_estimada":
				return compareNullable(a.fecha_entrega_estimada, b.fecha_entrega_estimada, sort.dir);
			case "total":
				return compareNullable(a.total, b.total, sort.dir);
			default:
				return 0;
		}
	});
	return sorted;
}

export const defaultPedidoFilters: PedidoListFilters = {};

export const defaultPedidoSort: SortState = { key: "created_at", dir: "desc" };
