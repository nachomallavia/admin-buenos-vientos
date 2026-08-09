import { createBrowserClient } from "@supabase/ssr";
import { getSupabasePublicEnv } from "./env";

/** Browser client for Realtime / client-side reads. Prefer server client for mutations. */
export function createSupabaseBrowserClient() {
	const { url, anonKey } = getSupabasePublicEnv();
	return createBrowserClient(url, anonKey);
}
