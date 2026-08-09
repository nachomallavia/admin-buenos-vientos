import { r as __exportAll } from "./rolldown-runtime_BMI-E3GI.mjs";
import { d as renderTemplate, h as maybeRenderHead, i as renderComponent } from "./server_B4Y2MKkD.mjs";
import { t as createComponent } from "./compiler_D4838e34.mjs";
import { n as $$Layout, t as $$Button } from "./button_BoFB7WtK.mjs";
import { n as $$AlertDescription, r as $$Alert, t as $$AlertTitle } from "./alert_DfGasGRl.mjs";
//#region src/pages/sin-acceso.astro
var sin_acceso_exports = /* @__PURE__ */ __exportAll({
	default: () => $$SinAcceso,
	file: () => $$file,
	url: () => $$url
});
var $$SinAcceso = createComponent(($$result, $$props, $$slots) => {
	return renderTemplate`${renderComponent($$result, "Layout", $$Layout, { "title": "Sin acceso" }, { "default": ($$result) => renderTemplate`${maybeRenderHead($$result)}<div class="flex min-h-dvh items-center justify-center p-4"><div class="grid w-full max-w-md gap-4">${renderComponent($$result, "Alert", $$Alert, { "variant": "warning" }, { "default": ($$result) => renderTemplate`${renderComponent($$result, "AlertTitle", $$AlertTitle, {}, { "default": ($$result) => renderTemplate`Cuenta sin perfil` })}${renderComponent($$result, "AlertDescription", $$AlertDescription, {}, { "default": ($$result) => renderTemplate`Tu usuario de Auth existe, pero no hay una fila en <code>usuarios</code> vinculada. Pedile a un admin que te asigne rol en Supabase.` })}` })}<form method="post" action="/api/auth/signout">${renderComponent($$result, "Button", $$Button, {
		"type": "submit",
		"variant": "outline",
		"class": "w-full"
	}, { "default": ($$result) => renderTemplate`Cerrar sesión` })}</form></div></div>` })}`;
}, "/Users/ignaciomallaviabarrena/Documents/programacion/Admin Buenos Vientos/admin-buenos-vientos/src/pages/sin-acceso.astro", void 0);
var $$file = "/Users/ignaciomallaviabarrena/Documents/programacion/Admin Buenos Vientos/admin-buenos-vientos/src/pages/sin-acceso.astro";
var $$url = "/sin-acceso";
//#endregion
//#region \0virtual:astro:page:src/pages/sin-acceso@_@astro
var page = () => sin_acceso_exports;
//#endregion
export { page };
