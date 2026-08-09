import { r as __exportAll } from "./rolldown-runtime_BMI-E3GI.mjs";
import { T as createAstro, _ as addAttribute, a as Fragment, d as renderTemplate, h as maybeRenderHead, i as renderComponent } from "./server_B4Y2MKkD.mjs";
import { t as createComponent } from "./compiler_D4838e34.mjs";
import { t as $$AdminLayout } from "./AdminLayout_B8UxaOUY.mjs";
import { n as puedeAcceder } from "./perfil_0DGZiZDo.mjs";
import { a as labelEnum, i as TIPOS_CLIENTE, n as CONDICIONES_IVA, r as CONDICIONES_PAGO, t as CATEGORIAS_CLIENTE } from "./clientes_BrM_i5Bq.mjs";
import { t as $$Button } from "./button_BoFB7WtK.mjs";
import { t as $$Input } from "./input_HqMYwL8Z.mjs";
import { n as $$AlertDescription, r as $$Alert, t as $$AlertTitle } from "./alert_DfGasGRl.mjs";
import { t as $$Badge } from "./badge_BbydXsY5.mjs";
import { a as $$CardContent, n as $$CardHeader, o as $$Card, t as $$CardTitle } from "./card_RcUzi9Ls.mjs";
import { t as $$Checkbox } from "./checkbox_8gh9fzAb.mjs";
import { t as $$Label } from "./label_3De5ABRo.mjs";
import { a as $$TableBody, c as $$NativeSelect, i as $$TableCell, n as $$TableHeader, o as $$Table, r as $$TableHead, s as $$NativeSelectOption, t as $$TableRow } from "./table_CWVHr6Gr.mjs";
//#region src/pages/clientes/[id].astro
var _id__exports = /* @__PURE__ */ __exportAll({
	default: () => $$Id,
	file: () => $$file,
	url: () => $$url
});
createAstro("https://astro.build");
var $$Id = createComponent(async ($$result, $$props, $$slots) => {
	const Astro = $$result.createAstro($$props, $$slots);
	Astro.self = $$Id;
	if (!puedeAcceder(Astro.locals.perfil, "clientes")) return Astro.redirect("/sin-acceso");
	const id = Astro.params.id;
	const ok = Astro.url.searchParams.get("ok");
	const error = Astro.url.searchParams.get("error");
	const completo = Astro.locals.perfil?.permisos.clientes === "completo";
	const { data: cliente, error: clienteError } = await Astro.locals.supabase.from("clientes").select("*").eq("id", id).single();
	if (clienteError || !cliente) return Astro.redirect("/clientes");
	const { data: direcciones } = await Astro.locals.supabase.from("direcciones_entrega").select("id, alias, direccion, localidad, predeterminada").eq("cliente_id", id).order("predeterminada", { ascending: false }).order("alias");
	return renderTemplate`${renderComponent($$result, "AdminLayout", $$AdminLayout, {
		"title": cliente.razon_social,
		"pantalla": "clientes"
	}, { "default": ($$result) => renderTemplate`${ok && renderTemplate`${renderComponent($$result, "Alert", $$Alert, { "variant": "success" }, { "default": ($$result) => renderTemplate`${renderComponent($$result, "AlertTitle", $$AlertTitle, {}, { "default": ($$result) => renderTemplate`Guardado` })}${renderComponent($$result, "AlertDescription", $$AlertDescription, {}, { "default": ($$result) => renderTemplate`Los cambios se aplicaron correctamente.` })}` })}`}${error && renderTemplate`${renderComponent($$result, "Alert", $$Alert, { "variant": "error" }, { "default": ($$result) => renderTemplate`${renderComponent($$result, "AlertTitle", $$AlertTitle, {}, { "default": ($$result) => renderTemplate`No se pudo guardar` })}${renderComponent($$result, "AlertDescription", $$AlertDescription, {}, { "default": ($$result) => renderTemplate`Revisá los datos e intentá de nuevo (${error}).` })}` })}`}${maybeRenderHead($$result)}<div class="mb-4">${renderComponent($$result, "Button", $$Button, {
		"href": "/clientes",
		"variant": "outline",
		"size": "sm"
	}, { "default": ($$result) => renderTemplate`← Volver a clientes` })}</div><div class="grid gap-6 lg:grid-cols-3">${renderComponent($$result, "Card", $$Card, { "class": "lg:col-span-1" }, { "default": ($$result) => renderTemplate`${renderComponent($$result, "CardHeader", $$CardHeader, {}, { "default": ($$result) => renderTemplate`${renderComponent($$result, "CardTitle", $$CardTitle, {}, { "default": ($$result) => renderTemplate`Cliente` })}` })}${renderComponent($$result, "CardContent", $$CardContent, {}, { "default": ($$result) => renderTemplate`${completo ? renderTemplate`<form method="post"${addAttribute(`/api/clientes/${cliente.id}`, "action")} class="grid gap-3"><div class="grid gap-1.5">${renderComponent($$result, "Label", $$Label, { "for": "razon_social" }, { "default": ($$result) => renderTemplate`Razón social` })}${renderComponent($$result, "Input", $$Input, {
		"id": "razon_social",
		"name": "razon_social",
		"value": cliente.razon_social,
		"required": true
	})}</div><div class="grid gap-1.5">${renderComponent($$result, "Label", $$Label, { "for": "cuit_dni" }, { "default": ($$result) => renderTemplate`CUIT/DNI` })}${renderComponent($$result, "Input", $$Input, {
		"id": "cuit_dni",
		"name": "cuit_dni",
		"value": cliente.cuit_dni ?? ""
	})}</div><div class="grid gap-1.5">${renderComponent($$result, "Label", $$Label, { "for": "condicion_iva" }, { "default": ($$result) => renderTemplate`Condición IVA` })}${renderComponent($$result, "NativeSelect", $$NativeSelect, {
		"id": "condicion_iva",
		"name": "condicion_iva"
	}, { "default": ($$result) => renderTemplate`${CONDICIONES_IVA.map((v) => renderTemplate`${renderComponent($$result, "NativeSelectOption", $$NativeSelectOption, {
		"value": v,
		"selected": cliente.condicion_iva === v
	}, { "default": ($$result) => renderTemplate`${labelEnum(v)}` })}`)}` })}</div><div class="grid gap-1.5">${renderComponent($$result, "Label", $$Label, { "for": "tipo_cliente" }, { "default": ($$result) => renderTemplate`Tipo` })}${renderComponent($$result, "NativeSelect", $$NativeSelect, {
		"id": "tipo_cliente",
		"name": "tipo_cliente"
	}, { "default": ($$result) => renderTemplate`${TIPOS_CLIENTE.map((t) => renderTemplate`${renderComponent($$result, "NativeSelectOption", $$NativeSelectOption, {
		"value": t,
		"selected": cliente.tipo_cliente === t
	}, { "default": ($$result) => renderTemplate`${labelEnum(t)}` })}`)}` })}</div><div class="grid gap-1.5">${renderComponent($$result, "Label", $$Label, { "for": "categoria" }, { "default": ($$result) => renderTemplate`Categoría` })}${renderComponent($$result, "NativeSelect", $$NativeSelect, {
		"id": "categoria",
		"name": "categoria"
	}, { "default": ($$result) => renderTemplate`${CATEGORIAS_CLIENTE.map((c) => renderTemplate`${renderComponent($$result, "NativeSelectOption", $$NativeSelectOption, {
		"value": c,
		"selected": cliente.categoria === c
	}, { "default": ($$result) => renderTemplate`${labelEnum(c)}` })}`)}` })}</div><div class="grid gap-1.5">${renderComponent($$result, "Label", $$Label, { "for": "condicion_pago" }, { "default": ($$result) => renderTemplate`Condición de pago` })}${renderComponent($$result, "NativeSelect", $$NativeSelect, {
		"id": "condicion_pago",
		"name": "condicion_pago"
	}, { "default": ($$result) => renderTemplate`${CONDICIONES_PAGO.map((p) => renderTemplate`${renderComponent($$result, "NativeSelectOption", $$NativeSelectOption, {
		"value": p,
		"selected": cliente.condicion_pago === p
	}, { "default": ($$result) => renderTemplate`${labelEnum(p)}` })}`)}` })}</div><div class="grid gap-1.5">${renderComponent($$result, "Label", $$Label, { "for": "contacto_nombre" }, { "default": ($$result) => renderTemplate`Contacto` })}${renderComponent($$result, "Input", $$Input, {
		"id": "contacto_nombre",
		"name": "contacto_nombre",
		"value": cliente.contacto_nombre ?? ""
	})}</div><div class="grid gap-1.5">${renderComponent($$result, "Label", $$Label, { "for": "contacto_telefono" }, { "default": ($$result) => renderTemplate`Teléfono` })}${renderComponent($$result, "Input", $$Input, {
		"id": "contacto_telefono",
		"name": "contacto_telefono",
		"value": cliente.contacto_telefono ?? ""
	})}</div><div class="grid gap-1.5">${renderComponent($$result, "Label", $$Label, { "for": "contacto_email" }, { "default": ($$result) => renderTemplate`Email` })}${renderComponent($$result, "Input", $$Input, {
		"id": "contacto_email",
		"name": "contacto_email",
		"type": "email",
		"value": cliente.contacto_email ?? ""
	})}</div><div class="grid gap-1.5">${renderComponent($$result, "Label", $$Label, { "for": "direccion" }, { "default": ($$result) => renderTemplate`Dirección principal` })}${renderComponent($$result, "Input", $$Input, {
		"id": "direccion",
		"name": "direccion",
		"value": cliente.direccion ?? ""
	})}</div><div class="grid gap-1.5">${renderComponent($$result, "Label", $$Label, { "for": "localidad" }, { "default": ($$result) => renderTemplate`Localidad` })}${renderComponent($$result, "Input", $$Input, {
		"id": "localidad",
		"name": "localidad",
		"value": cliente.localidad ?? ""
	})}</div><label class="flex items-center gap-2 text-sm">${renderComponent($$result, "Checkbox", $$Checkbox, {
		"name": "activo",
		"checked": cliente.activo
	})}Activo</label>${renderComponent($$result, "Button", $$Button, { "type": "submit" }, { "default": ($$result) => renderTemplate`Guardar cliente` })}</form>` : renderTemplate`<div class="grid gap-2 text-sm"><p><span class="text-muted-foreground">Razón social:</span> ${cliente.razon_social}</p><p><span class="text-muted-foreground">CUIT/DNI:</span> ${cliente.cuit_dni ?? "—"}</p><p class="capitalize"><span class="text-muted-foreground">Tipo:</span> ${labelEnum(cliente.tipo_cliente)}</p><p class="capitalize"><span class="text-muted-foreground">Categoría:</span> ${labelEnum(cliente.categoria)}</p><p><span class="text-muted-foreground">Contacto:</span>${" "}${cliente.contacto_nombre ?? "—"}${cliente.contacto_telefono ? ` · ${cliente.contacto_telefono}` : ""}</p><p><span class="text-muted-foreground">Dirección:</span>${" "}${cliente.direccion ?? "—"}${cliente.localidad ? `, ${cliente.localidad}` : ""}</p>${renderComponent($$result, "Badge", $$Badge, { "variant": cliente.activo ? "success" : "secondary" }, { "default": ($$result) => renderTemplate`${cliente.activo ? "activo" : "inactivo"}` })}</div>`}` })}` })}<div class="grid gap-6 lg:col-span-2">${renderComponent($$result, "Card", $$Card, { "id": "direcciones" }, { "default": ($$result) => renderTemplate`${renderComponent($$result, "CardHeader", $$CardHeader, {}, { "default": ($$result) => renderTemplate`${renderComponent($$result, "CardTitle", $$CardTitle, {}, { "default": ($$result) => renderTemplate`Direcciones de entrega` })}` })}${renderComponent($$result, "CardContent", $$CardContent, { "class": "grid gap-4" }, { "default": ($$result) => renderTemplate`<p class="text-muted-foreground text-sm">La dirección principal se edita en el formulario del cliente. Acá podés agregar sucursales u otras direcciones de entrega.</p><div class="overflow-x-auto rounded-lg border">${renderComponent($$result, "Table", $$Table, {}, { "default": ($$result) => renderTemplate`${renderComponent($$result, "TableHeader", $$TableHeader, {}, { "default": ($$result) => renderTemplate`${renderComponent($$result, "TableRow", $$TableRow, {}, { "default": ($$result) => renderTemplate`${renderComponent($$result, "TableHead", $$TableHead, {}, { "default": ($$result) => renderTemplate`Alias` })}${renderComponent($$result, "TableHead", $$TableHead, {}, { "default": ($$result) => renderTemplate`Dirección` })}${renderComponent($$result, "TableHead", $$TableHead, {}, { "default": ($$result) => renderTemplate`Localidad` })}${renderComponent($$result, "TableHead", $$TableHead, {}, { "default": ($$result) => renderTemplate`Predet.` })}${completo && renderTemplate`${renderComponent($$result, "TableHead", $$TableHead, {})}`}` })}` })}${renderComponent($$result, "TableBody", $$TableBody, {}, { "default": ($$result) => renderTemplate`${(direcciones ?? []).length === 0 ? renderTemplate`${renderComponent($$result, "TableRow", $$TableRow, {}, { "default": ($$result) => renderTemplate`${renderComponent($$result, "TableCell", $$TableCell, {
		"colspan": completo ? 5 : 4,
		"class": "text-muted-foreground text-center"
	}, { "default": ($$result) => renderTemplate`Sin direcciones adicionales.` })}` })}` : (direcciones ?? []).map((dir) => renderTemplate`${renderComponent($$result, "TableRow", $$TableRow, {}, { "default": ($$result) => renderTemplate`${completo ? renderTemplate`${renderComponent($$result, "Fragment", Fragment, {}, { "default": ($$result) => renderTemplate`${renderComponent($$result, "TableCell", $$TableCell, {}, { "default": ($$result) => renderTemplate`${renderComponent($$result, "Input", $$Input, {
		"form": `form-dir-${dir.id}`,
		"name": "alias",
		"value": dir.alias ?? "",
		"placeholder": "Sucursal…",
		"class": "h-8 text-sm"
	})}` })}${renderComponent($$result, "TableCell", $$TableCell, {}, { "default": ($$result) => renderTemplate`${renderComponent($$result, "Input", $$Input, {
		"form": `form-dir-${dir.id}`,
		"name": "direccion",
		"value": dir.direccion,
		"required": true,
		"class": "h-8 text-sm"
	})}` })}${renderComponent($$result, "TableCell", $$TableCell, {}, { "default": ($$result) => renderTemplate`${renderComponent($$result, "Input", $$Input, {
		"form": `form-dir-${dir.id}`,
		"name": "localidad",
		"value": dir.localidad ?? "",
		"class": "h-8 text-sm"
	})}` })}${renderComponent($$result, "TableCell", $$TableCell, {}, { "default": ($$result) => renderTemplate`<label class="flex items-center justify-center">${renderComponent($$result, "Checkbox", $$Checkbox, {
		"form": `form-dir-${dir.id}`,
		"name": "predeterminada",
		"checked": dir.predeterminada
	})}</label>` })}${renderComponent($$result, "TableCell", $$TableCell, {}, { "default": ($$result) => renderTemplate`<form method="post"${addAttribute(`/api/clientes/${cliente.id}/direcciones/manage`, "action")}${addAttribute(`form-dir-${dir.id}`, "id")}><input type="hidden" name="action" value="update"><input type="hidden" name="direccion_id"${addAttribute(dir.id, "value")}><div class="flex gap-1">${renderComponent($$result, "Button", $$Button, {
		"type": "submit",
		"size": "sm",
		"variant": "outline"
	}, { "default": ($$result) => renderTemplate`Guardar` })}</div></form><form method="post"${addAttribute(`/api/clientes/${cliente.id}/direcciones/manage`, "action")} class="mt-1"><input type="hidden" name="action" value="delete"><input type="hidden" name="direccion_id"${addAttribute(dir.id, "value")}>${renderComponent($$result, "Button", $$Button, {
		"type": "submit",
		"size": "sm",
		"variant": "ghost",
		"class": "text-error"
	}, { "default": ($$result) => renderTemplate`Eliminar` })}</form>` })}` })}` : renderTemplate`${renderComponent($$result, "Fragment", Fragment, {}, { "default": ($$result) => renderTemplate`${renderComponent($$result, "TableCell", $$TableCell, {}, { "default": ($$result) => renderTemplate`${dir.alias ?? "—"}` })}${renderComponent($$result, "TableCell", $$TableCell, {}, { "default": ($$result) => renderTemplate`${dir.direccion}` })}${renderComponent($$result, "TableCell", $$TableCell, {}, { "default": ($$result) => renderTemplate`${dir.localidad ?? "—"}` })}${renderComponent($$result, "TableCell", $$TableCell, {}, { "default": ($$result) => renderTemplate`${dir.predeterminada ? renderTemplate`${renderComponent($$result, "Badge", $$Badge, { "variant": "success" }, { "default": ($$result) => renderTemplate`sí` })}` : "—"}` })}` })}`}` })}`)}` })}` })}</div>${completo && renderTemplate`<form method="post"${addAttribute(`/api/clientes/${cliente.id}/direcciones/manage`, "action")} class="grid gap-3 rounded-lg border p-4 md:grid-cols-4"><input type="hidden" name="action" value="create"><div class="grid gap-1.5">${renderComponent($$result, "Label", $$Label, { "for": "alias_new" }, { "default": ($$result) => renderTemplate`Alias` })}${renderComponent($$result, "Input", $$Input, {
		"id": "alias_new",
		"name": "alias",
		"placeholder": "Depósito, sucursal…"
	})}</div><div class="grid gap-1.5 md:col-span-2">${renderComponent($$result, "Label", $$Label, { "for": "direccion_new" }, { "default": ($$result) => renderTemplate`Dirección` })}${renderComponent($$result, "Input", $$Input, {
		"id": "direccion_new",
		"name": "direccion",
		"required": true
	})}</div><div class="grid gap-1.5">${renderComponent($$result, "Label", $$Label, { "for": "localidad_new" }, { "default": ($$result) => renderTemplate`Localidad` })}${renderComponent($$result, "Input", $$Input, {
		"id": "localidad_new",
		"name": "localidad"
	})}</div><label class="flex items-center gap-2 text-sm md:col-span-2">${renderComponent($$result, "Checkbox", $$Checkbox, { "name": "predeterminada" })}Marcar como predeterminada</label><div class="flex items-end md:col-span-2">${renderComponent($$result, "Button", $$Button, {
		"type": "submit",
		"variant": "outline"
	}, { "default": ($$result) => renderTemplate`Agregar dirección` })}</div></form>`}` })}` })}</div></div>` })}`;
}, "/Users/ignaciomallaviabarrena/Documents/programacion/Admin Buenos Vientos/admin-buenos-vientos/src/pages/clientes/[id].astro", void 0);
var $$file = "/Users/ignaciomallaviabarrena/Documents/programacion/Admin Buenos Vientos/admin-buenos-vientos/src/pages/clientes/[id].astro";
var $$url = "/clientes/[id]";
//#endregion
//#region \0virtual:astro:page:src/pages/clientes/[id]@_@astro
var page = () => _id__exports;
//#endregion
export { page };
