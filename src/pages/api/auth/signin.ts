import type { APIRoute } from "astro";
import { createSupabaseServerClient } from "@/lib/supabase/server";

export const POST: APIRoute = async ({ request, cookies, redirect }) => {
	const formData = await request.formData();
	const email = formData.get("email")?.toString()?.trim();
	const password = formData.get("password")?.toString();
	const redirectTo = formData.get("redirect")?.toString() || "/pedidos";

	if (!email || !password) {
		return redirect("/login?error=missing");
	}

	const supabase = createSupabaseServerClient(request, cookies);
	const { error } = await supabase.auth.signInWithPassword({ email, password });

	if (error) {
		console.error("[auth.signin]", error.message);
		return redirect("/login?error=invalid");
	}

	const safeRedirect = redirectTo.startsWith("/") ? redirectTo : "/pedidos";
	return redirect(safeRedirect);
};
