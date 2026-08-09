import { T as createAstro, _ as addAttribute, c as renderSlot, d as renderTemplate, g as renderHead, i as renderComponent } from "./server_B4Y2MKkD.mjs";
import { t as createComponent } from "./compiler_D4838e34.mjs";
import { tv } from "tailwind-variants";
//#region src/layouts/Layout.astro
createAstro("https://astro.build");
var $$Layout = createComponent(($$result, $$props, $$slots) => {
	const Astro = $$result.createAstro($$props, $$slots);
	Astro.self = $$Layout;
	const { title = "Buenos Vientos Admin" } = Astro.props;
	const fullTitle = title === "Buenos Vientos Admin" ? title : `${title} · Buenos Vientos`;
	return renderTemplate`<html lang="es"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width"><link rel="icon" type="image/svg+xml" href="/favicon.svg"><link rel="icon" href="/favicon.ico"><meta name="generator"${addAttribute(Astro.generator, "content")}><title>${fullTitle}</title>${renderHead($$result)}</head><body class="bg-background text-foreground min-h-dvh antialiased">${renderSlot($$result, $$slots["default"])}</body></html>`;
}, "/Users/ignaciomallaviabarrena/Documents/programacion/Admin Buenos Vientos/admin-buenos-vientos/src/layouts/Layout.astro", void 0);
//#endregion
//#region src/components/starwind/button/variants.ts
var button = tv({
	base: [
		"inline-flex items-center justify-center gap-1.5 rounded-md font-medium whitespace-nowrap",
		"[&_svg]:pointer-events-none [&_svg]:shrink-0",
		"transition-all outline-none focus-visible:ring-3",
		"disabled:pointer-events-none disabled:opacity-50",
		"aria-invalid:border-error aria-invalid:focus-visible:ring-error/40"
	],
	variants: {
		variant: {
			default: "bg-foreground text-background hover:bg-foreground/90 focus-visible:ring-outline/50",
			primary: "bg-primary text-primary-foreground hover:bg-primary/90 focus-visible:ring-primary/50",
			secondary: "bg-secondary text-secondary-foreground hover:bg-secondary/90 focus-visible:ring-secondary/50",
			outline: "dark:border-input focus-visible:ring-outline/50 bg-background dark:bg-input/30 focus-visible:border-outline hover:bg-muted dark:hover:bg-input/50 hover:text-foreground border shadow-xs",
			ghost: "hover:bg-muted hover:text-foreground focus-visible:ring-outline/50",
			info: "bg-info text-info-foreground hover:bg-info/90 focus-visible:ring-info/50",
			success: "bg-success text-success-foreground hover:bg-success/90 focus-visible:ring-success/50",
			warning: "bg-warning text-warning-foreground hover:bg-warning/90 focus-visible:ring-warning/50",
			error: "bg-error text-error-foreground hover:bg-error/90 focus-visible:ring-error/50"
		},
		size: {
			sm: "h-9 px-4 text-sm has-[>svg]:px-3 [&_svg:not([class*='size-'])]:size-3.5",
			md: "h-11 px-5 text-base has-[>svg]:px-4 [&_svg:not([class*='size-'])]:size-4.5",
			lg: "h-12 px-8 text-lg has-[>svg]:px-6 [&_svg:not([class*='size-'])]:size-5",
			"icon-sm": "size-9 [&_svg:not([class*='size-'])]:size-3.5",
			icon: "size-11 [&_svg:not([class*='size-'])]:size-4.5",
			"icon-lg": "size-12 [&_svg:not([class*='size-'])]:size-5"
		}
	},
	defaultVariants: {
		variant: "default",
		size: "md"
	}
});
//#endregion
//#region src/components/starwind/button/Button.astro
createAstro("https://astro.build");
var $$Button = createComponent(($$result, $$props, $$slots) => {
	const Astro = $$result.createAstro($$props, $$slots);
	Astro.self = $$Button;
	const { variant, size, class: className, ...rest } = Astro.props;
	const Tag = Astro.props.href ? "a" : "button";
	return renderTemplate`${renderComponent($$result, "Tag", Tag, {
		"class": button({
			variant,
			size,
			class: className
		}),
		"data-slot": "button",
		...rest
	}, { "default": ($$result) => renderTemplate`${renderSlot($$result, $$slots["default"])}` })}`;
}, "/Users/ignaciomallaviabarrena/Documents/programacion/Admin Buenos Vientos/admin-buenos-vientos/src/components/starwind/button/Button.astro", void 0);
//#endregion
export { $$Layout as n, $$Button as t };
