import { C as unescapeHTML, T as createAstro, _ as addAttribute, a as Fragment, c as renderSlot, d as renderTemplate, h as maybeRenderHead, i as renderComponent, m as generateCspDigest, t as spreadAttributes, v as createRenderInstruction } from "./server_B4Y2MKkD.mjs";
import { t as createComponent } from "./compiler_D4838e34.mjs";
import { n as puedeAcceder } from "./perfil_0DGZiZDo.mjs";
import { r as $$Image } from "./_astro_assets_BbGCBSrJ.mjs";
import { n as $$Layout, t as $$Button } from "./button_BoFB7WtK.mjs";
import { t as $$Input } from "./input_HqMYwL8Z.mjs";
import { tv } from "tailwind-variants";
//#region node_modules/.pnpm/astro@7.1.6_@emnapi+core@1.11.3_@emnapi+runtime@1.11.3/node_modules/astro/dist/runtime/server/render/script.js
async function renderScript(result, id) {
	const inlined = result.inlinedScripts.get(id);
	let content = "";
	if (inlined != null) {
		if (inlined) content = `<script type="module">${inlined}<\/script>`;
	} else {
		const resolved = await result.resolve(id);
		content = `<script type="module" src="${result.userAssetsBase ? (result.base === "/" ? "" : result.base) + result.userAssetsBase : ""}${resolved}"><\/script>`;
	}
	return createRenderInstruction({
		type: "script",
		id,
		content
	});
}
//#endregion
//#region node_modules/.pnpm/astro@7.1.6_@emnapi+core@1.11.3_@emnapi+runtime@1.11.3/node_modules/astro/dist/runtime/server/render/template-depth.js
function templateEnter(_result) {
	return createRenderInstruction({ type: "template-enter" });
}
function templateExit(_result) {
	return createRenderInstruction({ type: "template-exit" });
}
//#endregion
//#region node_modules/.pnpm/astro@7.1.6_@emnapi+core@1.11.3_@emnapi+runtime@1.11.3/node_modules/astro/dist/assets/runtime.js
function createSvgComponent({ meta, attributes, children, styles }) {
	const hasStyles = styles.length > 0;
	const Component = createComponent({
		async factory(result, props) {
			const normalizedProps = normalizeProps(attributes, props);
			if (hasStyles && result.cspDestination) for (const style of styles) {
				const hash = await generateCspDigest(style, result.cspAlgorithm);
				result._metadata.extraStyleHashes.push(hash);
			}
			return renderTemplate`<svg${spreadAttributes(normalizedProps)}>${unescapeHTML(children)}</svg>`;
		},
		propagation: hasStyles ? "self" : "none"
	});
	Object.defineProperty(Component, "toJSON", {
		value: () => meta,
		enumerable: false
	});
	return Object.assign(Component, meta);
}
var ATTRS_TO_DROP = [
	"xmlns",
	"xmlns:xlink",
	"version"
];
var DEFAULT_ATTRS = {};
function dropAttributes(attributes) {
	for (const attr of ATTRS_TO_DROP) delete attributes[attr];
	return attributes;
}
function normalizeProps(attributes, props) {
	return dropAttributes({
		...DEFAULT_ATTRS,
		...attributes,
		...props
	});
}
//#endregion
//#region node_modules/.pnpm/@tabler+icons@3.46.0/node_modules/@tabler/icons/icons/outline/package.svg
var package_default = createSvgComponent({
	"meta": {
		"src": "/_astro/package.B0I445f7.svg",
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
		"class": "icon icon-tabler icons-tabler-outline icon-tabler-package"
	},
	"children": "\n  <path stroke=\"none\" d=\"M0 0h24v24H0z\" fill=\"none\" />\n  <path d=\"M12 3l8 4.5l0 9l-8 4.5l-8 -4.5l0 -9l8 -4.5\" />\n  <path d=\"M12 12l8 -4.5\" />\n  <path d=\"M12 12l0 9\" />\n  <path d=\"M12 12l-8 -4.5\" />\n  <path d=\"M16 5.25l-8 4.5\" />\n",
	"styles": []
});
//#endregion
//#region node_modules/.pnpm/@tabler+icons@3.46.0/node_modules/@tabler/icons/icons/outline/shopping-cart.svg
var shopping_cart_default = createSvgComponent({
	"meta": {
		"src": "/_astro/shopping-cart.CqCXsryL.svg",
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
		"class": "icon icon-tabler icons-tabler-outline icon-tabler-shopping-cart"
	},
	"children": "\n  <path stroke=\"none\" d=\"M0 0h24v24H0z\" fill=\"none\" />\n  <path d=\"M4 19a2 2 0 1 0 4 0a2 2 0 1 0 -4 0\" />\n  <path d=\"M15 19a2 2 0 1 0 4 0a2 2 0 1 0 -4 0\" />\n  <path d=\"M17 17h-11v-14h-2\" />\n  <path d=\"M6 5l14 1l-1 7h-13\" />\n",
	"styles": []
});
//#endregion
//#region node_modules/.pnpm/@tabler+icons@3.46.0/node_modules/@tabler/icons/icons/outline/users.svg
var users_default = createSvgComponent({
	"meta": {
		"src": "/_astro/users.CdOof2vu.svg",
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
		"class": "icon icon-tabler icons-tabler-outline icon-tabler-users"
	},
	"children": "\n  <path stroke=\"none\" d=\"M0 0h24v24H0z\" fill=\"none\" />\n  <path d=\"M5 7a4 4 0 1 0 8 0a4 4 0 1 0 -8 0\" />\n  <path d=\"M3 21v-2a4 4 0 0 1 4 -4h4a4 4 0 0 1 4 4v2\" />\n  <path d=\"M16 3.13a4 4 0 0 1 0 7.75\" />\n  <path d=\"M21 21v-2a4 4 0 0 0 -3 -3.85\" />\n",
	"styles": []
});
//#endregion
//#region node_modules/.pnpm/@tabler+icons@3.46.0/node_modules/@tabler/icons/icons/outline/building-factory-2.svg
var building_factory_2_default = createSvgComponent({
	"meta": {
		"src": "/_astro/building-factory-2.CUbe2oxB.svg",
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
		"class": "icon icon-tabler icons-tabler-outline icon-tabler-building-factory-2"
	},
	"children": "\n  <path stroke=\"none\" d=\"M0 0h24v24H0z\" fill=\"none\" />\n  <path d=\"M3 21h18\" />\n  <path d=\"M5 21v-12l5 4v-4l5 4h4\" />\n  <path d=\"M19 21v-8l-1.436 -9.574a.5 .5 0 0 0 -.495 -.426h-1.145a.5 .5 0 0 0 -.494 .418l-1.43 8.582\" />\n  <path d=\"M9 17h1\" />\n  <path d=\"M14 17h1\" />\n",
	"styles": []
});
//#endregion
//#region node_modules/.pnpm/@tabler+icons@3.46.0/node_modules/@tabler/icons/icons/outline/logout.svg
var logout_default = createSvgComponent({
	"meta": {
		"src": "/_astro/logout.b4aM6mQX.svg",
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
		"class": "icon icon-tabler icons-tabler-outline icon-tabler-logout"
	},
	"children": "\n  <path stroke=\"none\" d=\"M0 0h24v24H0z\" fill=\"none\" />\n  <path d=\"M14 8v-2a2 2 0 0 0 -2 -2h-7a2 2 0 0 0 -2 2v12a2 2 0 0 0 2 2h7a2 2 0 0 0 2 -2v-2\" />\n  <path d=\"M9 12h12l-3 -3\" />\n  <path d=\"M18 15l3 -3\" />\n",
	"styles": []
});
//#endregion
//#region src/components/starwind/avatar/variants.ts
var avatar = tv({
	base: "text-foreground bg-muted relative overflow-hidden rounded-full border-2",
	variants: {
		variant: {
			default: "border-border",
			primary: "border-primary",
			secondary: "border-secondary",
			info: "border-info",
			success: "border-success",
			warning: "border-warning",
			error: "border-error"
		},
		size: {
			sm: "h-8 w-8 text-xs",
			md: "h-10 w-10 text-sm",
			lg: "h-12 w-12 text-base"
		}
	},
	defaultVariants: {
		variant: "default",
		size: "md"
	}
});
var avatarFallback = tv({ base: "absolute inset-0.5 flex items-center justify-center rounded-full font-medium" });
var avatarImage = tv({ base: "relative z-1 h-full w-full object-cover" });
//#endregion
//#region src/components/starwind/avatar/Avatar.astro
createAstro("https://astro.build");
var $$Avatar = createComponent(($$result, $$props, $$slots) => {
	const Astro = $$result.createAstro($$props, $$slots);
	Astro.self = $$Avatar;
	const { variant, size, class: className, ...rest } = Astro.props;
	return renderTemplate`${maybeRenderHead($$result)}<figure${addAttribute(avatar({
		variant,
		size,
		class: className
	}), "class")}${spreadAttributes(rest)} data-slot="avatar">${renderSlot($$result, $$slots["default"])}</figure>`;
}, "/Users/ignaciomallaviabarrena/Documents/programacion/Admin Buenos Vientos/admin-buenos-vientos/src/components/starwind/avatar/Avatar.astro", void 0);
//#endregion
//#region src/components/starwind/avatar/AvatarFallback.astro
createAstro("https://astro.build");
var $$AvatarFallback = createComponent(($$result, $$props, $$slots) => {
	const Astro = $$result.createAstro($$props, $$slots);
	Astro.self = $$AvatarFallback;
	const { class: className, ...rest } = Astro.props;
	return renderTemplate`${maybeRenderHead($$result)}<div${addAttribute(avatarFallback({ class: className }), "class")}${spreadAttributes(rest)} data-slot="avatar-fallback">${renderSlot($$result, $$slots["default"])}</div>`;
}, "/Users/ignaciomallaviabarrena/Documents/programacion/Admin Buenos Vientos/admin-buenos-vientos/src/components/starwind/avatar/AvatarFallback.astro", void 0);
//#endregion
//#region src/components/starwind/avatar/AvatarImage.astro
createAstro("https://astro.build");
var $$AvatarImage = createComponent(($$result, $$props, $$slots) => {
	const Astro = $$result.createAstro($$props, $$slots);
	Astro.self = $$AvatarImage;
	const { src, image, alt, class: className, width, height, ...rest } = Astro.props;
	if (!src && !image) throw new Error("Either 'src' or 'image' is required for an avatar image.");
	return renderTemplate`${src && renderTemplate`${maybeRenderHead($$result)}<img${addAttribute(src, "src")}${addAttribute(alt, "alt")}${addAttribute(avatarImage({ class: className }), "class")}${addAttribute(64, "width")}${addAttribute(64, "height")} onerror="this.style.display='none'"${spreadAttributes(rest)} data-slot="avatar-image">`}${image && renderTemplate`${renderComponent($$result, "Image", $$Image, {
		"src": image,
		"alt": alt,
		"class": avatarImage({ class: className }),
		"width": 64,
		...rest,
		"data-slot": "avatar-image"
	})}`}`;
}, "/Users/ignaciomallaviabarrena/Documents/programacion/Admin Buenos Vientos/admin-buenos-vientos/src/components/starwind/avatar/AvatarImage.astro", void 0);
//#endregion
//#region src/components/starwind/separator/variants.ts
var separator = tv({
	base: "bg-border shrink-0",
	variants: { orientation: {
		horizontal: "h-[1px] w-full",
		vertical: "h-full w-[1px]"
	} },
	defaultVariants: { orientation: "horizontal" }
});
//#endregion
//#region src/components/starwind/separator/Separator.astro
createAstro("https://astro.build");
var $$Separator = createComponent(($$result, $$props, $$slots) => {
	const Astro = $$result.createAstro($$props, $$slots);
	Astro.self = $$Separator;
	const { class: className, orientation = "horizontal", ...rest } = Astro.props;
	return renderTemplate`${maybeRenderHead($$result)}<div role="separator"${addAttribute(orientation, "aria-orientation")}${addAttribute(separator({
		orientation,
		class: className
	}), "class")}${spreadAttributes(rest)} data-slot="separator"></div>`;
}, "/Users/ignaciomallaviabarrena/Documents/programacion/Admin Buenos Vientos/admin-buenos-vientos/src/components/starwind/separator/Separator.astro", void 0);
//#endregion
//#region src/components/starwind/dialog/Dialog.astro
createAstro("https://astro.build");
var $$Dialog = createComponent(($$result, $$props, $$slots) => {
	const Astro = $$result.createAstro($$props, $$slots);
	Astro.self = $$Dialog;
	const { class: className, ...rest } = Astro.props;
	return renderTemplate`${maybeRenderHead($$result)}<div${addAttribute(["starwind-dialog", className], "class:list")}${spreadAttributes(rest)} data-slot="dialog" data-astro-cid-ipkwq6ch>${renderSlot($$result, $$slots["default"])}</div>${renderScript($$result, "/Users/ignaciomallaviabarrena/Documents/programacion/Admin Buenos Vientos/admin-buenos-vientos/src/components/starwind/dialog/Dialog.astro?astro&type=script&index=0&lang.ts")}`;
}, "/Users/ignaciomallaviabarrena/Documents/programacion/Admin Buenos Vientos/admin-buenos-vientos/src/components/starwind/dialog/Dialog.astro", void 0);
//#endregion
//#region src/components/starwind/dialog/DialogClose.astro
createAstro("https://astro.build");
var $$DialogClose = createComponent(($$result, $$props, $$slots) => {
	const Astro = $$result.createAstro($$props, $$slots);
	Astro.self = $$DialogClose;
	const { class: className, asChild = false, ...rest } = Astro.props;
	let hasChildren = false;
	if (Astro.slots.has("default")) hasChildren = true;
	return renderTemplate`${asChild && hasChildren ? renderTemplate`${maybeRenderHead($$result)}<div class="starwind-dialog-close" data-slot="dialog-close" data-as-child>${renderSlot($$result, $$slots["default"])}</div>` : renderTemplate`<button type="button"${addAttribute(["starwind-dialog-close", className], "class:list")}${spreadAttributes(rest)} data-slot="dialog-close">${renderSlot($$result, $$slots["default"], renderTemplate`Demo close button`)}</button>`}`;
}, "/Users/ignaciomallaviabarrena/Documents/programacion/Admin Buenos Vientos/admin-buenos-vientos/src/components/starwind/dialog/DialogClose.astro", void 0);
//#endregion
//#region node_modules/.pnpm/@tabler+icons@3.46.0/node_modules/@tabler/icons/icons/outline/x.svg
var x_default = createSvgComponent({
	"meta": {
		"src": "/_astro/x.BnhsY5gM.svg",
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
		"class": "icon icon-tabler icons-tabler-outline icon-tabler-x"
	},
	"children": "\n  <path stroke=\"none\" d=\"M0 0h24v24H0z\" fill=\"none\" />\n  <path d=\"M18 6l-12 12\" />\n  <path d=\"M6 6l12 12\" />\n",
	"styles": []
});
//#endregion
//#region src/components/starwind/dialog/variants.ts
var dialogBackdrop$1 = tv({ base: [
	"starwind-dialog-backdrop fixed inset-0 top-0 left-0 z-50 hidden h-screen w-screen bg-black/80",
	"data-[state=open]:animate-in fade-in",
	"data-[state=closed]:animate-out data-[state=closed]:fill-mode-forwards fade-out"
] });
var dialogContent = tv({ base: [
	"starwind-dialog-content",
	"fixed top-16 left-[50%] z-50 translate-x-[-50%] sm:top-[50%] sm:translate-y-[-50%]",
	"bg-background w-full max-w-md rounded-lg border p-8 shadow-lg",
	"data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fill-mode-forwards transition-[translate,scale,opacity]",
	"fade-in zoom-in-95 slide-in-from-bottom-2",
	"fade-out zoom-out-95 slide-out-to-bottom-2",
	"data-[state=open]:data-[nested-dialog-open]:-translate-y-[calc(50%-var(--nested-offset)*var(--nested-dialogs,1))]",
	"data-[state=open]:data-[nested-dialog-open]:scale-[calc(1-var(--nested-scale)*var(--nested-dialogs,1))]",
	"max-sm:data-[state=open]:data-[nested-dialog-open]:translate-y-[calc(var(--nested-offset)*var(--nested-dialogs,1))]"
] });
var dialogCloseButton = tv({ base: [
	"starwind-dialog-close text-muted-foreground",
	"absolute top-5.5 right-5.5 rounded-sm [&>svg]:opacity-70 hover:[&>svg]:opacity-100",
	"focus-visible:ring-outline/50 transition-[color,box-shadow] outline-none focus-visible:ring-3"
] });
var dialogDescription = tv({ base: "text-muted-foreground" });
var dialogFooter = tv({ base: "flex flex-col-reverse gap-2 sm:flex-row sm:justify-end" });
var dialogHeader = tv({ base: "flex flex-col space-y-2 text-center sm:text-left" });
var dialogTitle = tv({ base: "font-heading text-xl leading-none font-semibold tracking-tight" });
//#endregion
//#region src/components/starwind/dialog/DialogContent.astro
createAstro("https://astro.build");
var $$DialogContent = createComponent(($$result, $$props, $$slots) => {
	const Astro = $$result.createAstro($$props, $$slots);
	Astro.self = $$DialogContent;
	const { class: className, animationDuration = 200, ...rest } = Astro.props;
	return renderTemplate`<!-- dialog overlay -->${renderSlot($$result, $$slots["backdrop"], renderTemplate`${maybeRenderHead($$result)}<div${addAttribute(dialogBackdrop$1(), "class")} data-state="closed" data-slot="dialog-backdrop"${addAttribute({ animationDuration: `${animationDuration}ms` }, "style")} data-astro-cid-xsa626tb></div>`)}<dialog${addAttribute(dialogContent({ class: className }), "class")} data-state="closed"${addAttribute({ animationDuration: `${animationDuration}ms` }, "style")}${spreadAttributes(rest)} data-slot="dialog-content" data-astro-cid-xsa626tb>${renderSlot($$result, $$slots["default"])}<button type="button"${addAttribute(dialogCloseButton(), "class")} data-dialog-close aria-label="Close dialog" data-astro-cid-xsa626tb>${renderSlot($$result, $$slots["icon"], renderTemplate`${renderComponent($$result, "X", x_default, {
		"class": "size-5 transition-opacity",
		"data-astro-cid-xsa626tb": true
	})}`)}<span class="sr-only" data-astro-cid-xsa626tb>Close</span></button><div class="pointer-events-none fixed inset-0" data-floating-root data-slot="floating-root" data-astro-cid-xsa626tb></div></dialog>`;
}, "/Users/ignaciomallaviabarrena/Documents/programacion/Admin Buenos Vientos/admin-buenos-vientos/src/components/starwind/dialog/DialogContent.astro", void 0);
//#endregion
//#region src/components/starwind/dialog/DialogDescription.astro
createAstro("https://astro.build");
var $$DialogDescription = createComponent(($$result, $$props, $$slots) => {
	const Astro = $$result.createAstro($$props, $$slots);
	Astro.self = $$DialogDescription;
	const { class: className, ...rest } = Astro.props;
	return renderTemplate`${maybeRenderHead($$result)}<p${addAttribute(dialogDescription({ class: className }), "class")}${spreadAttributes(rest)} data-slot="dialog-description">${renderSlot($$result, $$slots["default"])}</p>`;
}, "/Users/ignaciomallaviabarrena/Documents/programacion/Admin Buenos Vientos/admin-buenos-vientos/src/components/starwind/dialog/DialogDescription.astro", void 0);
//#endregion
//#region src/components/starwind/dialog/DialogFooter.astro
createAstro("https://astro.build");
var $$DialogFooter = createComponent(($$result, $$props, $$slots) => {
	const Astro = $$result.createAstro($$props, $$slots);
	Astro.self = $$DialogFooter;
	const { class: className, ...rest } = Astro.props;
	return renderTemplate`${maybeRenderHead($$result)}<div${addAttribute(dialogFooter({ class: className }), "class")}${spreadAttributes(rest)} data-slot="dialog-footer">${renderSlot($$result, $$slots["default"])}</div>`;
}, "/Users/ignaciomallaviabarrena/Documents/programacion/Admin Buenos Vientos/admin-buenos-vientos/src/components/starwind/dialog/DialogFooter.astro", void 0);
//#endregion
//#region src/components/starwind/dialog/DialogHeader.astro
createAstro("https://astro.build");
var $$DialogHeader = createComponent(($$result, $$props, $$slots) => {
	const Astro = $$result.createAstro($$props, $$slots);
	Astro.self = $$DialogHeader;
	const { class: className, ...rest } = Astro.props;
	return renderTemplate`${maybeRenderHead($$result)}<div${addAttribute(dialogHeader({ class: className }), "class")}${spreadAttributes(rest)} data-slot="dialog-header">${renderSlot($$result, $$slots["default"])}</div>`;
}, "/Users/ignaciomallaviabarrena/Documents/programacion/Admin Buenos Vientos/admin-buenos-vientos/src/components/starwind/dialog/DialogHeader.astro", void 0);
//#endregion
//#region src/components/starwind/dialog/DialogTitle.astro
createAstro("https://astro.build");
var $$DialogTitle = createComponent(($$result, $$props, $$slots) => {
	const Astro = $$result.createAstro($$props, $$slots);
	Astro.self = $$DialogTitle;
	const { class: className, ...rest } = Astro.props;
	return renderTemplate`${maybeRenderHead($$result)}<h2${addAttribute(dialogTitle({ class: className }), "class")}${spreadAttributes(rest)} data-slot="dialog-title">${renderSlot($$result, $$slots["default"])}</h2>`;
}, "/Users/ignaciomallaviabarrena/Documents/programacion/Admin Buenos Vientos/admin-buenos-vientos/src/components/starwind/dialog/DialogTitle.astro", void 0);
//#endregion
//#region src/components/starwind/dialog/DialogTrigger.astro
createAstro("https://astro.build");
var $$DialogTrigger = createComponent(($$result, $$props, $$slots) => {
	const Astro = $$result.createAstro($$props, $$slots);
	Astro.self = $$DialogTrigger;
	const { class: className, asChild = false, for: dialogFor, ...rest } = Astro.props;
	let hasChildren = false;
	if (Astro.slots.has("default")) hasChildren = true;
	return renderTemplate`${asChild && hasChildren ? renderTemplate`${maybeRenderHead($$result)}<div${addAttribute(["starwind-dialog-trigger", className], "class:list")} data-as-child${addAttribute(dialogFor, "data-dialog-for")}${spreadAttributes(rest)} data-slot="dialog-trigger">${renderSlot($$result, $$slots["default"])}</div>` : renderTemplate`<button type="button" aria-haspopup="dialog"${addAttribute(["starwind-dialog-trigger", className], "class:list")}${addAttribute(dialogFor, "data-dialog-for")}${spreadAttributes(rest)} data-slot="dialog-trigger">${renderSlot($$result, $$slots["default"])}</button>`}`;
}, "/Users/ignaciomallaviabarrena/Documents/programacion/Admin Buenos Vientos/admin-buenos-vientos/src/components/starwind/dialog/DialogTrigger.astro", void 0);
//#endregion
//#region src/components/starwind/sheet/Sheet.astro
createAstro("https://astro.build");
var $$Sheet = createComponent(($$result, $$props, $$slots) => {
	const Astro = $$result.createAstro($$props, $$slots);
	Astro.self = $$Sheet;
	const { class: className, ...rest } = Astro.props;
	return renderTemplate`${renderComponent($$result, "Dialog", $$Dialog, {
		"class:list": ["starwind-sheet", className],
		...rest,
		"data-slot": "sheet"
	}, { "default": ($$result) => renderTemplate`${renderSlot($$result, $$slots["default"])}` })}`;
}, "/Users/ignaciomallaviabarrena/Documents/programacion/Admin Buenos Vientos/admin-buenos-vientos/src/components/starwind/sheet/Sheet.astro", void 0);
//#endregion
//#region src/components/starwind/sheet/SheetClose.astro
createAstro("https://astro.build");
var $$SheetClose = createComponent(($$result, $$props, $$slots) => {
	const Astro = $$result.createAstro($$props, $$slots);
	Astro.self = $$SheetClose;
	const { class: className, ...rest } = Astro.props;
	return renderTemplate`${renderComponent($$result, "DialogClose", $$DialogClose, {
		"class:list": ["starwind-sheet-close", className],
		...rest
	}, { "default": ($$result) => renderTemplate`${renderSlot($$result, $$slots["default"])}` })}`;
}, "/Users/ignaciomallaviabarrena/Documents/programacion/Admin Buenos Vientos/admin-buenos-vientos/src/components/starwind/sheet/SheetClose.astro", void 0);
//#endregion
//#region src/components/starwind/sheet/variants.ts
var dialogBackdrop = tv({ base: [
	"starwind-dialog-backdrop fixed inset-0 top-0 left-0 z-50 hidden h-screen w-screen bg-black/80",
	"data-[state=open]:animate-in fade-in",
	"data-[state=closed]:animate-out data-[state=closed]:fill-mode-forwards fade-out",
	"data-[state=closed]:duration-300 data-[state=open]:duration-500"
] });
var sheetContent = tv({
	base: [
		"starwind-dialog-content",
		"bg-background fixed z-50 flex-col gap-4 shadow-lg transition ease-in-out open:flex",
		"data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fill-mode-forwards",
		"data-[state=closed]:duration-300 data-[state=open]:duration-500"
	],
	variants: { side: {
		right: ["slide-out-to-right slide-in-from-right", "inset-y-0 right-0 left-auto h-full max-h-[100dvh] w-3/4 border-l sm:max-w-sm"],
		left: ["slide-out-to-left slide-in-from-left", "inset-y-0 right-auto left-0 h-full max-h-[100dvh] w-3/4 border-r sm:max-w-sm"],
		top: ["slide-out-to-top slide-in-from-top", "inset-x-0 top-0 bottom-auto h-auto w-full max-w-screen border-b"],
		bottom: ["slide-out-to-bottom slide-in-from-bottom", "inset-x-0 top-auto bottom-0 h-auto w-full max-w-screen border-t"]
	} },
	defaultVariants: { side: "right" }
});
var sheetCloseButton = tv({ base: [
	"starwind-dialog-close",
	"absolute top-4 right-4 rounded-xs [&>svg]:opacity-70 hover:[&>svg]:opacity-100",
	"focus-visible:ring-outline/50 transition-[color,box-shadow] outline-none focus-visible:ring-3"
] });
var sheetDescription = tv({ base: ["text-muted-foreground text-sm"] });
var sheetFooter = tv({ base: ["mt-auto flex flex-col gap-2 p-4"] });
var sheetHeader = tv({ base: ["flex flex-col gap-1.5 p-4"] });
var sheetTitle = tv({ base: ["starwind-sheet-title", "text-foreground font-heading font-semibold"] });
//#endregion
//#region src/components/starwind/sheet/SheetContent.astro
createAstro("https://astro.build");
var $$SheetContent = createComponent(($$result, $$props, $$slots) => {
	const Astro = $$result.createAstro($$props, $$slots);
	Astro.self = $$SheetContent;
	const { side = "right", class: className, ...rest } = Astro.props;
	return renderTemplate`<!-- dialog overlay -->${renderSlot($$result, $$slots["backdrop"], renderTemplate`${maybeRenderHead($$result)}<div${addAttribute(dialogBackdrop(), "class")} data-state="closed" data-slot="dialog-backdrop"></div>`)}<dialog${addAttribute(sheetContent({
		side,
		class: className
	}), "class")} data-state="closed" data-close-duration="300"${spreadAttributes(rest)} data-slot="sheet-content">${renderSlot($$result, $$slots["default"])}<button type="button"${addAttribute(sheetCloseButton(), "class")} data-slot="sheet-close" aria-label="Close dialog">${renderSlot($$result, $$slots["icon"], renderTemplate`${renderComponent($$result, "X", x_default, { "class": "size-5 transition-opacity" })}`)}<span class="sr-only">Close</span></button><div class="pointer-events-none fixed inset-0" data-floating-root data-slot="floating-root"></div></dialog>`;
}, "/Users/ignaciomallaviabarrena/Documents/programacion/Admin Buenos Vientos/admin-buenos-vientos/src/components/starwind/sheet/SheetContent.astro", void 0);
//#endregion
//#region src/components/starwind/sheet/SheetDescription.astro
createAstro("https://astro.build");
var $$SheetDescription = createComponent(($$result, $$props, $$slots) => {
	const Astro = $$result.createAstro($$props, $$slots);
	Astro.self = $$SheetDescription;
	const { class: className, ...rest } = Astro.props;
	return renderTemplate`${maybeRenderHead($$result)}<p${addAttribute(sheetDescription({ class: className }), "class")}${spreadAttributes(rest)} data-slot="sheet-description">${renderSlot($$result, $$slots["default"])}</p>`;
}, "/Users/ignaciomallaviabarrena/Documents/programacion/Admin Buenos Vientos/admin-buenos-vientos/src/components/starwind/sheet/SheetDescription.astro", void 0);
//#endregion
//#region src/components/starwind/sheet/SheetFooter.astro
createAstro("https://astro.build");
var $$SheetFooter = createComponent(($$result, $$props, $$slots) => {
	const Astro = $$result.createAstro($$props, $$slots);
	Astro.self = $$SheetFooter;
	const { class: className, ...rest } = Astro.props;
	return renderTemplate`${maybeRenderHead($$result)}<div${addAttribute(sheetFooter({ class: className }), "class")}${spreadAttributes(rest)} data-slot="sheet-footer">${renderSlot($$result, $$slots["default"])}</div>`;
}, "/Users/ignaciomallaviabarrena/Documents/programacion/Admin Buenos Vientos/admin-buenos-vientos/src/components/starwind/sheet/SheetFooter.astro", void 0);
//#endregion
//#region src/components/starwind/sheet/SheetHeader.astro
createAstro("https://astro.build");
var $$SheetHeader = createComponent(($$result, $$props, $$slots) => {
	const Astro = $$result.createAstro($$props, $$slots);
	Astro.self = $$SheetHeader;
	const { class: className, ...rest } = Astro.props;
	return renderTemplate`${maybeRenderHead($$result)}<div${addAttribute(sheetHeader({ class: className }), "class")}${spreadAttributes(rest)} data-slot="sheet-header">${renderSlot($$result, $$slots["default"])}</div>`;
}, "/Users/ignaciomallaviabarrena/Documents/programacion/Admin Buenos Vientos/admin-buenos-vientos/src/components/starwind/sheet/SheetHeader.astro", void 0);
//#endregion
//#region src/components/starwind/sheet/SheetTitle.astro
createAstro("https://astro.build");
var $$SheetTitle = createComponent(($$result, $$props, $$slots) => {
	const Astro = $$result.createAstro($$props, $$slots);
	Astro.self = $$SheetTitle;
	const { class: className, ...rest } = Astro.props;
	return renderTemplate`${maybeRenderHead($$result)}<h2${addAttribute(sheetTitle({ class: className }), "class")}${spreadAttributes(rest)} data-slot="sheet-title">${renderSlot($$result, $$slots["default"])}</h2>`;
}, "/Users/ignaciomallaviabarrena/Documents/programacion/Admin Buenos Vientos/admin-buenos-vientos/src/components/starwind/sheet/SheetTitle.astro", void 0);
//#endregion
//#region src/components/starwind/sheet/SheetTrigger.astro
createAstro("https://astro.build");
var $$SheetTrigger = createComponent(($$result, $$props, $$slots) => {
	const Astro = $$result.createAstro($$props, $$slots);
	Astro.self = $$SheetTrigger;
	const { class: className, ...rest } = Astro.props;
	return renderTemplate`${renderComponent($$result, "DialogTrigger", $$DialogTrigger, {
		"class:list": ["starwind-sheet-trigger", className],
		...rest
	}, { "default": ($$result) => renderTemplate`${renderSlot($$result, $$slots["default"])}` })}`;
}, "/Users/ignaciomallaviabarrena/Documents/programacion/Admin Buenos Vientos/admin-buenos-vientos/src/components/starwind/sheet/SheetTrigger.astro", void 0);
//#endregion
//#region src/components/starwind/sidebar/variants.ts
var sidebar = tv({ base: "starwind-sidebar group peer text-sidebar-foreground hidden md:block" });
var sidebarGap = tv({
	base: [
		"relative w-(--sidebar-width) bg-transparent transition-[width] duration-200 ease-linear",
		"group-data-[collapsible=offcanvas]:w-0",
		"group-data-[side=right]:rotate-180"
	],
	variants: { variant: {
		sidebar: "group-data-[collapsible=icon]:w-(--sidebar-width-icon)",
		floating: "group-data-[collapsible=icon]:w-[calc(var(--sidebar-width-icon)+1rem)]",
		inset: "group-data-[collapsible=icon]:w-[calc(var(--sidebar-width-icon)+1rem)]"
	} },
	defaultVariants: { variant: "sidebar" }
});
var sidebarContainer = tv({
	base: ["fixed inset-y-0 z-10 hidden h-svh w-(--sidebar-width) transition-[left,right,width] duration-200 ease-linear md:flex"],
	variants: {
		side: {
			left: "left-0 group-data-[collapsible=offcanvas]:left-[calc(var(--sidebar-width)*-1)]",
			right: "right-0 group-data-[collapsible=offcanvas]:right-[calc(var(--sidebar-width)*-1)]"
		},
		variant: {
			sidebar: ["group-data-[collapsible=icon]:w-(--sidebar-width-icon)", "group-data-[side=left]:border-r group-data-[side=right]:border-l"],
			floating: "p-2 group-data-[collapsible=icon]:w-[calc(var(--sidebar-width-icon)+1rem+2px)]",
			inset: "p-2 group-data-[collapsible=icon]:w-[calc(var(--sidebar-width-icon)+1rem+2px)]"
		}
	},
	defaultVariants: {
		side: "left",
		variant: "sidebar"
	}
});
var sidebarInner = tv({
	base: "bg-sidebar flex h-full w-full flex-col",
	variants: { variant: {
		sidebar: "",
		floating: "border-sidebar-border rounded-lg border shadow-sm",
		inset: "border-sidebar-border rounded-lg border shadow-sm"
	} },
	defaultVariants: { variant: "sidebar" }
});
var sidebarMobileContent = tv({ base: "bg-sidebar text-sidebar-foreground w-(--sidebar-width) p-0 [&>button]:hidden" });
var sidebarContent = tv({ base: ["flex min-h-0 flex-1 flex-col gap-2 overflow-auto", "group-data-[collapsible=icon]:overflow-hidden"] });
var sidebarFooter = tv({ base: "flex flex-col gap-2 p-2" });
var sidebarGroup = tv({ base: "relative flex w-full min-w-0 flex-col p-2" });
var sidebarGroupContent = tv({ base: "w-full text-sm" });
var sidebarGroupLabel = tv({ base: [
	"text-sidebar-foreground/70 ring-sidebar-outline",
	"flex h-10 shrink-0 items-center rounded-md px-2 text-sm font-medium",
	"outline-hidden transition-[margin,opacity] duration-200 ease-linear",
	"focus-visible:ring-2",
	"[&>svg]:size-4.5 [&>svg]:shrink-0",
	"group-data-[collapsible=icon]:-mt-10 group-data-[collapsible=icon]:opacity-0"
] });
var sidebarHeader = tv({ base: "flex flex-col gap-2 p-2" });
var sidebarInput = tv({ base: "bg-background focus-visible:ring-sidebar-outline h-10 w-full shadow-none focus-visible:ring-2" });
var sidebarInset = tv({ base: [
	"bg-background relative flex w-full flex-1 flex-col",
	"md:peer-data-[variant=inset]:m-2 md:peer-data-[variant=inset]:ml-0",
	"md:peer-data-[variant=inset]:rounded-xl md:peer-data-[variant=inset]:shadow-sm",
	"md:peer-data-[variant=inset]:peer-data-[state=collapsed]:ml-2"
] });
var sidebarMenu = tv({ base: "flex w-full min-w-0 flex-col gap-1" });
var sidebarMenuAction = tv({
	base: [
		"text-sidebar-foreground ring-sidebar-outline",
		"absolute top-1.5 right-1 flex aspect-square w-5 items-center justify-center rounded-md p-0",
		"outline-hidden transition-transform",
		"hover:bg-sidebar-accent hover:text-sidebar-accent-foreground",
		"peer-hover/menu-button:text-sidebar-accent-foreground",
		"[&>svg]:size-4 [&>svg]:shrink-0",
		"after:absolute after:-inset-2 md:after:hidden",
		"peer-data-[size=sm]/menu-button:top-1",
		"peer-data-[size=default]/menu-button:top-1.5",
		"peer-data-[size=lg]/menu-button:top-2.5",
		"group-data-[collapsible=icon]:hidden"
	],
	variants: { showOnHover: { true: [
		"peer-data-[active=true]/menu-button:text-sidebar-accent-foreground",
		"group-focus-within/menu-item:opacity-100 group-hover/menu-item:opacity-100",
		"data-[state=open]:opacity-100",
		"md:opacity-0"
	] } }
});
var sidebarMenuBadge = tv({ base: [
	"text-sidebar-foreground pointer-events-none absolute right-1 flex h-5 min-w-5",
	"items-center justify-center rounded-md px-1 text-xs font-medium tabular-nums select-none",
	"peer-hover/menu-button:text-sidebar-accent-foreground",
	"peer-data-[active=true]/menu-button:text-sidebar-accent-foreground",
	"peer-data-[size=sm]/menu-button:top-1",
	"peer-data-[size=default]/menu-button:top-1.5",
	"peer-data-[size=lg]/menu-button:top-2.5",
	"group-data-[collapsible=icon]:hidden"
] });
var sidebarMenuButton = tv({
	base: [
		"peer/menu-button flex w-full items-center gap-3 overflow-hidden rounded-md p-2.5 text-left",
		"ring-sidebar-outline outline-hidden transition-[width,height,padding]",
		"hover:bg-sidebar-accent hover:text-sidebar-accent-foreground",
		"focus-visible:ring-2",
		"active:bg-sidebar-accent active:text-sidebar-accent-foreground",
		"disabled:pointer-events-none disabled:opacity-50",
		"aria-disabled:pointer-events-none aria-disabled:opacity-50",
		"group-has-data-[sidebar=menu-action]/menu-item:pr-8",
		"data-[active=true]:bg-sidebar-accent data-[active=true]:text-sidebar-accent-foreground data-[active=true]:font-medium",
		"data-[state=open]:hover:bg-sidebar-accent data-[state=open]:hover:text-sidebar-accent-foreground",
		"group-data-[collapsible=icon]:size-10! group-data-[collapsible=icon]:p-2.5!",
		"[&>span:last-child]:truncate [&>svg]:size-4.5 [&>svg]:shrink-0"
	],
	variants: {
		variant: {
			default: "hover:bg-sidebar-accent hover:text-sidebar-accent-foreground",
			outline: ["bg-background shadow-sidebar-border shadow-xs", "hover:bg-sidebar-accent hover:text-sidebar-accent-foreground hover:shadow-sidebar-accent"]
		},
		size: {
			default: "h-10 text-base",
			sm: "h-8 text-sm",
			lg: "h-14 text-lg group-data-[collapsible=icon]:p-0!"
		}
	},
	defaultVariants: {
		variant: "default",
		size: "default"
	}
});
var sidebarMenuItem = tv({ base: "group/menu-item relative" });
var sidebarMenuSkeleton = tv({ base: "flex h-8 items-center gap-2 rounded-md px-2" });
var sidebarMenuSub = tv({ base: ["border-sidebar-border mx-4.5 flex min-w-0 translate-x-px flex-col gap-1 border-l px-2.5 py-0.5", "group-data-[collapsible=icon]:hidden"] });
var sidebarMenuSubButton = tv({
	base: [
		"text-sidebar-foreground ring-sidebar-outline",
		"flex h-8 min-w-0 -translate-x-px items-center gap-2 overflow-hidden rounded-md px-2.5",
		"outline-hidden",
		"hover:bg-sidebar-accent hover:text-sidebar-accent-foreground",
		"focus-visible:ring-2",
		"active:bg-sidebar-accent active:text-sidebar-accent-foreground",
		"disabled:pointer-events-none disabled:opacity-50",
		"aria-disabled:pointer-events-none aria-disabled:opacity-50",
		"[&>svg]:text-sidebar-accent-foreground [&>span:last-child]:truncate [&>svg]:size-4 [&>svg]:shrink-0",
		"data-[active=true]:bg-sidebar-accent data-[active=true]:text-sidebar-accent-foreground"
	],
	variants: { size: {
		sm: "text-sm",
		md: "text-base"
	} },
	defaultVariants: { size: "md" }
});
var sidebarProvider = tv({ base: [
	"starwind-sidebar-provider",
	"group/sidebar-wrapper flex min-h-svh w-full",
	"has-data-[variant=inset]:bg-sidebar"
] });
var sidebarRail = tv({ base: [
	"starwind-sidebar-rail",
	"absolute inset-y-0 z-20 hidden w-4 -translate-x-1/2 transition-all ease-linear sm:flex",
	"group-data-[side=left]:-right-4 group-data-[side=right]:left-0",
	"after:absolute after:inset-y-0 after:left-1/2 after:w-[2px]",
	"hover:after:bg-sidebar-border",
	"in-data-[side=left]:cursor-w-resize in-data-[side=right]:cursor-e-resize",
	"[[data-side=left][data-state=collapsed]_&]:cursor-e-resize",
	"[[data-side=right][data-state=collapsed]_&]:cursor-w-resize",
	"hover:group-data-[collapsible=offcanvas]:bg-sidebar",
	"group-data-[collapsible=offcanvas]:translate-x-0",
	"group-data-[collapsible=offcanvas]:after:left-full",
	"[[data-side=left][data-collapsible=offcanvas]_&]:-right-2",
	"[[data-side=right][data-collapsible=offcanvas]_&]:-left-2"
] });
var sidebarSeparator = tv({ base: "bg-sidebar-border mx-2 w-auto" });
var sidebarTrigger = tv({ base: "starwind-sidebar-trigger" });
//#endregion
//#region src/components/starwind/sidebar/Sidebar.astro
createAstro("https://astro.build");
var $$Sidebar = createComponent(($$result, $$props, $$slots) => {
	const Astro = $$result.createAstro($$props, $$slots);
	Astro.self = $$Sidebar;
	const { side = "left", variant = "sidebar", collapsible = "offcanvas", class: className, ...rest } = Astro.props;
	const SIDEBAR_WIDTH_MOBILE = "18rem";
	return renderTemplate`${collapsible === "none" ? renderTemplate`${maybeRenderHead($$result)}<div${addAttribute(["bg-sidebar text-sidebar-foreground flex h-full w-(--sidebar-width) flex-col", className], "class:list")}${spreadAttributes(rest)} data-slot="sidebar">${renderSlot($$result, $$slots["default"])}</div>` : renderTemplate`${renderComponent($$result, "Fragment", Fragment, {}, { "default": ($$result) => renderTemplate`<div${addAttribute(sidebar({ class: className }), "class")} data-state="expanded" data-collapsible=""${addAttribute(collapsible, "data-collapsible-mode")}${addAttribute(variant, "data-variant")}${addAttribute(side, "data-side")} data-slot="sidebar"><div data-slot="sidebar-gap"${addAttribute(sidebarGap({ variant }), "class")}></div><div${addAttribute(sidebarContainer({
		side,
		variant
	}), "class")}${spreadAttributes(rest)} data-slot="sidebar-container"><div data-slot="sidebar-inner"${addAttribute(sidebarInner({ variant }), "class")}>${renderSlot($$result, $$slots["default"])}</div></div></div>${renderComponent($$result, "Sheet", $$Sheet, {
		"class": "md:hidden",
		"data-slot": "sidebar-mobile"
	}, { "default": ($$result) => renderTemplate`${renderComponent($$result, "SheetContent", $$SheetContent, {
		"side": side,
		"class": sidebarMobileContent(),
		"style": { "--sidebar-width": SIDEBAR_WIDTH_MOBILE }
	}, { "default": ($$result) => renderTemplate`${renderComponent($$result, "SheetHeader", $$SheetHeader, { "class": "sr-only" }, { "default": ($$result) => renderTemplate`${renderComponent($$result, "SheetTitle", $$SheetTitle, {}, { "default": ($$result) => renderTemplate`Sidebar` })}${renderComponent($$result, "SheetDescription", $$SheetDescription, {}, { "default": ($$result) => renderTemplate`Mobile navigation sidebar` })}` })}<div class="flex h-full w-full flex-col">${renderSlot($$result, $$slots["default"])}</div>` })}` })}` })}`}${renderScript($$result, "/Users/ignaciomallaviabarrena/Documents/programacion/Admin Buenos Vientos/admin-buenos-vientos/src/components/starwind/sidebar/Sidebar.astro?astro&type=script&index=0&lang.ts")}`;
}, "/Users/ignaciomallaviabarrena/Documents/programacion/Admin Buenos Vientos/admin-buenos-vientos/src/components/starwind/sidebar/Sidebar.astro", void 0);
//#endregion
//#region src/components/starwind/sidebar/SidebarContent.astro
createAstro("https://astro.build");
var $$SidebarContent = createComponent(($$result, $$props, $$slots) => {
	const Astro = $$result.createAstro($$props, $$slots);
	Astro.self = $$SidebarContent;
	const { class: className, ...rest } = Astro.props;
	return renderTemplate`${maybeRenderHead($$result)}<div${addAttribute(sidebarContent({ class: className }), "class")} data-sidebar="content"${spreadAttributes(rest)} data-slot="sidebar-content">${renderSlot($$result, $$slots["default"])}</div>`;
}, "/Users/ignaciomallaviabarrena/Documents/programacion/Admin Buenos Vientos/admin-buenos-vientos/src/components/starwind/sidebar/SidebarContent.astro", void 0);
//#endregion
//#region src/components/starwind/sidebar/SidebarFooter.astro
createAstro("https://astro.build");
var $$SidebarFooter = createComponent(($$result, $$props, $$slots) => {
	const Astro = $$result.createAstro($$props, $$slots);
	Astro.self = $$SidebarFooter;
	const { class: className, ...rest } = Astro.props;
	return renderTemplate`${maybeRenderHead($$result)}<div${addAttribute(sidebarFooter({ class: className }), "class")} data-sidebar="footer"${spreadAttributes(rest)} data-slot="sidebar-footer">${renderSlot($$result, $$slots["default"])}</div>`;
}, "/Users/ignaciomallaviabarrena/Documents/programacion/Admin Buenos Vientos/admin-buenos-vientos/src/components/starwind/sidebar/SidebarFooter.astro", void 0);
//#endregion
//#region src/components/starwind/sidebar/SidebarGroup.astro
createAstro("https://astro.build");
var $$SidebarGroup = createComponent(($$result, $$props, $$slots) => {
	const Astro = $$result.createAstro($$props, $$slots);
	Astro.self = $$SidebarGroup;
	const { class: className, ...rest } = Astro.props;
	return renderTemplate`${maybeRenderHead($$result)}<div${addAttribute(sidebarGroup({ class: className }), "class")} data-sidebar="group"${spreadAttributes(rest)} data-slot="sidebar-group">${renderSlot($$result, $$slots["default"])}</div>`;
}, "/Users/ignaciomallaviabarrena/Documents/programacion/Admin Buenos Vientos/admin-buenos-vientos/src/components/starwind/sidebar/SidebarGroup.astro", void 0);
//#endregion
//#region src/components/starwind/sidebar/SidebarGroupContent.astro
createAstro("https://astro.build");
var $$SidebarGroupContent = createComponent(($$result, $$props, $$slots) => {
	const Astro = $$result.createAstro($$props, $$slots);
	Astro.self = $$SidebarGroupContent;
	const { class: className, ...rest } = Astro.props;
	return renderTemplate`${maybeRenderHead($$result)}<div${addAttribute(sidebarGroupContent({ class: className }), "class")} data-sidebar="group-content"${spreadAttributes(rest)} data-slot="sidebar-group-content">${renderSlot($$result, $$slots["default"])}</div>`;
}, "/Users/ignaciomallaviabarrena/Documents/programacion/Admin Buenos Vientos/admin-buenos-vientos/src/components/starwind/sidebar/SidebarGroupContent.astro", void 0);
//#endregion
//#region src/components/starwind/sidebar/SidebarGroupLabel.astro
createAstro("https://astro.build");
var $$SidebarGroupLabel = createComponent(($$result, $$props, $$slots) => {
	const Astro = $$result.createAstro($$props, $$slots);
	Astro.self = $$SidebarGroupLabel;
	const { asChild = false, class: className, ...rest } = Astro.props;
	let hasChildren = false;
	if (Astro.slots.has("default")) hasChildren = true;
	return renderTemplate`${asChild && hasChildren ? renderTemplate`${maybeRenderHead($$result)}<div${addAttribute(sidebarGroupLabel({ class: className }), "class")} data-sidebar="group-label" data-as-child${spreadAttributes(rest)} data-slot="sidebar-group-label">${renderSlot($$result, $$slots["default"])}</div>` : renderTemplate`<div${addAttribute(sidebarGroupLabel({ class: className }), "class")} data-sidebar="group-label"${spreadAttributes(rest)} data-slot="sidebar-group-label">${renderSlot($$result, $$slots["default"])}</div>`}`;
}, "/Users/ignaciomallaviabarrena/Documents/programacion/Admin Buenos Vientos/admin-buenos-vientos/src/components/starwind/sidebar/SidebarGroupLabel.astro", void 0);
//#endregion
//#region src/components/starwind/sidebar/SidebarHeader.astro
createAstro("https://astro.build");
var $$SidebarHeader = createComponent(($$result, $$props, $$slots) => {
	const Astro = $$result.createAstro($$props, $$slots);
	Astro.self = $$SidebarHeader;
	const { class: className, ...rest } = Astro.props;
	return renderTemplate`${maybeRenderHead($$result)}<div${addAttribute(sidebarHeader({ class: className }), "class")} data-sidebar="header"${spreadAttributes(rest)} data-slot="sidebar-header">${renderSlot($$result, $$slots["default"])}</div>`;
}, "/Users/ignaciomallaviabarrena/Documents/programacion/Admin Buenos Vientos/admin-buenos-vientos/src/components/starwind/sidebar/SidebarHeader.astro", void 0);
//#endregion
//#region src/components/starwind/sidebar/SidebarInput.astro
createAstro("https://astro.build");
var $$SidebarInput = createComponent(($$result, $$props, $$slots) => {
	const Astro = $$result.createAstro($$props, $$slots);
	Astro.self = $$SidebarInput;
	const { size = "md", class: className, ...rest } = Astro.props;
	return renderTemplate`${renderComponent($$result, "Input", $$Input, {
		"size": size,
		"class": sidebarInput({ class: className }),
		"data-sidebar": "input",
		...rest,
		"data-slot": "sidebar-input"
	})}`;
}, "/Users/ignaciomallaviabarrena/Documents/programacion/Admin Buenos Vientos/admin-buenos-vientos/src/components/starwind/sidebar/SidebarInput.astro", void 0);
//#endregion
//#region src/components/starwind/sidebar/SidebarInset.astro
createAstro("https://astro.build");
var $$SidebarInset = createComponent(($$result, $$props, $$slots) => {
	const Astro = $$result.createAstro($$props, $$slots);
	Astro.self = $$SidebarInset;
	const { class: className, ...rest } = Astro.props;
	return renderTemplate`${maybeRenderHead($$result)}<main${addAttribute(sidebarInset({ class: className }), "class")}${spreadAttributes(rest)} data-slot="sidebar-inset">${renderSlot($$result, $$slots["default"])}</main>`;
}, "/Users/ignaciomallaviabarrena/Documents/programacion/Admin Buenos Vientos/admin-buenos-vientos/src/components/starwind/sidebar/SidebarInset.astro", void 0);
//#endregion
//#region src/components/starwind/sidebar/SidebarMenu.astro
createAstro("https://astro.build");
var $$SidebarMenu = createComponent(($$result, $$props, $$slots) => {
	const Astro = $$result.createAstro($$props, $$slots);
	Astro.self = $$SidebarMenu;
	const { class: className, ...rest } = Astro.props;
	return renderTemplate`${maybeRenderHead($$result)}<ul${addAttribute(sidebarMenu({ class: className }), "class")} data-sidebar="menu"${spreadAttributes(rest)} data-slot="sidebar-menu">${renderSlot($$result, $$slots["default"])}</ul>`;
}, "/Users/ignaciomallaviabarrena/Documents/programacion/Admin Buenos Vientos/admin-buenos-vientos/src/components/starwind/sidebar/SidebarMenu.astro", void 0);
//#endregion
//#region src/components/starwind/sidebar/SidebarMenuAction.astro
createAstro("https://astro.build");
var $$SidebarMenuAction = createComponent(($$result, $$props, $$slots) => {
	const Astro = $$result.createAstro($$props, $$slots);
	Astro.self = $$SidebarMenuAction;
	const { showOnHover = false, variant = "ghost", size = "icon-sm", class: className, ...rest } = Astro.props;
	return renderTemplate`${renderComponent($$result, "Button", $$Button, {
		"variant": variant,
		"size": size,
		"class": sidebarMenuAction({
			showOnHover,
			class: className
		}),
		"data-sidebar": "menu-action",
		...rest,
		"data-slot": "sidebar-menu-action"
	}, { "default": ($$result) => renderTemplate`${renderSlot($$result, $$slots["default"])}` })}`;
}, "/Users/ignaciomallaviabarrena/Documents/programacion/Admin Buenos Vientos/admin-buenos-vientos/src/components/starwind/sidebar/SidebarMenuAction.astro", void 0);
//#endregion
//#region src/components/starwind/sidebar/SidebarMenuBadge.astro
createAstro("https://astro.build");
var $$SidebarMenuBadge = createComponent(($$result, $$props, $$slots) => {
	const Astro = $$result.createAstro($$props, $$slots);
	Astro.self = $$SidebarMenuBadge;
	const { class: className, ...rest } = Astro.props;
	return renderTemplate`${maybeRenderHead($$result)}<div${addAttribute(sidebarMenuBadge({ class: className }), "class")} data-sidebar="menu-badge"${spreadAttributes(rest)} data-slot="sidebar-menu-badge">${renderSlot($$result, $$slots["default"])}</div>`;
}, "/Users/ignaciomallaviabarrena/Documents/programacion/Admin Buenos Vientos/admin-buenos-vientos/src/components/starwind/sidebar/SidebarMenuBadge.astro", void 0);
//#endregion
//#region src/components/starwind/tooltip/variants.ts
var tooltip = tv({ base: "starwind-tooltip inline-block" });
var tooltipContent = tv({ base: [
	"starwind-tooltip-content",
	"group fixed z-50 hidden w-fit px-3 py-1.5",
	"bg-foreground text-background rounded-md",
	"animate-in fade-in zoom-in-95",
	"data-[state=closed]:animate-out data-[state=closed]:fill-mode-forwards fade-out zoom-out-95",
	"data-[side=bottom]:slide-in-from-top-2 data-[side=top]:slide-in-from-bottom-2",
	"data-[side=left]:slide-in-from-right-2 data-[side=right]:slide-in-from-left-2"
] });
var tooltipCaret = tv({ base: [
	"text-foreground absolute z-50 size-4",
	"group-data-[side=top]:bottom-0 group-data-[side=top]:left-1/2 group-data-[side=top]:-translate-x-1/2 group-data-[side=top]:translate-y-[calc(50%+1px)] group-data-[side=top]:rotate-180",
	"group-data-[side=bottom]:top-0 group-data-[side=bottom]:left-1/2 group-data-[side=bottom]:-translate-x-1/2 group-data-[side=bottom]:-translate-y-[calc(50%+1px)]",
	"group-data-[side=left]:top-1/2 group-data-[side=left]:right-0 group-data-[side=left]:translate-x-[calc(50%+1px)] group-data-[side=left]:-translate-y-1/2 group-data-[side=left]:rotate-90",
	"group-data-[side=right]:top-1/2 group-data-[side=right]:left-0 group-data-[side=right]:-translate-x-[calc(50%+1px)] group-data-[side=right]:-translate-y-1/2 group-data-[side=right]:-rotate-90"
] });
//#endregion
//#region src/components/starwind/tooltip/Tooltip.astro
createAstro("https://astro.build");
var $$Tooltip = createComponent(($$result, $$props, $$slots) => {
	const Astro = $$result.createAstro($$props, $$slots);
	Astro.self = $$Tooltip;
	const { openDelay = 200, closeDelay = 200, disableHoverableContent = false, class: className } = Astro.props;
	return renderTemplate`${maybeRenderHead($$result)}<div${addAttribute(tooltip({ class: className }), "class")} data-state="closed"${addAttribute(openDelay, "data-open-delay")}${addAttribute(closeDelay, "data-close-delay")}${spreadAttributes(!disableHoverableContent && { "data-content-hoverable": "" })} data-slot="tooltip">${renderSlot($$result, $$slots["default"])}</div>${renderScript($$result, "/Users/ignaciomallaviabarrena/Documents/programacion/Admin Buenos Vientos/admin-buenos-vientos/src/components/starwind/tooltip/Tooltip.astro?astro&type=script&index=0&lang.ts")}`;
}, "/Users/ignaciomallaviabarrena/Documents/programacion/Admin Buenos Vientos/admin-buenos-vientos/src/components/starwind/tooltip/Tooltip.astro", void 0);
//#endregion
//#region node_modules/.pnpm/@tabler+icons@3.46.0/node_modules/@tabler/icons/icons/filled/caret-up.svg
var caret_up_default = createSvgComponent({
	"meta": {
		"src": "/_astro/caret-up.BUqL8IJ9.svg",
		"width": 24,
		"height": 24,
		"format": "svg"
	},
	"attributes": {
		"width": "24",
		"height": "24",
		"viewBox": "0 0 24 24",
		"fill": "currentColor",
		"class": "icon icon-tabler icons-tabler-filled icon-tabler-caret-up"
	},
	"children": "\n  <path stroke=\"none\" d=\"M0 0h24v24H0z\" fill=\"none\" />\n  <path d=\"M11.293 7.293a1 1 0 0 1 1.32 -.083l.094 .083l6 6l.083 .094l.054 .077l.054 .096l.017 .036l.027 .067l.032 .108l.01 .053l.01 .06l.004 .057l.002 .059l-.002 .059l-.005 .058l-.009 .06l-.01 .052l-.032 .108l-.027 .067l-.07 .132l-.065 .09l-.073 .081l-.094 .083l-.077 .054l-.096 .054l-.036 .017l-.067 .027l-.108 .032l-.053 .01l-.06 .01l-.057 .004l-.059 .002h-12c-.852 0 -1.297 -.986 -.783 -1.623l.076 -.084l6 -6z\" />\n",
	"styles": []
});
//#endregion
//#region src/components/starwind/tooltip/TooltipContent.astro
createAstro("https://astro.build");
var $$TooltipContent = createComponent(($$result, $$props, $$slots) => {
	const Astro = $$result.createAstro($$props, $$slots);
	Astro.self = $$TooltipContent;
	const { side = "top", align = "center", sideOffset = 8, avoidCollisions = true, animationDuration = 150, class: className } = Astro.props;
	return renderTemplate`${maybeRenderHead($$result)}<div${addAttribute(tooltipContent({ class: className }), "class")} data-state="closed"${addAttribute(side, "data-side")}${addAttribute(align, "data-align")}${addAttribute(sideOffset, "data-side-offset")}${spreadAttributes(avoidCollisions && { "data-avoid-collisions": "" })} role="tooltip"${addAttribute({ animationDuration: `${animationDuration}ms` }, "style")} data-slot="tooltip-content">${renderSlot($$result, $$slots["default"], renderTemplate` My tooltip! `)}${renderComponent($$result, "CaretUp", caret_up_default, { "class": tooltipCaret() })}</div>`;
}, "/Users/ignaciomallaviabarrena/Documents/programacion/Admin Buenos Vientos/admin-buenos-vientos/src/components/starwind/tooltip/TooltipContent.astro", void 0);
//#endregion
//#region src/components/starwind/tooltip/TooltipTrigger.astro
var $$TooltipTrigger = createComponent(($$result, $$props, $$slots) => {
	return renderTemplate`${renderSlot($$result, $$slots["default"])}`;
}, "/Users/ignaciomallaviabarrena/Documents/programacion/Admin Buenos Vientos/admin-buenos-vientos/src/components/starwind/tooltip/TooltipTrigger.astro", void 0);
//#endregion
//#region src/components/starwind/sidebar/SidebarMenuButton.astro
createAstro("https://astro.build");
var $$SidebarMenuButton = createComponent(($$result, $$props, $$slots) => {
	const Astro = $$result.createAstro($$props, $$slots);
	Astro.self = $$SidebarMenuButton;
	const { asChild = false, isActive = false, tooltip, variant, size, class: className, ...rest } = Astro.props;
	const Tag = Astro.props.href ? "a" : "button";
	const buttonClasses = sidebarMenuButton({
		variant,
		size,
		class: className
	});
	const buttonDataAttrs = {
		"data-slot": "sidebar-menu-button",
		"data-sidebar": "menu-button",
		"data-size": size || "default",
		"data-active": isActive
	};
	return renderTemplate`${tooltip ? renderTemplate`${renderComponent($$result, "Tooltip", $$Tooltip, {
		"openDelay": 0,
		"closeDelay": 0,
		"class": "starwind-sidebar-menu-button-tooltip w-full"
	}, { "default": ($$result) => renderTemplate`${renderComponent($$result, "TooltipTrigger", $$TooltipTrigger, {}, { "default": ($$result) => renderTemplate`${asChild ? renderTemplate`${maybeRenderHead($$result)}<div${addAttribute(buttonClasses, "class")}${spreadAttributes(buttonDataAttrs)} data-as-child>${renderSlot($$result, $$slots["default"])}</div>` : renderTemplate`${renderComponent($$result, "Tag", Tag, {
		"class": buttonClasses,
		...buttonDataAttrs,
		...rest
	}, { "default": ($$result) => renderTemplate`${renderSlot($$result, $$slots["default"])}` })}`}` })}${renderComponent($$result, "TooltipContent", $$TooltipContent, {
		"side": "right",
		"align": "center",
		"class": "starwind-sidebar-tooltip-content whitespace-nowrap"
	}, { "default": ($$result) => renderTemplate`${tooltip}` })}` })}` : asChild ? renderTemplate`<div${addAttribute(buttonClasses, "class")}${spreadAttributes(buttonDataAttrs)} data-as-child>${renderSlot($$result, $$slots["default"])}</div>` : renderTemplate`${renderComponent($$result, "Tag", Tag, {
		"class": buttonClasses,
		...buttonDataAttrs,
		...rest
	}, { "default": ($$result) => renderTemplate`${renderSlot($$result, $$slots["default"])}` })}`}`;
}, "/Users/ignaciomallaviabarrena/Documents/programacion/Admin Buenos Vientos/admin-buenos-vientos/src/components/starwind/sidebar/SidebarMenuButton.astro", void 0);
//#endregion
//#region src/components/starwind/sidebar/SidebarMenuItem.astro
createAstro("https://astro.build");
var $$SidebarMenuItem = createComponent(($$result, $$props, $$slots) => {
	const Astro = $$result.createAstro($$props, $$slots);
	Astro.self = $$SidebarMenuItem;
	const { class: className, ...rest } = Astro.props;
	return renderTemplate`${maybeRenderHead($$result)}<li${addAttribute(sidebarMenuItem({ class: className }), "class")} data-sidebar="menu-item"${spreadAttributes(rest)} data-slot="sidebar-menu-item">${renderSlot($$result, $$slots["default"])}</li>`;
}, "/Users/ignaciomallaviabarrena/Documents/programacion/Admin Buenos Vientos/admin-buenos-vientos/src/components/starwind/sidebar/SidebarMenuItem.astro", void 0);
//#endregion
//#region src/components/starwind/skeleton/variants.ts
var skeleton = tv({ base: "bg-muted animate-pulse rounded-md" });
//#endregion
//#region src/components/starwind/skeleton/Skeleton.astro
createAstro("https://astro.build");
var $$Skeleton = createComponent(($$result, $$props, $$slots) => {
	const Astro = $$result.createAstro($$props, $$slots);
	Astro.self = $$Skeleton;
	const { class: className, ...rest } = Astro.props;
	return renderTemplate`${maybeRenderHead($$result)}<div${addAttribute(skeleton({ class: className }), "class")}${spreadAttributes(rest)} data-slot="skeleton"></div>`;
}, "/Users/ignaciomallaviabarrena/Documents/programacion/Admin Buenos Vientos/admin-buenos-vientos/src/components/starwind/skeleton/Skeleton.astro", void 0);
//#endregion
//#region src/components/starwind/sidebar/SidebarMenuSkeleton.astro
createAstro("https://astro.build");
var $$SidebarMenuSkeleton = createComponent(($$result, $$props, $$slots) => {
	const Astro = $$result.createAstro($$props, $$slots);
	Astro.self = $$SidebarMenuSkeleton;
	const { showIcon = false, width, class: className, ...rest } = Astro.props;
	const skeletonWidth = width || `${Math.floor(Math.random() * 40) + 50}%`;
	return renderTemplate`${maybeRenderHead($$result)}<div${addAttribute(sidebarMenuSkeleton({ class: className }), "class")} data-sidebar="menu-skeleton"${spreadAttributes(rest)} data-slot="sidebar-menu-skeleton">${showIcon && renderTemplate`${renderComponent($$result, "Skeleton", $$Skeleton, {
		"class": "size-4 rounded-md",
		"data-sidebar": "menu-skeleton-icon"
	})}`}${renderComponent($$result, "Skeleton", $$Skeleton, {
		"class": "h-4 max-w-(--skeleton-width) flex-1",
		"style": `--skeleton-width: ${skeletonWidth}`,
		"data-sidebar": "menu-skeleton-text"
	})}</div>`;
}, "/Users/ignaciomallaviabarrena/Documents/programacion/Admin Buenos Vientos/admin-buenos-vientos/src/components/starwind/sidebar/SidebarMenuSkeleton.astro", void 0);
//#endregion
//#region src/components/starwind/sidebar/SidebarMenuSub.astro
createAstro("https://astro.build");
var $$SidebarMenuSub = createComponent(($$result, $$props, $$slots) => {
	const Astro = $$result.createAstro($$props, $$slots);
	Astro.self = $$SidebarMenuSub;
	const { class: className, ...rest } = Astro.props;
	return renderTemplate`${maybeRenderHead($$result)}<ul${addAttribute(sidebarMenuSub({ class: className }), "class")} data-sidebar="menu-sub"${spreadAttributes(rest)} data-slot="sidebar-menu-sub">${renderSlot($$result, $$slots["default"])}</ul>`;
}, "/Users/ignaciomallaviabarrena/Documents/programacion/Admin Buenos Vientos/admin-buenos-vientos/src/components/starwind/sidebar/SidebarMenuSub.astro", void 0);
//#endregion
//#region src/components/starwind/sidebar/SidebarMenuSubButton.astro
createAstro("https://astro.build");
var $$SidebarMenuSubButton = createComponent(($$result, $$props, $$slots) => {
	const Astro = $$result.createAstro($$props, $$slots);
	Astro.self = $$SidebarMenuSubButton;
	const { size, isActive = false, class: className, ...rest } = Astro.props;
	return renderTemplate`${maybeRenderHead($$result)}<a${addAttribute(sidebarMenuSubButton({
		size,
		class: className
	}), "class")} data-sidebar="menu-sub-button"${addAttribute(size || "md", "data-size")}${addAttribute(isActive, "data-active")}${spreadAttributes(rest)} data-slot="sidebar-menu-sub-button">${renderSlot($$result, $$slots["default"])}</a>`;
}, "/Users/ignaciomallaviabarrena/Documents/programacion/Admin Buenos Vientos/admin-buenos-vientos/src/components/starwind/sidebar/SidebarMenuSubButton.astro", void 0);
//#endregion
//#region src/components/starwind/sidebar/SidebarMenuSubItem.astro
createAstro("https://astro.build");
var $$SidebarMenuSubItem = createComponent(($$result, $$props, $$slots) => {
	const Astro = $$result.createAstro($$props, $$slots);
	Astro.self = $$SidebarMenuSubItem;
	const { class: className, ...rest } = Astro.props;
	return renderTemplate`${maybeRenderHead($$result)}<li${addAttribute(["group/menu-sub-item relative", className], "class:list")} data-sidebar="menu-sub-item"${spreadAttributes(rest)} data-slot="sidebar-menu-sub-item">${renderSlot($$result, $$slots["default"])}</li>`;
}, "/Users/ignaciomallaviabarrena/Documents/programacion/Admin Buenos Vientos/admin-buenos-vientos/src/components/starwind/sidebar/SidebarMenuSubItem.astro", void 0);
//#endregion
//#region src/components/starwind/sidebar/SidebarProvider.astro
createAstro("https://astro.build");
var $$SidebarProvider = createComponent(($$result, $$props, $$slots) => {
	const Astro = $$result.createAstro($$props, $$slots);
	Astro.self = $$SidebarProvider;
	const { defaultOpen = true, keyboardShortcut = "b", class: className, style, ...rest } = Astro.props;
	const SIDEBAR_WIDTH = "18rem";
	const SIDEBAR_WIDTH_ICON = "3.5rem";
	const styleObj = typeof style === "string" ? {} : style ?? {};
	const mergedStyle = {
		"--sidebar-width": styleObj["--sidebar-width"] ?? SIDEBAR_WIDTH,
		"--sidebar-width-icon": styleObj["--sidebar-width-icon"] ?? SIDEBAR_WIDTH_ICON,
		...styleObj
	};
	return renderTemplate`${maybeRenderHead($$result)}<div${addAttribute(sidebarProvider({ class: className }), "class")}${addAttribute(defaultOpen ? "expanded" : "collapsed", "data-state")} data-mobile-open="false"${addAttribute(keyboardShortcut, "data-keyboard-shortcut")}${addAttribute(mergedStyle, "style")}${spreadAttributes(rest)} data-slot="sidebar-provider">${renderSlot($$result, $$slots["default"])}</div>${renderScript($$result, "/Users/ignaciomallaviabarrena/Documents/programacion/Admin Buenos Vientos/admin-buenos-vientos/src/components/starwind/sidebar/SidebarProvider.astro?astro&type=script&index=0&lang.ts")}`;
}, "/Users/ignaciomallaviabarrena/Documents/programacion/Admin Buenos Vientos/admin-buenos-vientos/src/components/starwind/sidebar/SidebarProvider.astro", void 0);
//#endregion
//#region src/components/starwind/sidebar/SidebarRail.astro
createAstro("https://astro.build");
var $$SidebarRail = createComponent(($$result, $$props, $$slots) => {
	const Astro = $$result.createAstro($$props, $$slots);
	Astro.self = $$SidebarRail;
	const { class: className, ...rest } = Astro.props;
	return renderTemplate`${maybeRenderHead($$result)}<button type="button"${addAttribute(sidebarRail({ class: className }), "class")} data-sidebar="rail" aria-label="Toggle Sidebar" tabindex="-1"${spreadAttributes(rest)} data-slot="sidebar-rail"></button>${renderScript($$result, "/Users/ignaciomallaviabarrena/Documents/programacion/Admin Buenos Vientos/admin-buenos-vientos/src/components/starwind/sidebar/SidebarRail.astro?astro&type=script&index=0&lang.ts")}`;
}, "/Users/ignaciomallaviabarrena/Documents/programacion/Admin Buenos Vientos/admin-buenos-vientos/src/components/starwind/sidebar/SidebarRail.astro", void 0);
//#endregion
//#region src/components/starwind/sidebar/SidebarSeparator.astro
createAstro("https://astro.build");
var $$SidebarSeparator = createComponent(($$result, $$props, $$slots) => {
	const Astro = $$result.createAstro($$props, $$slots);
	Astro.self = $$SidebarSeparator;
	const { orientation = "horizontal", class: className, ...rest } = Astro.props;
	return renderTemplate`${renderComponent($$result, "Separator", $$Separator, {
		"orientation": orientation,
		"class": sidebarSeparator({ class: className }),
		"data-sidebar": "separator",
		...rest,
		"data-slot": "sidebar-separator"
	})}`;
}, "/Users/ignaciomallaviabarrena/Documents/programacion/Admin Buenos Vientos/admin-buenos-vientos/src/components/starwind/sidebar/SidebarSeparator.astro", void 0);
//#endregion
//#region node_modules/.pnpm/@tabler+icons@3.46.0/node_modules/@tabler/icons/icons/outline/layout-sidebar.svg
var layout_sidebar_default = createSvgComponent({
	"meta": {
		"src": "/_astro/layout-sidebar.CoRghxov.svg",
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
		"class": "icon icon-tabler icons-tabler-outline icon-tabler-layout-sidebar"
	},
	"children": "\n  <path stroke=\"none\" d=\"M0 0h24v24H0z\" fill=\"none\" />\n  <path d=\"M4 6a2 2 0 0 1 2 -2h12a2 2 0 0 1 2 2v12a2 2 0 0 1 -2 2h-12a2 2 0 0 1 -2 -2l0 -12\" />\n  <path d=\"M9 4l0 16\" />\n",
	"styles": []
});
//#endregion
//#region src/components/starwind/sidebar/SidebarTrigger.astro
createAstro("https://astro.build");
var $$SidebarTrigger = createComponent(($$result, $$props, $$slots) => {
	const Astro = $$result.createAstro($$props, $$slots);
	Astro.self = $$SidebarTrigger;
	const { class: className, size = "icon-sm", variant = "ghost", ...rest } = Astro.props;
	return renderTemplate`${renderComponent($$result, "Button", $$Button, {
		"variant": variant,
		"size": size,
		"class": sidebarTrigger({ class: className }),
		"data-sidebar": "trigger",
		"aria-label": "Toggle Sidebar",
		...rest,
		"data-slot": "sidebar-trigger"
	}, { "default": ($$result) => renderTemplate`${renderSlot($$result, $$slots["icon"], renderTemplate`${renderComponent($$result, "PanelLeft", layout_sidebar_default, {})}`)}${maybeRenderHead($$result)}<span class="sr-only">Toggle Sidebar</span>` })}${renderScript($$result, "/Users/ignaciomallaviabarrena/Documents/programacion/Admin Buenos Vientos/admin-buenos-vientos/src/components/starwind/sidebar/SidebarTrigger.astro?astro&type=script&index=0&lang.ts")}`;
}, "/Users/ignaciomallaviabarrena/Documents/programacion/Admin Buenos Vientos/admin-buenos-vientos/src/components/starwind/sidebar/SidebarTrigger.astro", void 0);
//#endregion
//#region src/components/starwind/toast/toast-manager.ts
/**
* Get the toast manager instance from the window
*/
function getManager() {
	if (typeof window === "undefined") return null;
	return window.__starwind__.toast;
}
/**
* Normalize a string or options object to ToastOptions
*/
function normalizeOption(value, data) {
	const resolved = typeof value === "function" ? value(data) : value;
	if (typeof resolved === "string") return { title: resolved };
	return resolved;
}
/**
* Create a toast notification
*/
function createToast(messageOrOptions, extraOptions) {
	let options;
	if (typeof messageOrOptions === "string") options = {
		title: messageOrOptions,
		...extraOptions
	};
	else options = messageOrOptions;
	const manager = getManager();
	if (manager) return manager.add(options);
	console.warn("Toast: No Toaster found. Add <Toaster /> to your layout.");
	return "";
}
/**
* Create a toast with a specific variant
*/
function createVariantToast(variant, message, options) {
	return createToast({
		...options,
		title: message,
		variant
	});
}
/**
* Main toast function with variant methods attached
*/
var toast = createToast;
toast.success = (message, options) => createVariantToast("success", message, options);
toast.error = (message, options) => createVariantToast("error", message, options);
toast.warning = (message, options) => createVariantToast("warning", message, options);
toast.info = (message, options) => createVariantToast("info", message, options);
toast.loading = (message, options) => createVariantToast("loading", message, {
	...options,
	duration: 0
});
toast.promise = async (promise, options) => {
	const id = createToast({
		...normalizeOption(options.loading),
		variant: "loading",
		duration: 0
	});
	try {
		const data = await promise;
		const successOpts = normalizeOption(options.success, data);
		toast.update(id, {
			...successOpts,
			variant: "success"
		});
		return data;
	} catch (error) {
		const errorOpts = normalizeOption(options.error, error);
		toast.update(id, {
			...errorOpts,
			variant: "error"
		});
		throw error;
	}
};
toast.update = (id, options) => {
	const manager = getManager();
	if (manager) manager.update(id, options);
	else console.warn("Toast: No Toaster found. Add <Toaster /> to your layout.");
};
toast.dismiss = (id) => {
	const manager = getManager();
	if (!manager) return;
	if (id) manager.close(id);
	else manager.closeAll();
};
//#endregion
//#region src/components/starwind/toast/variants.ts
var toastDescription = tv({ base: "starwind-toast-description text-muted-foreground text-sm" });
var toastViewport = tv({ base: [
	"starwind-toast-viewport fixed z-50 flex w-80 outline-none",
	"data-[position=bottom-center]:bottom-4 data-[position=bottom-center]:left-1/2 data-[position=bottom-center]:-translate-x-1/2",
	"data-[position=bottom-left]:bottom-4 data-[position=bottom-left]:left-4",
	"data-[position=bottom-right]:right-4 data-[position=bottom-right]:bottom-4",
	"data-[position=top-center]:top-4 data-[position=top-center]:left-1/2 data-[position=top-center]:-translate-x-1/2",
	"data-[position=top-left]:top-4 data-[position=top-left]:left-4",
	"data-[position=top-right]:top-4 data-[position=top-right]:right-4"
] });
var toastItem = tv({
	base: "starwind-toast bg-popover text-popover-foreground pointer-events-auto absolute inset-x-0 bottom-0 flex w-full origin-bottom flex-col gap-1 overflow-hidden rounded-lg border bg-clip-padding p-4 pr-10 shadow-lg transition-[transform,opacity] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] data-limited:pointer-events-none data-limited:opacity-0",
	variants: { variant: {
		default: "border-border",
		success: "border-success/80",
		error: "border-error/80",
		warning: "border-warning/80",
		info: "border-info/80"
	} },
	defaultVariants: { variant: "default" }
});
var toastTitle = tv({
	base: "starwind-toast-title flex items-center gap-1 text-sm font-semibold [&_svg]:size-4",
	variants: { variant: {
		default: "",
		success: "[&_svg]:text-success",
		error: "[&_svg]:text-error",
		warning: "[&_svg]:text-warning",
		info: "[&_svg]:text-info",
		loading: "[&_svg]:text-muted-foreground"
	} },
	defaultVariants: { variant: "default" }
});
//#endregion
//#region src/components/starwind/toast/ToastDescription.astro
createAstro("https://astro.build");
var $$ToastDescription = createComponent(($$result, $$props, $$slots) => {
	const Astro = $$result.createAstro($$props, $$slots);
	Astro.self = $$ToastDescription;
	const { class: className, ...rest } = Astro.props;
	return renderTemplate`${maybeRenderHead($$result)}<div${addAttribute(toastDescription({ class: className }), "class")} data-toast-description${spreadAttributes(rest)} data-slot="toast-description">${renderSlot($$result, $$slots["default"])}</div>`;
}, "/Users/ignaciomallaviabarrena/Documents/programacion/Admin Buenos Vientos/admin-buenos-vientos/src/components/starwind/toast/ToastDescription.astro", void 0);
//#endregion
//#region src/components/starwind/toast/ToastItem.astro
createAstro("https://astro.build");
var $$ToastItem = createComponent(($$result, $$props, $$slots) => {
	const Astro = $$result.createAstro($$props, $$slots);
	Astro.self = $$ToastItem;
	const { class: className, variant = "default", ...rest } = Astro.props;
	return renderTemplate`${maybeRenderHead($$result)}<div${addAttribute(toastItem({
		variant,
		class: className
	}), "class")}${addAttribute(variant, "data-variant")} data-state="open" role="dialog" aria-modal="false"${spreadAttributes(rest)} data-slot="toast"><div class="starwind-toast-content grid gap-1 transition-opacity duration-200 data-behind:opacity-0 data-expanded:opacity-100" data-slot="toast-content">${renderSlot($$result, $$slots["default"])}</div><button type="button" class="starwind-toast-close text-muted-foreground hover:text-foreground absolute top-2 right-2 rounded-md p-1 opacity-70 transition-opacity hover:opacity-100 focus-visible:ring-2 focus-visible:outline-none" data-slot="toast-close" aria-label="Close notification">${renderComponent($$result, "X", x_default, { "class": "size-4" })}</button></div>`;
}, "/Users/ignaciomallaviabarrena/Documents/programacion/Admin Buenos Vientos/admin-buenos-vientos/src/components/starwind/toast/ToastItem.astro", void 0);
//#endregion
//#region node_modules/.pnpm/@tabler+icons@3.46.0/node_modules/@tabler/icons/icons/outline/alert-triangle.svg
var alert_triangle_default = createSvgComponent({
	"meta": {
		"src": "/_astro/alert-triangle.DL2fniGH.svg",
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
		"class": "icon icon-tabler icons-tabler-outline icon-tabler-alert-triangle"
	},
	"children": "\n  <path stroke=\"none\" d=\"M0 0h24v24H0z\" fill=\"none\" />\n  <path d=\"M12 9v4\" />\n  <path d=\"M10.363 3.591l-8.106 13.534a1.914 1.914 0 0 0 1.636 2.871h16.214a1.914 1.914 0 0 0 1.636 -2.87l-8.106 -13.536a1.914 1.914 0 0 0 -3.274 0\" />\n  <path d=\"M12 16h.01\" />\n",
	"styles": []
});
//#endregion
//#region node_modules/.pnpm/@tabler+icons@3.46.0/node_modules/@tabler/icons/icons/outline/circle-check.svg
var circle_check_default = createSvgComponent({
	"meta": {
		"src": "/_astro/circle-check.DSN_0Rao.svg",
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
		"class": "icon icon-tabler icons-tabler-outline icon-tabler-circle-check"
	},
	"children": "\n  <path stroke=\"none\" d=\"M0 0h24v24H0z\" fill=\"none\" />\n  <path d=\"M3 12a9 9 0 1 0 18 0a9 9 0 1 0 -18 0\" />\n  <path d=\"M9 12l2 2l4 -4\" />\n",
	"styles": []
});
//#endregion
//#region node_modules/.pnpm/@tabler+icons@3.46.0/node_modules/@tabler/icons/icons/outline/circle-x.svg
var circle_x_default = createSvgComponent({
	"meta": {
		"src": "/_astro/circle-x.CK4U9E1a.svg",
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
		"class": "icon icon-tabler icons-tabler-outline icon-tabler-circle-x"
	},
	"children": "\n  <path stroke=\"none\" d=\"M0 0h24v24H0z\" fill=\"none\" />\n  <path d=\"M3 12a9 9 0 1 0 18 0a9 9 0 1 0 -18 0\" />\n  <path d=\"M10 10l4 4m0 -4l-4 4\" />\n",
	"styles": []
});
//#endregion
//#region node_modules/.pnpm/@tabler+icons@3.46.0/node_modules/@tabler/icons/icons/outline/info-circle.svg
var info_circle_default = createSvgComponent({
	"meta": {
		"src": "/_astro/info-circle.BjqQZGQA.svg",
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
		"class": "icon icon-tabler icons-tabler-outline icon-tabler-info-circle"
	},
	"children": "\n  <path stroke=\"none\" d=\"M0 0h24v24H0z\" fill=\"none\" />\n  <path d=\"M3 12a9 9 0 1 0 18 0a9 9 0 0 0 -18 0\" />\n  <path d=\"M12 9h.01\" />\n  <path d=\"M11 12h1v4h1\" />\n",
	"styles": []
});
//#endregion
//#region node_modules/.pnpm/@tabler+icons@3.46.0/node_modules/@tabler/icons/icons/outline/loader-2.svg
var loader_2_default = createSvgComponent({
	"meta": {
		"src": "/_astro/loader-2.BdMRFbTK.svg",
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
		"class": "icon icon-tabler icons-tabler-outline icon-tabler-loader-2"
	},
	"children": "\n  <path stroke=\"none\" d=\"M0 0h24v24H0z\" fill=\"none\" />\n  <path d=\"M12 3a9 9 0 1 0 9 9\" />\n",
	"styles": []
});
//#endregion
//#region src/components/starwind/toast/ToastTitle.astro
createAstro("https://astro.build");
var $$ToastTitle = createComponent(($$result, $$props, $$slots) => {
	const Astro = $$result.createAstro($$props, $$slots);
	Astro.self = $$ToastTitle;
	const { class: className, variant = "default", ...rest } = Astro.props;
	const Icon = {
		default: null,
		success: circle_check_default,
		error: circle_x_default,
		warning: alert_triangle_default,
		info: info_circle_default,
		loading: loader_2_default
	}[variant];
	return renderTemplate`${maybeRenderHead($$result)}<div${addAttribute(toastTitle({
		variant,
		class: className
	}), "class")} data-slot="toast-title" data-toast-title${spreadAttributes(rest)}>${renderSlot($$result, $$slots["icon"], renderTemplate`${Icon && (variant === "loading" ? renderTemplate`${renderComponent($$result, "Icon", Icon, { "class": "animate-spin" })}` : renderTemplate`${renderComponent($$result, "Icon", Icon, {})}`)}`)}<span data-toast-title-text>${renderSlot($$result, $$slots["default"])}</span></div>`;
}, "/Users/ignaciomallaviabarrena/Documents/programacion/Admin Buenos Vientos/admin-buenos-vientos/src/components/starwind/toast/ToastTitle.astro", void 0);
//#endregion
//#region src/components/starwind/toast/ToastTemplate.astro
createAstro("https://astro.build");
var $$ToastTemplate = createComponent(($$result, $$props, $$slots) => {
	const Astro = $$result.createAstro($$props, $$slots);
	Astro.self = $$ToastTemplate;
	const { variant } = Astro.props;
	const itemVariant = variant === "loading" ? "default" : variant;
	return renderTemplate`<template${addAttribute(variant, "data-toast-template")}>${templateEnter($$result)}${renderSlot($$result, $$slots["default"], renderTemplate`${renderComponent($$result, "ToastItem", $$ToastItem, { "variant": itemVariant }, { "default": ($$result) => renderTemplate`${renderComponent($$result, "ToastTitle", $$ToastTitle, { "variant": variant }, { "default": ($$result) => renderTemplate`Title` })}${renderComponent($$result, "ToastDescription", $$ToastDescription, {}, { "default": ($$result) => renderTemplate`Description` })}` })}`)}${templateExit($$result)}</template>`;
}, "/Users/ignaciomallaviabarrena/Documents/programacion/Admin Buenos Vientos/admin-buenos-vientos/src/components/starwind/toast/ToastTemplate.astro", void 0);
//#endregion
//#region src/components/starwind/toast/Toaster.astro
createAstro("https://astro.build");
var $$Toaster = createComponent(($$result, $$props, $$slots) => {
	const Astro = $$result.createAstro($$props, $$slots);
	Astro.self = $$Toaster;
	const { class: className, position = "bottom-right", gap = "0.5rem", peek = "1rem", limit = 3, duration = 5e3, ...rest } = Astro.props;
	return renderTemplate`${maybeRenderHead($$result)}<div${addAttribute(toastViewport({ class: className }), "class")}${addAttribute(position, "data-position")}${addAttribute(limit, "data-limit")}${addAttribute(duration, "data-duration")} role="region" aria-live="polite" aria-atomic="false" aria-relevant="additions text" aria-label="Notifications"${addAttribute(-1, "tabindex")}${addAttribute(`--gap: ${gap}; --peek: ${peek};`, "style")}${spreadAttributes(rest)} data-slot="toast-viewport"><!-- Hidden templates for each variant - JS will clone these -->${renderSlot($$result, $$slots["default"], renderTemplate`${renderComponent($$result, "ToastTemplate", $$ToastTemplate, { "variant": "default" })}${renderComponent($$result, "ToastTemplate", $$ToastTemplate, { "variant": "success" })}${renderComponent($$result, "ToastTemplate", $$ToastTemplate, { "variant": "error" })}${renderComponent($$result, "ToastTemplate", $$ToastTemplate, { "variant": "warning" })}${renderComponent($$result, "ToastTemplate", $$ToastTemplate, { "variant": "info" })}${renderComponent($$result, "ToastTemplate", $$ToastTemplate, { "variant": "loading" })}`)}</div>${renderScript($$result, "/Users/ignaciomallaviabarrena/Documents/programacion/Admin Buenos Vientos/admin-buenos-vientos/src/components/starwind/toast/Toaster.astro?astro&type=script&index=0&lang.ts")}`;
}, "/Users/ignaciomallaviabarrena/Documents/programacion/Admin Buenos Vientos/admin-buenos-vientos/src/components/starwind/toast/Toaster.astro", void 0);
//#endregion
//#region src/layouts/AdminLayout.astro
createAstro("https://astro.build");
var $$AdminLayout = createComponent(($$result, $$props, $$slots) => {
	const Astro = $$result.createAstro($$props, $$slots);
	Astro.self = $$AdminLayout;
	const { title, pantalla } = Astro.props;
	const perfil = Astro.locals.perfil;
	const path = Astro.url.pathname;
	const nav = [
		{
			title: "Pedidos",
			href: "/pedidos",
			icon: shopping_cart_default,
			pantalla: "pedidos"
		},
		{
			title: "Clientes",
			href: "/clientes",
			icon: users_default,
			pantalla: "clientes"
		},
		{
			title: "Productos",
			href: "/productos",
			icon: package_default,
			pantalla: "productos"
		},
		{
			title: "Producción",
			href: "/produccion",
			icon: building_factory_2_default,
			pantalla: "produccion"
		}
	].filter((item) => {
		if (item.pantalla === "produccion") return puedeAcceder(perfil, "produccion") || puedeAcceder(perfil, "pedidos");
		return puedeAcceder(perfil, item.pantalla);
	});
	const initials = perfil?.nombre?.split(/\s+/).slice(0, 2).map((p) => p[0]?.toUpperCase() ?? "").join("") || "?";
	return renderTemplate`${renderComponent($$result, "Layout", $$Layout, { "title": title }, { "default": ($$result) => renderTemplate`${renderComponent($$result, "SidebarProvider", $$SidebarProvider, {}, { "default": ($$result) => renderTemplate`${renderComponent($$result, "Sidebar", $$Sidebar, { "collapsible": "icon" }, { "default": ($$result) => renderTemplate`${renderComponent($$result, "SidebarHeader", $$SidebarHeader, {}, { "default": ($$result) => renderTemplate`${renderComponent($$result, "SidebarMenu", $$SidebarMenu, {}, { "default": ($$result) => renderTemplate`${renderComponent($$result, "SidebarMenuItem", $$SidebarMenuItem, {}, { "default": ($$result) => renderTemplate`${renderComponent($$result, "SidebarMenuButton", $$SidebarMenuButton, {
		"size": "lg",
		"href": "/pedidos"
	}, { "default": ($$result) => renderTemplate`${maybeRenderHead($$result)}<div class="bg-sidebar-primary text-sidebar-primary-foreground flex aspect-square size-10 items-center justify-center rounded-lg"><span class="text-sm font-bold">BV</span></div><div class="grid flex-1 text-left text-sm leading-tight"><span class="truncate font-semibold">Buenos Vientos</span><span class="text-muted-foreground truncate text-xs">Admin interno</span></div>` })}` })}` })}` })}${renderComponent($$result, "SidebarContent", $$SidebarContent, {}, { "default": ($$result) => renderTemplate`${renderComponent($$result, "SidebarGroup", $$SidebarGroup, {}, { "default": ($$result) => renderTemplate`${renderComponent($$result, "SidebarGroupLabel", $$SidebarGroupLabel, {}, { "default": ($$result) => renderTemplate`Operación` })}${renderComponent($$result, "SidebarGroupContent", $$SidebarGroupContent, {}, { "default": ($$result) => renderTemplate`${renderComponent($$result, "SidebarMenu", $$SidebarMenu, {}, { "default": ($$result) => renderTemplate`${nav.map((item) => renderTemplate`${renderComponent($$result, "SidebarMenuItem", $$SidebarMenuItem, {}, { "default": ($$result) => renderTemplate`${renderComponent($$result, "SidebarMenuButton", $$SidebarMenuButton, {
		"href": item.href,
		"isActive": path === item.href || path.startsWith(`${item.href}/`),
		"tooltip": item.title
	}, { "default": ($$result) => renderTemplate`${renderComponent($$result, "item.icon", item.icon, {})}<span>${item.title}</span>` })}` })}`)}` })}` })}` })}` })}${renderComponent($$result, "SidebarFooter", $$SidebarFooter, {}, { "default": ($$result) => renderTemplate`${renderComponent($$result, "SidebarMenu", $$SidebarMenu, {}, { "default": ($$result) => renderTemplate`${renderComponent($$result, "SidebarMenuItem", $$SidebarMenuItem, {}, { "default": ($$result) => renderTemplate`<div class="flex items-center gap-2 px-2 py-1.5">${renderComponent($$result, "Avatar", $$Avatar, { "size": "sm" }, { "default": ($$result) => renderTemplate`${renderComponent($$result, "AvatarFallback", $$AvatarFallback, {}, { "default": ($$result) => renderTemplate`${initials}` })}` })}<div class="grid flex-1 text-left text-sm leading-tight group-data-[collapsible=icon]:hidden"><span class="truncate font-medium">${perfil?.nombre ?? "Usuario"}</span><span class="text-muted-foreground truncate text-xs">${perfil?.rol?.nombre ?? "sin rol"}</span></div></div>` })}${renderComponent($$result, "SidebarMenuItem", $$SidebarMenuItem, {}, { "default": ($$result) => renderTemplate`<form method="post" action="/api/auth/signout">${renderComponent($$result, "SidebarMenuButton", $$SidebarMenuButton, {
		"type": "submit",
		"tooltip": "Salir"
	}, { "default": ($$result) => renderTemplate`${renderComponent($$result, "LogoutIcon", logout_default, {})}<span>Salir</span>` })}</form>` })}` })}` })}${renderComponent($$result, "SidebarRail", $$SidebarRail, {})}` })}${renderComponent($$result, "SidebarInset", $$SidebarInset, {}, { "default": ($$result) => renderTemplate`<header class="flex h-14 shrink-0 items-center gap-2 border-b px-4">${renderComponent($$result, "SidebarTrigger", $$SidebarTrigger, {})}${renderComponent($$result, "Separator", $$Separator, {
		"orientation": "vertical",
		"class": "mr-2 h-4"
	})}<div class="flex flex-1 items-center justify-between gap-2"><h1 class="text-base font-semibold tracking-tight">${title}</h1>${pantalla && renderTemplate`<span class="text-muted-foreground text-xs capitalize">${perfil?.permisos[pantalla] ?? "sin_acceso"}</span>`}</div></header><main class="flex flex-1 flex-col gap-4 p-4 md:p-6">${renderSlot($$result, $$slots["default"])}</main>` })}` })}${renderComponent($$result, "Toaster", $$Toaster, {})}` })}`;
}, "/Users/ignaciomallaviabarrena/Documents/programacion/Admin Buenos Vientos/admin-buenos-vientos/src/layouts/AdminLayout.astro", void 0);
//#endregion
export { $$DialogFooter as a, $$DialogClose as c, renderScript as d, $$DialogHeader as i, $$Dialog as l, $$DialogTrigger as n, $$DialogDescription as o, $$DialogTitle as r, $$DialogContent as s, $$AdminLayout as t, createSvgComponent as u };
