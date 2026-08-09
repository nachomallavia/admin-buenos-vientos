import { r as __exportAll } from "./rolldown-runtime_BMI-E3GI.mjs";
import { t as createSupabaseServerClient } from "./server_so6g2NWX.mjs";
//#region src/pages/api/auth/signin.ts
var signin_exports = /* @__PURE__ */ __exportAll({ POST: () => POST });
var POST = async ({ request, cookies, redirect }) => {
	const formData = await request.formData();
	const email = formData.get("email")?.toString()?.trim();
	const password = formData.get("password")?.toString();
	const redirectTo = formData.get("redirect")?.toString() || "/pedidos";
	if (!email || !password) return redirect("/login?error=missing");
	const { error } = await createSupabaseServerClient(request, cookies).auth.signInWithPassword({
		email,
		password
	});
	if (error) {
		console.error("[auth.signin]", error.message);
		return redirect("/login?error=invalid");
	}
	return redirect(redirectTo.startsWith("/") ? redirectTo : "/pedidos");
};
//#endregion
//#region \0virtual:astro:page:src/pages/api/auth/signin@_@ts
var page = () => signin_exports;
//#endregion
export { page };
