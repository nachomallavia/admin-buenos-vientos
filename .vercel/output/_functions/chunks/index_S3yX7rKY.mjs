import { r as __exportAll } from "./rolldown-runtime_BMI-E3GI.mjs";
import { C as unescapeHTML, T as createAstro, _ as addAttribute, d as renderTemplate, h as maybeRenderHead, i as renderComponent } from "./server_B4Y2MKkD.mjs";
import { t as createComponent } from "./compiler_D4838e34.mjs";
import { d as renderScript, t as $$AdminLayout } from "./AdminLayout_B8UxaOUY.mjs";
import { n as puedeAcceder } from "./perfil_0DGZiZDo.mjs";
import { i as labelOrigen, n as ORIGENES, t as CATEGORIAS } from "./productos_B-6cGPoM.mjs";
import { t as $$Button } from "./button_BoFB7WtK.mjs";
import { t as $$Input } from "./input_HqMYwL8Z.mjs";
import { a as $$CardContent, n as $$CardHeader, o as $$Card, t as $$CardTitle } from "./card_RcUzi9Ls.mjs";
import { t as $$Label } from "./label_3De5ABRo.mjs";
import { a as $$TableBody, c as $$NativeSelect, n as $$TableHeader, o as $$Table, r as $$TableHead, s as $$NativeSelectOption, t as $$TableRow } from "./table_CWVHr6Gr.mjs";
//#region src/lib/productos/list.ts
function unwrapCount(value) {
	if (!value) return 0;
	if (Array.isArray(value)) return value[0]?.count ?? 0;
	return value.count ?? 0;
}
function normalizeProductoRow(row) {
	return {
		id: row.id,
		codigo: row.codigo,
		nombre: row.nombre,
		categoria: row.categoria,
		origen: row.origen,
		activo: row.activo,
		presentaciones_count: unwrapCount(row.presentaciones)
	};
}
async function fetchAllProductos(supabase) {
	const { data, error } = await supabase.from("productos").select("id, codigo, nombre, categoria, origen, activo, presentaciones(count)").order("codigo");
	if (error) {
		console.error("[productos.fetchAll]", error.message);
		return {
			rows: [],
			error: error.message
		};
	}
	return {
		rows: (data ?? []).map(normalizeProductoRow),
		error: null
	};
}
//#endregion
//#region src/pages/productos/index.astro
var productos_exports = /* @__PURE__ */ __exportAll({
	default: () => $$Index,
	file: () => $$file,
	url: () => $$url
});
createAstro("https://astro.build");
var $$Index = createComponent(async ($$result, $$props, $$slots) => {
	const Astro = $$result.createAstro($$props, $$slots);
	Astro.self = $$Index;
	if (!puedeAcceder(Astro.locals.perfil, "productos")) return Astro.redirect("/sin-acceso");
	const filters = {
		q: Astro.url.searchParams.get("q")?.trim() || void 0,
		categoria: Astro.url.searchParams.get("categoria")?.trim() || void 0,
		soloActivos: Astro.url.searchParams.get("activos") !== "0"
	};
	const completo = Astro.locals.perfil?.permisos.productos === "completo";
	const { rows, error } = await fetchAllProductos(Astro.locals.supabase);
	if (error) console.error("[productos.list]", error);
	const boot = {
		rows,
		filters,
		canEdit: completo
	};
	return renderTemplate`${renderComponent($$result, "AdminLayout", $$AdminLayout, {
		"title": "Productos y precios",
		"pantalla": "productos",
		"data-astro-cid-kinidirl": true
	}, { "default": ($$result) => renderTemplate`${maybeRenderHead($$result)}<form id="productos-filters" class="grid gap-3 md:grid-cols-4" data-astro-cid-kinidirl><div class="grid gap-1.5 md:col-span-2" data-astro-cid-kinidirl>${renderComponent($$result, "Label", $$Label, {
		"for": "q",
		"data-astro-cid-kinidirl": true
	}, { "default": ($$result) => renderTemplate`Buscar` })}${renderComponent($$result, "Input", $$Input, {
		"id": "q",
		"name": "q",
		"value": filters.q ?? "",
		"placeholder": "Nombre o código",
		"data-astro-cid-kinidirl": true
	})}</div><div class="list-filter-select grid gap-1.5" data-astro-cid-kinidirl>${renderComponent($$result, "Label", $$Label, {
		"for": "categoria",
		"data-astro-cid-kinidirl": true
	}, { "default": ($$result) => renderTemplate`Categoría` })}${renderComponent($$result, "NativeSelect", $$NativeSelect, {
		"id": "categoria",
		"name": "categoria",
		"size": "sm",
		"class": "w-full",
		"data-astro-cid-kinidirl": true
	}, { "default": ($$result) => renderTemplate`${renderComponent($$result, "NativeSelectOption", $$NativeSelectOption, {
		"value": "",
		"data-astro-cid-kinidirl": true
	}, { "default": ($$result) => renderTemplate`Todas` })}${CATEGORIAS.map((c) => renderTemplate`${renderComponent($$result, "NativeSelectOption", $$NativeSelectOption, {
		"value": c,
		"selected": filters.categoria === c,
		"data-astro-cid-kinidirl": true
	}, { "default": ($$result) => renderTemplate`${c}` })}`)}` })}</div><div class="list-filter-select grid gap-1.5" data-astro-cid-kinidirl>${renderComponent($$result, "Label", $$Label, {
		"for": "activos",
		"data-astro-cid-kinidirl": true
	}, { "default": ($$result) => renderTemplate`Estado` })}${renderComponent($$result, "NativeSelect", $$NativeSelect, {
		"id": "activos",
		"name": "activos",
		"size": "sm",
		"class": "w-full",
		"data-astro-cid-kinidirl": true
	}, { "default": ($$result) => renderTemplate`${renderComponent($$result, "NativeSelectOption", $$NativeSelectOption, {
		"value": "1",
		"selected": filters.soloActivos !== false,
		"data-astro-cid-kinidirl": true
	}, { "default": ($$result) => renderTemplate`Activos` })}${renderComponent($$result, "NativeSelectOption", $$NativeSelectOption, {
		"value": "0",
		"selected": filters.soloActivos === false,
		"data-astro-cid-kinidirl": true
	}, { "default": ($$result) => renderTemplate`Todos` })}` })}</div><div class="md:col-span-4" data-astro-cid-kinidirl>${renderComponent($$result, "Button", $$Button, {
		"href": "/productos",
		"variant": "outline",
		"data-astro-cid-kinidirl": true
	}, { "default": ($$result) => renderTemplate`Actualizar` })}</div></form>${completo && renderTemplate`${renderComponent($$result, "Card", $$Card, { "data-astro-cid-kinidirl": true }, { "default": ($$result) => renderTemplate`${renderComponent($$result, "CardHeader", $$CardHeader, { "data-astro-cid-kinidirl": true }, { "default": ($$result) => renderTemplate`${renderComponent($$result, "CardTitle", $$CardTitle, { "data-astro-cid-kinidirl": true }, { "default": ($$result) => renderTemplate`Nuevo producto` })}` })}${renderComponent($$result, "CardContent", $$CardContent, { "data-astro-cid-kinidirl": true }, { "default": ($$result) => renderTemplate`<form method="post" action="/api/productos" class="grid gap-3 md:grid-cols-5" data-astro-cid-kinidirl><div class="grid gap-1.5" data-astro-cid-kinidirl>${renderComponent($$result, "Label", $$Label, {
		"for": "codigo",
		"data-astro-cid-kinidirl": true
	}, { "default": ($$result) => renderTemplate`Código` })}${renderComponent($$result, "Input", $$Input, {
		"id": "codigo",
		"name": "codigo",
		"required": true,
		"placeholder": "01X",
		"data-astro-cid-kinidirl": true
	})}</div><div class="grid gap-1.5 md:col-span-2" data-astro-cid-kinidirl>${renderComponent($$result, "Label", $$Label, {
		"for": "nombre",
		"data-astro-cid-kinidirl": true
	}, { "default": ($$result) => renderTemplate`Nombre` })}${renderComponent($$result, "Input", $$Input, {
		"id": "nombre",
		"name": "nombre",
		"required": true,
		"data-astro-cid-kinidirl": true
	})}</div><div class="list-filter-select grid gap-1.5" data-astro-cid-kinidirl>${renderComponent($$result, "Label", $$Label, {
		"for": "categoria_new",
		"data-astro-cid-kinidirl": true
	}, { "default": ($$result) => renderTemplate`Categoría` })}${renderComponent($$result, "NativeSelect", $$NativeSelect, {
		"id": "categoria_new",
		"name": "categoria",
		"size": "sm",
		"class": "w-full",
		"required": true,
		"data-astro-cid-kinidirl": true
	}, { "default": ($$result) => renderTemplate`${CATEGORIAS.map((c) => renderTemplate`${renderComponent($$result, "NativeSelectOption", $$NativeSelectOption, {
		"value": c,
		"data-astro-cid-kinidirl": true
	}, { "default": ($$result) => renderTemplate`${c}` })}`)}` })}</div><div class="list-filter-select grid gap-1.5" data-astro-cid-kinidirl>${renderComponent($$result, "Label", $$Label, {
		"for": "origen",
		"data-astro-cid-kinidirl": true
	}, { "default": ($$result) => renderTemplate`Origen` })}${renderComponent($$result, "NativeSelect", $$NativeSelect, {
		"id": "origen",
		"name": "origen",
		"size": "sm",
		"class": "w-full",
		"required": true,
		"data-astro-cid-kinidirl": true
	}, { "default": ($$result) => renderTemplate`${ORIGENES.map((o) => renderTemplate`${renderComponent($$result, "NativeSelectOption", $$NativeSelectOption, {
		"value": o,
		"data-astro-cid-kinidirl": true
	}, { "default": ($$result) => renderTemplate`${labelOrigen(o)}` })}`)}` })}</div><div class="md:col-span-5" data-astro-cid-kinidirl>${renderComponent($$result, "Button", $$Button, {
		"type": "submit",
		"variant": "outline",
		"data-astro-cid-kinidirl": true
	}, { "default": ($$result) => renderTemplate`Crear producto` })}</div></form>` })}` })}`}<p id="productos-count" class="text-muted-foreground text-sm" data-astro-cid-kinidirl>${rows.length} productos</p><div id="productos-table" class="overflow-x-auto rounded-lg border" data-astro-cid-kinidirl>${renderComponent($$result, "Table", $$Table, { "data-astro-cid-kinidirl": true }, { "default": ($$result) => renderTemplate`${renderComponent($$result, "TableHeader", $$TableHeader, { "data-astro-cid-kinidirl": true }, { "default": ($$result) => renderTemplate`${renderComponent($$result, "TableRow", $$TableRow, { "data-astro-cid-kinidirl": true }, { "default": ($$result) => renderTemplate`${completo && renderTemplate`${renderComponent($$result, "TableHead", $$TableHead, {
		"class": "w-10",
		"data-astro-cid-kinidirl": true
	}, { "default": ($$result) => renderTemplate`<input type="checkbox" id="list-select-all" class="border-input size-4 shrink-0 cursor-pointer rounded-sm border accent-primary" aria-label="Seleccionar visibles" data-astro-cid-kinidirl>` })}`}${renderComponent($$result, "TableHead", $$TableHead, {
		"data-sort-key": "codigo",
		"class": "cursor-pointer select-none",
		"data-astro-cid-kinidirl": true
	}, { "default": ($$result) => renderTemplate`Código` })}${renderComponent($$result, "TableHead", $$TableHead, {
		"data-sort-key": "nombre",
		"class": "cursor-pointer select-none",
		"data-astro-cid-kinidirl": true
	}, { "default": ($$result) => renderTemplate`Nombre` })}${renderComponent($$result, "TableHead", $$TableHead, {
		"data-sort-key": "categoria",
		"class": "cursor-pointer select-none",
		"data-astro-cid-kinidirl": true
	}, { "default": ($$result) => renderTemplate`Categoría` })}${renderComponent($$result, "TableHead", $$TableHead, {
		"data-sort-key": "origen",
		"class": "cursor-pointer select-none",
		"data-astro-cid-kinidirl": true
	}, { "default": ($$result) => renderTemplate`Origen` })}${renderComponent($$result, "TableHead", $$TableHead, {
		"data-sort-key": "presentaciones_count",
		"class": "cursor-pointer select-none",
		"data-astro-cid-kinidirl": true
	}, { "default": ($$result) => renderTemplate`Presentaciones` })}${renderComponent($$result, "TableHead", $$TableHead, {
		"data-sort-key": "activo",
		"class": "cursor-pointer select-none",
		"data-astro-cid-kinidirl": true
	}, { "default": ($$result) => renderTemplate`Estado` })}` })}` })}${renderComponent($$result, "TableBody", $$TableBody, {
		"id": "productos-body",
		"data-astro-cid-kinidirl": true
	}, { "default": ($$result) => renderTemplate`<tr data-astro-cid-kinidirl><td${addAttribute(completo ? 7 : 6, "colspan")} class="text-muted-foreground p-4 text-center" data-astro-cid-kinidirl>Cargando…</td></tr>` })}` })}</div><div id="list-save-bar" class="bg-background fixed bottom-4 left-1/2 z-50 hidden -translate-x-1/2 items-center gap-4 rounded-lg border px-4 py-3 shadow-lg" data-astro-cid-kinidirl><span id="list-dirty-count" class="text-sm" data-astro-cid-kinidirl>0 cambios sin guardar</span><button id="list-revert-btn" type="button" class="border-input hover:bg-muted inline-flex h-9 items-center rounded-md border px-4 text-sm" data-astro-cid-kinidirl>Descartar</button><button id="list-save-btn" type="button" class="bg-primary text-primary-foreground hover:bg-primary/90 inline-flex h-9 items-center rounded-md px-4 text-sm font-medium" data-astro-cid-kinidirl>Guardar</button></div><script id="productos-boot" type="application/json">${unescapeHTML(JSON.stringify(boot))}<\/script>${renderScript($$result, "/Users/ignaciomallaviabarrena/Documents/programacion/Admin Buenos Vientos/admin-buenos-vientos/src/pages/productos/index.astro?astro&type=script&index=0&lang.ts")}` })}`;
}, "/Users/ignaciomallaviabarrena/Documents/programacion/Admin Buenos Vientos/admin-buenos-vientos/src/pages/productos/index.astro", void 0);
var $$file = "/Users/ignaciomallaviabarrena/Documents/programacion/Admin Buenos Vientos/admin-buenos-vientos/src/pages/productos/index.astro";
var $$url = "/productos";
//#endregion
//#region \0virtual:astro:page:src/pages/productos/index@_@astro
var page = () => productos_exports;
//#endregion
export { page };
