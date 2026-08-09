import { r as __exportAll } from "./rolldown-runtime_BMI-E3GI.mjs";
import { C as unescapeHTML, T as createAstro, d as renderTemplate, h as maybeRenderHead, i as renderComponent } from "./server_B4Y2MKkD.mjs";
import { t as createComponent } from "./compiler_D4838e34.mjs";
import { a as $$DialogFooter, c as $$DialogClose, d as renderScript, i as $$DialogHeader, l as $$Dialog, o as $$DialogDescription, r as $$DialogTitle, s as $$DialogContent, t as $$AdminLayout } from "./AdminLayout_B8UxaOUY.mjs";
import { n as puedeAcceder } from "./perfil_0DGZiZDo.mjs";
import { a as labelEnum, i as TIPOS_CLIENTE, t as CATEGORIAS_CLIENTE } from "./clientes_BrM_i5Bq.mjs";
import { t as $$Button } from "./button_BoFB7WtK.mjs";
import { t as $$Input } from "./input_HqMYwL8Z.mjs";
import { n as $$AlertDescription, r as $$Alert, t as $$AlertTitle } from "./alert_DfGasGRl.mjs";
import { t as $$Label } from "./label_3De5ABRo.mjs";
import { c as $$NativeSelect, s as $$NativeSelectOption } from "./table_CWVHr6Gr.mjs";
import { a as $$DireccionCreateModal, c as fetchPedidoFormOptions, i as $$DireccionEditModal, n as $$PedidoCabeceraCard, o as $$ClienteEditModal, t as $$PedidoItemsCard } from "./PedidoItemsCard_CW_s8zEY.mjs";
//#region src/components/clientes/ClienteCreateModal.astro
var $$ClienteCreateModal = createComponent(($$result, $$props, $$slots) => {
	return renderTemplate`${renderComponent($$result, "Dialog", $$Dialog, { "id": "nuevo-cliente-dialog" }, { "default": ($$result) => renderTemplate`${renderComponent($$result, "DialogContent", $$DialogContent, { "class": "max-w-lg" }, { "default": ($$result) => renderTemplate`${renderComponent($$result, "DialogHeader", $$DialogHeader, {}, { "default": ($$result) => renderTemplate`${renderComponent($$result, "DialogTitle", $$DialogTitle, {}, { "default": ($$result) => renderTemplate`Nuevo cliente` })}${renderComponent($$result, "DialogDescription", $$DialogDescription, {}, { "default": ($$result) => renderTemplate`Completá los datos del cliente. Al guardar se seleccionará en el pedido.` })}` })}${maybeRenderHead($$result)}<form id="nuevo-cliente-form" class="grid gap-3"><div class="grid gap-1.5">${renderComponent($$result, "Label", $$Label, { "for": "modal_razon_social" }, { "default": ($$result) => renderTemplate`Razón social` })}${renderComponent($$result, "Input", $$Input, {
		"id": "modal_razon_social",
		"name": "razon_social",
		"required": true
	})}</div><div class="grid gap-1.5">${renderComponent($$result, "Label", $$Label, { "for": "modal_cuit_dni" }, { "default": ($$result) => renderTemplate`CUIT/DNI` })}${renderComponent($$result, "Input", $$Input, {
		"id": "modal_cuit_dni",
		"name": "cuit_dni"
	})}</div><div class="grid gap-3 sm:grid-cols-2"><div class="grid gap-1.5">${renderComponent($$result, "Label", $$Label, { "for": "modal_tipo_cliente" }, { "default": ($$result) => renderTemplate`Tipo` })}${renderComponent($$result, "NativeSelect", $$NativeSelect, {
		"id": "modal_tipo_cliente",
		"name": "tipo_cliente"
	}, { "default": ($$result) => renderTemplate`${TIPOS_CLIENTE.map((t) => renderTemplate`${renderComponent($$result, "NativeSelectOption", $$NativeSelectOption, { "value": t }, { "default": ($$result) => renderTemplate`${labelEnum(t)}` })}`)}` })}</div><div class="grid gap-1.5">${renderComponent($$result, "Label", $$Label, { "for": "modal_categoria" }, { "default": ($$result) => renderTemplate`Categoría` })}${renderComponent($$result, "NativeSelect", $$NativeSelect, {
		"id": "modal_categoria",
		"name": "categoria"
	}, { "default": ($$result) => renderTemplate`${CATEGORIAS_CLIENTE.map((c) => renderTemplate`${renderComponent($$result, "NativeSelectOption", $$NativeSelectOption, { "value": c }, { "default": ($$result) => renderTemplate`${labelEnum(c)}` })}`)}` })}</div></div><div class="grid gap-1.5">${renderComponent($$result, "Label", $$Label, { "for": "modal_direccion" }, { "default": ($$result) => renderTemplate`Dirección principal` })}${renderComponent($$result, "Input", $$Input, {
		"id": "modal_direccion",
		"name": "direccion"
	})}</div><div class="grid gap-1.5">${renderComponent($$result, "Label", $$Label, { "for": "modal_localidad" }, { "default": ($$result) => renderTemplate`Localidad` })}${renderComponent($$result, "Input", $$Input, {
		"id": "modal_localidad",
		"name": "localidad"
	})}</div><div class="grid gap-1.5">${renderComponent($$result, "Label", $$Label, { "for": "modal_contacto_telefono" }, { "default": ($$result) => renderTemplate`Teléfono` })}${renderComponent($$result, "Input", $$Input, {
		"id": "modal_contacto_telefono",
		"name": "contacto_telefono",
		"type": "tel"
	})}</div><p id="nuevo-cliente-error" class="text-error text-sm" aria-live="polite"></p>${renderComponent($$result, "DialogFooter", $$DialogFooter, {}, { "default": ($$result) => renderTemplate`${renderComponent($$result, "DialogClose", $$DialogClose, { "asChild": true }, { "default": ($$result) => renderTemplate`${renderComponent($$result, "Button", $$Button, {
		"type": "button",
		"variant": "outline"
	}, { "default": ($$result) => renderTemplate`Cancelar` })}` })}${renderComponent($$result, "Button", $$Button, { "type": "submit" }, { "default": ($$result) => renderTemplate`Crear cliente` })}` })}</form>` })}` })}`;
}, "/Users/ignaciomallaviabarrena/Documents/programacion/Admin Buenos Vientos/admin-buenos-vientos/src/components/clientes/ClienteCreateModal.astro", void 0);
//#endregion
//#region src/pages/pedidos/nuevo.astro
var nuevo_exports = /* @__PURE__ */ __exportAll({
	default: () => $$Nuevo,
	file: () => $$file,
	url: () => $$url
});
createAstro("https://astro.build");
var $$Nuevo = createComponent(async ($$result, $$props, $$slots) => {
	const Astro = $$result.createAstro($$props, $$slots);
	Astro.self = $$Nuevo;
	if (!puedeAcceder(Astro.locals.perfil, "pedidos")) return Astro.redirect("/sin-acceso");
	if (Astro.locals.perfil?.permisos.pedidos !== "completo") return Astro.redirect("/pedidos");
	const error = Astro.url.searchParams.get("error");
	const { clientes, vendedores, catalog } = await fetchPedidoFormOptions(Astro.locals.supabase);
	return renderTemplate`${renderComponent($$result, "AdminLayout", $$AdminLayout, {
		"title": "Nuevo pedido",
		"pantalla": "pedidos"
	}, { "default": ($$result) => renderTemplate`${error && renderTemplate`${renderComponent($$result, "Alert", $$Alert, { "variant": "error" }, { "default": ($$result) => renderTemplate`${renderComponent($$result, "AlertTitle", $$AlertTitle, {}, { "default": ($$result) => renderTemplate`No se pudo crear el pedido` })}${renderComponent($$result, "AlertDescription", $$AlertDescription, {}, { "default": ($$result) => renderTemplate`Revisá los datos (${error}). Si falta precio vigente, cargalo en Productos.` })}` })}`}${maybeRenderHead($$result)}<form id="nuevo-pedido-form" method="post" action="/api/pedidos/create" class="grid gap-6"><input type="hidden" id="items-json" name="items" value="[]"><div class="grid gap-6 lg:grid-cols-3">${renderComponent($$result, "PedidoCabeceraCard", $$PedidoCabeceraCard, {
		"mode": "create",
		"clientes": clientes,
		"vendedores": vendedores
	})}${renderComponent($$result, "PedidoItemsCard", $$PedidoItemsCard, {
		"mode": "create",
		"catalog": catalog
	}, { "actions": ($$result) => renderTemplate`<div class="flex gap-2">${renderComponent($$result, "Button", $$Button, {
		"href": "/pedidos",
		"variant": "outline"
	}, { "default": ($$result) => renderTemplate`Cancelar` })}${renderComponent($$result, "Button", $$Button, { "type": "submit" }, { "default": ($$result) => renderTemplate`Crear pedido` })}</div>` })}</div></form>${renderComponent($$result, "ClienteCreateModal", $$ClienteCreateModal, {})}${renderComponent($$result, "ClienteEditModal", $$ClienteEditModal, {})}${renderComponent($$result, "DireccionCreateModal", $$DireccionCreateModal, {})}${renderComponent($$result, "DireccionEditModal", $$DireccionEditModal, {})}<script id="catalog-data" type="application/json">${unescapeHTML(JSON.stringify(catalog))}<\/script>${renderScript($$result, "/Users/ignaciomallaviabarrena/Documents/programacion/Admin Buenos Vientos/admin-buenos-vientos/src/pages/pedidos/nuevo.astro?astro&type=script&index=0&lang.ts")}` })}`;
}, "/Users/ignaciomallaviabarrena/Documents/programacion/Admin Buenos Vientos/admin-buenos-vientos/src/pages/pedidos/nuevo.astro", void 0);
var $$file = "/Users/ignaciomallaviabarrena/Documents/programacion/Admin Buenos Vientos/admin-buenos-vientos/src/pages/pedidos/nuevo.astro";
var $$url = "/pedidos/nuevo";
//#endregion
//#region \0virtual:astro:page:src/pages/pedidos/nuevo@_@astro
var page = () => nuevo_exports;
//#endregion
export { page };
