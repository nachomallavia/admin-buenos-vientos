import { r as __exportAll } from "./rolldown-runtime_BMI-E3GI.mjs";
import { T as createAstro, _ as addAttribute, d as renderTemplate, h as maybeRenderHead, i as renderComponent } from "./server_B4Y2MKkD.mjs";
import { t as createComponent } from "./compiler_D4838e34.mjs";
import { n as $$Layout, t as $$Button } from "./button_BoFB7WtK.mjs";
import { t as $$Input } from "./input_HqMYwL8Z.mjs";
import { n as $$AlertDescription, r as $$Alert, t as $$AlertTitle } from "./alert_DfGasGRl.mjs";
import { a as $$CardContent, i as $$CardDescription, n as $$CardHeader, o as $$Card, r as $$CardFooter, t as $$CardTitle } from "./card_RcUzi9Ls.mjs";
import { t as $$Label } from "./label_3De5ABRo.mjs";
//#region src/pages/login.astro
var login_exports = /* @__PURE__ */ __exportAll({
	default: () => $$Login,
	file: () => $$file,
	url: () => $$url
});
createAstro("https://astro.build");
var $$Login = createComponent(($$result, $$props, $$slots) => {
	const Astro = $$result.createAstro($$props, $$slots);
	Astro.self = $$Login;
	const error = Astro.url.searchParams.get("error");
	const redirectTo = Astro.url.searchParams.get("redirect") || "/pedidos";
	const errorMessage = error === "missing" ? "Ingresá email y contraseña." : error === "invalid" ? "Credenciales incorrectas." : null;
	return renderTemplate`${renderComponent($$result, "Layout", $$Layout, { "title": "Ingresar" }, { "default": ($$result) => renderTemplate`${maybeRenderHead($$result)}<div class="from-background via-background to-muted/40 flex min-h-dvh items-center justify-center bg-gradient-to-b p-4">${renderComponent($$result, "Card", $$Card, { "class": "w-full max-w-md" }, { "default": ($$result) => renderTemplate`${renderComponent($$result, "CardHeader", $$CardHeader, {}, { "default": ($$result) => renderTemplate`${renderComponent($$result, "CardTitle", $$CardTitle, {}, { "default": ($$result) => renderTemplate`Buenos Vientos` })}${renderComponent($$result, "CardDescription", $$CardDescription, {}, { "default": ($$result) => renderTemplate`Acceso al panel de gestión interna` })}` })}<form method="post" action="/api/auth/signin"><input type="hidden" name="redirect"${addAttribute(redirectTo, "value")}>${renderComponent($$result, "CardContent", $$CardContent, { "class": "grid gap-4" }, { "default": ($$result) => renderTemplate`${errorMessage && renderTemplate`${renderComponent($$result, "Alert", $$Alert, { "variant": "error" }, { "default": ($$result) => renderTemplate`${renderComponent($$result, "AlertTitle", $$AlertTitle, {}, { "default": ($$result) => renderTemplate`No se pudo ingresar` })}${renderComponent($$result, "AlertDescription", $$AlertDescription, {}, { "default": ($$result) => renderTemplate`${errorMessage}` })}` })}`}<div class="grid gap-2">${renderComponent($$result, "Label", $$Label, { "for": "email" }, { "default": ($$result) => renderTemplate`Email` })}${renderComponent($$result, "Input", $$Input, {
		"id": "email",
		"name": "email",
		"type": "email",
		"autocomplete": "username",
		"required": true
	})}</div><div class="grid gap-2">${renderComponent($$result, "Label", $$Label, { "for": "password" }, { "default": ($$result) => renderTemplate`Contraseña` })}${renderComponent($$result, "Input", $$Input, {
		"id": "password",
		"name": "password",
		"type": "password",
		"autocomplete": "current-password",
		"required": true
	})}</div>` })}${renderComponent($$result, "CardFooter", $$CardFooter, {}, { "default": ($$result) => renderTemplate`${renderComponent($$result, "Button", $$Button, {
		"type": "submit",
		"class": "w-full"
	}, { "default": ($$result) => renderTemplate`Ingresar` })}` })}</form>` })}</div>` })}`;
}, "/Users/ignaciomallaviabarrena/Documents/programacion/Admin Buenos Vientos/admin-buenos-vientos/src/pages/login.astro", void 0);
var $$file = "/Users/ignaciomallaviabarrena/Documents/programacion/Admin Buenos Vientos/admin-buenos-vientos/src/pages/login.astro";
var $$url = "/login";
//#endregion
//#region \0virtual:astro:page:src/pages/login@_@astro
var page = () => login_exports;
//#endregion
export { page };
