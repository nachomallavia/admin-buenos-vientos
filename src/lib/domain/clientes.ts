export const CONDICIONES_IVA = [
	"responsable_inscripto",
	"monotributista",
	"exento",
	"consumidor_final",
] as const;

export const TIPOS_CLIENTE = ["minorista", "mayorista", "mixto"] as const;

export const CATEGORIAS_CLIENTE = ["particular", "dietetica", "supermercado", "distribuidor"] as const;

export const CONDICIONES_PAGO = ["contado", "cuenta_corriente"] as const;

export function labelEnum(value: string) {
	return value.replaceAll("_", " ");
}
