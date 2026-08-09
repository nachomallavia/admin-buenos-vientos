import type { APIRoute } from "astro";
import { tienePermisoCompleto } from "@/lib/auth/perfil";
import {
	MODALIDADES_ENTREGA,
	TIPOS_VENTA,
	tipoVentaToPrecio,
	type TipoVenta,
} from "@/lib/domain/pedidos";
import { getPrecioVigente } from "@/lib/domain/precios";
import { pedidoFriendlyPath, withSearch } from "@/lib/routing/friendly";
import { createSupabaseServerClient } from "@/lib/supabase/server";

type ItemInput = {
	presentacion_id: string;
	cantidad: number;
};

export const POST: APIRoute = async ({ request, cookies, redirect, locals }) => {
	if (!locals.user) {
		return redirect("/login");
	}
	if (!tienePermisoCompleto(locals.perfil, "pedidos")) {
		return redirect("/sin-acceso");
	}

	const form = await request.formData();
	const clienteId = form.get("cliente_id")?.toString();
	const vendedorId = form.get("vendedor_id")?.toString() || null;
	const tipoVenta = form.get("tipo_venta")?.toString() as TipoVenta;
	const modalidad = form.get("modalidad_entrega")?.toString();
	const direccion = form.get("direccion_entrega")?.toString()?.trim() || null;
	const fechaEntrega = form.get("fecha_entrega_estimada")?.toString() || null;
	const notas = form.get("notas")?.toString()?.trim() || null;
	const comisionPct = Number(form.get("comision_pct") ?? 0);
	const itemsRaw = form.get("items")?.toString();

	if (
		!clienteId ||
		!tipoVenta ||
		!TIPOS_VENTA.includes(tipoVenta) ||
		!modalidad ||
		!MODALIDADES_ENTREGA.includes(modalidad as (typeof MODALIDADES_ENTREGA)[number]) ||
		!itemsRaw
	) {
		return redirect("/pedidos/nuevo?error=missing");
	}

	let items: ItemInput[];
	try {
		items = JSON.parse(itemsRaw) as ItemInput[];
	} catch {
		return redirect("/pedidos/nuevo?error=items");
	}

	if (!Array.isArray(items) || items.length === 0) {
		return redirect("/pedidos/nuevo?error=items");
	}

	const supabase = createSupabaseServerClient(request, cookies);
	const tipoPrecio = tipoVentaToPrecio(tipoVenta);

	const lineas: {
		presentacion_id: string;
		cantidad: number;
		precio_unitario: number;
		subtotal: number;
	}[] = [];

	for (const item of items) {
		const cantidad = Number(item.cantidad);
		if (!item.presentacion_id || !Number.isFinite(cantidad) || cantidad <= 0) {
			return redirect("/pedidos/nuevo?error=items");
		}
		const precio = await getPrecioVigente(supabase, item.presentacion_id, tipoPrecio);
		if (!precio) {
			return redirect(`/pedidos/nuevo?error=sin_precio&sku=${item.presentacion_id}`);
		}
		const subtotal = Math.round(precio.precio * cantidad * 100) / 100;
		lineas.push({
			presentacion_id: item.presentacion_id,
			cantidad,
			precio_unitario: Number(precio.precio),
			subtotal,
		});
	}

	const total = lineas.reduce((acc, l) => acc + l.subtotal, 0);
	const comision = Number.isFinite(comisionPct) ? comisionPct : 0;
	const comisionMonto = Math.round(total * (comision / 100) * 100) / 100;

	const { data: pedido, error: pedidoError } = await supabase
		.from("pedidos")
		.insert({
			cliente_id: clienteId,
			vendedor_id: vendedorId,
			usuario_id: locals.user?.id ?? null,
			tipo_venta: tipoVenta,
			estado: "pendiente",
			estado_pago: "sin_pago",
			monto_pagado: 0,
			modalidad_entrega: modalidad,
			direccion_entrega: direccion,
			fecha_entrega_estimada: fechaEntrega,
			notas,
			total,
			comision_pct: comision,
			comision_monto: comisionMonto,
		})
		.select("id, numero")
		.single();

	if (pedidoError || !pedido) {
		console.error("[pedidos.create]", pedidoError?.message);
		return redirect("/pedidos/nuevo?error=save");
	}

	const { error: itemsError } = await supabase.from("items_pedido").insert(
		lineas.map((l) => ({
			pedido_id: pedido.id,
			...l,
		})),
	);

	if (itemsError) {
		console.error("[pedidos.create.items]", itemsError.message);
		await supabase.from("pedidos").delete().eq("id", pedido.id);
		return redirect("/pedidos/nuevo?error=items_save");
	}

	return redirect(withSearch(pedidoFriendlyPath(pedido.numero), { ok: "1" }));
};
