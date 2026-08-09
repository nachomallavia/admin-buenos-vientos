import { A as defineMiddleware, g as sequence } from "./chunks/render_jjWgRGx0.mjs";
import { t as loadPerfilUsuario } from "./chunks/perfil_0DGZiZDo.mjs";
import { t as createSupabaseServerClient } from "./chunks/server_so6g2NWX.mjs";
//#region src/middleware.ts
var PUBLIC_PATHS = /* @__PURE__ */ new Set(["/login", "/api/auth/signin"]);
var onRequest$1 = defineMiddleware(async (context, next) => {
	const supabase = createSupabaseServerClient(context.request, context.cookies);
	const { data: { user } } = await supabase.auth.getUser();
	context.locals.user = user;
	context.locals.supabase = supabase;
	context.locals.perfil = user ? await loadPerfilUsuario(supabase, user) : null;
	const path = context.url.pathname;
	const isPublic = PUBLIC_PATHS.has(path) || path.startsWith("/_astro");
	if (!user && !isPublic) return context.redirect(`/login?redirect=${encodeURIComponent(path)}`);
	if (user && path === "/login") return context.redirect("/pedidos");
	if (user && !context.locals.perfil && !isPublic && path !== "/api/auth/signout") {
		if (path !== "/sin-acceso") return context.redirect("/sin-acceso");
	}
	return next();
});
//#endregion
//#region \0virtual:astro:middleware
var onRequest = sequence(onRequest$1);
//#endregion
export { onRequest };
