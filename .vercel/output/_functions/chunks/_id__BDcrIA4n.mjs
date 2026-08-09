import { r as __exportAll } from "./rolldown-runtime_BMI-E3GI.mjs";
import { C as unescapeHTML, T as createAstro, _ as addAttribute, a as Fragment, d as renderTemplate, h as maybeRenderHead, i as renderComponent } from "./server_B4Y2MKkD.mjs";
import { t as createComponent } from "./compiler_D4838e34.mjs";
import { d as renderScript, t as $$AdminLayout } from "./AdminLayout_B8UxaOUY.mjs";
import { n as puedeAcceder } from "./perfil_0DGZiZDo.mjs";
import { c as labelEstado, i as TIPOS_CONTINGENCIA, n as ESTADOS_PEDIDO, o as esEditable, s as estadoBadgeVariant, t as ESTADOS_CONTINGENCIA } from "./pedidos_G3-vgaE4.mjs";
import { t as $$Button } from "./button_BoFB7WtK.mjs";
import { n as $$AlertDescription, r as $$Alert, t as $$AlertTitle } from "./alert_DfGasGRl.mjs";
import { t as $$Badge } from "./badge_BbydXsY5.mjs";
import { a as $$CardContent, n as $$CardHeader, o as $$Card, t as $$CardTitle } from "./card_RcUzi9Ls.mjs";
import { t as $$Label } from "./label_3De5ABRo.mjs";
import { c as $$NativeSelect, s as $$NativeSelectOption } from "./table_CWVHr6Gr.mjs";
import { n as formatDateTime, r as formatMoney } from "./format_CyLeKFNH.mjs";
import { a as $$DireccionCreateModal, c as fetchPedidoFormOptions, i as $$DireccionEditModal, n as $$PedidoCabeceraCard, o as $$ClienteEditModal, r as $$Textarea, s as fetchPedidoDetail, t as $$PedidoItemsCard } from "./PedidoItemsCard_CW_s8zEY.mjs";
//#region src/components/pedidos/PedidoContingenciasCard.astro
createAstro("https://astro.build");
var $$PedidoContingenciasCard = createComponent(($$result, $$props, $$slots) => {
	const Astro = $$result.createAstro($$props, $$slots);
	Astro.self = $$PedidoContingenciasCard;
	const { pedidoId, contingencias, completo } = Astro.props;
	return renderTemplate`${renderComponent($$result, "Card", $$Card, {}, { "default": ($$result) => renderTemplate`${renderComponent($$result, "CardHeader", $$CardHeader, {}, { "default": ($$result) => renderTemplate`${renderComponent($$result, "CardTitle", $$CardTitle, {}, { "default": ($$result) => renderTemplate`Contingencias` })}` })}${renderComponent($$result, "CardContent", $$CardContent, { "class": "grid gap-4" }, { "default": ($$result) => renderTemplate`${contingencias.length === 0 ? renderTemplate`${maybeRenderHead($$result)}<p class="text-muted-foreground text-sm">Sin contingencias.</p>` : renderTemplate`<ul class="grid gap-3">${contingencias.map((c) => renderTemplate`<li class="rounded-lg border p-3 text-sm"><div class="flex flex-wrap items-center justify-between gap-2"><div class="flex items-center gap-2">${renderComponent($$result, "Badge", $$Badge, { "variant": c.estado === "resuelta" ? "success" : "warning" }, { "default": ($$result) => renderTemplate`${c.estado.replaceAll("_", " ")}` })}<span class="capitalize">${c.tipo.replaceAll("_", " ")}</span></div><span class="text-muted-foreground">${formatDateTime(c.created_at)}</span></div>${completo ? renderTemplate`<form method="post" action="/api/pedidos/contingencias" class="mt-3 grid gap-2"><input type="hidden" name="action" value="actualizar"><input type="hidden" name="id"${addAttribute(c.id, "value")}><input type="hidden" name="pedido_id"${addAttribute(pedidoId, "value")}><input type="hidden" name="redirect"${addAttribute(`/pedidos/${pedidoId}`, "value")}><div class="grid gap-1.5 md:grid-cols-2">${renderComponent($$result, "NativeSelect", $$NativeSelect, {
		"name": "tipo",
		"value": c.tipo
	}, { "default": ($$result) => renderTemplate`${TIPOS_CONTINGENCIA.map((t) => renderTemplate`${renderComponent($$result, "NativeSelectOption", $$NativeSelectOption, {
		"value": t,
		"selected": c.tipo === t
	}, { "default": ($$result) => renderTemplate`${t.replaceAll("_", " ")}` })}`)}` })}${renderComponent($$result, "NativeSelect", $$NativeSelect, {
		"name": "estado",
		"value": c.estado
	}, { "default": ($$result) => renderTemplate`${ESTADOS_CONTINGENCIA.map((e) => renderTemplate`${renderComponent($$result, "NativeSelectOption", $$NativeSelectOption, {
		"value": e,
		"selected": c.estado === e
	}, { "default": ($$result) => renderTemplate`${e.replaceAll("_", " ")}` })}`)}` })}</div>${renderComponent($$result, "Textarea", $$Textarea, {
		"name": "descripcion",
		"rows": 2,
		"value": c.descripcion ?? ""
	})}<div class="flex flex-wrap gap-2">${renderComponent($$result, "Button", $$Button, {
		"type": "submit",
		"size": "sm",
		"variant": "outline"
	}, { "default": ($$result) => renderTemplate`Guardar` })}</div></form><form method="post" action="/api/pedidos/contingencias" class="mt-2"><input type="hidden" name="action" value="eliminar"><input type="hidden" name="id"${addAttribute(c.id, "value")}><input type="hidden" name="pedido_id"${addAttribute(pedidoId, "value")}><input type="hidden" name="redirect"${addAttribute(`/pedidos/${pedidoId}`, "value")}>${renderComponent($$result, "Button", $$Button, {
		"type": "submit",
		"size": "sm",
		"variant": "outline",
		"class": "text-error"
	}, { "default": ($$result) => renderTemplate`Eliminar` })}</form>` : c.descripcion && renderTemplate`<p class="mt-2">${c.descripcion}</p>`}</li>`)}</ul>`}${completo && renderTemplate`<form method="post" action="/api/pedidos/contingencias" class="grid gap-3 rounded-lg border p-4"><input type="hidden" name="pedido_id"${addAttribute(pedidoId, "value")}><input type="hidden" name="redirect"${addAttribute(`/pedidos/${pedidoId}`, "value")}><div class="grid gap-1.5">${renderComponent($$result, "Label", $$Label, { "for": "tipo" }, { "default": ($$result) => renderTemplate`Tipo` })}${renderComponent($$result, "NativeSelect", $$NativeSelect, {
		"id": "tipo",
		"name": "tipo",
		"required": true
	}, { "default": ($$result) => renderTemplate`${TIPOS_CONTINGENCIA.map((t) => renderTemplate`${renderComponent($$result, "NativeSelectOption", $$NativeSelectOption, { "value": t }, { "default": ($$result) => renderTemplate`${t.replaceAll("_", " ")}` })}`)}` })}</div><div class="grid gap-1.5">${renderComponent($$result, "Label", $$Label, { "for": "descripcion" }, { "default": ($$result) => renderTemplate`Descripción` })}${renderComponent($$result, "Textarea", $$Textarea, {
		"id": "descripcion",
		"name": "descripcion",
		"rows": 3
	})}</div>${renderComponent($$result, "Button", $$Button, {
		"type": "submit",
		"variant": "outline"
	}, { "default": ($$result) => renderTemplate`Reportar contingencia` })}</form>`}` })}` })}`;
}, "/Users/ignaciomallaviabarrena/Documents/programacion/Admin Buenos Vientos/admin-buenos-vientos/src/components/pedidos/PedidoContingenciasCard.astro", void 0);
//#endregion
//#region src/components/pedidos/PedidoStatusBar.astro
createAstro("https://astro.build");
var $$PedidoStatusBar = createComponent(($$result, $$props, $$slots) => {
	const Astro = $$result.createAstro($$props, $$slots);
	Astro.self = $$PedidoStatusBar;
	const { pedido } = Astro.props;
	return renderTemplate`${maybeRenderHead($$result)}<div class="flex flex-wrap items-center justify-between gap-3"><div class="flex flex-wrap items-center gap-2">${renderComponent($$result, "Badge", $$Badge, { "variant": estadoBadgeVariant(pedido.estado) }, { "default": ($$result) => renderTemplate`${labelEstado(pedido.estado)}` })}${renderComponent($$result, "Badge", $$Badge, {
		"variant": "outline",
		"class": "capitalize"
	}, { "default": ($$result) => renderTemplate`${pedido.tipo_venta}` })}${pedido.tiene_contingencias_activas && renderTemplate`${renderComponent($$result, "Badge", $$Badge, { "variant": "warning" }, { "default": ($$result) => renderTemplate`Contingencias activas` })}`}</div><a href="/pedidos" class="text-muted-foreground text-sm hover:underline">← Volver</a></div>`;
}, "/Users/ignaciomallaviabarrena/Documents/programacion/Admin Buenos Vientos/admin-buenos-vientos/src/components/pedidos/PedidoStatusBar.astro", void 0);
//#endregion
//#region src/pages/pedidos/[id].astro
var _id__exports = /* @__PURE__ */ __exportAll({
	default: () => $$Id,
	file: () => $$file,
	url: () => $$url
});
createAstro("https://astro.build");
var $$Id = createComponent(async ($$result, $$props, $$slots) => {
	const Astro = $$result.createAstro($$props, $$slots);
	Astro.self = $$Id;
	if (!puedeAcceder(Astro.locals.perfil, "pedidos")) return Astro.redirect("/sin-acceso");
	const id = Astro.params.id;
	const ok = Astro.url.searchParams.get("ok");
	const error = Astro.url.searchParams.get("error");
	const completo = Astro.locals.perfil?.permisos.pedidos === "completo";
	const { pedido, items, contingencias, error: fetchError } = await fetchPedidoDetail(Astro.locals.supabase, id);
	if (fetchError || !pedido) return Astro.redirect("/pedidos");
	const { clientes, vendedores, catalog } = await fetchPedidoFormOptions(Astro.locals.supabase);
	const editable = completo && esEditable(pedido.estado);
	const boot = {
		pedido,
		items,
		catalog,
		canEdit: completo,
		editable
	};
	return renderTemplate`${renderComponent($$result, "AdminLayout", $$AdminLayout, {
		"title": `Pedido #${pedido.numero}`,
		"pantalla": "pedidos"
	}, { "default": ($$result) => renderTemplate`${ok && renderTemplate`${renderComponent($$result, "Alert", $$Alert, { "variant": "success" }, { "default": ($$result) => renderTemplate`${renderComponent($$result, "AlertTitle", $$AlertTitle, {}, { "default": ($$result) => renderTemplate`Pedido creado` })}${renderComponent($$result, "AlertDescription", $$AlertDescription, {}, { "default": ($$result) => renderTemplate`El pedido quedó registrado correctamente.` })}` })}`}${error && renderTemplate`${renderComponent($$result, "Alert", $$Alert, { "variant": "error" }, { "default": ($$result) => renderTemplate`${renderComponent($$result, "AlertTitle", $$AlertTitle, {}, { "default": ($$result) => renderTemplate`No se pudo guardar` })}${renderComponent($$result, "AlertDescription", $$AlertDescription, {}, { "default": ($$result) => renderTemplate`Revisá los datos e intentá de nuevo (${error}).` })}` })}`}${completo && !editable && renderTemplate`${renderComponent($$result, "Alert", $$Alert, { "variant": "warning" }, { "default": ($$result) => renderTemplate`${renderComponent($$result, "AlertTitle", $$AlertTitle, {}, { "default": ($$result) => renderTemplate`Pedido cerrado` })}${renderComponent($$result, "AlertDescription", $$AlertDescription, {}, { "default": ($$result) => renderTemplate`Este pedido está en estado ${labelEstado(pedido.estado)}. Solo podés cambiar el estado operativo.` })}` })}`}${renderComponent($$result, "PedidoStatusBar", $$PedidoStatusBar, { "pedido": pedido })}${maybeRenderHead($$result)}<div class="grid gap-6"><div class="grid gap-6 lg:grid-cols-3">${renderComponent($$result, "PedidoCabeceraCard", $$PedidoCabeceraCard, {
		"mode": "edit",
		"clientes": clientes,
		"vendedores": vendedores,
		"pedido": pedido,
		"editable": editable
	}, { "footer": ($$result) => renderTemplate`${renderComponent($$result, "Fragment", Fragment, { "slot": "footer" }, { "default": ($$result) => renderTemplate`<div class="border-t pt-3 text-sm"><p><span class="text-muted-foreground">Creado:</span> ${formatDateTime(pedido.created_at)}</p><p><span class="text-muted-foreground">Pago:</span><span class="capitalize"> ${pedido.estado_pago?.replaceAll("_", " ")}</span>(${formatMoney(pedido.monto_pagado)})</p></div>${completo && renderTemplate`<div class="grid gap-1.5 border-t pt-3">${renderComponent($$result, "Label", $$Label, { "for": "estado" }, { "default": ($$result) => renderTemplate`Estado` })}${renderComponent($$result, "NativeSelect", $$NativeSelect, {
		"id": "estado",
		"data-header-field": "estado",
		"value": pedido.estado
	}, { "default": ($$result) => renderTemplate`${ESTADOS_PEDIDO.map((e) => renderTemplate`${renderComponent($$result, "NativeSelectOption", $$NativeSelectOption, {
		"value": e,
		"selected": pedido.estado === e
	}, { "default": ($$result) => renderTemplate`${labelEstado(e)}` })}`)}` })}</div>`}${editable && renderTemplate`${renderComponent($$result, "Button", $$Button, {
		"id": "recalcular-precios-btn",
		"type": "button",
		"variant": "outline",
		"size": "sm"
	}, { "default": ($$result) => renderTemplate`Recalcular precios con lista vigente` })}`}` })}` })}${renderComponent($$result, "PedidoItemsCard", $$PedidoItemsCard, {
		"mode": "edit",
		"catalog": catalog,
		"editable": editable,
		"initialTotal": formatMoney(pedido.total),
		"initialComision": formatMoney(pedido.comision_monto),
		"showComision": true
	})}</div>${renderComponent($$result, "PedidoContingenciasCard", $$PedidoContingenciasCard, {
		"pedidoId": pedido.id,
		"contingencias": contingencias,
		"completo": completo
	})}</div><div id="list-save-bar" class="bg-background fixed bottom-4 left-1/2 z-50 hidden -translate-x-1/2 items-center gap-4 rounded-lg border px-4 py-3 shadow-lg"><span id="list-dirty-count" class="text-sm">0 cambios sin guardar</span><button id="list-revert-btn" type="button" class="border-input hover:bg-muted inline-flex h-9 items-center rounded-md border px-4 text-sm">Descartar</button><button id="list-save-btn" type="button" class="bg-primary text-primary-foreground hover:bg-primary/90 inline-flex h-9 items-center rounded-md px-4 text-sm font-medium">Guardar</button></div>${renderComponent($$result, "ClienteEditModal", $$ClienteEditModal, {})}${renderComponent($$result, "DireccionCreateModal", $$DireccionCreateModal, {})}${renderComponent($$result, "DireccionEditModal", $$DireccionEditModal, {})}<script id="pedido-boot" type="application/json">${unescapeHTML(JSON.stringify(boot))}<\/script>${renderScript($$result, "/Users/ignaciomallaviabarrena/Documents/programacion/Admin Buenos Vientos/admin-buenos-vientos/src/pages/pedidos/[id].astro?astro&type=script&index=0&lang.ts")}` })}`;
}, "/Users/ignaciomallaviabarrena/Documents/programacion/Admin Buenos Vientos/admin-buenos-vientos/src/pages/pedidos/[id].astro", void 0);
var $$file = "/Users/ignaciomallaviabarrena/Documents/programacion/Admin Buenos Vientos/admin-buenos-vientos/src/pages/pedidos/[id].astro";
var $$url = "/pedidos/[id]";
//#endregion
//#region \0virtual:astro:page:src/pages/pedidos/[id]@_@astro
var page = () => _id__exports;
//#endregion
export { page };
