import { r as __exportAll } from "./rolldown-runtime_BMI-E3GI.mjs";
import { C as unescapeHTML, T as createAstro, _ as addAttribute, d as renderTemplate, h as maybeRenderHead, i as renderComponent } from "./server_B4Y2MKkD.mjs";
import { t as createComponent } from "./compiler_D4838e34.mjs";
import { d as renderScript, t as $$AdminLayout } from "./AdminLayout_B8UxaOUY.mjs";
import { n as puedeAcceder } from "./perfil_0DGZiZDo.mjs";
import { a as labelEnum, i as TIPOS_CLIENTE, t as CATEGORIAS_CLIENTE } from "./clientes_BrM_i5Bq.mjs";
import { t as $$Button } from "./button_BoFB7WtK.mjs";
import { t as $$Input } from "./input_HqMYwL8Z.mjs";
import { a as $$CardContent, n as $$CardHeader, o as $$Card, t as $$CardTitle } from "./card_RcUzi9Ls.mjs";
import { t as $$Label } from "./label_3De5ABRo.mjs";
import { a as $$TableBody, c as $$NativeSelect, n as $$TableHeader, o as $$Table, r as $$TableHead, s as $$NativeSelectOption, t as $$TableRow } from "./table_CWVHr6Gr.mjs";
//#region src/lib/clientes/list.ts
async function fetchAllClientes(supabase) {
	const { data, error } = await supabase.from("clientes").select("id, razon_social, cuit_dni, tipo_cliente, categoria, condicion_pago, contacto_telefono, localidad, activo").order("razon_social");
	if (error) {
		console.error("[clientes.fetchAll]", error.message);
		return {
			rows: [],
			error: error.message
		};
	}
	return {
		rows: data ?? [],
		error: null
	};
}
//#endregion
//#region src/pages/clientes/index.astro
var clientes_exports = /* @__PURE__ */ __exportAll({
	default: () => $$Index,
	file: () => $$file,
	url: () => $$url
});
createAstro("https://astro.build");
var $$Index = createComponent(async ($$result, $$props, $$slots) => {
	const Astro = $$result.createAstro($$props, $$slots);
	Astro.self = $$Index;
	if (!puedeAcceder(Astro.locals.perfil, "clientes")) return Astro.redirect("/sin-acceso");
	const filters = {
		q: Astro.url.searchParams.get("q")?.trim() || void 0,
		tipo_cliente: Astro.url.searchParams.get("tipo_cliente")?.trim() || void 0,
		categoria: Astro.url.searchParams.get("categoria")?.trim() || void 0,
		soloActivos: Astro.url.searchParams.get("activos") !== "0"
	};
	const completo = Astro.locals.perfil?.permisos.clientes === "completo";
	const { rows, error } = await fetchAllClientes(Astro.locals.supabase);
	if (error) console.error("[clientes.list]", error);
	const boot = {
		rows,
		filters,
		canEdit: completo
	};
	return renderTemplate`${renderComponent($$result, "AdminLayout", $$AdminLayout, {
		"title": "Clientes",
		"pantalla": "clientes",
		"data-astro-cid-blnu3b6x": true
	}, { "default": ($$result) => renderTemplate`${maybeRenderHead($$result)}<form id="clientes-filters" class="grid gap-3 md:grid-cols-4" data-astro-cid-blnu3b6x><div class="grid gap-1.5 md:col-span-2" data-astro-cid-blnu3b6x>${renderComponent($$result, "Label", $$Label, {
		"for": "q",
		"data-astro-cid-blnu3b6x": true
	}, { "default": ($$result) => renderTemplate`Buscar` })}${renderComponent($$result, "Input", $$Input, {
		"id": "q",
		"name": "q",
		"value": filters.q ?? "",
		"placeholder": "Razón social o CUIT/DNI",
		"data-astro-cid-blnu3b6x": true
	})}</div><div class="list-filter-select grid gap-1.5" data-astro-cid-blnu3b6x>${renderComponent($$result, "Label", $$Label, {
		"for": "tipo_cliente",
		"data-astro-cid-blnu3b6x": true
	}, { "default": ($$result) => renderTemplate`Tipo` })}${renderComponent($$result, "NativeSelect", $$NativeSelect, {
		"id": "tipo_cliente",
		"name": "tipo_cliente",
		"size": "sm",
		"class": "w-full",
		"data-astro-cid-blnu3b6x": true
	}, { "default": ($$result) => renderTemplate`${renderComponent($$result, "NativeSelectOption", $$NativeSelectOption, {
		"value": "",
		"data-astro-cid-blnu3b6x": true
	}, { "default": ($$result) => renderTemplate`Todos` })}${TIPOS_CLIENTE.map((t) => renderTemplate`${renderComponent($$result, "NativeSelectOption", $$NativeSelectOption, {
		"value": t,
		"selected": filters.tipo_cliente === t,
		"data-astro-cid-blnu3b6x": true
	}, { "default": ($$result) => renderTemplate`${labelEnum(t)}` })}`)}` })}</div><div class="list-filter-select grid gap-1.5" data-astro-cid-blnu3b6x>${renderComponent($$result, "Label", $$Label, {
		"for": "categoria",
		"data-astro-cid-blnu3b6x": true
	}, { "default": ($$result) => renderTemplate`Categoría` })}${renderComponent($$result, "NativeSelect", $$NativeSelect, {
		"id": "categoria",
		"name": "categoria",
		"size": "sm",
		"class": "w-full",
		"data-astro-cid-blnu3b6x": true
	}, { "default": ($$result) => renderTemplate`${renderComponent($$result, "NativeSelectOption", $$NativeSelectOption, {
		"value": "",
		"data-astro-cid-blnu3b6x": true
	}, { "default": ($$result) => renderTemplate`Todas` })}${CATEGORIAS_CLIENTE.map((c) => renderTemplate`${renderComponent($$result, "NativeSelectOption", $$NativeSelectOption, {
		"value": c,
		"selected": filters.categoria === c,
		"data-astro-cid-blnu3b6x": true
	}, { "default": ($$result) => renderTemplate`${labelEnum(c)}` })}`)}` })}</div><div class="list-filter-select grid gap-1.5" data-astro-cid-blnu3b6x>${renderComponent($$result, "Label", $$Label, {
		"for": "activos",
		"data-astro-cid-blnu3b6x": true
	}, { "default": ($$result) => renderTemplate`Estado` })}${renderComponent($$result, "NativeSelect", $$NativeSelect, {
		"id": "activos",
		"name": "activos",
		"size": "sm",
		"class": "w-full",
		"data-astro-cid-blnu3b6x": true
	}, { "default": ($$result) => renderTemplate`${renderComponent($$result, "NativeSelectOption", $$NativeSelectOption, {
		"value": "1",
		"selected": filters.soloActivos !== false,
		"data-astro-cid-blnu3b6x": true
	}, { "default": ($$result) => renderTemplate`Activos` })}${renderComponent($$result, "NativeSelectOption", $$NativeSelectOption, {
		"value": "0",
		"selected": filters.soloActivos === false,
		"data-astro-cid-blnu3b6x": true
	}, { "default": ($$result) => renderTemplate`Todos` })}` })}</div><div class="md:col-span-4" data-astro-cid-blnu3b6x>${renderComponent($$result, "Button", $$Button, {
		"href": "/clientes",
		"variant": "outline",
		"data-astro-cid-blnu3b6x": true
	}, { "default": ($$result) => renderTemplate`Actualizar` })}</div></form>${completo && renderTemplate`${renderComponent($$result, "Card", $$Card, { "data-astro-cid-blnu3b6x": true }, { "default": ($$result) => renderTemplate`${renderComponent($$result, "CardHeader", $$CardHeader, { "data-astro-cid-blnu3b6x": true }, { "default": ($$result) => renderTemplate`${renderComponent($$result, "CardTitle", $$CardTitle, { "data-astro-cid-blnu3b6x": true }, { "default": ($$result) => renderTemplate`Nuevo cliente` })}` })}${renderComponent($$result, "CardContent", $$CardContent, { "data-astro-cid-blnu3b6x": true }, { "default": ($$result) => renderTemplate`<form method="post" action="/api/clientes" class="grid gap-3 md:grid-cols-4" data-astro-cid-blnu3b6x><div class="grid gap-1.5 md:col-span-2" data-astro-cid-blnu3b6x>${renderComponent($$result, "Label", $$Label, {
		"for": "razon_social",
		"data-astro-cid-blnu3b6x": true
	}, { "default": ($$result) => renderTemplate`Razón social` })}${renderComponent($$result, "Input", $$Input, {
		"id": "razon_social",
		"name": "razon_social",
		"required": true,
		"data-astro-cid-blnu3b6x": true
	})}</div><div class="list-filter-select grid gap-1.5" data-astro-cid-blnu3b6x>${renderComponent($$result, "Label", $$Label, {
		"for": "tipo_cliente_new",
		"data-astro-cid-blnu3b6x": true
	}, { "default": ($$result) => renderTemplate`Tipo` })}${renderComponent($$result, "NativeSelect", $$NativeSelect, {
		"id": "tipo_cliente_new",
		"name": "tipo_cliente",
		"size": "sm",
		"class": "w-full",
		"data-astro-cid-blnu3b6x": true
	}, { "default": ($$result) => renderTemplate`${TIPOS_CLIENTE.map((t) => renderTemplate`${renderComponent($$result, "NativeSelectOption", $$NativeSelectOption, {
		"value": t,
		"data-astro-cid-blnu3b6x": true
	}, { "default": ($$result) => renderTemplate`${labelEnum(t)}` })}`)}` })}</div><div class="list-filter-select grid gap-1.5" data-astro-cid-blnu3b6x>${renderComponent($$result, "Label", $$Label, {
		"for": "categoria_new",
		"data-astro-cid-blnu3b6x": true
	}, { "default": ($$result) => renderTemplate`Categoría` })}${renderComponent($$result, "NativeSelect", $$NativeSelect, {
		"id": "categoria_new",
		"name": "categoria",
		"size": "sm",
		"class": "w-full",
		"data-astro-cid-blnu3b6x": true
	}, { "default": ($$result) => renderTemplate`${CATEGORIAS_CLIENTE.map((c) => renderTemplate`${renderComponent($$result, "NativeSelectOption", $$NativeSelectOption, {
		"value": c,
		"data-astro-cid-blnu3b6x": true
	}, { "default": ($$result) => renderTemplate`${labelEnum(c)}` })}`)}` })}</div><div class="md:col-span-4" data-astro-cid-blnu3b6x>${renderComponent($$result, "Button", $$Button, {
		"type": "submit",
		"variant": "outline",
		"data-astro-cid-blnu3b6x": true
	}, { "default": ($$result) => renderTemplate`Crear cliente` })}</div></form>` })}` })}`}<p id="clientes-count" class="text-muted-foreground text-sm" data-astro-cid-blnu3b6x>${rows.length} clientes</p><div id="clientes-table" class="overflow-x-auto rounded-lg border" data-astro-cid-blnu3b6x>${renderComponent($$result, "Table", $$Table, { "data-astro-cid-blnu3b6x": true }, { "default": ($$result) => renderTemplate`${renderComponent($$result, "TableHeader", $$TableHeader, { "data-astro-cid-blnu3b6x": true }, { "default": ($$result) => renderTemplate`${renderComponent($$result, "TableRow", $$TableRow, { "data-astro-cid-blnu3b6x": true }, { "default": ($$result) => renderTemplate`${completo && renderTemplate`${renderComponent($$result, "TableHead", $$TableHead, {
		"class": "w-10",
		"data-astro-cid-blnu3b6x": true
	}, { "default": ($$result) => renderTemplate`<input type="checkbox" id="list-select-all" class="border-input size-4 shrink-0 cursor-pointer rounded-sm border accent-primary" aria-label="Seleccionar visibles" data-astro-cid-blnu3b6x>` })}`}${renderComponent($$result, "TableHead", $$TableHead, {
		"data-sort-key": "razon_social",
		"class": "cursor-pointer select-none",
		"data-astro-cid-blnu3b6x": true
	}, { "default": ($$result) => renderTemplate`Razón social` })}${renderComponent($$result, "TableHead", $$TableHead, {
		"data-sort-key": "cuit_dni",
		"class": "cursor-pointer select-none",
		"data-astro-cid-blnu3b6x": true
	}, { "default": ($$result) => renderTemplate`CUIT/DNI` })}${renderComponent($$result, "TableHead", $$TableHead, {
		"data-sort-key": "tipo_cliente",
		"class": "cursor-pointer select-none",
		"data-astro-cid-blnu3b6x": true
	}, { "default": ($$result) => renderTemplate`Tipo` })}${renderComponent($$result, "TableHead", $$TableHead, {
		"data-sort-key": "categoria",
		"class": "cursor-pointer select-none",
		"data-astro-cid-blnu3b6x": true
	}, { "default": ($$result) => renderTemplate`Categoría` })}${renderComponent($$result, "TableHead", $$TableHead, {
		"class": "select-none",
		"data-astro-cid-blnu3b6x": true
	}, { "default": ($$result) => renderTemplate`Pago` })}${renderComponent($$result, "TableHead", $$TableHead, {
		"class": "select-none",
		"data-astro-cid-blnu3b6x": true
	}, { "default": ($$result) => renderTemplate`Teléfono` })}${renderComponent($$result, "TableHead", $$TableHead, {
		"data-sort-key": "localidad",
		"class": "cursor-pointer select-none",
		"data-astro-cid-blnu3b6x": true
	}, { "default": ($$result) => renderTemplate`Localidad` })}${renderComponent($$result, "TableHead", $$TableHead, {
		"data-sort-key": "activo",
		"class": "cursor-pointer select-none",
		"data-astro-cid-blnu3b6x": true
	}, { "default": ($$result) => renderTemplate`Estado` })}` })}` })}${renderComponent($$result, "TableBody", $$TableBody, {
		"id": "clientes-body",
		"data-astro-cid-blnu3b6x": true
	}, { "default": ($$result) => renderTemplate`<tr data-astro-cid-blnu3b6x><td${addAttribute(completo ? 9 : 8, "colspan")} class="text-muted-foreground p-4 text-center" data-astro-cid-blnu3b6x>Cargando…</td></tr>` })}` })}</div><div id="list-save-bar" class="bg-background fixed bottom-4 left-1/2 z-50 hidden -translate-x-1/2 items-center gap-4 rounded-lg border px-4 py-3 shadow-lg" data-astro-cid-blnu3b6x><span id="list-dirty-count" class="text-sm" data-astro-cid-blnu3b6x>0 cambios sin guardar</span><button id="list-revert-btn" type="button" class="border-input hover:bg-muted inline-flex h-9 items-center rounded-md border px-4 text-sm" data-astro-cid-blnu3b6x>Descartar</button><button id="list-save-btn" type="button" class="bg-primary text-primary-foreground hover:bg-primary/90 inline-flex h-9 items-center rounded-md px-4 text-sm font-medium" data-astro-cid-blnu3b6x>Guardar</button></div><script id="clientes-boot" type="application/json">${unescapeHTML(JSON.stringify(boot))}<\/script>${renderScript($$result, "/Users/ignaciomallaviabarrena/Documents/programacion/Admin Buenos Vientos/admin-buenos-vientos/src/pages/clientes/index.astro?astro&type=script&index=0&lang.ts")}` })}`;
}, "/Users/ignaciomallaviabarrena/Documents/programacion/Admin Buenos Vientos/admin-buenos-vientos/src/pages/clientes/index.astro", void 0);
var $$file = "/Users/ignaciomallaviabarrena/Documents/programacion/Admin Buenos Vientos/admin-buenos-vientos/src/pages/clientes/index.astro";
var $$url = "/clientes";
//#endregion
//#region \0virtual:astro:page:src/pages/clientes/index@_@astro
var page = () => clientes_exports;
//#endregion
export { page };
