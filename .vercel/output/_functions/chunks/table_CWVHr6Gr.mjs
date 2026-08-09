import { T as createAstro, _ as addAttribute, c as renderSlot, d as renderTemplate, h as maybeRenderHead, i as renderComponent, t as spreadAttributes } from "./server_B4Y2MKkD.mjs";
import { t as createComponent } from "./compiler_D4838e34.mjs";
import { u as createSvgComponent } from "./AdminLayout_B8UxaOUY.mjs";
import { tv } from "tailwind-variants";
//#region node_modules/.pnpm/@tabler+icons@3.46.0/node_modules/@tabler/icons/icons/outline/chevron-down.svg
var chevron_down_default = createSvgComponent({
	"meta": {
		"src": "/_astro/chevron-down.CNCACQ8G.svg",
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
		"class": "icon icon-tabler icons-tabler-outline icon-tabler-chevron-down"
	},
	"children": "\n  <path stroke=\"none\" d=\"M0 0h24v24H0z\" fill=\"none\" />\n  <path d=\"M6 9l6 6l6 -6\" />\n",
	"styles": []
});
//#endregion
//#region src/components/starwind/native-select/variants.ts
var nativeSelectWrapper = tv({ base: ["starwind-native-select-wrapper", "group/native-select relative w-fit has-[select:disabled]:opacity-50"] });
var nativeSelect = tv({
	base: [
		"starwind-native-select",
		"border-input dark:bg-input/30 text-foreground ring-offset-background w-full rounded-md border bg-transparent shadow-xs",
		"placeholder:text-muted-foreground selection:bg-primary selection:text-primary-foreground appearance-none bg-none select-none",
		"focus-visible:border-outline focus-visible:ring-outline/50 transition-[color,box-shadow] outline-none focus-visible:ring-3",
		"disabled:pointer-events-none disabled:cursor-not-allowed",
		"aria-invalid:border-error aria-invalid:focus-visible:ring-error/40 aria-invalid:focus-visible:ring-3"
	],
	variants: { size: {
		sm: "h-9 pr-8 pl-2 text-sm",
		md: "h-11 pr-9 pl-3 text-base",
		lg: "h-12 pr-10 pl-4 text-lg"
	} },
	defaultVariants: { size: "md" }
});
var nativeSelectIcon = tv({
	base: ["text-foreground pointer-events-none absolute top-1/2 -translate-y-1/2 opacity-50"],
	variants: { size: {
		sm: "right-2 size-3.5",
		md: "right-3 size-4",
		lg: "right-4 size-5"
	} },
	defaultVariants: { size: "md" }
});
//#endregion
//#region src/components/starwind/native-select/NativeSelect.astro
createAstro("https://astro.build");
var $$NativeSelect = createComponent(($$result, $$props, $$slots) => {
	const Astro = $$result.createAstro($$props, $$slots);
	Astro.self = $$NativeSelect;
	const { class: className, size, ...rest } = Astro.props;
	return renderTemplate`${maybeRenderHead($$result)}<div${addAttribute(nativeSelectWrapper(), "class")}${addAttribute(size, "data-size")} data-slot="native-select-wrapper"><select${addAttribute(nativeSelect({
		size,
		class: className
	}), "class")}${spreadAttributes(rest)} data-slot="native-select">${renderSlot($$result, $$slots["default"])}</select>${renderSlot($$result, $$slots["icon"], renderTemplate`${renderComponent($$result, "ChevronDown", chevron_down_default, {
		"class": nativeSelectIcon({ size }),
		"aria-hidden": "true",
		"data-slot": "native-select-icon"
	})}`)}</div>`;
}, "/Users/ignaciomallaviabarrena/Documents/programacion/Admin Buenos Vientos/admin-buenos-vientos/src/components/starwind/native-select/NativeSelect.astro", void 0);
//#endregion
//#region src/components/starwind/native-select/NativeSelectOptGroup.astro
createAstro("https://astro.build");
var $$NativeSelectOptGroup = createComponent(($$result, $$props, $$slots) => {
	const Astro = $$result.createAstro($$props, $$slots);
	Astro.self = $$NativeSelectOptGroup;
	const { class: className, ...rest } = Astro.props;
	return renderTemplate`${maybeRenderHead($$result)}<optgroup${addAttribute(["starwind-native-select-optgroup", className], "class:list")}${spreadAttributes(rest)} data-slot="native-select-optgroup">${renderSlot($$result, $$slots["default"])}</optgroup>`;
}, "/Users/ignaciomallaviabarrena/Documents/programacion/Admin Buenos Vientos/admin-buenos-vientos/src/components/starwind/native-select/NativeSelectOptGroup.astro", void 0);
//#endregion
//#region src/components/starwind/native-select/NativeSelectOption.astro
createAstro("https://astro.build");
var $$NativeSelectOption = createComponent(($$result, $$props, $$slots) => {
	const Astro = $$result.createAstro($$props, $$slots);
	Astro.self = $$NativeSelectOption;
	const { class: className, ...rest } = Astro.props;
	return renderTemplate`${maybeRenderHead($$result)}<option${addAttribute(["starwind-native-select-option", className], "class:list")}${spreadAttributes(rest)} data-slot="native-select-option">${renderSlot($$result, $$slots["default"])}</option>`;
}, "/Users/ignaciomallaviabarrena/Documents/programacion/Admin Buenos Vientos/admin-buenos-vientos/src/components/starwind/native-select/NativeSelectOption.astro", void 0);
//#endregion
//#region src/components/starwind/table/variants.ts
var table = tv({ base: "w-full caption-bottom text-sm" });
var tableBody = tv({ base: "[&_tr:last-child]:border-0" });
var tableCaption = tv({ base: "text-muted-foreground mt-4 text-sm" });
var tableCell = tv({ base: "p-2 align-middle whitespace-nowrap [&:has([role=checkbox])]:pr-0 [&>[role=checkbox]]:translate-y-[2px]" });
var tableFoot = tv({ base: "bg-muted/50 border-t font-medium [&>tr]:last:border-b-0" });
var tableHead = tv({ base: "text-muted-foreground h-10 px-2 text-left align-middle font-medium whitespace-nowrap [&:has([role=checkbox])]:pr-0 [&>[role=checkbox]]:translate-y-[2px]" });
var tableHeader = tv({ base: "[&_tr]:border-b" });
var tableRow = tv({ base: "hover:bg-muted/50 data-[state=selected]:bg-muted border-b transition-colors" });
//#endregion
//#region src/components/starwind/table/Table.astro
createAstro("https://astro.build");
var $$Table = createComponent(($$result, $$props, $$slots) => {
	const Astro = $$result.createAstro($$props, $$slots);
	Astro.self = $$Table;
	const { class: className, ...rest } = Astro.props;
	return renderTemplate`${maybeRenderHead($$result)}<div data-slot="table-container" class="relative w-full overflow-x-auto"><table role="table"${addAttribute(table({ class: className }), "class")}${spreadAttributes(rest)} data-slot="table">${renderSlot($$result, $$slots["default"])}</table></div>`;
}, "/Users/ignaciomallaviabarrena/Documents/programacion/Admin Buenos Vientos/admin-buenos-vientos/src/components/starwind/table/Table.astro", void 0);
//#endregion
//#region src/components/starwind/table/TableBody.astro
createAstro("https://astro.build");
var $$TableBody = createComponent(($$result, $$props, $$slots) => {
	const Astro = $$result.createAstro($$props, $$slots);
	Astro.self = $$TableBody;
	const { class: className, ...rest } = Astro.props;
	return renderTemplate`${maybeRenderHead($$result)}<tbody${addAttribute(tableBody({ class: className }), "class")}${spreadAttributes(rest)} data-slot="table-body">${renderSlot($$result, $$slots["default"])}</tbody>`;
}, "/Users/ignaciomallaviabarrena/Documents/programacion/Admin Buenos Vientos/admin-buenos-vientos/src/components/starwind/table/TableBody.astro", void 0);
//#endregion
//#region src/components/starwind/table/TableCaption.astro
createAstro("https://astro.build");
var $$TableCaption = createComponent(($$result, $$props, $$slots) => {
	const Astro = $$result.createAstro($$props, $$slots);
	Astro.self = $$TableCaption;
	const { class: className, ...rest } = Astro.props;
	return renderTemplate`${maybeRenderHead($$result)}<caption${addAttribute(tableCaption({ class: className }), "class")}${spreadAttributes(rest)} data-slot="table-caption">${renderSlot($$result, $$slots["default"])}</caption>`;
}, "/Users/ignaciomallaviabarrena/Documents/programacion/Admin Buenos Vientos/admin-buenos-vientos/src/components/starwind/table/TableCaption.astro", void 0);
//#endregion
//#region src/components/starwind/table/TableCell.astro
createAstro("https://astro.build");
var $$TableCell = createComponent(($$result, $$props, $$slots) => {
	const Astro = $$result.createAstro($$props, $$slots);
	Astro.self = $$TableCell;
	const { class: className, ...rest } = Astro.props;
	return renderTemplate`${maybeRenderHead($$result)}<td${addAttribute(tableCell({ class: className }), "class")}${spreadAttributes(rest)} data-slot="table-cell">${renderSlot($$result, $$slots["default"])}</td>`;
}, "/Users/ignaciomallaviabarrena/Documents/programacion/Admin Buenos Vientos/admin-buenos-vientos/src/components/starwind/table/TableCell.astro", void 0);
//#endregion
//#region src/components/starwind/table/TableFoot.astro
createAstro("https://astro.build");
var $$TableFoot = createComponent(($$result, $$props, $$slots) => {
	const Astro = $$result.createAstro($$props, $$slots);
	Astro.self = $$TableFoot;
	const { class: className, ...rest } = Astro.props;
	return renderTemplate`${maybeRenderHead($$result)}<tfoot${addAttribute(tableFoot({ class: className }), "class")}${spreadAttributes(rest)} data-slot="table-foot">${renderSlot($$result, $$slots["default"])}</tfoot>`;
}, "/Users/ignaciomallaviabarrena/Documents/programacion/Admin Buenos Vientos/admin-buenos-vientos/src/components/starwind/table/TableFoot.astro", void 0);
//#endregion
//#region src/components/starwind/table/TableHead.astro
createAstro("https://astro.build");
var $$TableHead = createComponent(($$result, $$props, $$slots) => {
	const Astro = $$result.createAstro($$props, $$slots);
	Astro.self = $$TableHead;
	const { class: className, ...rest } = Astro.props;
	return renderTemplate`${maybeRenderHead($$result)}<th role="columnheader"${addAttribute(tableHead({ class: className }), "class")}${spreadAttributes(rest)} data-slot="table-head">${renderSlot($$result, $$slots["default"])}</th>`;
}, "/Users/ignaciomallaviabarrena/Documents/programacion/Admin Buenos Vientos/admin-buenos-vientos/src/components/starwind/table/TableHead.astro", void 0);
//#endregion
//#region src/components/starwind/table/TableHeader.astro
createAstro("https://astro.build");
var $$TableHeader = createComponent(($$result, $$props, $$slots) => {
	const Astro = $$result.createAstro($$props, $$slots);
	Astro.self = $$TableHeader;
	const { class: className, ...rest } = Astro.props;
	return renderTemplate`${maybeRenderHead($$result)}<thead${addAttribute(tableHeader({ class: className }), "class")}${spreadAttributes(rest)} data-slot="table-header">${renderSlot($$result, $$slots["default"])}</thead>`;
}, "/Users/ignaciomallaviabarrena/Documents/programacion/Admin Buenos Vientos/admin-buenos-vientos/src/components/starwind/table/TableHeader.astro", void 0);
//#endregion
//#region src/components/starwind/table/TableRow.astro
createAstro("https://astro.build");
var $$TableRow = createComponent(($$result, $$props, $$slots) => {
	const Astro = $$result.createAstro($$props, $$slots);
	Astro.self = $$TableRow;
	const { class: className, ...rest } = Astro.props;
	return renderTemplate`${maybeRenderHead($$result)}<tr role="row"${addAttribute(tableRow({ class: className }), "class")}${spreadAttributes(rest)} data-slot="table-row">${renderSlot($$result, $$slots["default"])}</tr>`;
}, "/Users/ignaciomallaviabarrena/Documents/programacion/Admin Buenos Vientos/admin-buenos-vientos/src/components/starwind/table/TableRow.astro", void 0);
//#endregion
export { $$TableBody as a, $$NativeSelect as c, $$TableCell as i, $$TableHeader as n, $$Table as o, $$TableHead as r, $$NativeSelectOption as s, $$TableRow as t };
