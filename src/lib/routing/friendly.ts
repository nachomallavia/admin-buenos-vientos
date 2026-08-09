import type { SupabaseClient } from "@supabase/supabase-js";

const UUID_RE = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

export const FRIENDLY_RESERVED = new Set(["nuevo", "elegir"]);

export type FriendlyResource = "pedidos" | "clientes" | "productos";

export type ResolveResult =
	| { kind: "rewrite"; id: string }
	| { kind: "elegir"; slug: string }
	| { kind: "miss" }
	| { kind: "skip" };

export function isUuid(value: string): boolean {
	return UUID_RE.test(value);
}

export function slugify(value: string): string {
	return value
		.normalize("NFD")
		.replace(/[\u0300-\u036f]/g, "")
		.toLowerCase()
		.replace(/[^a-z0-9]+/g, "-")
		.replace(/^-+|-+$/g, "");
}

export function pedidoFriendlyPath(numero: number | string): string {
	return `/pedidos/${numero}`;
}

export function clienteFriendlyPath(razonSocial: string, id?: string): string {
	const slug = slugify(razonSocial);
	const base = `/clientes/${encodeURIComponent(slug)}`;
	return id ? `${base}?id=${encodeURIComponent(id)}` : base;
}

export function productoFriendlyPath(nombre: string, id?: string): string {
	const slug = slugify(nombre);
	const base = `/productos/${encodeURIComponent(slug)}`;
	return id ? `${base}?id=${encodeURIComponent(id)}` : base;
}

export async function resolvePedido(
	supabase: SupabaseClient,
	segment: string,
): Promise<ResolveResult> {
	const numero = Number.parseInt(segment, 10);
	if (!Number.isFinite(numero) || String(numero) !== segment) {
		return { kind: "miss" };
	}

	const { data, error } = await supabase
		.from("pedidos")
		.select("id")
		.eq("numero", numero)
		.maybeSingle();

	if (error || !data?.id) return { kind: "miss" };
	return { kind: "rewrite", id: data.id };
}

export async function resolveCliente(
	supabase: SupabaseClient,
	segment: string,
	idHint?: string | null,
): Promise<ResolveResult> {
	if (idHint && isUuid(idHint)) {
		return { kind: "rewrite", id: idHint };
	}

	const slug = slugify(decodeURIComponent(segment));
	if (!slug) return { kind: "miss" };

	const { data, error } = await supabase.from("clientes").select("id, razon_social");
	if (error || !data) return { kind: "miss" };

	const matches = data.filter((row) => slugify(row.razon_social ?? "") === slug);
	if (matches.length === 0) return { kind: "miss" };
	if (matches.length === 1) return { kind: "rewrite", id: matches[0]!.id };
	return { kind: "elegir", slug };
}

export async function resolveProducto(
	supabase: SupabaseClient,
	segment: string,
	idHint?: string | null,
): Promise<ResolveResult> {
	if (idHint && isUuid(idHint)) {
		return { kind: "rewrite", id: idHint };
	}

	const slug = slugify(decodeURIComponent(segment));
	if (!slug) return { kind: "miss" };

	const { data, error } = await supabase.from("productos").select("id, nombre");
	if (error || !data) return { kind: "miss" };

	const matches = data.filter((row) => slugify(row.nombre ?? "") === slug);
	if (matches.length === 0) return { kind: "miss" };
	if (matches.length === 1) return { kind: "rewrite", id: matches[0]!.id };
	return { kind: "elegir", slug };
}

export async function resolveFriendlyPath(
	supabase: SupabaseClient,
	pathname: string,
	searchParams: URLSearchParams,
): Promise<ResolveResult> {
	const match = pathname.match(/^\/(pedidos|clientes|productos)\/([^/]+)$/);
	if (!match) return { kind: "skip" };

	const resource = match[1] as FriendlyResource;
	const segment = match[2]!;

	if (FRIENDLY_RESERVED.has(segment) || isUuid(segment)) {
		return { kind: "skip" };
	}

	const idHint = searchParams.get("id");

	if (resource === "pedidos") return resolvePedido(supabase, segment);
	if (resource === "clientes") return resolveCliente(supabase, segment, idHint);
	return resolveProducto(supabase, segment, idHint);
}

export function rewritePath(
	resource: FriendlyResource,
	id: string,
	search: string,
): string {
	return `/${resource}/${id}${search}`;
}

export function elegirPath(resource: "clientes" | "productos", slug: string): string {
	return `/${resource}/elegir?q=${encodeURIComponent(slug)}`;
}

/** Merge extra query params onto a path that may already include `?…`. */
export function withSearch(
	path: string,
	params: Record<string, string | undefined | null>,
	hash?: string,
): string {
	const url = new URL(path, "http://local");
	for (const [key, value] of Object.entries(params)) {
		if (value != null && value !== "") url.searchParams.set(key, value);
	}
	return url.pathname + url.search + (hash ? `#${hash}` : "");
}
