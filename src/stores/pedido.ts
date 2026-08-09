/**
 * Entity working document for a pedido the user is creating or editing.
 * List screens use createListStore utilities instead — not this module.
 * Persist only via toCreateItemsPayload / toUpdatePatch at save/create time.
 */
import { atom, computed } from "nanostores";
import type { ClienteModalDetail } from "@/lib/clientes/update-pedido";
import type { TipoVenta } from "@/lib/domain/pedidos";
import type {
	CatalogItem,
	ContingenciaDetail,
	ItemPedidoDetail,
	PedidoHeaderDetail,
} from "@/lib/pedidos/detail";
import type {
	PedidoContingenciasPatch,
	PedidoHeaderPatch,
	PedidoItemsPatch,
	UpdatePedidoInput,
} from "@/lib/pedidos/update";

export type PedidoItemWorking = {
	/** Persisted items_pedido.id; null = unsaved line */
	id: string | null;
	/** Stable DOM key */
	key: string;
	presentacion_id: string;
	cantidad: number;
	precio_unitario: number;
	subtotal: number;
	sku: string;
	producto_codigo: string;
	producto_nombre: string;
};

export type ContingenciaWorking = {
	/** Persisted contingencias.id; null = unsaved */
	id: string | null;
	/** Stable DOM key */
	key: string;
	tipo: string;
	descripcion: string | null;
	estado: string;
	created_at: string | null;
	resuelto_at: string | null;
};

export type PedidoWorking = {
	id: string | null;
	numero: number | null;
	cliente: ClienteModalDetail | null;
	vendedor_id: string | null;
	tipo_venta: TipoVenta | string;
	estado: string;
	modalidad_entrega: string;
	direccion_entrega: string | null;
	fecha_entrega_estimada: string | null;
	notas: string | null;
	comision_pct: number | null;
	estado_pago: string;
	monto_pagado: number;
	total: number | null;
	comision_monto: number | null;
	tiene_contingencias_activas: boolean | null;
	created_at: string | null;
	updated_at: string | null;
	vendedor_nombre: string | null;
	items: PedidoItemWorking[];
	contingencias: ContingenciaWorking[];
};

export type PedidoMode = "create" | "edit";

function roundMoney(n: number) {
	return Math.round(n * 100) / 100;
}

function emptyPedido(): PedidoWorking {
	return {
		id: null,
		numero: null,
		cliente: null,
		vendedor_id: null,
		tipo_venta: "minorista",
		estado: "pendiente",
		modalidad_entrega: "retiro",
		direccion_entrega: null,
		fecha_entrega_estimada: null,
		notas: null,
		comision_pct: 0,
		estado_pago: "sin_pago",
		monto_pagado: 0,
		total: null,
		comision_monto: null,
		tiene_contingencias_activas: false,
		created_at: null,
		updated_at: null,
		vendedor_nombre: null,
		items: [],
		contingencias: [],
	};
}

function itemFromDetail(item: ItemPedidoDetail): PedidoItemWorking {
	return {
		id: item.id,
		key: item.id,
		presentacion_id: item.presentacion_id,
		cantidad: item.cantidad,
		precio_unitario: item.precio_unitario,
		subtotal: item.subtotal,
		sku: item.sku,
		producto_codigo: item.producto_codigo,
		producto_nombre: item.producto_nombre,
	};
}

function contingenciaFromDetail(c: ContingenciaDetail): ContingenciaWorking {
	return {
		id: c.id,
		key: c.id,
		tipo: c.tipo,
		descripcion: c.descripcion,
		estado: c.estado,
		created_at: c.created_at,
		resuelto_at: c.resuelto_at,
	};
}

