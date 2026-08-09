import {
	defaultClienteFilters,
	defaultClienteSort,
	filterClientes,
	sortClientes,
	type ClienteListFilters,
	type ClienteListRow,
} from "@/lib/clientes/list";
import { createListStore } from "@/stores/create-list-store";

export type ClientesListMeta = {
	canEdit: boolean;
};

export const clientesStore = createListStore<ClienteListRow, ClienteListFilters, ClientesListMeta>({
	filter: filterClientes,
	sort: sortClientes,
	defaultSort: defaultClienteSort,
	defaultFilters: defaultClienteFilters,
	defaultMeta: { canEdit: false },
});
