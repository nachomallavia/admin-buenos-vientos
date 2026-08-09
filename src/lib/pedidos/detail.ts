import type { SupabaseClient } from "@supabase/supabase-js";
import type { ClienteModalDetail } from "@/lib/clientes/update-pedido";

export type CatalogItem = {
	
	presentacion_id: string;
	sku: string;
	nombre: string;
	producto_codigo: string;
};

export type PedidoHeaderDetail = {
	id: string;
	numero: number;
	cliente_id: string | null;
	vendedor_id: string | null;
	tipo_venta: string;
	estado: string;
	modalidad_entrega: string;
	direccion_entrega: string | null;
	fecha_entrega_estimada: string | null;
	notas: string | null;
	total: number | null;
	comision_pct: number | null;
	comision_monto: number | null;
	estado_pago: string;
	monto_pagado: number;
	tiene_contingencias_activas: boolean | null;
	created_at: string;
	updated_at: string;
	cliente_razon_social: string | null;
	cliente_localidad: string | null;
	vendedor_nombre: string | null;
};

export type ItemPedidoDetail = {
	id: string;
	presentacion_id: string;
	cantidad: number;
	precio_unitario: number;
	subtotal: number;
	sku: string;
	producto_nombre: string;
	producto_codigo: string;
};

export type ContingenciaDetail = {
	id: string;
	tipo: string;
	descripcion: string | null;
	estado: string;
	created_at: string;
	resuelto_at: string | null;
};

export type ClienteOption = {
	id: string;
	razon_social: string;
	localidad: string | null;
};

export type VendedorOption = {
	id: string;
	nombre: string;
	comision_default: number;
};

function unwrapOne<T>(value: T | T[] | null | undefined): T | null {
	if (!value) return null;
	return Array.isArray(value) ? (value[0] ?? null) : value;
}

export async function fetchPedidoFormOptions(supabase: SupabaseClient) {
	const [{ data: clientes }, { data: vendedores }, { data: presentaciones }] =
		await Promise.all([
			supabase
				.from("clientes")
				.select("id, razon_social, localidad")
				.eq("activo", true)
				.order("razon_social"),
			supabase
				.from("vendedores")
				.select("id, nombre, comision_default")
				.eq("activo", true)
				.order("nombre"),
			supabase
				.from("presentaciones")
				.select("id, sku, activo, productos ( codigo, nombre )")
				.eq("activo", true)
				.order("sku"),
		]);

	const catalog: CatalogItem[] = (presentaciones ?? []).map((p) => {
		const prod = unwrapOne(p.productos);
		return {
			
			presentacion_id: p.id,
			sku: p.sku,
			nombre: prod?.nombre ?? "—",
			producto_codigo: prod?.codigo ?? "",
		};
	});

	return {
		clientes: (clientes ?? []) as ClienteOption[],
		vendedores: (vendedores ?? []) as VendedorOption[],
		catalog,
	};
}

export async function fetchPedidoDetail(
	supabase: SupabaseClient,
	id: string,
): Promise<{
	pedido: PedidoHeaderDetail | null;
	cliente: ClienteModalDetail | null;
	items: ItemPedidoDetail[];
	contingencias: ContingenciaDetail[];
	error: string | null;
}> {
	const { data: pedidoRaw, error } = await supabase
		.from("pedidos")
		.select(
			`
			*,
			clientes (
				id, razon_social, cuit_dni, tipo_cliente, categoria, condicion_pago,
				direccion, localidad, contacto_telefono
			),
			vendedores ( id, nombre )
		`,
		)
		.eq("id", id)
		.single();

	if (error || !pedidoRaw) {
		return {
			pedido: null,
			cliente: null,
			items: [],
			contingencias: [],
			error: error?.message ?? "not_found",
		};
	}

	const clienteRaw = unwrapOne(pedidoRaw.clientes);
	const vendedor = unwrapOne(pedidoRaw.vendedores);
	const cliente: ClienteModalDetail | null = clienteRaw
		? {
				id: clienteRaw.id,
				razon_social: clienteRaw.razon_social,
				cuit_dni: clienteRaw.cuit_dni ?? null,
				tipo_cliente: clienteRaw.tipo_cliente,
				categoria: clienteRaw.categoria,
				condicion_pago: clienteRaw.condicion_pago ?? "contado",
				direccion: clienteRaw.direccion ?? null,
				localidad: clienteRaw.localidad ?? null,
				contacto_telefono: clienteRaw.contacto_telefono ?? null,
			}
		: null;

	const pedido: PedidoHeaderDetail = {
		id: pedidoRaw.id,
		numero: pedidoRaw.numero,
		cliente_id: pedidoRaw.cliente_id,
		vendedor_id: pedidoRaw.vendedor_id,
		tipo_venta: pedidoRaw.tipo_venta,
		estado: pedidoRaw.estado,
		modalidad_entrega: pedidoRaw.modalidad_entrega,
		direccion_entrega: pedidoRaw.direccion_entrega,
		fecha_entrega_estimada: pedidoRaw.fecha_entrega_estimada,
		notas: pedidoRaw.notas,
		total: pedidoRaw.total,
		comision_pct: pedidoRaw.comision_pct,
		comision_monto: pedidoRaw.comision_monto,
		estado_pago: pedidoRaw.estado_pago,
		monto_pagado: pedidoRaw.monto_pagado,
		tiene_contingencias_activas: pedidoRaw.tiene_contingencias_activas,
		created_at: pedidoRaw.created_at,
		updated_at: pedidoRaw.updated_at,
		cliente_razon_social: cliente?.razon_social ?? null,
		cliente_localidad: cliente?.localidad ?? null,
		vendedor_nombre: vendedor?.nombre ?? null,
	};

	const { data: itemsRaw } = await supabase
		.from("items_pedido")
		.select(
			`
			id, presentacion_id, cantidad, precio_unitario, subtotal,
			presentaciones ( sku, productos ( nombre, codigo ) )
		`,
		)
		.eq("pedido_id", id);

	const items: ItemPedidoDetail[] = (itemsRaw ?? []).map((item) => {
		const pres = unwrapOne(item.presentaciones);
		const prod = unwrapOne(pres?.productos);
		return {
			id: item.id,
			presentacion_id: item.presentacion_id,
			cantidad: Number(item.cantidad),
			precio_unitario: Number(item.precio_unitario),
			subtotal: Number(item.subtotal),
			sku: pres?.sku ?? "—",
			producto_nombre: prod?.nombre ?? "—",
			producto_codigo: prod?.codigo ?? "",
		};
	});

	const { data: contingenciasRaw } = await supabase
		.from("contingencias")
		.select("id, tipo, descripcion, estado, created_at, resuelto_at")
		.eq("pedido_id", id)
		.order("created_at", { ascending: false });

	return {
		pedido,
		cliente,
		items,
		contingencias: (contingenciasRaw ?? []) as ContingenciaDetail[],
		error: null,
	};
}