function workingFromHeader(
	pedido: PedidoHeaderDetail,
	items: ItemPedidoDetail[],
	cliente: ClienteModalDetail | null,
	contingencias: ContingenciaDetail[] = [],
): PedidoWorking {
	return {
		id: pedido.id,
		numero: pedido.numero,
		cliente:
			cliente ??
			(pedido.cliente_id
				? {
						id: pedido.cliente_id,
						razon_social: pedido.cliente_razon_social ?? "",
						cuit_dni: null,
						tipo_cliente: "minorista",
						categoria: "particular",
						condicion_pago: "contado",
						direccion: null,
						localidad: pedido.cliente_localidad,
						contacto_telefono: null,
					}
				: null),
		vendedor_id: pedido.vendedor_id,
		tipo_venta: pedido.tipo_venta,
		estado: pedido.estado,
		modalidad_entrega: pedido.modalidad_entrega,
		direccion_entrega: pedido.direccion_entrega,
		fecha_entrega_estimada: pedido.fecha_entrega_estimada,
		notas: pedido.notas,
		comision_pct: pedido.comision_pct,
		estado_pago: pedido.estado_pago,
		monto_pagado: pedido.monto_pagado,
		total: pedido.total,
		comision_monto: pedido.comision_monto,
		tiene_contingencias_activas: pedido.tiene_contingencias_activas,
		created_at: pedido.created_at,
		updated_at: pedido.updated_at,
		vendedor_nombre: pedido.vendedor_nombre,
		items: items.map(itemFromDetail),
		contingencias: contingencias.map(contingenciaFromDetail),
	};
}

export const $pedido = atom<PedidoWorking>(emptyPedido());
export const $pedidoOriginal = atom<PedidoWorking | null>(null);
export const $catalog = atom<CatalogItem[]>([]);
export const $mode = atom<PedidoMode>("create");
export const $canEdit = atom(false);
export const $editable = atom(false);
export const $saving = atom(false);

export const $items = computed($pedido, (p) => p.items);
export const $contingencias = computed($pedido, (p) => p.contingencias);

export const $totalPreview = computed($pedido, (p) =>
	roundMoney(p.items.reduce((acc, item) => acc + item.subtotal, 0)),
);

export const $comisionPreview = computed([$pedido, $totalPreview], (p, total) => {
	const pct = Number(p.comision_pct ?? 0);
	return roundMoney(total * (pct / 100));
});

function headerDirtyCount(current: PedidoWorking, original: PedidoWorking): number {
	let count = 0;
	const clienteId = current.cliente?.id ?? null;
	const originalClienteId = original.cliente?.id ?? null;
	if (clienteId !== originalClienteId) count++;
	if ((current.vendedor_id ?? "") !== (original.vendedor_id ?? "")) count++;
	if (current.tipo_venta !== original.tipo_venta) count++;
	if (current.comision_pct !== original.comision_pct) count++;
	if (current.modalidad_entrega !== original.modalidad_entrega) count++;
	if ((current.direccion_entrega ?? "") !== (original.direccion_entrega ?? "")) count++;
	if ((current.fecha_entrega_estimada ?? "") !== (original.fecha_entrega_estimada ?? "")) count++;
	if ((current.notas ?? "") !== (original.notas ?? "")) count++;
	if (current.estado !== original.estado) count++;
	return count;
}

function itemsDirtyCount(current: PedidoWorking, original: PedidoWorking): number {
	let count = 0;
	const originalById = new Map(
		original.items.filter((i) => i.id).map((i) => [i.id as string, i]),
	);
	const seen = new Set<string>();

	for (const item of current.items) {
		if (!item.id) {
			count++;
			continue;
		}
		seen.add(item.id);
		const orig = originalById.get(item.id);
		if (!orig) {
			count++;
			continue;
		}
		if (item.cantidad !== orig.cantidad) count++;
		else if (item.precio_unitario !== orig.precio_unitario) count++;
	}

	for (const id of originalById.keys()) {
		if (!seen.has(id)) count++;
	}

	return count;
}

