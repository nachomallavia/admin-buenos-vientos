import type { SupabaseClient } from "@supabase/supabase-js";
import {
	esEditable,
	ESTADOS_CONTINGENCIA,
	ESTADOS_PEDIDO,
	MODALIDADES_ENTREGA,
	TIPOS_CONTINGENCIA,
	TIPOS_VENTA,
	tipoVentaToPrecio,
	type TipoVenta,
} from "@/lib/domain/pedidos";
import { getPrecioVigente } from "@/lib/domain/precios";
import type { ContingenciaDetail, ItemPedidoDetail } from "@/lib/pedidos/detail";

export type PedidoHeaderPatch = {
	cliente_id?: string;
	vendedor_id?: string | null;
	tipo_venta?: TipoVenta;
	comision_pct?: number;
	modalidad_entrega?: string;
	direccion_entrega?: string | null;
	fecha_entrega_estimada?: string | null;
	notas?: string | null;
	estado?: string;
};

export type PedidoItemsPatch = {
	add?: { presentacion_id: string; cantidad: number }[];
	update?: { id: string; cantidad: number }[];
	remove?: string[];
};

export type PedidoContingenciasPatch = {
	add?: { tipo: string; descripcion: string | null; estado?: string }[];
	update?: { id: string; tipo: string; descripcion: string | null; estado: string }[];
	remove?: string[];
};

export type UpdatePedidoInput = {
	header?: PedidoHeaderPatch;
	items?: PedidoItemsPatch;
	contingencias?: PedidoContingenciasPatch;
	recalcular_precios?: boolean;
};

export type UpdatePedidoResult =
	| {
			ok: true;
			pedido: {
				total: number | null;
				comision_monto: number | null;
				comision_pct: number | null;
				estado: string;
				updated_at: string;
				tipo_venta: string;
				cliente_id: string | null;
				vendedor_id: string | null;
				modalidad_entrega: string;
				direccion_entrega: string | null;
				fecha_entrega_estimada: string | null;
				notas: string | null;
				tiene_contingencias_activas: boolean | null;
			};
			items: ItemPedidoDetail[];
			contingencias: ContingenciaDetail[];
	  }
	| { ok: false; error: string; status: number };

function roundMoney(n: number) {
	return Math.round(n * 100) / 100;
}

function normalizeDate(value: string | null | undefined) {
	if (value == null || value === "") return null;
	return value;
}

