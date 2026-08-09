import { T as createAstro, _ as addAttribute, c as renderSlot, d as renderTemplate, h as maybeRenderHead, t as spreadAttributes } from "./server_B4Y2MKkD.mjs";
import { t as createComponent } from "./compiler_D4838e34.mjs";
import { tv } from "tailwind-variants";
//#region src/components/starwind/alert/variants.ts
var alert = tv({
	base: "text-foreground relative w-full rounded-lg border p-4",
	variants: { variant: {
		default: "bg-background dark:bg-input/30 [&>h5>svg]:text-foreground",
		primary: "border-primary bg-primary/7 [&>h5>svg]:text-primary",
		secondary: "border-secondary bg-secondary/7 [&>h5>svg]:text-secondary",
		info: "border-info bg-info/7 [&>h5>svg]:text-info",
		success: "border-success bg-success/7 [&>h5>svg]:text-success",
		warning: "border-warning bg-warning/7 [&>h5>svg]:text-warning",
		error: "border-error bg-error/7 [&>h5>svg]:text-error"
	} },
	defaultVariants: { variant: "default" }
});
var alertDescription = tv({ base: "leading-relaxed" });
var alertTitle = tv({ base: "font-heading mb-2 flex items-center gap-2 text-lg leading-none font-medium tracking-tight" });
//#endregion
//#region src/components/starwind/alert/Alert.astro
createAstro("https://astro.build");
var $$Alert = createComponent(($$result, $$props, $$slots) => {
	const Astro = $$result.createAstro($$props, $$slots);
	Astro.self = $$Alert;
	const { variant, class: className, ...rest } = Astro.props;
	const inferredRole = rest.role ?? (variant === "error" || variant === "warning" ? "alert" : "status");
	return renderTemplate`${maybeRenderHead($$result)}<div${addAttribute(alert({
		variant,
		class: className
	}), "class")}${addAttribute(inferredRole, "role")}${spreadAttributes(rest)} data-slot="alert">${renderSlot($$result, $$slots["default"])}</div>`;
}, "/Users/ignaciomallaviabarrena/Documents/programacion/Admin Buenos Vientos/admin-buenos-vientos/src/components/starwind/alert/Alert.astro", void 0);
//#endregion
//#region src/components/starwind/alert/AlertDescription.astro
createAstro("https://astro.build");
var $$AlertDescription = createComponent(($$result, $$props, $$slots) => {
	const Astro = $$result.createAstro($$props, $$slots);
	Astro.self = $$AlertDescription;
	const { class: className, ...rest } = Astro.props;
	return renderTemplate`${maybeRenderHead($$result)}<p${addAttribute(alertDescription({ class: className }), "class")}${spreadAttributes(rest)} data-slot="alert-description">${renderSlot($$result, $$slots["default"])}</p>`;
}, "/Users/ignaciomallaviabarrena/Documents/programacion/Admin Buenos Vientos/admin-buenos-vientos/src/components/starwind/alert/AlertDescription.astro", void 0);
//#endregion
//#region src/components/starwind/alert/AlertTitle.astro
createAstro("https://astro.build");
var $$AlertTitle = createComponent(($$result, $$props, $$slots) => {
	const Astro = $$result.createAstro($$props, $$slots);
	Astro.self = $$AlertTitle;
	const { class: className, ...rest } = Astro.props;
	return renderTemplate`${maybeRenderHead($$result)}<h5${addAttribute(alertTitle({ class: className }), "class")}${spreadAttributes(rest)} data-slot="alert-title">${renderSlot($$result, $$slots["default"])}</h5>`;
}, "/Users/ignaciomallaviabarrena/Documents/programacion/Admin Buenos Vientos/admin-buenos-vientos/src/components/starwind/alert/AlertTitle.astro", void 0);
//#endregion
export { $$AlertDescription as n, $$Alert as r, $$AlertTitle as t };
