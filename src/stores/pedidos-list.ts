import {
	defaultPedidoFilters,
	defaultPedidoSort,
	filterPedidos,
	sortPedidos,
	type PedidoListFilters,
	type PedidoListRow,
} from "@/lib/pedidos/list";
import { createListStore } from "@/stores/create-list-store";

export type PedidosListMeta = {
	canEdit: boolean;
	vendedores: { id: string; nombre: string }[];
};

export const pedidosStore = createListStore<PedidoListRow, PedidoListFilters, PedidosListMeta>({
	filter: filterPedidos,
	sort: sortPedidos,
	defaultSort: defaultPedidoSort,
	defaultFilters: defaultPedidoFilters,
	defaultMeta: { canEdit: false, vendedores: [] },
});
