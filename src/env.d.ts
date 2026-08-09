/// <reference types="astro/client" />

declare namespace App {
	interface Locals {
		user: import("@supabase/supabase-js").User | null;
		supabase: import("@supabase/supabase-js").SupabaseClient;
		perfil: import("@/lib/auth/types").PerfilUsuario | null;
	}
}

interface ImportMetaEnv {
	readonly PUBLIC_SUPABASE_URL: string;
	readonly PUBLIC_SUPABASE_ANON_KEY: string;
	readonly N8N_ARCA_WEBHOOK_URL?: string;
}

interface ImportMeta {
	readonly env: ImportMetaEnv;
}

declare module "@tabler/icons/outline/*.svg" {
	const Component: import("astro/types").SvgComponent;
	export default Component;
}

declare module "@tabler/icons/filled/*.svg" {
	const Component: import("astro/types").SvgComponent;
	export default Component;
}
