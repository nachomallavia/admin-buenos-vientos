import { r as __exportAll } from "./rolldown-runtime_BMI-E3GI.mjs";
import { r as tienePermisoCompleto } from "./perfil_0DGZiZDo.mjs";
import { t as createSupabaseServerClient } from "./server_so6g2NWX.mjs";
import { a as TIPOS_VENTA, l as tipoVentaToPrecio, n as ESTADOS_PEDIDO, o as esEditable, r as MODALIDADES_ENTREGA } from "./pedidos_G3-vgaE4.mjs";
import { n as getPrecioVigente } from "./precios_D3RjWAgm.mjs";
//#region src/lib/pedidos/update.ts
function roundMoney(n) {
	return Math.round(n * 100) / 100;
}
function normalizeDate(value) {
	if (value == null || value === "") return null;
	return value;
}
async function loadItemsForPedido(supabase, pedidoId) {
	const { data, error } = await supabase.from("items_pedido").select(`
			id, presentacion_id, cantidad, precio_unitario, subtotal,
			presentaciones ( sku, productos ( nombre, codigo ) )
		`).eq("pedido_id", pedidoId);
	if (error) throw error;
	return (data ?? []).map((item) => {
		const pres = Array.isArray(item.presentaciones) ? item.presentaciones[0] : item.presentaciones;
		const prod = Array.isArray(pres?.productos) ? pres?.productos[0] : pres?.productos;
		return {
			id: item.id,
			presentacion_id: item.presentacion_id,
			cantidad: Number(item.cantidad),
			precio_unitario: Number(item.precio_unitario),
			subtotal: Number(item.subtotal),
			sku: pres?.sku ?? "—",
			producto_nombre: prod?.nombre ?? "—",
			producto_codigo: prod?.codigo ?? ""
		};
	});
}
async function recalcTotals(supabase, pedidoId, comisionPct) {
	const { data: items, error } = await supabase.from("items_pedido").select("subtotal").eq("pedido_id", pedidoId);
	if (error) throw error;
	const total = roundMoney((items ?? []).reduce((acc, row) => acc + Number(row.subtotal), 0));
	return {
		total,
		comision_monto: roundMoney(total * (comisionPct / 100))
	};
}
async function updatePedido(supabase, pedidoId, input) {
	const { data: pedido, error: fetchError } = await supabase.from("pedidos").select("id, estado, tipo_venta, comision_pct").eq("id", pedidoId).single();
	if (fetchError || !pedido) return {
		ok: false,
		error: "not_found",
		status: 404
	};
	const locked = !esEditable(pedido.estado);
	const hasHeaderChanges = input.header && Object.keys(input.header).some((key) => key !== "estado" && key in input.header);
	const hasItemChanges = Boolean(input.items?.add?.length) || Boolean(input.items?.update?.length) || Boolean(input.items?.remove?.length) || Boolean(input.recalcular_precios);
	if (locked && (hasHeaderChanges || hasItemChanges)) return {
		ok: false,
		error: "pedido_cerrado",
		status: 409
	};
	const headerPatch = {};
	let comisionPct = Number(pedido.comision_pct ?? 0);
	let tipoVenta = pedido.tipo_venta;
	if (input.header) {
		const h = input.header;
		if (h.cliente_id !== void 0) {
			if (!h.cliente_id) return {
				ok: false,
				error: "cliente_required",
				status: 400
			};
			headerPatch.cliente_id = h.cliente_id;
		}
		if (h.vendedor_id !== void 0) headerPatch.vendedor_id = h.vendedor_id || null;
		if (h.tipo_venta !== void 0) {
			if (!TIPOS_VENTA.includes(h.tipo_venta)) return {
				ok: false,
				error: "tipo_venta_invalid",
				status: 400
			};
			headerPatch.tipo_venta = h.tipo_venta;
			tipoVenta = h.tipo_venta;
		}
		if (h.comision_pct !== void 0) {
			if (!Number.isFinite(h.comision_pct) || h.comision_pct < 0) return {
				ok: false,
				error: "comision_invalid",
				status: 400
			};
			headerPatch.comision_pct = h.comision_pct;
			comisionPct = h.comision_pct;
		}
		if (h.modalidad_entrega !== void 0) {
			if (!MODALIDADES_ENTREGA.includes(h.modalidad_entrega)) return {
				ok: false,
				error: "modalidad_invalid",
				status: 400
			};
			headerPatch.modalidad_entrega = h.modalidad_entrega;
		}
		if (h.direccion_entrega !== void 0) headerPatch.direccion_entrega = h.direccion_entrega?.trim() || null;
		if (h.fecha_entrega_estimada !== void 0) headerPatch.fecha_entrega_estimada = normalizeDate(h.fecha_entrega_estimada);
		if (h.notas !== void 0) headerPatch.notas = h.notas?.trim() || null;
		if (h.estado !== void 0) {
			if (!ESTADOS_PEDIDO.includes(h.estado)) return {
				ok: false,
				error: "estado_invalid",
				status: 400
			};
			headerPatch.estado = h.estado;
		}
	}
	if (input.recalcular_precios && !locked) {
		const tipoPrecio = tipoVentaToPrecio(tipoVenta);
		const existingItems = await loadItemsForPedido(supabase, pedidoId);
		for (const item of existingItems) {
			const precio = await getPrecioVigente(supabase, item.presentacion_id, tipoPrecio);
			if (!precio) return {
				ok: false,
				error: `sin_precio:${item.presentacion_id}`,
				status: 400
			};
			const precioUnitario = Number(precio.precio);
			const subtotal = roundMoney(precioUnitario * item.cantidad);
			const { error } = await supabase.from("items_pedido").update({
				precio_unitario: precioUnitario,
				subtotal
			}).eq("id", item.id).eq("pedido_id", pedidoId);
			if (error) return {
				ok: false,
				error: "items_save_failed",
				status: 500
			};
		}
	}
	if (input.items && !locked) {
		const items = input.items;
		if (items.remove?.length) for (const itemId of items.remove) {
			const { error } = await supabase.from("items_pedido").delete().eq("id", itemId).eq("pedido_id", pedidoId);
			if (error) return {
				ok: false,
				error: "items_save_failed",
				status: 500
			};
		}
		if (items.update?.length) for (const change of items.update) {
			const cantidad = Number(change.cantidad);
			if (!change.id || !Number.isFinite(cantidad) || cantidad <= 0) return {
				ok: false,
				error: "items_invalid",
				status: 400
			};
			const { data: existing, error: existingError } = await supabase.from("items_pedido").select("precio_unitario").eq("id", change.id).eq("pedido_id", pedidoId).single();
			if (existingError || !existing) return {
				ok: false,
				error: "item_not_found",
				status: 400
			};
			const subtotal = roundMoney(Number(existing.precio_unitario) * cantidad);
			const { error } = await supabase.from("items_pedido").update({
				cantidad,
				subtotal
			}).eq("id", change.id).eq("pedido_id", pedidoId);
			if (error) return {
				ok: false,
				error: "items_save_failed",
				status: 500
			};
		}
		if (items.add?.length) {
			const tipoPrecio = tipoVentaToPrecio(tipoVenta);
			for (const add of items.add) {
				const cantidad = Number(add.cantidad);
				if (!add.presentacion_id || !Number.isFinite(cantidad) || cantidad <= 0) return {
					ok: false,
					error: "items_invalid",
					status: 400
				};
				const precio = await getPrecioVigente(supabase, add.presentacion_id, tipoPrecio);
				if (!precio) return {
					ok: false,
					error: `sin_precio:${add.presentacion_id}`,
					status: 400
				};
				const precioUnitario = Number(precio.precio);
				const subtotal = roundMoney(precioUnitario * cantidad);
				const { error } = await supabase.from("items_pedido").insert({
					pedido_id: pedidoId,
					presentacion_id: add.presentacion_id,
					cantidad,
					precio_unitario: precioUnitario,
					subtotal
				});
				if (error) return {
					ok: false,
					error: "items_save_failed",
					status: 500
				};
			}
		}
		const { count, error: countError } = await supabase.from("items_pedido").select("id", {
			count: "exact",
			head: true
		}).eq("pedido_id", pedidoId);
		if (countError) return {
			ok: false,
			error: "items_save_failed",
			status: 500
		};
		if ((count ?? 0) === 0) return {
			ok: false,
			error: "items_required",
			status: 400
		};
	}
	if (hasItemChanges || input.recalcular_precios || input.header?.comision_pct !== void 0) {
		const totals = await recalcTotals(supabase, pedidoId, comisionPct);
		headerPatch.total = totals.total;
		headerPatch.comision_monto = totals.comision_monto;
	}
	if (Object.keys(headerPatch).length > 0) {
		headerPatch.updated_at = (/* @__PURE__ */ new Date()).toISOString();
		const { error } = await supabase.from("pedidos").update(headerPatch).eq("id", pedidoId);
		if (error) return {
			ok: false,
			error: "save_failed",
			status: 500
		};
	}
	const { data: updatedPedido, error: updatedError } = await supabase.from("pedidos").select("total, comision_monto, comision_pct, estado, updated_at, tipo_venta, cliente_id, vendedor_id, modalidad_entrega, direccion_entrega, fecha_entrega_estimada, notas").eq("id", pedidoId).single();
	if (updatedError || !updatedPedido) return {
		ok: false,
		error: "save_failed",
		status: 500
	};
	return {
		ok: true,
		pedido: updatedPedido,
		items: await loadItemsForPedido(supabase, pedidoId)
	};
}
//#endregion
//#region src/pages/api/pedidos/[id].ts
var _id__exports = /* @__PURE__ */ __exportAll({ PATCH: () => PATCH });
var PATCH = async ({ params, request, cookies, locals }) => {
	if (!locals.user) return Response.json({ error: "unauthorized" }, { status: 401 });
	if (!tienePermisoCompleto(locals.perfil, "pedidos")) return Response.json({ error: "forbidden" }, { status: 403 });
	const id = params.id;
	if (!id) return Response.json({ error: "missing_id" }, { status: 400 });
	let body;
	try {
		body = await request.json();
	} catch {
		return Response.json({ error: "invalid_body" }, { status: 400 });
	}
	const result = await updatePedido(createSupabaseServerClient(request, cookies), id, body);
	if (!result.ok) return Response.json({ error: result.error }, { status: result.status });
	return Response.json(result);
};
//#endregion
//#region \0virtual:astro:page:src/pages/api/pedidos/[id]@_@ts
var page = () => _id__exports;
//#endregion
export { page };
