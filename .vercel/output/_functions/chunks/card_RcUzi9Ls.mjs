import { T as createAstro, _ as addAttribute, c as renderSlot, d as renderTemplate, h as maybeRenderHead, t as spreadAttributes } from "./server_B4Y2MKkD.mjs";
import { t as createComponent } from "./compiler_D4838e34.mjs";
import { tv } from "tailwind-variants";
//#region src/components/starwind/card/variants.ts
var card = tv({
	base: [
		"bg-card text-card-foreground group/card ring-border flex flex-col rounded-xl ring-1",
		"has-data-[slot=card-footer]:pb-0 has-[>img:first-child]:pt-0",
		"*:[img:first-child]:rounded-t-xl *:[img:last-child]:rounded-b-xl"
	],
	variants: { size: {
		default: "gap-6 py-6",
		sm: "gap-4 py-4 text-sm"
	} },
	defaultVariants: { size: "default" }
});
var cardAction = tv({ base: "col-start-2 row-span-2 row-start-1 self-start justify-self-end" });
var cardContent = tv({ base: "px-6 group-data-[size=sm]/card:px-4" });
var cardDescription = tv({ base: "text-muted-foreground text-base group-data-[size=sm]/card:text-sm" });
var cardFooter = tv({ base: "bg-muted/50 flex items-center rounded-b-xl border-t p-6 group-data-[size=sm]/card:p-4" });
var cardHeader = tv({ base: ["@container/card-header grid auto-rows-min items-start gap-1 px-6 group-data-[size=sm]/card:px-4", "has-data-[slot=card-action]:grid-cols-[1fr_auto] has-data-[slot=card-description]:grid-rows-[auto_auto]"] });
var cardTitle = tv({ base: "font-heading text-xl leading-snug font-medium group-data-[size=sm]/card:text-base" });
//#endregion
//#region src/components/starwind/card/Card.astro
createAstro("https://astro.build");
var $$Card = createComponent(($$result, $$props, $$slots) => {
	const Astro = $$result.createAstro($$props, $$slots);
	Astro.self = $$Card;
	const { class: className, size, ...rest } = Astro.props;
	return renderTemplate`${maybeRenderHead($$result)}<div${addAttribute(card({
		size,
		class: className
	}), "class")}${addAttribute(size ?? "default", "data-size")}${spreadAttributes(rest)} data-slot="card">${renderSlot($$result, $$slots["default"])}</div>`;
}, "/Users/ignaciomallaviabarrena/Documents/programacion/Admin Buenos Vientos/admin-buenos-vientos/src/components/starwind/card/Card.astro", void 0);
//#endregion
//#region src/components/starwind/card/CardAction.astro
createAstro("https://astro.build");
var $$CardAction = createComponent(($$result, $$props, $$slots) => {
	const Astro = $$result.createAstro($$props, $$slots);
	Astro.self = $$CardAction;
	const { class: className, ...rest } = Astro.props;
	return renderTemplate`${maybeRenderHead($$result)}<div${addAttribute(cardAction({ class: className }), "class")}${spreadAttributes(rest)} data-slot="card-action">${renderSlot($$result, $$slots["default"])}</div>`;
}, "/Users/ignaciomallaviabarrena/Documents/programacion/Admin Buenos Vientos/admin-buenos-vientos/src/components/starwind/card/CardAction.astro", void 0);
//#endregion
//#region src/components/starwind/card/CardContent.astro
createAstro("https://astro.build");
var $$CardContent = createComponent(($$result, $$props, $$slots) => {
	const Astro = $$result.createAstro($$props, $$slots);
	Astro.self = $$CardContent;
	const { class: className, ...rest } = Astro.props;
	return renderTemplate`${maybeRenderHead($$result)}<div${addAttribute(cardContent({ class: className }), "class")}${spreadAttributes(rest)} data-slot="card-content">${renderSlot($$result, $$slots["default"])}</div>`;
}, "/Users/ignaciomallaviabarrena/Documents/programacion/Admin Buenos Vientos/admin-buenos-vientos/src/components/starwind/card/CardContent.astro", void 0);
//#endregion
//#region src/components/starwind/card/CardDescription.astro
createAstro("https://astro.build");
var $$CardDescription = createComponent(($$result, $$props, $$slots) => {
	const Astro = $$result.createAstro($$props, $$slots);
	Astro.self = $$CardDescription;
	const { class: className, ...rest } = Astro.props;
	return renderTemplate`${maybeRenderHead($$result)}<div${addAttribute(cardDescription({ class: className }), "class")}${spreadAttributes(rest)} data-slot="card-description">${renderSlot($$result, $$slots["default"])}</div>`;
}, "/Users/ignaciomallaviabarrena/Documents/programacion/Admin Buenos Vientos/admin-buenos-vientos/src/components/starwind/card/CardDescription.astro", void 0);
//#endregion
//#region src/components/starwind/card/CardFooter.astro
createAstro("https://astro.build");
var $$CardFooter = createComponent(($$result, $$props, $$slots) => {
	const Astro = $$result.createAstro($$props, $$slots);
	Astro.self = $$CardFooter;
	const { class: className, ...rest } = Astro.props;
	return renderTemplate`${maybeRenderHead($$result)}<div${addAttribute(cardFooter({ class: className }), "class")}${spreadAttributes(rest)} data-slot="card-footer">${renderSlot($$result, $$slots["default"])}</div>`;
}, "/Users/ignaciomallaviabarrena/Documents/programacion/Admin Buenos Vientos/admin-buenos-vientos/src/components/starwind/card/CardFooter.astro", void 0);
//#endregion
//#region src/components/starwind/card/CardHeader.astro
createAstro("https://astro.build");
var $$CardHeader = createComponent(($$result, $$props, $$slots) => {
	const Astro = $$result.createAstro($$props, $$slots);
	Astro.self = $$CardHeader;
	const { class: className, ...rest } = Astro.props;
	return renderTemplate`${maybeRenderHead($$result)}<div${addAttribute(cardHeader({ class: className }), "class")}${spreadAttributes(rest)} data-slot="card-header">${renderSlot($$result, $$slots["default"])}</div>`;
}, "/Users/ignaciomallaviabarrena/Documents/programacion/Admin Buenos Vientos/admin-buenos-vientos/src/components/starwind/card/CardHeader.astro", void 0);
//#endregion
//#region src/components/starwind/card/CardTitle.astro
createAstro("https://astro.build");
var $$CardTitle = createComponent(($$result, $$props, $$slots) => {
	const Astro = $$result.createAstro($$props, $$slots);
	Astro.self = $$CardTitle;
	const { class: className, ...rest } = Astro.props;
	return renderTemplate`${maybeRenderHead($$result)}<div${addAttribute(cardTitle({ class: className }), "class")}${spreadAttributes(rest)} data-slot="card-title">${renderSlot($$result, $$slots["default"])}</div>`;
}, "/Users/ignaciomallaviabarrena/Documents/programacion/Admin Buenos Vientos/admin-buenos-vientos/src/components/starwind/card/CardTitle.astro", void 0);
//#endregion
export { $$CardContent as a, $$CardDescription as i, $$CardHeader as n, $$Card as o, $$CardFooter as r, $$CardTitle as t };
