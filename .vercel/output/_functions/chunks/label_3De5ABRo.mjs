import { T as createAstro, _ as addAttribute, c as renderSlot, d as renderTemplate, h as maybeRenderHead, t as spreadAttributes } from "./server_B4Y2MKkD.mjs";
import { t as createComponent } from "./compiler_D4838e34.mjs";
import { tv } from "tailwind-variants";
//#region src/components/starwind/label/variants.ts
var label = tv({
	base: ["text-foreground leading-none font-medium", "peer-disabled:cursor-not-allowed peer-disabled:opacity-70 has-[+:disabled]:cursor-not-allowed has-[+:disabled]:opacity-70"],
	variants: { size: {
		sm: "text-sm",
		md: "text-base",
		lg: "text-lg"
	} },
	defaultVariants: { size: "md" }
});
//#endregion
//#region src/components/starwind/label/Label.astro
createAstro("https://astro.build");
var $$Label = createComponent(($$result, $$props, $$slots) => {
	const Astro = $$result.createAstro($$props, $$slots);
	Astro.self = $$Label;
	const { size, class: className, ...rest } = Astro.props;
	return renderTemplate`${maybeRenderHead($$result)}<label${addAttribute(label({
		size,
		class: className
	}), "class")}${spreadAttributes(rest)} data-slot="label">${renderSlot($$result, $$slots["default"])}</label>`;
}, "/Users/ignaciomallaviabarrena/Documents/programacion/Admin Buenos Vientos/admin-buenos-vientos/src/components/starwind/label/Label.astro", void 0);
//#endregion
export { $$Label as t };