function contingenciasDirtyCount(current: PedidoWorking, original: PedidoWorking): number {
	let count = 0;
	const originalById = new Map(
		original.contingencias.filter((c) => c.id).map((c) => [c.id as string, c]),
	);
	const seen = new Set<string>();

	for (const c of current.contingencias) {
		if (!c.id) {
			count++;
			continue;
		}
		seen.add(c.id);
		const orig = originalById.get(c.id);
		if (!orig) {
			count++;
			continue;
		}
		if (c.tipo !== orig.tipo) count++;
		else if ((c.descripcion ?? "") !== (orig.descripcion ?? "")) count++;
		else if (c.estado !== orig.estado) count++;
	}

	for (const id of originalById.keys()) {
		if (!seen.has(id)) count++;
	}

	return count;
}

export const $dirtyCount = computed([$pedido, $pedidoOriginal, $mode], (current, original, mode) => {
	if (mode !== "edit" || !original) return 0;
	return (
		headerDirtyCount(current, original) +
		itemsDirtyCount(current, original) +
		contingenciasDirtyCount(current, original)
	);
});

export type InitPedidoCreate = {
	mode: "create";
	catalog: CatalogItem[];
};

export type InitPedidoEdit = {
	mode: "edit";
	pedido: PedidoHeaderDetail;
	items: ItemPedidoDetail[];
	cliente: ClienteModalDetail | null;
	contingencias: ContingenciaDetail[];
	catalog: CatalogItem[];
	canEdit: boolean;
	editable: boolean;
};

export function initPedido(boot: InitPedidoCreate | InitPedidoEdit) {
	$catalog.set(boot.catalog);
	$mode.set(boot.mode);
	$saving.set(false);

	if (boot.mode === "create") {
		$pedido.set(emptyPedido());
		$pedidoOriginal.set(null);
		$canEdit.set(true);
		$editable.set(true);
		return;
	}

	const working = workingFromHeader(
		boot.pedido,
		boot.items,
		boot.cliente,
		boot.contingencias,
	);
	$pedido.set(structuredClone(working));
	$pedidoOriginal.set(structuredClone(working));
	$canEdit.set(boot.canEdit);
	$editable.set(boot.editable);
}

export function getPedido() {
	return $pedido.get();
}

export function getCatalog() {
	return $catalog.get();
}

export function setCliente(cliente: ClienteModalDetail | null) {
	const p = $pedido.get();
	$pedido.set({ ...p, cliente });
}

export function editPedidoField<K extends keyof PedidoWorking>(field: K, value: PedidoWorking[K]) {
	const p = $pedido.get();
	$pedido.set({ ...p, [field]: value });
}

export function updateItems(updater: (items: PedidoItemWorking[]) => PedidoItemWorking[]) {
	const p = $pedido.get();
	$pedido.set({ ...p, items: updater(p.items) });
}

export function addItem(
	item: Omit<PedidoItemWorking, "id" | "key" | "subtotal"> & { subtotal?: number },
) {
	const subtotal = item.subtotal ?? roundMoney(item.precio_unitario * item.cantidad);
	const key = `new-${crypto.randomUUID()}`;
	updateItems((items) => [
		...items,
		{
			...item,
			id: null,
			key,
			subtotal,
		},
	]);
}

export function editItemQty(key: string, cantidad: number) {
	updateItems((items) =>
		items.map((item) => {
			if (item.key !== key) return item;
			return {
				...item,
				cantidad,
				subtotal: roundMoney(item.precio_unitario * cantidad),
			};
		}),
	);
}

export function removeItem(key: string) {
	updateItems((items) => items.filter((item) => item.key !== key));
}

function updateContingencias(
	updater: (contingencias: ContingenciaWorking[]) => ContingenciaWorking[],
) {
	const p = $pedido.get();
	const contingencias = updater(p.contingencias);
	const tiene_contingencias_activas = contingencias.some((c) => c.estado !== "resuelta");
	$pedido.set({ ...p, contingencias, tiene_contingencias_activas });
}

export function addContingencia(input: {
	tipo: string;
	descripcion: string | null;
	estado?: string;
}) {
	const key = `new-${crypto.randomUUID()}`;
	updateContingencias((list) => [
		{
			id: null,
			key,
			tipo: input.tipo,
			descripcion: input.descripcion,
			estado: input.estado ?? "abierta",
			created_at: new Date().toISOString(),
			resuelto_at: input.estado === "resuelta" ? new Date().toISOString() : null,
		},
		...list,
	]);
	return key;
}

