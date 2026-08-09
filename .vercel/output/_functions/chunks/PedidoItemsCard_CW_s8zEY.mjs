import { C as unescapeHTML, T as createAstro, _ as addAttribute, a as Fragment, c as renderSlot, d as renderTemplate, h as maybeRenderHead, i as renderComponent, t as spreadAttributes } from "./server_B4Y2MKkD.mjs";
import { t as createComponent } from "./compiler_D4838e34.mjs";
import { a as $$DialogFooter, c as $$DialogClose, i as $$DialogHeader, l as $$Dialog, n as $$DialogTrigger, o as $$DialogDescription, r as $$DialogTitle, s as $$DialogContent } from "./AdminLayout_B8UxaOUY.mjs";
import { a as TIPOS_VENTA, r as MODALIDADES_ENTREGA } from "./pedidos_G3-vgaE4.mjs";
import { a as labelEnum, i as TIPOS_CLIENTE, t as CATEGORIAS_CLIENTE } from "./clientes_BrM_i5Bq.mjs";
import { t as $$Button } from "./button_BoFB7WtK.mjs";
import { t as $$Input } from "./input_HqMYwL8Z.mjs";
import { a as $$CardContent, n as $$CardHeader, o as $$Card, t as $$CardTitle } from "./card_RcUzi9Ls.mjs";
import { t as $$Checkbox } from "./checkbox_8gh9fzAb.mjs";
import { t as $$Label } from "./label_3De5ABRo.mjs";
import { a as $$TableBody, c as $$NativeSelect, i as $$TableCell, n as $$TableHeader, o as $$Table, r as $$TableHead, s as $$NativeSelectOption, t as $$TableRow } from "./table_CWVHr6Gr.mjs";
import { t as formatDate } from "./format_CyLeKFNH.mjs";
import { tv } from "tailwind-variants";
//#region src/lib/pedidos/detail.ts
function unwrapOne(value) {
	if (!value) return null;
	return Array.isArray(value) ? value[0] ?? null : value;
}
async function fetchPedidoFormOptions(supabase) {
	const [{ data: clientes }, { data: vendedores }, { data: presentaciones }] = await Promise.all([
		supabase.from("clientes").select("id, razon_social, localidad").eq("activo", true).order("razon_social"),
		supabase.from("vendedores").select("id, nombre, comision_default").eq("activo", true).order("nombre"),
		supabase.from("presentaciones").select("id, sku, activo, productos ( codigo, nombre )").eq("activo", true).order("sku")
	]);
	const catalog = (presentaciones ?? []).map((p) => {
		const prod = unwrapOne(p.productos);
		return {
			presentacion_id: p.id,
			sku: p.sku,
			nombre: prod?.nombre ?? "—",
			producto_codigo: prod?.codigo ?? ""
		};
	});
	return {
		clientes: clientes ?? [],
		vendedores: vendedores ?? [],
		catalog
	};
}
async function fetchPedidoDetail(supabase, id) {
	const { data: pedidoRaw, error } = await supabase.from("pedidos").select(`
			*,
			clientes ( id, razon_social, localidad ),
			vendedores ( id, nombre )
		`).eq("id", id).single();
	if (error || !pedidoRaw) return {
		pedido: null,
		items: [],
		contingencias: [],
		error: error?.message ?? "not_found"
	};
	const cliente = unwrapOne(pedidoRaw.clientes);
	const vendedor = unwrapOne(pedidoRaw.vendedores);
	const pedido = {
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
		vendedor_nombre: vendedor?.nombre ?? null
	};
	const { data: itemsRaw } = await supabase.from("items_pedido").select(`
			id, presentacion_id, cantidad, precio_unitario, subtotal,
			presentaciones ( sku, productos ( nombre, codigo ) )
		`).eq("pedido_id", id);
	const items = (itemsRaw ?? []).map((item) => {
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
			producto_codigo: prod?.codigo ?? ""
		};
	});
	const { data: contingenciasRaw } = await supabase.from("contingencias").select("id, tipo, descripcion, estado, created_at, resuelto_at").eq("pedido_id", id).order("created_at", { ascending: false });
	return {
		pedido,
		items,
		contingencias: contingenciasRaw ?? [],
		error: null
	};
}
//#endregion
//#region src/components/clientes/ClienteEditModal.astro
var $$ClienteEditModal = createComponent(($$result, $$props, $$slots) => {
	return renderTemplate`${renderComponent($$result, "Dialog", $$Dialog, { "id": "editar-cliente-dialog" }, { "default": ($$result) => renderTemplate`${renderComponent($$result, "DialogContent", $$DialogContent, { "class": "max-w-lg" }, { "default": ($$result) => renderTemplate`${renderComponent($$result, "DialogHeader", $$DialogHeader, {}, { "default": ($$result) => renderTemplate`${renderComponent($$result, "DialogTitle", $$DialogTitle, {}, { "default": ($$result) => renderTemplate`Editar cliente` })}${renderComponent($$result, "DialogDescription", $$DialogDescription, {}, { "default": ($$result) => renderTemplate`Modificá los datos del cliente. Al guardar se actualizarán en el pedido.` })}` })}${maybeRenderHead($$result)}<form id="editar-cliente-form" class="grid gap-3"><input type="hidden" id="editar_cliente_id" name="cliente_id"><div class="grid gap-1.5">${renderComponent($$result, "Label", $$Label, { "for": "editar_razon_social" }, { "default": ($$result) => renderTemplate`Razón social` })}${renderComponent($$result, "Input", $$Input, {
		"id": "editar_razon_social",
		"name": "razon_social",
		"required": true
	})}</div><div class="grid gap-1.5">${renderComponent($$result, "Label", $$Label, { "for": "editar_cuit_dni" }, { "default": ($$result) => renderTemplate`CUIT/DNI` })}${renderComponent($$result, "Input", $$Input, {
		"id": "editar_cuit_dni",
		"name": "cuit_dni"
	})}</div><div class="grid gap-3 sm:grid-cols-2"><div class="grid gap-1.5">${renderComponent($$result, "Label", $$Label, { "for": "editar_tipo_cliente" }, { "default": ($$result) => renderTemplate`Tipo` })}${renderComponent($$result, "NativeSelect", $$NativeSelect, {
		"id": "editar_tipo_cliente",
		"name": "tipo_cliente"
	}, { "default": ($$result) => renderTemplate`${TIPOS_CLIENTE.map((t) => renderTemplate`${renderComponent($$result, "NativeSelectOption", $$NativeSelectOption, { "value": t }, { "default": ($$result) => renderTemplate`${labelEnum(t)}` })}`)}` })}</div><div class="grid gap-1.5">${renderComponent($$result, "Label", $$Label, { "for": "editar_categoria" }, { "default": ($$result) => renderTemplate`Categoría` })}${renderComponent($$result, "NativeSelect", $$NativeSelect, {
		"id": "editar_categoria",
		"name": "categoria"
	}, { "default": ($$result) => renderTemplate`${CATEGORIAS_CLIENTE.map((c) => renderTemplate`${renderComponent($$result, "NativeSelectOption", $$NativeSelectOption, { "value": c }, { "default": ($$result) => renderTemplate`${labelEnum(c)}` })}`)}` })}</div></div><div class="grid gap-1.5">${renderComponent($$result, "Label", $$Label, { "for": "editar_direccion" }, { "default": ($$result) => renderTemplate`Dirección principal` })}${renderComponent($$result, "Input", $$Input, {
		"id": "editar_direccion",
		"name": "direccion"
	})}</div><div class="grid gap-1.5">${renderComponent($$result, "Label", $$Label, { "for": "editar_localidad" }, { "default": ($$result) => renderTemplate`Localidad` })}${renderComponent($$result, "Input", $$Input, {
		"id": "editar_localidad",
		"name": "localidad"
	})}</div><div class="grid gap-1.5">${renderComponent($$result, "Label", $$Label, { "for": "editar_contacto_telefono" }, { "default": ($$result) => renderTemplate`Teléfono` })}${renderComponent($$result, "Input", $$Input, {
		"id": "editar_contacto_telefono",
		"name": "contacto_telefono",
		"type": "tel"
	})}</div><p id="editar-cliente-error" class="text-error text-sm" aria-live="polite"></p>${renderComponent($$result, "DialogFooter", $$DialogFooter, {}, { "default": ($$result) => renderTemplate`${renderComponent($$result, "DialogClose", $$DialogClose, { "asChild": true }, { "default": ($$result) => renderTemplate`${renderComponent($$result, "Button", $$Button, {
		"type": "button",
		"variant": "outline"
	}, { "default": ($$result) => renderTemplate`Cancelar` })}` })}${renderComponent($$result, "Button", $$Button, { "type": "submit" }, { "default": ($$result) => renderTemplate`Guardar cambios` })}` })}</form>` })}` })}`;
}, "/Users/ignaciomallaviabarrena/Documents/programacion/Admin Buenos Vientos/admin-buenos-vientos/src/components/clientes/ClienteEditModal.astro", void 0);
//#endregion
//#region src/components/clientes/DireccionCreateModal.astro
var $$DireccionCreateModal = createComponent(($$result, $$props, $$slots) => {
	return renderTemplate`${renderComponent($$result, "Dialog", $$Dialog, { "id": "nueva-direccion-dialog" }, { "default": ($$result) => renderTemplate`${renderComponent($$result, "DialogContent", $$DialogContent, { "class": "max-w-lg" }, { "default": ($$result) => renderTemplate`${renderComponent($$result, "DialogHeader", $$DialogHeader, {}, { "default": ($$result) => renderTemplate`${renderComponent($$result, "DialogTitle", $$DialogTitle, {}, { "default": ($$result) => renderTemplate`Nueva dirección` })}${renderComponent($$result, "DialogDescription", $$DialogDescription, {}, { "default": ($$result) => renderTemplate`Agregá una dirección de entrega para el cliente seleccionado.` })}` })}${maybeRenderHead($$result)}<form id="nueva-direccion-form" class="grid gap-3"><div class="grid gap-1.5">${renderComponent($$result, "Label", $$Label, { "for": "nueva_direccion_alias" }, { "default": ($$result) => renderTemplate`Alias` })}${renderComponent($$result, "Input", $$Input, {
		"id": "nueva_direccion_alias",
		"name": "alias",
		"placeholder": "Depósito, sucursal…"
	})}</div><div class="grid gap-1.5">${renderComponent($$result, "Label", $$Label, { "for": "nueva_direccion_direccion" }, { "default": ($$result) => renderTemplate`Dirección` })}${renderComponent($$result, "Input", $$Input, {
		"id": "nueva_direccion_direccion",
		"name": "direccion",
		"required": true
	})}</div><div class="grid gap-1.5">${renderComponent($$result, "Label", $$Label, { "for": "nueva_direccion_localidad" }, { "default": ($$result) => renderTemplate`Localidad` })}${renderComponent($$result, "Input", $$Input, {
		"id": "nueva_direccion_localidad",
		"name": "localidad"
	})}</div><label class="flex items-center gap-2 text-sm">${renderComponent($$result, "Checkbox", $$Checkbox, {
		"id": "nueva_direccion_predeterminada",
		"name": "predeterminada"
	})}Marcar como predeterminada</label><p id="nueva-direccion-error" class="text-error text-sm" aria-live="polite"></p>${renderComponent($$result, "DialogFooter", $$DialogFooter, {}, { "default": ($$result) => renderTemplate`${renderComponent($$result, "DialogClose", $$DialogClose, { "asChild": true }, { "default": ($$result) => renderTemplate`${renderComponent($$result, "Button", $$Button, {
		"type": "button",
		"variant": "outline"
	}, { "default": ($$result) => renderTemplate`Cancelar` })}` })}${renderComponent($$result, "Button", $$Button, { "type": "submit" }, { "default": ($$result) => renderTemplate`Agregar dirección` })}` })}</form>` })}` })}`;
}, "/Users/ignaciomallaviabarrena/Documents/programacion/Admin Buenos Vientos/admin-buenos-vientos/src/components/clientes/DireccionCreateModal.astro", void 0);
//#endregion
//#region src/components/clientes/DireccionEditModal.astro
var $$DireccionEditModal = createComponent(($$result, $$props, $$slots) => {
	return renderTemplate`${renderComponent($$result, "Dialog", $$Dialog, { "id": "editar-direccion-dialog" }, { "default": ($$result) => renderTemplate`${renderComponent($$result, "DialogContent", $$DialogContent, { "class": "max-w-lg" }, { "default": ($$result) => renderTemplate`${renderComponent($$result, "DialogHeader", $$DialogHeader, {}, { "default": ($$result) => renderTemplate`${renderComponent($$result, "DialogTitle", $$DialogTitle, {}, { "default": ($$result) => renderTemplate`Editar dirección` })}${renderComponent($$result, "DialogDescription", $$DialogDescription, { "id": "editar-direccion-description" }, { "default": ($$result) => renderTemplate`Modificá la dirección seleccionada.` })}` })}${maybeRenderHead($$result)}<form id="editar-direccion-form" class="grid gap-3"><input type="hidden" id="editar_direccion_id" name="direccion_id"><div id="editar-direccion-alias-wrap" class="grid gap-1.5">${renderComponent($$result, "Label", $$Label, { "for": "editar_direccion_alias" }, { "default": ($$result) => renderTemplate`Alias` })}${renderComponent($$result, "Input", $$Input, {
		"id": "editar_direccion_alias",
		"name": "alias",
		"placeholder": "Depósito, sucursal…"
	})}</div><div class="grid gap-1.5">${renderComponent($$result, "Label", $$Label, { "for": "editar_direccion_direccion" }, { "default": ($$result) => renderTemplate`Dirección` })}${renderComponent($$result, "Input", $$Input, {
		"id": "editar_direccion_direccion",
		"name": "direccion",
		"required": true
	})}</div><div class="grid gap-1.5">${renderComponent($$result, "Label", $$Label, { "for": "editar_direccion_localidad" }, { "default": ($$result) => renderTemplate`Localidad` })}${renderComponent($$result, "Input", $$Input, {
		"id": "editar_direccion_localidad",
		"name": "localidad"
	})}</div><label id="editar-direccion-predeterminada-wrap" class="flex items-center gap-2 text-sm">${renderComponent($$result, "Checkbox", $$Checkbox, {
		"id": "editar_direccion_predeterminada",
		"name": "predeterminada"
	})}Marcar como predeterminada</label><p id="editar-direccion-error" class="text-error text-sm" aria-live="polite"></p>${renderComponent($$result, "DialogFooter", $$DialogFooter, {}, { "default": ($$result) => renderTemplate`${renderComponent($$result, "DialogClose", $$DialogClose, { "asChild": true }, { "default": ($$result) => renderTemplate`${renderComponent($$result, "Button", $$Button, {
		"type": "button",
		"variant": "outline"
	}, { "default": ($$result) => renderTemplate`Cancelar` })}` })}${renderComponent($$result, "Button", $$Button, { "type": "submit" }, { "default": ($$result) => renderTemplate`Guardar cambios` })}` })}</form>` })}` })}`;
}, "/Users/ignaciomallaviabarrena/Documents/programacion/Admin Buenos Vientos/admin-buenos-vientos/src/components/clientes/DireccionEditModal.astro", void 0);
//#endregion
//#region src/components/starwind/textarea/variants.ts
var textarea = tv({
	base: [
		"border-input dark:bg-input/30 text-foreground ring-offset-background min-h-10 w-full rounded-md border bg-transparent shadow-xs",
		"focus-visible:border-outline focus-visible:ring-outline/50 transition-[color,box-shadow] focus-visible:ring-3",
		"file:text-foreground file:border-0 file:bg-transparent file:text-sm file:font-medium",
		"disabled:cursor-not-allowed disabled:opacity-50",
		"aria-invalid:border-error aria-invalid:focus-visible:ring-error/40",
		"peer placeholder:text-muted-foreground"
	],
	variants: { size: {
		sm: "min-h-9 px-2 py-1 text-sm",
		md: "min-h-10 px-3 py-2 text-base",
		lg: "min-h-12 px-4 py-3 text-lg"
	} },
	defaultVariants: { size: "md" }
});
//#endregion
//#region src/components/starwind/textarea/Textarea.astro
createAstro("https://astro.build");
var $$Textarea = createComponent(($$result, $$props, $$slots) => {
	const Astro = $$result.createAstro($$props, $$slots);
	Astro.self = $$Textarea;
	const { size, class: className, ...rest } = Astro.props;
	return renderTemplate`${maybeRenderHead($$result)}<textarea${addAttribute(textarea({
		size,
		class: className
	}), "class")}${spreadAttributes(rest)} data-slot="textarea"></textarea>`;
}, "/Users/ignaciomallaviabarrena/Documents/programacion/Admin Buenos Vientos/admin-buenos-vientos/src/components/starwind/textarea/Textarea.astro", void 0);
//#endregion
//#region node_modules/.pnpm/@tabler+icons-astro@3.46.0_astro@7.1.6/node_modules/@tabler/icons-astro/dist/esm/defaultAttributes.mjs
/**
* @license @tabler/icons-astro v3.46.0 - MIT
*
* This source code is licensed under the MIT license.
* See the LICENSE file in the root directory of this source tree.
*/
var defaultAttributes = {
	outline: {
		xmlns: "http://www.w3.org/2000/svg",
		width: 24,
		height: 24,
		viewBox: "0 0 24 24",
		fill: "none",
		stroke: "currentColor",
		"stroke-width": 2,
		"stroke-linecap": "round",
		"stroke-linejoin": "round"
	},
	filled: {
		xmlns: "http://www.w3.org/2000/svg",
		width: 24,
		height: 24,
		viewBox: "0 0 24 24",
		fill: "currentColor",
		stroke: "none"
	}
};
//#endregion
//#region node_modules/.pnpm/@tabler+icons-astro@3.46.0_astro@7.1.6/node_modules/@tabler/icons-astro/dist/esm/createTablerIcon.mjs
/**
* @license @tabler/icons-astro v3.46.0 - MIT
*
* This source code is licensed under the MIT license.
* See the LICENSE file in the root directory of this source tree.
*/
var createTablerIcon = (name, iconNode, type = "outline") => {
	const base = defaultAttributes[type];
	const nodeHtml = iconNode.map(([tag, attrs]) => `<${tag}${String(spreadAttributes(attrs))}></${tag}>`).join("");
	return createComponent((result, props, slots) => {
		const { size = 24, color, stroke, strokeWidth, title, class: className, ...rest } = props ?? {};
		const colorAttributes = type === "filled" ? { fill: color ?? "currentColor" } : {
			stroke: color ?? "currentColor",
			"stroke-width": stroke ?? strokeWidth ?? base["stroke-width"]
		};
		const attributes = {
			...base,
			...colorAttributes,
			width: size,
			height: size,
			class: `tabler-icon tabler-icon-${name}${className ? ` ${className}` : ""}`,
			...rest
		};
		return renderTemplate`<svg${spreadAttributes(attributes)}>${title != null ? renderTemplate`<title>${title}</title>` : ""}${unescapeHTML(nodeHtml)}${slots?.default ? renderSlot(result, slots.default) : ""}</svg>`;
	}, "tabler-icon", void 0);
};
//#endregion
//#region node_modules/.pnpm/@tabler+icons-astro@3.46.0_astro@7.1.6/node_modules/@tabler/icons-astro/dist/esm/icons/map-pin-plus.mjs
/**
* @license @tabler/icons-astro v3.46.0 - MIT
*
* This source code is licensed under the MIT license.
* See the LICENSE file in the root directory of this source tree.
*/
var IconMapPinPlus = createTablerIcon("map-pin-plus", [
	["path", { "d": "M9 11a3 3 0 1 0 6 0a3 3 0 0 0 -6 0" }],
	["path", { "d": "M12.794 21.322a2 2 0 0 1 -2.207 -.422l-4.244 -4.243a8 8 0 1 1 13.59 -4.616" }],
	["path", { "d": "M16 19h6" }],
	["path", { "d": "M19 16v6" }]
], "outline");
//#endregion
//#region node_modules/.pnpm/@tabler+icons-astro@3.46.0_astro@7.1.6/node_modules/@tabler/icons-astro/dist/esm/icons/pencil-pin.mjs
/**
* @license @tabler/icons-astro v3.46.0 - MIT
*
* This source code is licensed under the MIT license.
* See the LICENSE file in the root directory of this source tree.
*/
var IconPencilPin = createTablerIcon("pencil-pin", [
	["path", { "d": "M4 20h4l10.5 -10.5a2.828 2.828 0 1 0 -4 -4l-10.5 10.5v4" }],
	["path", { "d": "M13.5 6.5l4 4" }],
	["path", { "d": "M21.121 20.121a3 3 0 1 0 -4.242 0c.418 .419 1.125 1.045 2.121 1.879c1.051 -.89 1.759 -1.516 2.121 -1.879" }],
	["path", { "d": "M19 18v.01" }]
], "outline");
//#endregion
//#region node_modules/.pnpm/@tabler+icons-astro@3.46.0_astro@7.1.6/node_modules/@tabler/icons-astro/dist/esm/icons/pencil.mjs
/**
* @license @tabler/icons-astro v3.46.0 - MIT
*
* This source code is licensed under the MIT license.
* See the LICENSE file in the root directory of this source tree.
*/
var IconPencil = createTablerIcon("pencil", [["path", { "d": "M4 20h4l10.5 -10.5a2.828 2.828 0 1 0 -4 -4l-10.5 10.5v4" }], ["path", { "d": "M13.5 6.5l4 4" }]], "outline");
//#endregion
//#region node_modules/.pnpm/@tabler+icons-astro@3.46.0_astro@7.1.6/node_modules/@tabler/icons-astro/dist/esm/icons/user-plus.mjs
/**
* @license @tabler/icons-astro v3.46.0 - MIT
*
* This source code is licensed under the MIT license.
* See the LICENSE file in the root directory of this source tree.
*/
var IconUserPlus = createTablerIcon("user-plus", [
	["path", { "d": "M8 7a4 4 0 1 0 8 0a4 4 0 0 0 -8 0" }],
	["path", { "d": "M16 19h6" }],
	["path", { "d": "M19 16v6" }],
	["path", { "d": "M6 21v-2a4 4 0 0 1 4 -4h4" }]
], "outline");
//#endregion
//#region src/components/pedidos/PedidoCabeceraCard.astro
createAstro("https://astro.build");
var $$PedidoCabeceraCard = createComponent(($$result, $$props, $$slots) => {
	const Astro = $$result.createAstro($$props, $$slots);
	Astro.self = $$PedidoCabeceraCard;
	const { mode, clientes, vendedores, pedido, editable: editableProp } = Astro.props;
	const isCreate = mode === "create";
	const editable = editableProp ?? isCreate;
	return renderTemplate`${renderComponent($$result, "Card", $$Card, { "class": "lg:col-span-1" }, { "default": ($$result) => renderTemplate`${renderComponent($$result, "CardHeader", $$CardHeader, {}, { "default": ($$result) => renderTemplate`${renderComponent($$result, "CardTitle", $$CardTitle, {}, { "default": ($$result) => renderTemplate`Cabecera` })}` })}${renderComponent($$result, "CardContent", $$CardContent, { "class": "grid gap-3" }, { "default": ($$result) => renderTemplate`${maybeRenderHead($$result)}<div class="grid gap-1.5">${renderComponent($$result, "Label", $$Label, { "for": "cliente_id" }, { "default": ($$result) => renderTemplate`Cliente` })}<div class="flex gap-2">${editable ? renderTemplate`${renderComponent($$result, "Fragment", Fragment, {}, { "default": ($$result) => renderTemplate`${renderComponent($$result, "NativeSelect", $$NativeSelect, {
		"id": "cliente_id",
		"name": isCreate ? "cliente_id" : void 0,
		"required": isCreate || void 0,
		"data-header-field": isCreate ? void 0 : "cliente_id",
		"value": pedido?.cliente_id ?? "",
		"class": "min-w-0 flex-1"
	}, { "default": ($$result) => renderTemplate`${renderComponent($$result, "NativeSelectOption", $$NativeSelectOption, { "value": "" }, { "default": ($$result) => renderTemplate`Seleccionar…` })}${clientes.map((c) => renderTemplate`${renderComponent($$result, "NativeSelectOption", $$NativeSelectOption, {
		"value": c.id,
		"selected": !isCreate && pedido?.cliente_id === c.id
	}, { "default": ($$result) => renderTemplate`${c.razon_social}` })}`)}` })}${isCreate && renderTemplate`${renderComponent($$result, "DialogTrigger", $$DialogTrigger, {
		"asChild": true,
		"for": "nuevo-cliente-dialog"
	}, { "default": ($$result) => renderTemplate`${renderComponent($$result, "Button", $$Button, {
		"type": "button",
		"variant": "outline",
		"size": "icon",
		"title": "Crear cliente",
		"aria-label": "Crear cliente"
	}, { "default": ($$result) => renderTemplate`${renderComponent($$result, "IconUserPlus", IconUserPlus, { "class": "size-4" })}` })}` })}`}${renderComponent($$result, "Button", $$Button, {
		"type": "button",
		"id": "btn-editar-cliente",
		"variant": "outline",
		"size": "icon",
		"title": "Editar cliente",
		"aria-label": "Editar cliente",
		"disabled": isCreate ? true : !pedido?.cliente_id,
		"class": isCreate || !pedido?.cliente_id ? "pointer-events-none opacity-50" : "",
		"aria-disabled": isCreate || !pedido?.cliente_id ? "true" : void 0
	}, { "default": ($$result) => renderTemplate`${renderComponent($$result, "IconPencil", IconPencil, { "class": "size-4" })}` })}` })}` : renderTemplate`${renderComponent($$result, "Fragment", Fragment, {}, { "default": ($$result) => renderTemplate`<p class="min-w-0 flex-1">${pedido?.cliente_razon_social ?? "—"}</p>${pedido?.cliente_id && renderTemplate`${renderComponent($$result, "Button", $$Button, {
		"href": `/clientes/${pedido.cliente_id}`,
		"variant": "outline",
		"size": "icon",
		"title": "Ver cliente",
		"aria-label": "Ver cliente"
	}, { "default": ($$result) => renderTemplate`${renderComponent($$result, "IconPencil", IconPencil, { "class": "size-4" })}` })}`}` })}`}</div></div><div class="grid gap-1.5">${renderComponent($$result, "Label", $$Label, { "for": "tipo_venta" }, { "default": ($$result) => renderTemplate`Tipo de venta` })}${editable ? renderTemplate`${renderComponent($$result, "NativeSelect", $$NativeSelect, {
		"id": "tipo_venta",
		"name": isCreate ? "tipo_venta" : void 0,
		"required": isCreate || void 0,
		"data-header-field": isCreate ? void 0 : "tipo_venta",
		"value": pedido?.tipo_venta ?? ""
	}, { "default": ($$result) => renderTemplate`${TIPOS_VENTA.map((t) => renderTemplate`${renderComponent($$result, "NativeSelectOption", $$NativeSelectOption, {
		"value": t,
		"selected": !isCreate && pedido?.tipo_venta === t
	}, { "default": ($$result) => renderTemplate`${t}` })}`)}` })}` : renderTemplate`<p class="capitalize">${pedido?.tipo_venta}</p>`}</div><div class="grid gap-1.5">${renderComponent($$result, "Label", $$Label, { "for": "vendedor_id" }, { "default": ($$result) => renderTemplate`Vendedor` })}${editable ? renderTemplate`${renderComponent($$result, "NativeSelect", $$NativeSelect, {
		"id": "vendedor_id",
		"name": isCreate ? "vendedor_id" : void 0,
		"data-header-field": isCreate ? void 0 : "vendedor_id",
		"value": pedido?.vendedor_id ?? ""
	}, { "default": ($$result) => renderTemplate`${renderComponent($$result, "NativeSelectOption", $$NativeSelectOption, { "value": "" }, { "default": ($$result) => renderTemplate`Sin vendedor` })}${vendedores.map((v) => renderTemplate`${renderComponent($$result, "NativeSelectOption", $$NativeSelectOption, {
		"value": v.id,
		"data-comision": v.comision_default,
		"selected": !isCreate && pedido?.vendedor_id === v.id
	}, { "default": ($$result) => renderTemplate`${v.nombre}` })}`)}` })}` : renderTemplate`<p>${pedido?.vendedor_nombre ?? "—"}</p>`}</div><div class="grid gap-1.5">${renderComponent($$result, "Label", $$Label, { "for": "modalidad_entrega" }, { "default": ($$result) => renderTemplate`Entrega` })}${editable ? renderTemplate`${renderComponent($$result, "NativeSelect", $$NativeSelect, {
		"id": "modalidad_entrega",
		"name": isCreate ? "modalidad_entrega" : void 0,
		"required": isCreate || void 0,
		"data-header-field": isCreate ? void 0 : "modalidad_entrega",
		"value": pedido?.modalidad_entrega ?? ""
	}, { "default": ($$result) => renderTemplate`${MODALIDADES_ENTREGA.map((m) => renderTemplate`${renderComponent($$result, "NativeSelectOption", $$NativeSelectOption, {
		"value": m,
		"selected": !isCreate && pedido?.modalidad_entrega === m
	}, { "default": ($$result) => renderTemplate`${m.replaceAll("_", " ")}` })}`)}` })}` : renderTemplate`<p class="capitalize">${pedido?.modalidad_entrega?.replaceAll("_", " ")}</p>`}</div><div class="grid gap-1.5">${renderComponent($$result, "Label", $$Label, { "for": "direccion_select" }, { "default": ($$result) => renderTemplate`Dirección` })}${editable ? renderTemplate`${renderComponent($$result, "Fragment", Fragment, {}, { "default": ($$result) => renderTemplate`<div class="flex justify-between gap-2">${renderComponent($$result, "NativeSelect", $$NativeSelect, {
		"id": "direccion_select",
		"disabled": isCreate ? true : !pedido?.cliente_id,
		"class": "grow"
	}, { "default": ($$result) => renderTemplate`${renderComponent($$result, "NativeSelectOption", $$NativeSelectOption, { "value": "" }, { "default": ($$result) => renderTemplate`${isCreate ? "Elegí un cliente primero…" : "Cargando…"}` })}` })}<input type="hidden" id="direccion_entrega"${addAttribute(isCreate ? "direccion_entrega" : void 0, "name")}${addAttribute(pedido?.direccion_entrega ?? "", "value")}><div id="direccion-links" class="hidden flex items-center gap-1 text-sm">${renderComponent($$result, "Button", $$Button, {
		"type": "button",
		"id": "btn-editar-direccion",
		"variant": "outline",
		"disabled": true,
		"size": "sm",
		"title": "Editar dirección",
		"aria-label": "Editar dirección"
	}, { "default": ($$result) => renderTemplate`${renderComponent($$result, "IconPencilPin", IconPencilPin, { "class": "size-4" })}` })}${renderComponent($$result, "Button", $$Button, {
		"type": "button",
		"id": "btn-nueva-direccion",
		"variant": "outline",
		"disabled": true,
		"size": "sm",
		"title": "Agregar dirección",
		"aria-label": "Agregar dirección"
	}, { "default": ($$result) => renderTemplate`${renderComponent($$result, "IconMapPinPlus", IconMapPinPlus, { "class": "size-4" })}` })}</div></div><div id="direccion-ficha" class="hidden rounded-md border p-3 text-sm"></div><p id="direccion-empty" class="text-muted-foreground hidden text-sm">Este cliente no tiene direcciones cargadas.${" "}<button type="button" id="btn-cargar-direccion" class="hover:underline disabled:opacity-50" disabled>Agregar dirección</button></p>` })}` : renderTemplate`<div class="rounded-md border p-3 text-sm">${pedido?.direccion_entrega ? renderTemplate`<p>${pedido.direccion_entrega}</p>` : renderTemplate`<p class="text-muted-foreground">—</p>`}</div>`}</div><div class="grid gap-1.5">${renderComponent($$result, "Label", $$Label, { "for": "fecha_entrega_estimada" }, { "default": ($$result) => renderTemplate`Fecha entrega est.` })}${editable ? renderTemplate`${renderComponent($$result, "Input", $$Input, {
		"id": "fecha_entrega_estimada",
		"name": isCreate ? "fecha_entrega_estimada" : void 0,
		"data-header-field": isCreate ? void 0 : "fecha_entrega_estimada",
		"type": "date",
		"value": pedido?.fecha_entrega_estimada ?? ""
	})}` : renderTemplate`<p>${formatDate(pedido?.fecha_entrega_estimada ?? null)}</p>`}</div><div class="grid gap-1.5">${renderComponent($$result, "Label", $$Label, { "for": "notas" }, { "default": ($$result) => renderTemplate`Notas` })}${editable ? renderTemplate`${renderComponent($$result, "Textarea", $$Textarea, {
		"id": "notas",
		"name": isCreate ? "notas" : void 0,
		"data-header-field": isCreate ? void 0 : "notas",
		"rows": 3,
		"value": pedido?.notas ?? ""
	})}` : renderTemplate`<p>${pedido?.notas ?? "—"}</p>`}</div>${renderSlot($$result, $$slots["footer"])}` })}` })}`;
}, "/Users/ignaciomallaviabarrena/Documents/programacion/Admin Buenos Vientos/admin-buenos-vientos/src/components/pedidos/PedidoCabeceraCard.astro", void 0);
//#endregion
//#region src/components/pedidos/PedidoItemsCard.astro
createAstro("https://astro.build");
var $$PedidoItemsCard = createComponent(($$result, $$props, $$slots) => {
	const Astro = $$result.createAstro($$props, $$slots);
	Astro.self = $$PedidoItemsCard;
	const { mode, catalog, editable: editableProp, initialTotal = "$ 0", initialComision, showComision = false, emptyMessage = mode === "create" ? "Sin ítems todavía." : "Cargando…" } = Astro.props;
	const editable = editableProp ?? mode === "create";
	const colSpan = editable ? 5 : 4;
	return renderTemplate`${renderComponent($$result, "Card", $$Card, { "class": "lg:col-span-2" }, { "default": ($$result) => renderTemplate`${renderComponent($$result, "CardHeader", $$CardHeader, {}, { "default": ($$result) => renderTemplate`${renderComponent($$result, "CardTitle", $$CardTitle, {}, { "default": ($$result) => renderTemplate`Ítems` })}` })}${renderComponent($$result, "CardContent", $$CardContent, { "class": "grid gap-4" }, { "default": ($$result) => renderTemplate`${editable && renderTemplate`${maybeRenderHead($$result)}<div class="grid gap-3 md:grid-cols-4"><div class="grid gap-1.5 md:col-span-2">${renderComponent($$result, "Label", $$Label, { "for": "presentacion_id" }, { "default": ($$result) => renderTemplate`Presentación` })}<select id="presentacion_id" class="border-input bg-background h-9 w-full rounded-md border px-3 text-sm">${catalog.map((c) => renderTemplate`<option${addAttribute(c.presentacion_id, "value")}>${c.producto_codigo} · ${c.nombre} · ${c.sku}</option>`)}</select></div><div class="grid gap-1.5">${renderComponent($$result, "Label", $$Label, { "for": "cantidad" }, { "default": ($$result) => renderTemplate`Cantidad` })}${renderComponent($$result, "Input", $$Input, {
		"id": "cantidad",
		"type": "number",
		"min": "0.001",
		"step": "0.001",
		"value": "1"
	})}</div><div class="flex items-end">${renderComponent($$result, "Button", $$Button, {
		"id": "add-linea",
		"type": "button",
		"variant": "outline",
		"class": "w-full"
	}, { "default": ($$result) => renderTemplate`Agregar` })}</div></div>`}<p id="lineas-error" class="text-error text-sm" aria-live="polite"></p><div class="overflow-x-auto rounded-lg border">${renderComponent($$result, "Table", $$Table, {}, { "default": ($$result) => renderTemplate`${renderComponent($$result, "TableHeader", $$TableHeader, {}, { "default": ($$result) => renderTemplate`${renderComponent($$result, "TableRow", $$TableRow, {}, { "default": ($$result) => renderTemplate`${renderComponent($$result, "TableHead", $$TableHead, {}, { "default": ($$result) => renderTemplate`Producto` })}${renderComponent($$result, "TableHead", $$TableHead, { "class": "text-right" }, { "default": ($$result) => renderTemplate`Cant.` })}${renderComponent($$result, "TableHead", $$TableHead, { "class": "text-right" }, { "default": ($$result) => renderTemplate`P. unit.` })}${renderComponent($$result, "TableHead", $$TableHead, { "class": "text-right" }, { "default": ($$result) => renderTemplate`Subtotal` })}${editable && renderTemplate`${renderComponent($$result, "TableHead", $$TableHead, {})}`}` })}` })}${renderComponent($$result, "TableBody", $$TableBody, { "id": "items-body" }, { "default": ($$result) => renderTemplate`${renderComponent($$result, "TableRow", $$TableRow, {}, { "default": ($$result) => renderTemplate`${renderComponent($$result, "TableCell", $$TableCell, {
		"colspan": colSpan,
		"class": "text-muted-foreground text-center"
	}, { "default": ($$result) => renderTemplate`${emptyMessage}` })}` })}` })}` })}</div><div class="flex items-center justify-between gap-3"><div><p class="text-lg font-semibold">Total: <span id="pedido-total">${initialTotal}</span></p>${showComision && renderTemplate`<p class="text-muted-foreground text-sm">Comisión: <span id="pedido-comision">${initialComision}</span></p>`}</div>${renderSlot($$result, $$slots["actions"])}</div>` })}` })}`;
}, "/Users/ignaciomallaviabarrena/Documents/programacion/Admin Buenos Vientos/admin-buenos-vientos/src/components/pedidos/PedidoItemsCard.astro", void 0);
//#endregion
export { $$DireccionCreateModal as a, fetchPedidoFormOptions as c, $$DireccionEditModal as i, $$PedidoCabeceraCard as n, $$ClienteEditModal as o, $$Textarea as r, fetchPedidoDetail as s, $$PedidoItemsCard as t };
