import { defineMiddleware } from "astro:middleware";
import { loadPerfilUsuario } from "@/lib/auth/perfil";
import {
	elegirPath,
	resolveFriendlyPath,
	rewritePath,
	type FriendlyResource,
} from "@/lib/routing/friendly";
import { createSupabaseServerClient } from "@/lib/supabase/server";

const PUBLIC_PATHS = new Set(["/login", "/api/auth/signin"]);

export const onRequest = defineMiddleware(async (context, next) => {
	const supabase = createSupabaseServerClient(context.request, context.cookies);
	const {
		data: { user },
	} = await supabase.auth.getUser();

	context.locals.user = user;
	context.locals.supabase = supabase;
	context.locals.perfil = user ? await loadPerfilUsuario(supabase, user) : null;

	const path = context.url.pathname;
	const isPublic = PUBLIC_PATHS.has(path) || path.startsWith("/_astro");

	if (!user && !isPublic) {
		return context.redirect(`/login?redirect=${encodeURIComponent(path)}`);
	}

	if (user && path === "/login") {
		return context.redirect("/pedidos");
	}

	// Auth without usuarios row: allow login page / signout only
	if (user && !context.locals.perfil && !isPublic && path !== "/api/auth/signout") {
		if (path !== "/sin-acceso") {
			return context.redirect("/sin-acceso");
		}
	}

	if (user && context.locals.perfil && !path.startsWith("/api/")) {
		const resolved = await resolveFriendlyPath(
			supabase,
			path,
			context.url.searchParams,
		);

		if (resolved.kind === "rewrite") {
			const resource = path.split("/")[1] as FriendlyResource;
			const search = context.url.search;
			return next(rewritePath(resource, resolved.id, search));
		}

		if (resolved.kind === "elegir") {
			const resource = path.split("/")[1] as "clientes" | "productos";
			return next(elegirPath(resource, resolved.slug));
		}

		if (resolved.kind === "miss") {
			const resource = path.split("/")[1];
			if (resource === "pedidos" || resource === "clientes" || resource === "productos") {
				return context.redirect(`/${resource}`);
			}
		}
	}

	return next();
});
