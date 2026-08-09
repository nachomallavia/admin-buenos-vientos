import {
	defaultProductoFilters,
	defaultProductoSort,
	filterProductos,
	sortProductos,
	type ProductoListFilters,
	type ProductoListRow,
} from "@/lib/productos/list";
import { createListStore } from "@/stores/create-list-store";

export type ProductosListMeta = {
	canEdit: boolean;
};

export const productosStore = createListStore<
	ProductoListRow,
	ProductoListFilters,
	ProductosListMeta
>({
	filter: filterProductos,
	sort: sortProductos,
	defaultSort: defaultProductoSort,
	defaultFilters: defaultProductoFilters,
	defaultMeta: { canEdit: false },
});
