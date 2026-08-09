//#region src/lib/domain/pedidos.ts
var ESTADOS_PEDIDO = [
	"pendiente",
	"en_cola_de_produccion",
	"en_preparacion",
	"listo",
	"retirado",
	"entregado",
	"cancelado"
];
var TIPOS_VENTA = ["minorista", "mayorista"];
var MODALIDADES_ENTREGA = [
	"delivery_neuquen",
	"delivery_cipolletti",
	"correo",
	"retiro"
];
var ESTADOS_TERMINALES = [
	"entregado",
	"retirado",
	"cancelado"
];
var TIPOS_CONTINGENCIA = [
	"falta_insumo",
	"problema_fabricacion",
	"falta_stock_interno",
	"falta_stock_externo",
	"demora_envio",
	"demora_retiro"
];
var ESTADOS_CONTINGENCIA = [
	"abierta",
	"en_gestion",
	"resuelta"
];
function esEditable(estado) {
	return !ESTADOS_TERMINALES.includes(estado);
}
function labelEstado(estado) {
	return estado.replaceAll("_", " ");
}
function estadoBadgeVariant(estado) {
	switch (estado) {
		case "entregado":
		case "retirado": return "success";
		case "cancelado": return "error";
		case "listo": return "default";
		case "en_preparacion":
		case "en_cola_de_produccion": return "warning";
		default: return "secondary";
	}
}
/** Map pedido tipo_venta → precios.tipo_venta */
function tipoVentaToPrecio(tipo) {
	return tipo === "minorista" ? "publico" : "mayorista";
}
//#endregion
export { TIPOS_VENTA as a, labelEstado as c, TIPOS_CONTINGENCIA as i, tipoVentaToPrecio as l, ESTADOS_PEDIDO as n, esEditable as o, MODALIDADES_ENTREGA as r, estadoBadgeVariant as s, ESTADOS_CONTINGENCIA as t };
