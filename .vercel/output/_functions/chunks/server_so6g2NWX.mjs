import { createServerClient, parseCookieHeader } from "@supabase/ssr";
//#region src/lib/supabase/env.ts
function getSupabasePublicEnv() {
	return {
		url: "https://jfmcvupnjkirspjutaas.supabase.co",
		anonKey: "sb_publishable_yOMB3gR-6ezhJJDpRyA1Tg_xko06J4i"
	};
}
//#endregion
//#region src/lib/supabase/server.ts
/**
* Supabase SSR client bound to the current request cookies.
* Use from pages, middleware, and API routes — never in the browser.
*/
function createSupabaseServerClient(request, cookies) {
	const { url, anonKey } = getSupabasePublicEnv();
	return createServerClient(url, anonKey, { cookies: {
		getAll() {
			return parseCookieHeader(request.headers.get("Cookie") ?? "").map(({ name, value }) => ({
				name,
				value: value ?? ""
			}));
		},
		setAll(cookiesToSet) {
			for (const { name, value, options } of cookiesToSet) cookies.set(name, value, options);
		}
	} });
}
//#endregion
export { createSupabaseServerClient as t };
