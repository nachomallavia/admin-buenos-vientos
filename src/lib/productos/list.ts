import type { SupabaseClient } from "@supabase/supabase-js";
import type { SortState } from "@/stores/create-list-store";

export type ProductoListFilters = {
	q?: string;
	/** Exact product id when picking from the search combobox. */
	selectedId?: string;
	categoria?: string;
	soloActivos?: boolean;
};

export type ProductoListRow = {
	id: string;
	codigo: string;
	nombre: string;
	categoria: string;
	origen: string;
	activo: boolean;
	presentaciones_count: number;
};

type RawProducto = {
	id: string;
	codigo: string;
	nombre: string;
	categoria: string;
	origen: string;
	activo: boolean;
	presentaciones: { count: number } | { count: number }[] | null;
};

function unwrapCount(value: RawProducto["presentaciones"]): number {
	if (!value) return 0;
	if (Array.isArray(value)) return value[0]?.count ?? 0;
	return value.count ?? 0;
}

export function normalizeProductoRow(row: RawProducto): ProductoListRow {
	return {
		id: row.id,
		codigo: row.codigo,
		nombre: row.nombre,
		categoria: row.categoria,
		origen: row.origen,
		activo: row.activo,
		presentaciones_count: unwrapCount(row.presentaciones),
	};
}

export async function fetchAllProductos(
	supabase: SupabaseClient,
): Promise<{ rows: ProductoListRow[]; error: string | null }> {
	const { data, error } = await supabase
		.from("productos")
		.select("id, codigo, nombre, categoria, origen, activo, presentaciones(count)")
		.order("codigo");

	if (error) {
		console.error("[productos.fetchAll]", error.message);
		return { rows: [], error: error.message };
	}

	return {
		rows: ((data ?? []) as RawProducto[]).map(normalizeProductoRow),
		error: null,
	};
}

/** True if `q` matches nombre, código, or either concatenation order. */
export function productoMatchesQuery(row: Pick<ProductoListRow, "nombre" | "codigo">, q: string) {
	const query = q.toLowerCase().trim();
	if (!query) return true;
	const nombre = row.nombre.toLowerCase();
	const codigo = row.codigo.toLowerCase();
	return (
		nombre.includes(query) ||
		codigo.includes(query) ||
		`${nombre} ${codigo}`.includes(query) ||
		`${codigo} ${nombre}`.includes(query)
	);
}

export function filterProductos(
	rows: ProductoListRow[],
	filters: ProductoListFilters,
): ProductoListRow[] {
	const q = filters.q?.toLowerCase().trim();
	return rows.filter((row) => {
		// Exact combobox pick wins over discrete filters.
		if (filters.selectedId) return row.id === filters.selectedId;
		if (filters.soloActivos !== false && !row.activo) return false;
		if (filters.categoria && row.categoria !== filters.categoria) return false;
		if (q && !productoMatchesQuery(row, q)) return false;
		return true;
	});
}

function compareStr(a: string | number | boolean, b: string | number | boolean, dir: "asc" | "desc") {
	const cmp = String(a).localeCompare(String(b), "es");
	return dir === "asc" ? cmp : -cmp;
}

export function sortProductos(rows: ProductoListRow[], sort: SortState): ProductoListRow[] {
	const sorted = [...rows];
	sorted.sort((a, b) => {
		switch (sort.key) {
			case "codigo":
				return compareStr(a.codigo, b.codigo, sort.dir);
			case "nombre":
				return compareStr(a.nombre, b.nombre, sort.dir);
			case "categoria":
				return compareStr(a.categoria, b.categoria, sort.dir);
			case "origen":
				return compareStr(a.origen, b.origen, sort.dir);
			case "presentaciones_count":
				return compareStr(a.presentaciones_count, b.presentaciones_count, sort.dir);
			case "activo":
				return compareStr(a.activo ? 1 : 0, b.activo ? 1 : 0, sort.dir);
			default:
				return 0;
		}
	});
	return sorted;
}

export const defaultProductoFilters: ProductoListFilters = { soloActivos: true };
export const defaultProductoSort: SortState = { key: "codigo", dir: "asc" };
