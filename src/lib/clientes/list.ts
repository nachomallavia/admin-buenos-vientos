import type { SupabaseClient } from "@supabase/supabase-js";
import type { SortState } from "@/stores/create-list-store";

export type ClienteListFilters = {
	q?: string;
	tipo_cliente?: string;
	categoria?: string;
	soloActivos?: boolean;
};

export type ClienteListRow = {
	id: string;
	razon_social: string;
	cuit_dni: string | null;
	tipo_cliente: string;
	categoria: string;
	condicion_pago: string;
	contacto_telefono: string | null;
	localidad: string | null;
	activo: boolean;
};

export async function fetchAllClientes(
	supabase: SupabaseClient,
): Promise<{ rows: ClienteListRow[]; error: string | null }> {
	const { data, error } = await supabase
		.from("clientes")
		.select(
			"id, razon_social, cuit_dni, tipo_cliente, categoria, condicion_pago, contacto_telefono, localidad, activo",
		)
		.order("razon_social");

	if (error) {
		console.error("[clientes.fetchAll]", error.message);
		return { rows: [], error: error.message };
	}

	return { rows: (data ?? []) as ClienteListRow[], error: null };
}

export function filterClientes(rows: ClienteListRow[], filters: ClienteListFilters): ClienteListRow[] {
	const q = filters.q?.toLowerCase().trim();
	return rows.filter((row) => {
		if (filters.soloActivos !== false && !row.activo) return false;
		if (filters.tipo_cliente && row.tipo_cliente !== filters.tipo_cliente) return false;
		if (filters.categoria && row.categoria !== filters.categoria) return false;
		if (q) {
			const hay = `${row.razon_social} ${row.cuit_dni ?? ""}`.toLowerCase();
			if (!hay.includes(q)) return false;
		}
		return true;
	});
}

function compareNullable(a: string | null, b: string | null, dir: "asc" | "desc") {
	const cmp = (a ?? "").localeCompare(b ?? "", "es");
	return dir === "asc" ? cmp : -cmp;
}

export function sortClientes(rows: ClienteListRow[], sort: SortState): ClienteListRow[] {
	const sorted = [...rows];
	sorted.sort((a, b) => {
		switch (sort.key) {
			case "razon_social":
				return compareNullable(a.razon_social, b.razon_social, sort.dir);
			case "cuit_dni":
				return compareNullable(a.cuit_dni, b.cuit_dni, sort.dir);
			case "tipo_cliente":
				return compareNullable(a.tipo_cliente, b.tipo_cliente, sort.dir);
			case "categoria":
				return compareNullable(a.categoria, b.categoria, sort.dir);
			case "localidad":
				return compareNullable(a.localidad, b.localidad, sort.dir);
			case "activo":
				return compareNullable(a.activo ? "1" : "0", b.activo ? "1" : "0", sort.dir);
			default:
				return 0;
		}
	});
	return sorted;
}

export const defaultClienteFilters: ClienteListFilters = { soloActivos: true };
export const defaultClienteSort: SortState = { key: "razon_social", dir: "asc" };