async function loadItemsForPedido(
	supabase: SupabaseClient,
	pedidoId: string,
): Promise<ItemPedidoDetail[]> {
	const { data, error } = await supabase
		.from("items_pedido")
		.select(
			`
			id, presentacion_id, cantidad, precio_unitario, subtotal,
			presentaciones ( sku, productos ( nombre, codigo ) )
		`,
		)
		.eq("pedido_id", pedidoId);

	if (error) throw error;

	return (data ?? []).map((item) => {
		const pres = Array.isArray(item.presentaciones)
			? item.presentaciones[0]
			: item.presentaciones;
		const prod = Array.isArray(pres?.productos) ? pres?.productos[0] : pres?.productos;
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
}

async function loadContingenciasForPedido(
	supabase: SupabaseClient,
	pedidoId: string,
): Promise<ContingenciaDetail[]> {
	const { data, error } = await supabase
		.from("contingencias")
		.select("id, tipo, descripcion, estado, created_at, resuelto_at")
		.eq("pedido_id", pedidoId)
		.order("created_at", { ascending: false });

	if (error) throw error;

	return (data ?? []) as ContingenciaDetail[];
}

async function recalcTotals(
	supabase: SupabaseClient,
	pedidoId: string,
	comisionPct: number,
): Promise<{ total: number; comision_monto: number }> {
	const { data: items, error } = await supabase
		.from("items_pedido")
		.select("subtotal")
		.eq("pedido_id", pedidoId);

	if (error) throw error;

	const total = roundMoney((items ?? []).reduce((acc, row) => acc + Number(row.subtotal), 0));
	const comision_monto = roundMoney(total * (comisionPct / 100));
	return { total, comision_monto };
}

export async function updatePedido(
	supabase: SupabaseClient,
	pedidoId: string,
	input: UpdatePedidoInput,
	userId: string,
): Promise<UpdatePedidoResult> {
	const { data: pedido, error: fetchError } = await supabase
		.from("pedidos")
		.select("id, estado, tipo_venta, comision_pct")
		.eq("id", pedidoId)
		.single();

	if (fetchError || !pedido) {
		return { ok: false, error: "not_found", status: 404 };
	}

	const locked = !esEditable(pedido.estado);
	const hasHeaderChanges =
		input.header &&
		Object.keys(input.header).some((key) => key !== "estado" && key in input.header!);
	const hasItemChanges =
		Boolean(input.items?.add?.length) ||
		Boolean(input.items?.update?.length) ||
		Boolean(input.items?.remove?.length) ||
		Boolean(input.recalcular_precios);
	const hasContingenciaChanges =
		Boolean(input.contingencias?.add?.length) ||
		Boolean(input.contingencias?.update?.length) ||
		Boolean(input.contingencias?.remove?.length);

	if (locked && (hasHeaderChanges || hasItemChanges)) {
		return { ok: false, error: "pedido_cerrado", status: 409 };
	}

	const headerPatch: Record<string, unknown> = {};
	let comisionPct = Number(pedido.comision_pct ?? 0);
	let tipoVenta = pedido.tipo_venta as TipoVenta;

	if (input.header) {
		const h = input.header;

		if (h.cliente_id !== undefined) {
			if (!h.cliente_id) return { ok: false, error: "cliente_required", status: 400 };
			headerPatch.cliente_id = h.cliente_id;
		}
		if (h.vendedor_id !== undefined) {
			headerPatch.vendedor_id = h.vendedor_id || null;
		}
		if (h.tipo_venta !== undefined) {
			if (!TIPOS_VENTA.includes(h.tipo_venta)) {
				return { ok: false, error: "tipo_venta_invalid", status: 400 };
			}
			headerPatch.tipo_venta = h.tipo_venta;
			tipoVenta = h.tipo_venta;
		}
		if (h.comision_pct !== undefined) {
			if (!Number.isFinite(h.comision_pct) || h.comision_pct < 0) {
				return { ok: false, error: "comision_invalid", status: 400 };
			}
			headerPatch.comision_pct = h.comision_pct;
			comisionPct = h.comision_pct;
		}
		if (h.modalidad_entrega !== undefined) {
			if (!MODALIDADES_ENTREGA.includes(h.modalidad_entrega as (typeof MODALIDADES_ENTREGA)[number])) {
				return { ok: false, error: "modalidad_invalid", status: 400 };
			}
			headerPatch.modalidad_entrega = h.modalidad_entrega;
		}
		if (h.direccion_entrega !== undefined) {
			headerPatch.direccion_entrega = h.direccion_entrega?.trim() || null;
		}
		if (h.fecha_entrega_estimada !== undefined) {
			headerPatch.fecha_entrega_estimada = normalizeDate(h.fecha_entrega_estimada);
		}
		if (h.notas !== undefined) {
			headerPatch.notas = h.notas?.trim() || null;
		}
		if (h.estado !== undefined) {
			if (!ESTADOS_PEDIDO.includes(h.estado as (typeof ESTADOS_PEDIDO)[number])) {
				return { ok: false, error: "estado_invalid", status: 400 };
			}
			headerPatch.estado = h.estado;
		}
	}

	if (input.recalcular_precios && !locked) {
		const tipoPrecio = tipoVentaToPrecio(tipoVenta);
		const existingItems = await loadItemsForPedido(supabase, pedidoId);

		for (const item of existingItems) {
			const precio = await getPrecioVigente(supabase, item.presentacion_id, tipoPrecio);
			if (!precio) {
				return { ok: false, error: `sin_precio:${item.presentacion_id}`, status: 400 };
			}
			const precioUnitario = Number(precio.precio);
			const subtotal = roundMoney(precioUnitario * item.cantidad);
			const { error } = await supabase
				.from("items_pedido")
				.update({ precio_unitario: precioUnitario, subtotal })
				.eq("id", item.id)
				.eq("pedido_id", pedidoId);
			if (error) return { ok: false, error: "items_save_failed", status: 500 };
		}
	}

	if (input.items && !locked) {
		const items = input.items;

		if (items.remove?.length) {
			for (const itemId of items.remove) {
				const { error } = await supabase
					.from("items_pedido")
					.delete()
					.eq("id", itemId)
					.eq("pedido_id", pedidoId);
				if (error) return { ok: false, error: "items_save_failed", status: 500 };
			}
		}

		if (items.update?.length) {
			for (const change of items.update) {
				const cantidad = Number(change.cantidad);
				if (!change.id || !Number.isFinite(cantidad) || cantidad <= 0) {
					return { ok: false, error: "items_invalid", status: 400 };
				}

				const { data: existing, error: existingError } = await supabase
					.from("items_pedido")
					.select("precio_unitario")
					.eq("id", change.id)
					.eq("pedido_id", pedidoId)
					.single();

				if (existingError || !existing) {
					return { ok: false, error: "item_not_found", status: 400 };
				}

				const subtotal = roundMoney(Number(existing.precio_unitario) * cantidad);
				const { error } = await supabase
					.from("items_pedido")
					.update({ cantidad, subtotal })
					.eq("id", change.id)
					.eq("pedido_id", pedidoId);
				if (error) return { ok: false, error: "items_save_failed", status: 500 };
			}
		}

		if (items.add?.length) {
			const tipoPrecio = tipoVentaToPrecio(tipoVenta);
			for (const add of items.add) {
				const cantidad = Number(add.cantidad);
				if (!add.presentacion_id || !Number.isFinite(cantidad) || cantidad <= 0) {
					return { ok: false, error: "items_invalid", status: 400 };
				}
				const precio = await getPrecioVigente(supabase, add.presentacion_id, tipoPrecio);
				if (!precio) {
					return { ok: false, error: `sin_precio:${add.presentacion_id}`, status: 400 };
				}
				const precioUnitario = Number(precio.precio);
				const subtotal = roundMoney(precioUnitario * cantidad);
				const { error } = await supabase.from("items_pedido").insert({
					pedido_id: pedidoId,
					presentacion_id: add.presentacion_id,
					cantidad,
					precio_unitario: precioUnitario,
					subtotal,
				});
				if (error) return { ok: false, error: "items_save_failed", status: 500 };
			}
		}

		const { count, error: countError } = await supabase
			.from("items_pedido")
			.select("id", { count: "exact", head: true })
			.eq("pedido_id", pedidoId);

		if (countError) return { ok: false, error: "items_save_failed", status: 500 };
		if ((count ?? 0) === 0) {
			return { ok: false, error: "items_required", status: 400 };
		}
	}

	if (hasContingenciaChanges && input.contingencias) {
		const cont = input.contingencias;

		if (cont.remove?.length) {
			for (const id of cont.remove) {
				if (!id) return { ok: false, error: "contingencia_invalid", status: 400 };
				const { error } = await supabase
					.from("contingencias")
					.delete()
					.eq("id", id)
					.eq("pedido_id", pedidoId);
				if (error) return { ok: false, error: "contingencia_save_failed", status: 500 };
			}
		}

		if (cont.update?.length) {
			for (const change of cont.update) {
				if (
					!change.id ||
					!TIPOS_CONTINGENCIA.includes(change.tipo as (typeof TIPOS_CONTINGENCIA)[number]) ||
					!ESTADOS_CONTINGENCIA.includes(
						change.estado as (typeof ESTADOS_CONTINGENCIA)[number],
					)
				) {
					return { ok: false, error: "contingencia_invalid", status: 400 };
				}

				const patch: Record<string, unknown> = {
					tipo: change.tipo,
					descripcion: change.descripcion?.trim() || null,
					estado: change.estado,
				};

				if (change.estado === "resuelta") {
					patch.resuelto_por = userId;
					patch.resuelto_at = new Date().toISOString();
				} else {
					patch.resuelto_por = null;
					patch.resuelto_at = null;
				}

				const { error } = await supabase
					.from("contingencias")
					.update(patch)
					.eq("id", change.id)
					.eq("pedido_id", pedidoId);
				if (error) return { ok: false, error: "contingencia_save_failed", status: 500 };
			}
		}

		if (cont.add?.length) {
			for (const add of cont.add) {
				const estado = add.estado ?? "abierta";
				if (
					!TIPOS_CONTINGENCIA.includes(add.tipo as (typeof TIPOS_CONTINGENCIA)[number]) ||
					!ESTADOS_CONTINGENCIA.includes(estado as (typeof ESTADOS_CONTINGENCIA)[number])
				) {
					return { ok: false, error: "contingencia_invalid", status: 400 };
				}

				const row: Record<string, unknown> = {
					pedido_id: pedidoId,
					tipo: add.tipo,
					descripcion: add.descripcion?.trim() || null,
					estado,
					reportado_por: userId,
				};

				if (estado === "resuelta") {
					row.resuelto_por = userId;
					row.resuelto_at = new Date().toISOString();
				}

				const { error } = await supabase.from("contingencias").insert(row);
				if (error) return { ok: false, error: "contingencia_save_failed", status: 500 };
			}
		}
	}

	const needsTotalRecalc =
		hasItemChanges ||
		input.recalcular_precios ||
		input.header?.comision_pct !== undefined;

	if (needsTotalRecalc) {
		const totals = await recalcTotals(supabase, pedidoId, comisionPct);
		headerPatch.total = totals.total;
		headerPatch.comision_monto = totals.comision_monto;
	}

	if (Object.keys(headerPatch).length > 0 || hasContingenciaChanges) {
		headerPatch.updated_at = new Date().toISOString();
		const { error } = await supabase.from("pedidos").update(headerPatch).eq("id", pedidoId);
		if (error) return { ok: false, error: "save_failed", status: 500 };
	}

	const { data: updatedPedido, error: updatedError } = await supabase
		.from("pedidos")
		.select(
			"total, comision_monto, comision_pct, estado, updated_at, tipo_venta, cliente_id, vendedor_id, modalidad_entrega, direccion_entrega, fecha_entrega_estimada, notas, tiene_contingencias_activas",
		)
		.eq("id", pedidoId)
		.single();

	if (updatedError || !updatedPedido) {
		return { ok: false, error: "save_failed", status: 500 };
	}

	const updatedItems = await loadItemsForPedido(supabase, pedidoId);
	const updatedContingencias = await loadContingenciasForPedido(supabase, pedidoId);

	return {
		ok: true,
		pedido: updatedPedido,
		items: updatedItems,
		contingencias: updatedContingencias,
	};
}
