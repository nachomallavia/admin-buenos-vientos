import type { SupabaseClient, User } from "@supabase/supabase-js";
import type { NivelPermiso, Pantalla, PerfilUsuario } from "./types";

export async function loadPerfilUsuario(
	supabase: SupabaseClient,
	user: User,
): Promise<PerfilUsuario | null> {
	const { data: usuario, error } = await supabase
		.from("usuarios")
		.select(
			`
			id,
			nombre,
			email,
			activo,
			roles (
				id,
				nombre,
				rol_permisos (
					pantalla,
					nivel
				)
			)
		`,
		)
		.eq("id", user.id)
		.maybeSingle();

	if (error || !usuario) {
		console.error("[auth.loadPerfilUsuario]", error?.message ?? "usuario no encontrado");
		return null;
	}

	if (!usuario.activo) {
		return null;
	}

	const rolRaw = Array.isArray(usuario.roles) ? usuario.roles[0] : usuario.roles;
	const permisosRows = rolRaw?.rol_permisos ?? [];
	const permisos: Partial<Record<Pantalla, NivelPermiso>> = {};

	for (const row of permisosRows as { pantalla: Pantalla; nivel: NivelPermiso }[]) {
		permisos[row.pantalla] = row.nivel;
	}

	return {
		id: usuario.id,
		nombre: usuario.nombre,
		email: usuario.email,
		activo: usuario.activo,
		rol: rolRaw ? { id: rolRaw.id, nombre: rolRaw.nombre } : null,
		permisos,
	};
}

export function puedeAcceder(perfil: PerfilUsuario | null, pantalla: Pantalla): boolean {
	if (!perfil) return false;
	const nivel = perfil.permisos[pantalla];
	return nivel === "simplificado" || nivel === "completo";
}

export function tienePermisoCompleto(
	perfil: PerfilUsuario | null,
	pantalla: Pantalla,
): boolean {
	return perfil?.permisos[pantalla] === "completo";
}
