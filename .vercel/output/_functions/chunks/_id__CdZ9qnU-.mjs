import { r as __exportAll } from "./rolldown-runtime_BMI-E3GI.mjs";
import { T as createAstro, _ as addAttribute, a as Fragment, d as renderTemplate, h as maybeRenderHead, i as renderComponent } from "./server_B4Y2MKkD.mjs";
import { t as createComponent } from "./compiler_D4838e34.mjs";
import { t as $$AdminLayout } from "./AdminLayout_B8UxaOUY.mjs";
import { n as puedeAcceder } from "./perfil_0DGZiZDo.mjs";
import { i as labelOrigen, n as ORIGENES, r as TIPOS_ENVASE, t as CATEGORIAS } from "./productos_B-6cGPoM.mjs";
import { t as $$Button } from "./button_BoFB7WtK.mjs";
import { t as $$Input } from "./input_HqMYwL8Z.mjs";
import { n as $$AlertDescription, r as $$Alert, t as $$AlertTitle } from "./alert_DfGasGRl.mjs";
import { t as $$Badge } from "./badge_BbydXsY5.mjs";
import { a as $$CardContent, n as $$CardHeader, o as $$Card, t as $$CardTitle } from "./card_RcUzi9Ls.mjs";
import { t as $$Checkbox } from "./checkbox_8gh9fzAb.mjs";
import { t as $$Label } from "./label_3De5ABRo.mjs";
import { a as $$TableBody, c as $$NativeSelect, i as $$TableCell, n as $$TableHeader, o as $$Table, r as $$TableHead, s as $$NativeSelectOption, t as $$TableRow } from "./table_CWVHr6Gr.mjs";
import { r as formatMoney, t as formatDate } from "./format_CyLeKFNH.mjs";
//#region src/pages/productos/[id].astro
var _id__exports = /* @__PURE__ */ __exportAll({
	default: () => $$Id,
	file: () => $$file,
	url: () => $$url
});
createAstro("https://astro.build");
var $$Id = createComponent(async ($$result, $$props, $$slots) => {
	const Astro = $$result.createAstro($$props, $$slots);
	Astro.self = $$Id;
	if (!puedeAcceder(Astro.locals.perfil, "productos")) return Astro.redirect("/sin-acceso");
	const id = Astro.params.id;
	const ok = Astro.url.searchParams.get("ok");
	const error = Astro.url.searchParams.get("error");
	const completo = Astro.locals.perfil?.permisos.productos === "completo";
	const { data: producto, error: prodError } = await Astro.locals.supabase.from("productos").select("*").eq("id", id).single();
	if (prodError || !producto) return Astro.redirect("/productos");
	const { data: presentaciones } = await Astro.locals.supabase.from("presentaciones").select("id, sku, tipo_envase, peso_g, codigo_origen, activo").eq("producto_id", id).order("sku");
	const presentacionIds = (presentaciones ?? []).map((p) => p.id);
	const { data: precios } = presentacionIds.length ? await Astro.locals.supabase.from("precios").select("id, presentacion_id, tipo_venta, precio, incluye_iva, vigente_desde, vigente_hasta").in("presentacion_id", presentacionIds).order("vigente_desde", { ascending: false }) : { data: [] };
	function preciosDe(presentacionId, tipo) {
		return (precios ?? []).filter((p) => p.presentacion_id === presentacionId && p.tipo_venta === tipo);
	}
	function vigente(presentacionId, tipo) {
		return preciosDe(presentacionId, tipo).find((p) => p.vigente_hasta == null) ?? null;
	}
	return renderTemplate`${renderComponent($$result, "AdminLayout", $$AdminLayout, {
		"title": `${producto.codigo} · ${producto.nombre}`,
		"pantalla": "productos"
	}, { "default": ($$result) => renderTemplate`${ok && renderTemplate`${renderComponent($$result, "Alert", $$Alert, { "variant": "success" }, { "default": ($$result) => renderTemplate`${renderComponent($$result, "AlertTitle", $$AlertTitle, {}, { "default": ($$result) => renderTemplate`Guardado` })}${renderComponent($$result, "AlertDescription", $$AlertDescription, {}, { "default": ($$result) => renderTemplate`Los cambios se aplicaron correctamente.` })}` })}`}${error && renderTemplate`${renderComponent($$result, "Alert", $$Alert, { "variant": "error" }, { "default": ($$result) => renderTemplate`${renderComponent($$result, "AlertTitle", $$AlertTitle, {}, { "default": ($$result) => renderTemplate`No se pudo guardar` })}${renderComponent($$result, "AlertDescription", $$AlertDescription, {}, { "default": ($$result) => renderTemplate`Revisá los datos e intentá de nuevo (${error}).` })}` })}`}${maybeRenderHead($$result)}<div class="grid gap-6 lg:grid-cols-3">${renderComponent($$result, "Card", $$Card, { "class": "lg:col-span-1" }, { "default": ($$result) => renderTemplate`${renderComponent($$result, "CardHeader", $$CardHeader, {}, { "default": ($$result) => renderTemplate`${renderComponent($$result, "CardTitle", $$CardTitle, {}, { "default": ($$result) => renderTemplate`Producto` })}` })}${renderComponent($$result, "CardContent", $$CardContent, {}, { "default": ($$result) => renderTemplate`${completo ? renderTemplate`<form method="post"${addAttribute(`/api/productos/${producto.id}`, "action")} class="grid gap-3"><div class="grid gap-1.5">${renderComponent($$result, "Label", $$Label, { "for": "codigo" }, { "default": ($$result) => renderTemplate`Código` })}${renderComponent($$result, "Input", $$Input, {
		"id": "codigo",
		"value": producto.codigo,
		"disabled": true
	})}</div><div class="grid gap-1.5">${renderComponent($$result, "Label", $$Label, { "for": "nombre" }, { "default": ($$result) => renderTemplate`Nombre` })}${renderComponent($$result, "Input", $$Input, {
		"id": "nombre",
		"name": "nombre",
		"value": producto.nombre,
		"required": true
	})}</div><div class="grid gap-1.5">${renderComponent($$result, "Label", $$Label, { "for": "categoria" }, { "default": ($$result) => renderTemplate`Categoría` })}${renderComponent($$result, "NativeSelect", $$NativeSelect, {
		"id": "categoria",
		"name": "categoria"
	}, { "default": ($$result) => renderTemplate`${CATEGORIAS.map((c) => renderTemplate`${renderComponent($$result, "NativeSelectOption", $$NativeSelectOption, {
		"value": c,
		"selected": producto.categoria === c
	}, { "default": ($$result) => renderTemplate`${c}` })}`)}` })}</div><div class="grid gap-1.5">${renderComponent($$result, "Label", $$Label, { "for": "origen" }, { "default": ($$result) => renderTemplate`Origen` })}${renderComponent($$result, "NativeSelect", $$NativeSelect, {
		"id": "origen",
		"name": "origen"
	}, { "default": ($$result) => renderTemplate`${ORIGENES.map((o) => renderTemplate`${renderComponent($$result, "NativeSelectOption", $$NativeSelectOption, {
		"value": o,
		"selected": producto.origen === o
	}, { "default": ($$result) => renderTemplate`${labelOrigen(o)}` })}`)}` })}</div><label class="flex items-center gap-2 text-sm">${renderComponent($$result, "Checkbox", $$Checkbox, {
		"name": "activo",
		"checked": producto.activo
	})}Activo</label>${renderComponent($$result, "Button", $$Button, { "type": "submit" }, { "default": ($$result) => renderTemplate`Guardar producto` })}</form>` : renderTemplate`<div class="grid gap-2 text-sm"><p><span class="text-muted-foreground">Código:</span> ${producto.codigo}</p><p><span class="text-muted-foreground">Nombre:</span> ${producto.nombre}</p><p class="capitalize"><span class="text-muted-foreground">Categoría:</span> ${producto.categoria}</p><p class="capitalize"><span class="text-muted-foreground">Origen:</span> ${labelOrigen(producto.origen)}</p>${renderComponent($$result, "Badge", $$Badge, { "variant": producto.activo ? "success" : "secondary" }, { "default": ($$result) => renderTemplate`${producto.activo ? "activo" : "inactivo"}` })}</div>`}` })}` })}<div class="grid gap-6 lg:col-span-2">${renderComponent($$result, "Card", $$Card, {}, { "default": ($$result) => renderTemplate`${renderComponent($$result, "CardHeader", $$CardHeader, {}, { "default": ($$result) => renderTemplate`${renderComponent($$result, "CardTitle", $$CardTitle, {}, { "default": ($$result) => renderTemplate`Presentaciones y precios vigentes` })}` })}${renderComponent($$result, "CardContent", $$CardContent, { "class": "grid gap-4" }, { "default": ($$result) => renderTemplate`<div class="overflow-x-auto rounded-lg border">${renderComponent($$result, "Table", $$Table, {}, { "default": ($$result) => renderTemplate`${renderComponent($$result, "TableHeader", $$TableHeader, {}, { "default": ($$result) => renderTemplate`${renderComponent($$result, "TableRow", $$TableRow, {}, { "default": ($$result) => renderTemplate`${renderComponent($$result, "TableHead", $$TableHead, {}, { "default": ($$result) => renderTemplate`SKU` })}${renderComponent($$result, "TableHead", $$TableHead, {}, { "default": ($$result) => renderTemplate`Envase` })}${renderComponent($$result, "TableHead", $$TableHead, {}, { "default": ($$result) => renderTemplate`Peso` })}${renderComponent($$result, "TableHead", $$TableHead, {}, { "default": ($$result) => renderTemplate`Público` })}${renderComponent($$result, "TableHead", $$TableHead, {}, { "default": ($$result) => renderTemplate`Mayorista` })}` })}` })}${renderComponent($$result, "TableBody", $$TableBody, {}, { "default": ($$result) => renderTemplate`${(presentaciones ?? []).length === 0 ? renderTemplate`${renderComponent($$result, "TableRow", $$TableRow, {}, { "default": ($$result) => renderTemplate`${renderComponent($$result, "TableCell", $$TableCell, {
		"colspan": 5,
		"class": "text-muted-foreground text-center"
	}, { "default": ($$result) => renderTemplate`Sin presentaciones.` })}` })}` : (presentaciones ?? []).map((pres) => {
		const pub = vigente(pres.id, "publico");
		const may = vigente(pres.id, "mayorista");
		return renderTemplate`${renderComponent($$result, "TableRow", $$TableRow, {}, { "default": ($$result) => renderTemplate`${renderComponent($$result, "TableCell", $$TableCell, { "class": "font-medium" }, { "default": ($$result) => renderTemplate`${pres.sku}${!pres.activo && renderTemplate`${renderComponent($$result, "Badge", $$Badge, {
			"variant": "secondary",
			"class": "ml-2"
		}, { "default": ($$result) => renderTemplate`off` })}`}` })}${renderComponent($$result, "TableCell", $$TableCell, { "class": "capitalize" }, { "default": ($$result) => renderTemplate`${pres.tipo_envase}` })}${renderComponent($$result, "TableCell", $$TableCell, {}, { "default": ($$result) => renderTemplate`${pres.peso_g} g` })}${renderComponent($$result, "TableCell", $$TableCell, {}, { "default": ($$result) => renderTemplate`${formatMoney(pub?.precio)}` })}${renderComponent($$result, "TableCell", $$TableCell, {}, { "default": ($$result) => renderTemplate`${formatMoney(may?.precio)}` })}` })}`;
	})}` })}` })}</div>${completo && renderTemplate`${renderComponent($$result, "Fragment", Fragment, {}, { "default": ($$result) => renderTemplate`<form method="post" action="/api/presentaciones" class="grid gap-3 rounded-lg border p-4 md:grid-cols-4"><input type="hidden" name="producto_id"${addAttribute(producto.id, "value")}><div class="grid gap-1.5">${renderComponent($$result, "Label", $$Label, { "for": "tipo_envase" }, { "default": ($$result) => renderTemplate`Envase` })}${renderComponent($$result, "NativeSelect", $$NativeSelect, {
		"id": "tipo_envase",
		"name": "tipo_envase",
		"required": true
	}, { "default": ($$result) => renderTemplate`${TIPOS_ENVASE.map((t) => renderTemplate`${renderComponent($$result, "NativeSelectOption", $$NativeSelectOption, { "value": t }, { "default": ($$result) => renderTemplate`${t}` })}`)}` })}</div><div class="grid gap-1.5">${renderComponent($$result, "Label", $$Label, { "for": "peso_g" }, { "default": ($$result) => renderTemplate`Peso (g)` })}${renderComponent($$result, "Input", $$Input, {
		"id": "peso_g",
		"name": "peso_g",
		"type": "number",
		"min": "1",
		"required": true
	})}</div><div class="grid gap-1.5">${renderComponent($$result, "Label", $$Label, { "for": "codigo_origen" }, { "default": ($$result) => renderTemplate`Código origen` })}${renderComponent($$result, "Input", $$Input, {
		"id": "codigo_origen",
		"name": "codigo_origen"
	})}</div><div class="flex items-end">${renderComponent($$result, "Button", $$Button, {
		"type": "submit",
		"variant": "outline"
	}, { "default": ($$result) => renderTemplate`Agregar presentación` })}</div></form><form method="post" action="/api/precios" class="grid gap-3 rounded-lg border p-4 md:grid-cols-4"><input type="hidden" name="producto_id"${addAttribute(producto.id, "value")}><div class="grid gap-1.5 md:col-span-2">${renderComponent($$result, "Label", $$Label, { "for": "presentacion_id" }, { "default": ($$result) => renderTemplate`Presentación` })}${renderComponent($$result, "NativeSelect", $$NativeSelect, {
		"id": "presentacion_id",
		"name": "presentacion_id",
		"required": true
	}, { "default": ($$result) => renderTemplate`${(presentaciones ?? []).map((p) => renderTemplate`${renderComponent($$result, "NativeSelectOption", $$NativeSelectOption, { "value": p.id }, { "default": ($$result) => renderTemplate`${p.sku}` })}`)}` })}</div><div class="grid gap-1.5">${renderComponent($$result, "Label", $$Label, { "for": "tipo_venta" }, { "default": ($$result) => renderTemplate`Tipo` })}${renderComponent($$result, "NativeSelect", $$NativeSelect, {
		"id": "tipo_venta",
		"name": "tipo_venta",
		"required": true
	}, { "default": ($$result) => renderTemplate`${renderComponent($$result, "NativeSelectOption", $$NativeSelectOption, { "value": "publico" }, { "default": ($$result) => renderTemplate`Público (c/IVA)` })}${renderComponent($$result, "NativeSelectOption", $$NativeSelectOption, { "value": "mayorista" }, { "default": ($$result) => renderTemplate`Mayorista (s/IVA)` })}` })}</div><div class="grid gap-1.5">${renderComponent($$result, "Label", $$Label, { "for": "precio" }, { "default": ($$result) => renderTemplate`Nuevo precio` })}${renderComponent($$result, "Input", $$Input, {
		"id": "precio",
		"name": "precio",
		"type": "number",
		"min": "0",
		"step": "0.01",
		"required": true
	})}</div><input type="hidden" name="incluye_iva" value="true"><div class="md:col-span-4">${renderComponent($$result, "Button", $$Button, { "type": "submit" }, { "default": ($$result) => renderTemplate`Actualizar precio (cierra vigencia anterior)` })}</div></form>` })}`}` })}` })}${renderComponent($$result, "Card", $$Card, {}, { "default": ($$result) => renderTemplate`${renderComponent($$result, "CardHeader", $$CardHeader, {}, { "default": ($$result) => renderTemplate`${renderComponent($$result, "CardTitle", $$CardTitle, {}, { "default": ($$result) => renderTemplate`Historial de precios` })}` })}${renderComponent($$result, "CardContent", $$CardContent, { "class": "overflow-x-auto" }, { "default": ($$result) => renderTemplate`${renderComponent($$result, "Table", $$Table, {}, { "default": ($$result) => renderTemplate`${renderComponent($$result, "TableHeader", $$TableHeader, {}, { "default": ($$result) => renderTemplate`${renderComponent($$result, "TableRow", $$TableRow, {}, { "default": ($$result) => renderTemplate`${renderComponent($$result, "TableHead", $$TableHead, {}, { "default": ($$result) => renderTemplate`SKU` })}${renderComponent($$result, "TableHead", $$TableHead, {}, { "default": ($$result) => renderTemplate`Tipo` })}${renderComponent($$result, "TableHead", $$TableHead, {}, { "default": ($$result) => renderTemplate`Precio` })}${renderComponent($$result, "TableHead", $$TableHead, {}, { "default": ($$result) => renderTemplate`Desde` })}${renderComponent($$result, "TableHead", $$TableHead, {}, { "default": ($$result) => renderTemplate`Hasta` })}` })}` })}${renderComponent($$result, "TableBody", $$TableBody, {}, { "default": ($$result) => renderTemplate`${(precios ?? []).length === 0 ? renderTemplate`${renderComponent($$result, "TableRow", $$TableRow, {}, { "default": ($$result) => renderTemplate`${renderComponent($$result, "TableCell", $$TableCell, {
		"colspan": 5,
		"class": "text-muted-foreground text-center"
	}, { "default": ($$result) => renderTemplate`Sin historial.` })}` })}` : (precios ?? []).map((pr) => {
		const sku = (presentaciones ?? []).find((p) => p.id === pr.presentacion_id)?.sku ?? "—";
		return renderTemplate`${renderComponent($$result, "TableRow", $$TableRow, {}, { "default": ($$result) => renderTemplate`${renderComponent($$result, "TableCell", $$TableCell, {}, { "default": ($$result) => renderTemplate`${sku}` })}${renderComponent($$result, "TableCell", $$TableCell, { "class": "capitalize" }, { "default": ($$result) => renderTemplate`${pr.tipo_venta}` })}${renderComponent($$result, "TableCell", $$TableCell, {}, { "default": ($$result) => renderTemplate`${formatMoney(pr.precio)}` })}${renderComponent($$result, "TableCell", $$TableCell, {}, { "default": ($$result) => renderTemplate`${formatDate(pr.vigente_desde)}` })}${renderComponent($$result, "TableCell", $$TableCell, {}, { "default": ($$result) => renderTemplate`${pr.vigente_hasta ? formatDate(pr.vigente_hasta) : renderTemplate`${renderComponent($$result, "Badge", $$Badge, { "variant": "success" }, { "default": ($$result) => renderTemplate`vigente` })}`}` })}` })}`;
	})}` })}` })}` })}` })}</div></div>` })}`;
}, "/Users/ignaciomallaviabarrena/Documents/programacion/Admin Buenos Vientos/admin-buenos-vientos/src/pages/productos/[id].astro", void 0);
var $$file = "/Users/ignaciomallaviabarrena/Documents/programacion/Admin Buenos Vientos/admin-buenos-vientos/src/pages/productos/[id].astro";
var $$url = "/productos/[id]";
//#endregion
//#region \0virtual:astro:page:src/pages/productos/[id]@_@astro
var page = () => _id__exports;
//#endregion
export { page };
