export type NivelPermiso = "sin_acceso" | "simplificado" | "completo";

export type Pantalla =
	| "pedidos"
	| "clientes"
	| "productos"
	| "reportes"
	| "usuarios"
	| "produccion";

export type PerfilUsuario = {
	id: string;
	nombre: string;
	email: string;
	activo: boolean;
	rol: {
		id: string;
		nombre: string;
	} | null;
	permisos: Partial<Record<Pantalla, NivelPermiso>>;
};
