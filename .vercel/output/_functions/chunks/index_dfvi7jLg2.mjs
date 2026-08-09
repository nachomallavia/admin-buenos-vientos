import { r as __exportAll } from "./rolldown-runtime_BMI-E3GI.mjs";
import { C as unescapeHTML, T as createAstro, _ as addAttribute, d as renderTemplate, h as maybeRenderHead, i as renderComponent } from "./server_B4Y2MKkD.mjs";
import { t as createComponent } from "./compiler_D4838e34.mjs";
import { d as renderScript, t as $$AdminLayout } from "./AdminLayout_B8UxaOUY.mjs";
import { n as puedeAcceder } from "./perfil_0DGZiZDo.mjs";
import { a as TIPOS_VENTA, c as labelEstado, n as ESTADOS_PEDIDO } from "./pedidos_G3-vgaE4.mjs";
import { t as $$Button } from "./button_BoFB7WtK.mjs";
import { t as $$Input } from "./input_HqMYwL8Z.mjs";
import { t as $$Label } from "./label_3De5ABRo.mjs";
import { a as $$TableBody, c as $$NativeSelect, n as $$TableHeader, o as $$Table, r as $$TableHead, s as $$NativeSelectOption, t as $$TableRow } from "./table_CWVHr6Gr.mjs";
//#region src/lib/pedidos/list.ts
function unwrapOne(value) {
	if (!value) return null;
	return Array.isArray(value) ? value[0] ?? null : value;
}
function normalizePedidoRow(row) {
	const cliente = unwrapOne(row.clientes);
	const vendedor = unwrapOne(row.vendedores);
	return {
		id: row.id,
		numero: row.numero,
		estado: row.estado,
		tipo_venta: row.tipo_venta,
		total: row.total,
		tiene_contingencias_activas: row.tiene_contingencias_activas,
		created_at: row.created_at,
		fecha_entrega_estimada: row.fecha_entrega_estimada,
		cliente_nombre: cliente?.razon_social ?? null,
		vendedor_id: row.vendedor_id,
		vendedor_nombre: vendedor?.nombre ?? null
	};
}
async function fetchAllPedidos(supabase) {
	const { data, error } = await supabase.from("pedidos").select(`
			id,
			numero,
			estado,
			tipo_venta,
			total,
			tiene_contingencias_activas,
			created_at,
			fecha_entrega_estimada,
			vendedor_id,
			clientes ( razon_social ),
			vendedores ( nombre )
		`).order("created_at", { ascending: false }).limit(1e3);
	if (error) {
		console.error("[pedidos.fetchAll]", error.message);
		return {
			rows: [],
			error: error.message
		};
	}
	return {
		rows: (data ?? []).map(normalizePedidoRow),
		error: null
	};
}
//#endregion
//#region src/pages/pedidos/index.astro
var pedidos_exports = /* @__PURE__ */ __exportAll({
	default: () => $$Index,
	file: () => $$file,
	url: () => $$url
});
createAstro("https://astro.build");
var $$Index = createComponent(async ($$result, $$props, $$slots) => {
	const Astro = $$result.createAstro($$props, $$slots);
	Astro.self = $$Index;
	if (!puedeAcceder(Astro.locals.perfil, "pedidos")) return Astro.redirect("/sin-acceso");
	const filters = {
		estado: Astro.url.searchParams.get("estado")?.trim() || void 0,
		tipo_venta: Astro.url.searchParams.get("tipo_venta")?.trim() || void 0,
		desde: Astro.url.searchParams.get("desde")?.trim() || void 0,
		hasta: Astro.url.searchParams.get("hasta")?.trim() || void 0
	};
	const completo = Astro.locals.perfil?.permisos.pedidos === "completo";
	const { rows, error } = await fetchAllPedidos(Astro.locals.supabase);
	if (error) console.error("[pedidos.list]", error);
	const { data: vendedores } = await Astro.locals.supabase.from("vendedores").select("id, nombre").eq("activo", true).order("nombre");
	const boot = {
		rows,
		filters,
		canEdit: completo,
		vendedores: vendedores ?? []
	};
	return renderTemplate`${renderComponent($$result, "AdminLayout", $$AdminLayout, {
		"title": "Pedidos",
		"pantalla": "pedidos",
		"data-astro-cid-do7juag6": true
	}, { "default": ($$result) => renderTemplate`${maybeRenderHead($$result)}<form id="pedidos-filters" class="flex flex-col gap-2 md:flex-row md:gap-3 flex-wrap justify-between" data-astro-cid-do7juag6><div class="flex flex-wrap gap-2" data-astro-cid-do7juag6><div class="list-filter-select flex flex-col gap-1" data-astro-cid-do7juag6>${renderComponent($$result, "Label", $$Label, {
		"for": "estado",
		"data-astro-cid-do7juag6": true
	}, { "default": ($$result) => renderTemplate`Estado` })}${renderComponent($$result, "NativeSelect", $$NativeSelect, {
		"id": "estado",
		"name": "estado",
		"size": "md",
		"class": "w-full py-4",
		"data-astro-cid-do7juag6": true
	}, { "default": ($$result) => renderTemplate`${renderComponent($$result, "NativeSelectOption", $$NativeSelectOption, {
		"value": "",
		"data-astro-cid-do7juag6": true
	}, { "default": ($$result) => renderTemplate`Todos` })}${ESTADOS_PEDIDO.map((e) => renderTemplate`${renderComponent($$result, "NativeSelectOption", $$NativeSelectOption, {
		"value": e,
		"selected": filters.estado === e,
		"data-astro-cid-do7juag6": true
	}, { "default": ($$result) => renderTemplate`${labelEstado(e)}` })}`)}` })}</div><div class="list-filter-select flex flex-col gap-1" data-astro-cid-do7juag6>${renderComponent($$result, "Label", $$Label, {
		"for": "tipo_venta",
		"data-astro-cid-do7juag6": true
	}, { "default": ($$result) => renderTemplate`Tipo` })}${renderComponent($$result, "NativeSelect", $$NativeSelect, {
		"id": "tipo_venta",
		"name": "tipo_venta",
		"size": "md",
		"class": "w-full py-4",
		"data-astro-cid-do7juag6": true
	}, { "default": ($$result) => renderTemplate`${renderComponent($$result, "NativeSelectOption", $$NativeSelectOption, {
		"value": "",
		"data-astro-cid-do7juag6": true
	}, { "default": ($$result) => renderTemplate`Todos` })}${TIPOS_VENTA.map((t) => renderTemplate`${renderComponent($$result, "NativeSelectOption", $$NativeSelectOption, {
		"value": t,
		"selected": filters.tipo_venta === t,
		"data-astro-cid-do7juag6": true
	}, { "default": ($$result) => renderTemplate`${t}` })}`)}` })}</div><div class="flex flex-col gap-1" data-astro-cid-do7juag6>${renderComponent($$result, "Label", $$Label, {
		"for": "desde",
		"data-astro-cid-do7juag6": true
	}, { "default": ($$result) => renderTemplate`Desde` })}${renderComponent($$result, "Input", $$Input, {
		"id": "desde",
		"name": "desde",
		"type": "date",
		"value": filters.desde ?? "",
		"data-astro-cid-do7juag6": true
	})}</div><div class="flex flex-col gap-1" data-astro-cid-do7juag6>${renderComponent($$result, "Label", $$Label, {
		"for": "hasta",
		"data-astro-cid-do7juag6": true
	}, { "default": ($$result) => renderTemplate`Hasta` })}${renderComponent($$result, "Input", $$Input, {
		"id": "hasta",
		"name": "hasta",
		"type": "date",
		"value": filters.hasta ?? "",
		"data-astro-cid-do7juag6": true
	})}</div></div><div class="flex items-end gap-2" data-astro-cid-do7juag6>${renderComponent($$result, "Button", $$Button, {
		"href": "/pedidos",
		"variant": "outline",
		"data-astro-cid-do7juag6": true
	}, { "default": ($$result) => renderTemplate`Actualizar` })}${completo && renderTemplate`${renderComponent($$result, "Button", $$Button, {
		"href": "/pedidos/nuevo",
		"data-astro-cid-do7juag6": true
	}, { "default": ($$result) => renderTemplate`Nuevo` })}`}</div></form><p id="pedidos-count" class="text-muted-foreground text-sm" data-astro-cid-do7juag6>${rows.length} pedidos</p><div id="pedidos-table" class="overflow-x-auto rounded-lg border" data-astro-cid-do7juag6>${renderComponent($$result, "Table", $$Table, { "data-astro-cid-do7juag6": true }, { "default": ($$result) => renderTemplate`${renderComponent($$result, "TableHeader", $$TableHeader, { "data-astro-cid-do7juag6": true }, { "default": ($$result) => renderTemplate`${renderComponent($$result, "TableRow", $$TableRow, { "data-astro-cid-do7juag6": true }, { "default": ($$result) => renderTemplate`${completo && renderTemplate`${renderComponent($$result, "TableHead", $$TableHead, {
		"class": "w-10",
		"data-astro-cid-do7juag6": true
	}, { "default": ($$result) => renderTemplate`<input type="checkbox" id="list-select-all" class="border-input size-4 shrink-0 cursor-pointer rounded-sm border accent-primary" aria-label="Seleccionar visibles" data-astro-cid-do7juag6>` })}`}${renderComponent($$result, "TableHead", $$TableHead, {
		"data-sort-key": "numero",
		"class": "cursor-pointer select-none",
		"data-astro-cid-do7juag6": true
	}, { "default": ($$result) => renderTemplate`Nº` })}${renderComponent($$result, "TableHead", $$TableHead, {
		"data-sort-key": "created_at",
		"class": "cursor-pointer select-none",
		"data-astro-cid-do7juag6": true
	}, { "default": ($$result) => renderTemplate`Fecha` })}${renderComponent($$result, "TableHead", $$TableHead, {
		"data-sort-key": "cliente_nombre",
		"class": "cursor-pointer select-none",
		"data-astro-cid-do7juag6": true
	}, { "default": ($$result) => renderTemplate`Cliente` })}${renderComponent($$result, "TableHead", $$TableHead, {
		"data-sort-key": "tipo_venta",
		"class": "cursor-pointer select-none",
		"data-astro-cid-do7juag6": true
	}, { "default": ($$result) => renderTemplate`Tipo` })}${renderComponent($$result, "TableHead", $$TableHead, {
		"data-sort-key": "estado",
		"class": "cursor-pointer select-none",
		"data-astro-cid-do7juag6": true
	}, { "default": ($$result) => renderTemplate`Estado` })}${renderComponent($$result, "TableHead", $$TableHead, {
		"data-sort-key": "fecha_entrega_estimada",
		"class": "cursor-pointer select-none",
		"data-astro-cid-do7juag6": true
	}, { "default": ($$result) => renderTemplate`Entrega est.` })}${renderComponent($$result, "TableHead", $$TableHead, {
		"data-sort-key": "total",
		"class": "cursor-pointer select-none text-right",
		"data-astro-cid-do7juag6": true
	}, { "default": ($$result) => renderTemplate`Total` })}` })}` })}${renderComponent($$result, "TableBody", $$TableBody, {
		"id": "pedidos-body",
		"data-astro-cid-do7juag6": true
	}, { "default": ($$result) => renderTemplate`<tr data-astro-cid-do7juag6><td${addAttribute(completo ? 9 : 8, "colspan")} class="text-muted-foreground p-4 text-center" data-astro-cid-do7juag6>Cargando…</td></tr>` })}` })}</div><div id="list-save-bar" class="bg-background fixed bottom-4 left-1/2 z-50 hidden -translate-x-1/2 items-center gap-4 rounded-lg border px-4 py-3 shadow-lg" data-astro-cid-do7juag6><span id="list-dirty-count" class="text-sm" data-astro-cid-do7juag6>0 cambios sin guardar</span><button id="list-revert-btn" type="button" class="border-input hover:bg-muted inline-flex h-9 items-center rounded-md border px-4 text-sm" data-astro-cid-do7juag6>Descartar</button><button id="list-save-btn" type="button" class="bg-primary text-primary-foreground hover:bg-primary/90 inline-flex h-9 items-center rounded-md px-4 text-sm font-medium" data-astro-cid-do7juag6>Guardar</button></div><script id="pedidos-boot" type="application/json">${unescapeHTML(JSON.stringify(boot))}<\/script>${renderScript($$result, "/Users/ignaciomallaviabarrena/Documents/programacion/Admin Buenos Vientos/admin-buenos-vientos/src/pages/pedidos/index.astro?astro&type=script&index=0&lang.ts")}` })}`;
}, "/Users/ignaciomallaviabarrena/Documents/programacion/Admin Buenos Vientos/admin-buenos-vientos/src/pages/pedidos/index.astro", void 0);
var $$file = "/Users/ignaciomallaviabarrena/Documents/programacion/Admin Buenos Vientos/admin-buenos-vientos/src/pages/pedidos/index.astro";
var $$url = "/pedidos";
//#endregion
//#region \0virtual:astro:page:src/pages/pedidos/index@_@astro
var page = () => pedidos_exports;
//#endregion
export { page };