export function editContingencia(
	key: string,
	patch: Partial<Pick<ContingenciaWorking, "tipo" | "descripcion" | "estado">>,
) {
	updateContingencias((list) =>
		list.map((c) => {
			if (c.key !== key) return c;
			const next = { ...c, ...patch };
			if (patch.estado !== undefined) {
				if (patch.estado === "resuelta") {
					next.resuelto_at = c.resuelto_at ?? new Date().toISOString();
				} else {
					next.resuelto_at = null;
				}
			}
			return next;
		}),
	);
}

export function closeContingencia(key: string) {
	editContingencia(key, { estado: "resuelta" });
}

export function removeContingencia(key: string) {
	updateContingencias((list) => list.filter((c) => c.key !== key));
}

export function getContingenciaByKey(key: string): ContingenciaWorking | undefined {
	return $pedido.get().contingencias.find((c) => c.key === key);
}

export async function recalculatePricesForTipoVenta(
	tipoVenta: string,
	fetchPrecio: (presentacionId: string, tipoVenta: string) => Promise<number | null>,
): Promise<{ ok: true } | { ok: false; message: string }> {
	const original = $pedidoOriginal.get();
	const current = $pedido.get();

	// Revert to original prices when tipo_venta returns to saved value (edit mode).
	if (original && tipoVenta === original.tipo_venta) {
		const origById = new Map(
			original.items.filter((i) => i.id).map((i) => [i.id as string, i]),
		);
		const next: PedidoItemWorking[] = [];
		for (const item of current.items) {
			if (item.id && origById.has(item.id)) {
				const orig = origById.get(item.id)!;
				next.push({
					...item,
					precio_unitario: orig.precio_unitario,
					subtotal: roundMoney(orig.precio_unitario * item.cantidad),
				});
				continue;
			}
			const precio = await fetchPrecio(item.presentacion_id, tipoVenta);
			if (precio == null) {
				return {
					ok: false,
					message: `No hay precio vigente para ${item.sku} (${tipoVenta}).`,
				};
			}
			next.push({
				...item,
				precio_unitario: precio,
				subtotal: roundMoney(precio * item.cantidad),
			});
		}
		$pedido.set({ ...current, tipo_venta: tipoVenta, items: next });
		return { ok: true };
	}

	const next: PedidoItemWorking[] = [];
	for (const item of current.items) {
		const precio = await fetchPrecio(item.presentacion_id, tipoVenta);
		if (precio == null) {
			return {
				ok: false,
				message: `No hay precio vigente para ${item.sku} (${tipoVenta}).`,
			};
		}
		next.push({
			...item,
			precio_unitario: precio,
			subtotal: roundMoney(precio * item.cantidad),
		});
	}
	$pedido.set({ ...current, tipo_venta: tipoVenta, items: next });
	return { ok: true };
}

/** Create API: items JSON for form POST */
export function toCreateItemsPayload(pedido: PedidoWorking = $pedido.get()) {
	return pedido.items.map((item) => ({
		presentacion_id: item.presentacion_id,
		cantidad: item.cantidad,
	}));
}

