import { T as createAstro, _ as addAttribute, d as renderTemplate, h as maybeRenderHead, t as spreadAttributes } from "./server_B4Y2MKkD.mjs";
import { t as createComponent } from "./compiler_D4838e34.mjs";
import { tv } from "tailwind-variants";
//#region src/components/starwind/input/variants.ts
var input = tv({
	base: [
		"border-input dark:bg-input/30 text-foreground w-full rounded-md border bg-transparent shadow-xs",
		"focus-visible:border-outline focus-visible:ring-outline/50 transition-[color,box-shadow] focus-visible:ring-3",
		"file:text-foreground file:my-auto file:mr-4 file:h-full file:border-0 file:bg-transparent file:text-sm file:font-medium",
		"disabled:cursor-not-allowed disabled:opacity-50",
		"aria-invalid:border-error aria-invalid:focus-visible:ring-error/40",
		"peer placeholder:text-muted-foreground"
	],
	variants: { size: {
		sm: "h-9 px-2 text-sm",
		md: "h-11 px-3 text-base",
		lg: "h-12 px-4 text-lg"
	} },
	defaultVariants: { size: "md" }
});
//#endregion
//#region src/components/starwind/input/Input.astro
createAstro("https://astro.build");
var $$Input = createComponent(($$result, $$props, $$slots) => {
	const Astro = $$result.createAstro($$props, $$slots);
	Astro.self = $$Input;
	const { size, class: className, ...rest } = Astro.props;
	return renderTemplate`${maybeRenderHead($$result)}<input${addAttribute(input({
		size,
		class: className
	}), "class")}${spreadAttributes(rest)} data-slot="input">`;
}, "/Users/ignaciomallaviabarrena/Documents/programacion/Admin Buenos Vientos/admin-buenos-vientos/src/components/starwind/input/Input.astro", void 0);
//#endregion
export { $$Input as t };
