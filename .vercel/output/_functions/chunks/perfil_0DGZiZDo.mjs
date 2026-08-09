//#region src/lib/auth/perfil.ts
async function loadPerfilUsuario(supabase, user) {
	const { data: usuario, error } = await supabase.from("usuarios").select(`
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
		`).eq("id", user.id).maybeSingle();
	if (error || !usuario) {
		console.error("[auth.loadPerfilUsuario]", error?.message ?? "usuario no encontrado");
		return null;
	}
	if (!usuario.activo) return null;
	const rolRaw = Array.isArray(usuario.roles) ? usuario.roles[0] : usuario.roles;
	const permisosRows = rolRaw?.rol_permisos ?? [];
	const permisos = {};
	for (const row of permisosRows) permisos[row.pantalla] = row.nivel;
	return {
		id: usuario.id,
		nombre: usuario.nombre,
		email: usuario.email,
		activo: usuario.activo,
		rol: rolRaw ? {
			id: rolRaw.id,
			nombre: rolRaw.nombre
		} : null,
		permisos
	};
}
function puedeAcceder(perfil, pantalla) {
	if (!perfil) return false;
	const nivel = perfil.permisos[pantalla];
	return nivel === "simplificado" || nivel === "completo";
}
function tienePermisoCompleto(perfil, pantalla) {
	return perfil?.permisos[pantalla] === "completo";
}
//#endregion
export { puedeAcceder as n, tienePermisoCompleto as r, loadPerfilUsuario as t };
