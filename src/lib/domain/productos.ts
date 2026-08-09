export const CATEGORIAS = [
	"almendra",
	"nuez",
	"mix",
	"avellana",
	"pasas",
	"caju",
	"pistacho",
	"deshidratado",
] as const;

export const ORIGENES = ["produccion_propia", "comprado", "mixto"] as const;

export const TIPOS_ENVASE = ["pote", "doypack", "bolsa", "granel", "caja"] as const;

export function labelOrigen(origen: string) {
	return origen.replaceAll("_", " ");
}
