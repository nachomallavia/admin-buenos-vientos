import { r as __exportAll } from "./rolldown-runtime_BMI-E3GI.mjs";
import { T as createAstro, d as renderTemplate, h as maybeRenderHead, i as renderComponent } from "./server_B4Y2MKkD.mjs";
import { t as createComponent } from "./compiler_D4838e34.mjs";
import { t as $$AdminLayout } from "./AdminLayout_B8UxaOUY.mjs";
import { n as puedeAcceder } from "./perfil_0DGZiZDo.mjs";
//#region src/pages/produccion/index.astro
var produccion_exports = /* @__PURE__ */ __exportAll({
	default: () => $$Index,
	file: () => $$file,
	url: () => $$url
});
createAstro("https://astro.build");
var $$Index = createComponent(($$result, $$props, $$slots) => {
	const Astro = $$result.createAstro($$props, $$slots);
	Astro.self = $$Index;
	if (!puedeAcceder(Astro.locals.perfil, "produccion") && !puedeAcceder(Astro.locals.perfil, "pedidos")) return Astro.redirect("/sin-acceso");
	return renderTemplate`${renderComponent($$result, "AdminLayout", $$AdminLayout, {
		"title": "Producción",
		"pantalla": "produccion"
	}, { "default": ($$result) => renderTemplate`${maybeRenderHead($$result)}<p class="text-muted-foreground text-sm">Panel simplificado con Realtime — próximo paso (BUE-12).</p>` })}`;
}, "/Users/ignaciomallaviabarrena/Documents/programacion/Admin Buenos Vientos/admin-buenos-vientos/src/pages/produccion/index.astro", void 0);
var $$file = "/Users/ignaciomallaviabarrena/Documents/programacion/Admin Buenos Vientos/admin-buenos-vientos/src/pages/produccion/index.astro";
var $$url = "/produccion";
//#endregion
//#region \0virtual:astro:page:src/pages/produccion/index@_@astro
var page = () => produccion_exports;
//#endregion
export { page };
