export const ESTADOS_PEDIDO = [
	"pendiente",
	"en_cola_de_produccion",
	"en_preparacion",
	"listo",
	"retirado",
	"entregado",
	"cancelado",
] as const;

export type EstadoPedido = (typeof ESTADOS_PEDIDO)[number];

export const TIPOS_VENTA = ["minorista", "mayorista"] as const;
export type TipoVenta = (typeof TIPOS_VENTA)[number];

export const MODALIDADES_ENTREGA = [
	"delivery_neuquen",
	"delivery_cipolletti",
	"correo",
	"retiro",
] as const;

export type ModalidadEntrega = (typeof MODALIDADES_ENTREGA)[number];

export const ESTADOS_PAGO = ["sin_pago", "pago_parcial", "pago_total"] as const;

export const ESTADOS_TERMINALES = ["entregado", "retirado", "cancelado"] as const;
export type EstadoTerminal = (typeof ESTADOS_TERMINALES)[number];

export const TIPOS_CONTINGENCIA = [
	"falta_insumo",
	"problema_fabricacion",
	"falta_stock_interno",
	"falta_stock_externo",
	"demora_envio",
	"demora_retiro",
] as const;
export type TipoContingencia = (typeof TIPOS_CONTINGENCIA)[number];

export const ESTADOS_CONTINGENCIA = ["abierta", "en_gestion", "resuelta"] as const;
export type EstadoContingencia = (typeof ESTADOS_CONTINGENCIA)[number];

export function esEditable(estado: string) {
	return !ESTADOS_TERMINALES.includes(estado as EstadoTerminal);
}

export function labelEstado(estado: string) {
	return estado.replaceAll("_", " ");
}

export function estadoBadgeVariant(estado: string) {
	switch (estado) {
		case "entregado":
		case "retirado":
			return "success" as const;
		case "cancelado":
			return "error" as const;
		case "listo":
			return "default" as const;
		case "en_preparacion":
		case "en_cola_de_produccion":
			return "warning" as const;
		default:
			return "secondary" as const;
	}
}

/** Map pedido tipo_venta → precios.tipo_venta */
export function tipoVentaToPrecio(tipo: TipoVenta): "publico" | "mayorista" {
	return tipo === "minorista" ? "publico" : "mayorista";
}
