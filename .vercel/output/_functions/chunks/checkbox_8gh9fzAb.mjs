import { T as createAstro, _ as addAttribute, d as renderTemplate, h as maybeRenderHead, i as renderComponent, t as spreadAttributes } from "./server_B4Y2MKkD.mjs";
import { t as createComponent } from "./compiler_D4838e34.mjs";
import { u as createSvgComponent } from "./AdminLayout_B8UxaOUY.mjs";
import { tv } from "tailwind-variants";
//#region node_modules/.pnpm/@tabler+icons@3.46.0/node_modules/@tabler/icons/icons/outline/check.svg
var check_default = createSvgComponent({
	"meta": {
		"src": "/_astro/check.BH317kgg.svg",
		"width": 24,
		"height": 24,
		"format": "svg"
	},
	"attributes": {
		"width": "24",
		"height": "24",
		"viewBox": "0 0 24 24",
		"fill": "none",
		"stroke": "currentColor",
		"stroke-width": "2",
		"stroke-linecap": "round",
		"stroke-linejoin": "round",
		"class": "icon icon-tabler icons-tabler-outline icon-tabler-check"
	},
	"children": "\n  <path stroke=\"none\" d=\"M0 0h24v24H0z\" fill=\"none\" />\n  <path d=\"M5 12l5 5l10 -10\" />\n",
	"styles": []
});
//#endregion
//#region src/components/starwind/checkbox/variants.ts
var checkbox = tv({
	slots: {
		base: "starwind-checkbox relative flex items-center space-x-2",
		input: [
			"peer border-input bg-background dark:bg-input/30 shrink-0 transform-gpu rounded-sm border",
			"transition-all focus-visible:ring-3",
			"outline-0 focus:ring-0 focus:ring-offset-0",
			"not-disabled:cursor-pointer disabled:cursor-not-allowed disabled:opacity-50",
			"aria-invalid:border-error aria-invalid:focus-visible:ring-error/40"
		],
		icon: ["pointer-events-none absolute stroke-3 p-0.5 opacity-0 transition-opacity peer-checked:opacity-100", "starwind-check-icon"],
		label: "font-medium peer-not-disabled:cursor-pointer peer-disabled:cursor-not-allowed peer-disabled:opacity-70"
	},
	variants: {
		size: {
			sm: {
				input: "size-4",
				icon: "size-4",
				label: "text-sm"
			},
			md: {
				input: "size-5",
				icon: "size-5",
				label: "text-base"
			},
			lg: {
				input: "size-6",
				icon: "size-6",
				label: "text-lg"
			}
		},
		variant: {
			default: {
				input: "checked:bg-foreground focus-visible:ring-outline/50 focus-visible:border-outline",
				icon: "text-background"
			},
			primary: {
				input: "checked:bg-primary checked:border-primary focus-visible:ring-primary/50 focus-visible:border-primary",
				icon: "text-primary-foreground"
			},
			secondary: {
				input: "checked:bg-secondary checked:border-secondary focus-visible:ring-secondary/50 focus-visible:border-secondary",
				icon: "text-secondary-foreground"
			},
			info: {
				input: "checked:bg-info checked:border-info focus-visible:ring-info/50 focus-visible:border-info",
				icon: "text-info-foreground"
			},
			success: {
				input: "checked:bg-success checked:border-success focus-visible:ring-success/50 focus-visible:border-success",
				icon: "text-success-foreground"
			},
			warning: {
				input: "checked:bg-warning checked:border-warning focus-visible:ring-warning/50 focus-visible:border-warning",
				icon: "text-warning-foreground"
			},
			error: {
				input: "checked:bg-error checked:border-error focus-visible:ring-error/50 focus-visible:border-error",
				icon: "text-error-foreground"
			}
		}
	},
	defaultVariants: {
		size: "md",
		variant: "default"
	}
});
//#endregion
//#region src/components/starwind/checkbox/Checkbox.astro
createAstro("https://astro.build");
var $$Checkbox = createComponent(($$result, $$props, $$slots) => {
	const Astro = $$result.createAstro($$props, $$slots);
	Astro.self = $$Checkbox;
	const { id, label, checked, size, variant, class: className, ...rest } = Astro.props;
	const { base, input, icon, label: labelClass } = checkbox({
		size,
		variant
	});
	return renderTemplate`${maybeRenderHead($$result)}<div${addAttribute(base(), "class")} data-astro-cid-6cc4y66w><input type="checkbox"${addAttribute(id, "id")}${addAttribute(input({ class: className }), "class")}${addAttribute(checked, "checked")}${spreadAttributes(rest)} data-slot="checkbox-input" data-astro-cid-6cc4y66w>${renderComponent($$result, "Check", check_default, {
		"class": icon(),
		"data-astro-cid-6cc4y66w": true
	})}${label && renderTemplate`<label${addAttribute(id, "for")}${addAttribute(labelClass(), "class")} data-slot="checkbox-label" data-astro-cid-6cc4y66w>${label}</label>`}</div>`;
}, "/Users/ignaciomallaviabarrena/Documents/programacion/Admin Buenos Vientos/admin-buenos-vientos/src/components/starwind/checkbox/Checkbox.astro", void 0);
//#endregion
export { $$Checkbox as t };