/** Edit API: patch from working doc vs original */
export function toUpdatePatch(
	pedido: PedidoWorking = $pedido.get(),
	original: PedidoWorking | null = $pedidoOriginal.get(),
): UpdatePedidoInput {
	if (!original) return {};

	const headerPatch: PedidoHeaderPatch = {};
	const assignIfChanged = <K extends keyof PedidoHeaderPatch>(
		key: K,
		current: unknown,
		orig: unknown,
	) => {
		if ((current ?? "") !== (orig ?? "")) {
			headerPatch[key] = current as PedidoHeaderPatch[K];
		}
	};

	assignIfChanged("cliente_id", pedido.cliente?.id ?? null, original.cliente?.id ?? null);
	if ((pedido.vendedor_id ?? "") !== (original.vendedor_id ?? "")) {
		headerPatch.vendedor_id = pedido.vendedor_id || null;
	}
	assignIfChanged("tipo_venta", pedido.tipo_venta, original.tipo_venta);
	assignIfChanged("comision_pct", pedido.comision_pct, original.comision_pct);
	assignIfChanged("modalidad_entrega", pedido.modalidad_entrega, original.modalidad_entrega);
	assignIfChanged("direccion_entrega", pedido.direccion_entrega ?? "", original.direccion_entrega ?? "");
	if (headerPatch.direccion_entrega === "") headerPatch.direccion_entrega = null;
	assignIfChanged(
		"fecha_entrega_estimada",
		pedido.fecha_entrega_estimada ?? "",
		original.fecha_entrega_estimada ?? "",
	);
	if (headerPatch.fecha_entrega_estimada === "") headerPatch.fecha_entrega_estimada = null;
	assignIfChanged("notas", pedido.notas ?? "", original.notas ?? "");
	if (headerPatch.notas === "") headerPatch.notas = null;
	assignIfChanged("estado", pedido.estado, original.estado);

	const itemsPatch: PedidoItemsPatch = {};
	const originalById = new Map(
		original.items.filter((i) => i.id).map((i) => [i.id as string, i]),
	);
	const seen = new Set<string>();
	const updates: { id: string; cantidad: number }[] = [];
	const add: { presentacion_id: string; cantidad: number }[] = [];

	for (const item of pedido.items) {
		if (!item.id) {
			add.push({ presentacion_id: item.presentacion_id, cantidad: item.cantidad });
			continue;
		}
		seen.add(item.id);
		const orig = originalById.get(item.id);
		if (orig && item.cantidad !== orig.cantidad) {
			updates.push({ id: item.id, cantidad: item.cantidad });
		}
	}

	const remove = [...originalById.keys()].filter((id) => !seen.has(id));
	if (add.length) itemsPatch.add = add;
	if (updates.length) itemsPatch.update = updates;
	if (remove.length) itemsPatch.remove = remove;

	const tipoVentaChanged = pedido.tipo_venta !== original.tipo_venta;
	const pricesChanged = pedido.items.some((item) => {
		if (!item.id) return false;
		const orig = originalById.get(item.id);
		return orig != null && orig.precio_unitario !== item.precio_unitario;
	});

	const contingenciasPatch: PedidoContingenciasPatch = {};
	const originalContById = new Map(
		original.contingencias.filter((c) => c.id).map((c) => [c.id as string, c]),
	);
	const contAdd: NonNullable<PedidoContingenciasPatch["add"]> = [];
	const contUpdate: NonNullable<PedidoContingenciasPatch["update"]> = [];
	const contSeen = new Set<string>();

	for (const c of pedido.contingencias) {
		if (!c.id) {
			contAdd.push({
				tipo: c.tipo,
				descripcion: c.descripcion,
				estado: c.estado,
			});
			continue;
		}
		contSeen.add(c.id);
		const orig = originalContById.get(c.id);
		if (!orig) continue;
		if (
			c.tipo !== orig.tipo ||
			(c.descripcion ?? "") !== (orig.descripcion ?? "") ||
			c.estado !== orig.estado
		) {
			contUpdate.push({
				id: c.id,
				tipo: c.tipo,
				descripcion: c.descripcion,
				estado: c.estado,
			});
		}
	}

	const contRemove = [...originalContById.keys()].filter((id) => !contSeen.has(id));
	if (contAdd.length) contingenciasPatch.add = contAdd;
	if (contUpdate.length) contingenciasPatch.update = contUpdate;
	if (contRemove.length) contingenciasPatch.remove = contRemove;

	return {
		header: Object.keys(headerPatch).length ? headerPatch : undefined,
		items: Object.keys(itemsPatch).length ? itemsPatch : undefined,
		contingencias: Object.keys(contingenciasPatch).length ? contingenciasPatch : undefined,
		recalcular_precios: tipoVentaChanged || pricesChanged || undefined,
	};
}

export function revertAll() {
	const original = $pedidoOriginal.get();
	if (original) $pedido.set(structuredClone(original));
}

