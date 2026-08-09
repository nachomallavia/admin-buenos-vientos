export function escapeHtml(value: string) {
	return value
		.replaceAll("&", "&amp;")
		.replaceAll("<", "&lt;")
		.replaceAll(">", "&gt;")
		.replaceAll('"', "&quot;");
}

export function badgeClass(variant: string) {
	const map: Record<string, string> = {
		success: "bg-success text-success-foreground",
		error: "bg-error text-error-foreground",
		warning: "bg-warning text-warning-foreground",
		default: "bg-foreground text-background",
		secondary: "bg-secondary text-secondary-foreground",
		outline: "border border-border",
	};
	return `inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium ${map[variant] ?? map.secondary}`;
}

export function qs<T extends HTMLElement>(sel: string) {
	const el = document.querySelector(sel);
	if (!el) throw new Error(`Missing ${sel}`);
	return el as T;
}
