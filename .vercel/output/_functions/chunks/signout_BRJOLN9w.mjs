import { r as __exportAll } from "./rolldown-runtime_BMI-E3GI.mjs";
import { t as createSupabaseServerClient } from "./server_so6g2NWX.mjs";
//#region src/pages/api/auth/signout.ts
var signout_exports = /* @__PURE__ */ __exportAll({ POST: () => POST });
var POST = async ({ request, cookies, redirect }) => {
	await createSupabaseServerClient(request, cookies).auth.signOut();
	return redirect("/login");
};
//#endregion
//#region \0virtual:astro:page:src/pages/api/auth/signout@_@ts
var page = () => signout_exports;
//#endregion
export { page };
