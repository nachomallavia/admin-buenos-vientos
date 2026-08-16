import type { SupabaseClient } from "@supabase/supabase-js";
import type { SortState } from "@/stores/create-list-store";

export type ClienteEstadoFilter = "activos" | "inactivos" | "todos";

export type ClienteListFilters = {
	q?: string;
	/** Exact cliente id when picking from the search combobox. */
	selectedId?: string;
	tipo_cliente?: string;
	categoria?: string;
	condicion_iva?: string;
	/** Default: activos. */
	estado?: ClienteEstadoFilter;
};

export function parseClienteEstadoFilter(param: string | null | undefined): ClienteEstadoFilter {
	if (param === "0") return "todos";
	if (param === "inactive") return "inactivos";
	return "activos";
}

export function clienteEstadoToUrlParam(estado: ClienteEstadoFilter | undefined): string | undefined {
	if (estado === "todos") return "0";
	if (estado === "inactivos") return "inactive";
	return undefined;
}

export type ClienteListRow = {
	id: string;
	razon_social: string;
	cuit_dni: string | null;
	tipo_cliente: string;
	categoria: string;
	condicion_iva: string;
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
			"id, razon_social, cuit_dni, tipo_cliente, categoria, condicion_iva, condicion_pago, contacto_telefono, localidad, activo",
		)
		.order("razon_social");

	if (error) {
		console.error("[clientes.fetchAll]", error.message);
		return { rows: [], error: error.message };
	}

	return { rows: (data ?? []) as ClienteListRow[], error: null };
}

export function clienteMatchesQuery(
	row: Pick<ClienteListRow, "razon_social" | "cuit_dni">,
	q: string,
) {
	const query = q.toLowerCase().trim();
	if (!query) return true;
	const razon = row.razon_social.toLowerCase();
	const cuit = (row.cuit_dni ?? "").toLowerCase();
	return (
		razon.includes(query) ||
		cuit.includes(query) ||
		`${razon} ${cuit}`.includes(query) ||
		`${cuit} ${razon}`.includes(query)
	);
}

export function filterClientes(rows: ClienteListRow[], filters: ClienteListFilters): ClienteListRow[] {
	const q = filters.q?.toLowerCase().trim();
	const estado = filters.estado ?? "activos";
	return rows.filter((row) => {
		// Exact combobox pick wins over discrete filters.
		if (filters.selectedId) return row.id === filters.selectedId;
		if (estado === "activos" && !row.activo) return false;
		if (estado === "inactivos" && row.activo) return false;
		if (filters.tipo_cliente && row.tipo_cliente !== filters.tipo_cliente) return false;
		if (filters.categoria && row.categoria !== filters.categoria) return false;
		if (filters.condicion_iva && row.condicion_iva !== filters.condicion_iva) return false;
		if (q && !clienteMatchesQuery(row, q)) return false;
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

export const defaultClienteFilters: ClienteListFilters = { estado: "activos" };
export const defaultClienteSort: SortState = { key: "razon_social", dir: "asc" };