export function commitSaved(
	pedidoPatch: Partial<PedidoHeaderDetail>,
	items: ItemPedidoDetail[],
	cliente?: ClienteModalDetail | null,
	contingencias?: ContingenciaDetail[],
) {
	const current = $pedido.get();
	const nextCliente =
		cliente !== undefined
			? cliente
			: current.cliente && pedidoPatch.cliente_id && current.cliente.id === pedidoPatch.cliente_id
				? current.cliente
				: current.cliente && !pedidoPatch.cliente_id
					? current.cliente
					: pedidoPatch.cliente_id
						? {
								id: pedidoPatch.cliente_id,
								razon_social: pedidoPatch.cliente_razon_social ?? current.cliente?.razon_social ?? "",
								cuit_dni: current.cliente?.cuit_dni ?? null,
								tipo_cliente: current.cliente?.tipo_cliente ?? "minorista",
								categoria: current.cliente?.categoria ?? "particular",
								condicion_pago: current.cliente?.condicion_pago ?? "contado",
								direccion: current.cliente?.direccion ?? null,
								localidad:
									pedidoPatch.cliente_localidad ?? current.cliente?.localidad ?? null,
								contacto_telefono: current.cliente?.contacto_telefono ?? null,
							}
						: null;

	const nextContingencias =
		contingencias ??
		current.contingencias
			.filter((c) => c.id)
			.map(
				(c): ContingenciaDetail => ({
					id: c.id as string,
					tipo: c.tipo,
					descripcion: c.descripcion,
					estado: c.estado,
					created_at: c.created_at ?? "",
					resuelto_at: c.resuelto_at,
				}),
			);

	const mergedHeader: PedidoHeaderDetail = {
		id: current.id ?? pedidoPatch.id ?? "",
		numero: pedidoPatch.numero ?? current.numero ?? 0,
		cliente_id: pedidoPatch.cliente_id ?? current.cliente?.id ?? null,
		vendedor_id:
			pedidoPatch.vendedor_id !== undefined ? pedidoPatch.vendedor_id : current.vendedor_id,
		tipo_venta: pedidoPatch.tipo_venta ?? current.tipo_venta,
		estado: pedidoPatch.estado ?? current.estado,
		modalidad_entrega: pedidoPatch.modalidad_entrega ?? current.modalidad_entrega,
		direccion_entrega:
			pedidoPatch.direccion_entrega !== undefined
				? pedidoPatch.direccion_entrega
				: current.direccion_entrega,
		fecha_entrega_estimada:
			pedidoPatch.fecha_entrega_estimada !== undefined
				? pedidoPatch.fecha_entrega_estimada
				: current.fecha_entrega_estimada,
		notas: pedidoPatch.notas !== undefined ? pedidoPatch.notas : current.notas,
		total: pedidoPatch.total !== undefined ? pedidoPatch.total : current.total,
		comision_pct:
			pedidoPatch.comision_pct !== undefined ? pedidoPatch.comision_pct : current.comision_pct,
		comision_monto:
			pedidoPatch.comision_monto !== undefined
				? pedidoPatch.comision_monto
				: current.comision_monto,
		estado_pago: pedidoPatch.estado_pago ?? current.estado_pago,
		monto_pagado: pedidoPatch.monto_pagado ?? current.monto_pagado,
		tiene_contingencias_activas:
			pedidoPatch.tiene_contingencias_activas ??
			nextContingencias.some((c) => c.estado !== "resuelta"),
		created_at: current.created_at ?? "",
		updated_at: pedidoPatch.updated_at ?? current.updated_at ?? "",
		cliente_razon_social: nextCliente?.razon_social ?? null,
		cliente_localidad: nextCliente?.localidad ?? null,
		vendedor_nombre: pedidoPatch.vendedor_nombre ?? current.vendedor_nombre,
	};

	const working = workingFromHeader(mergedHeader, items, nextCliente, nextContingencias);
	$pedido.set(structuredClone(working));
	$pedidoOriginal.set(structuredClone(working));
}
