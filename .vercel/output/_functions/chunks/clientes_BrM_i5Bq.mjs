//#region src/lib/domain/clientes.ts
var CONDICIONES_IVA = [
	"responsable_inscripto",
	"monotributista",
	"exento",
	"consumidor_final"
];
var TIPOS_CLIENTE = [
	"minorista",
	"mayorista",
	"mixto"
];
var CATEGORIAS_CLIENTE = [
	"particular",
	"dietetica",
	"supermercado",
	"distribuidor"
];
var CONDICIONES_PAGO = ["contado", "cuenta_corriente"];
function labelEnum(value) {
	return value.replaceAll("_", " ");
}
//#endregion
export { labelEnum as a, TIPOS_CLIENTE as i, CONDICIONES_IVA as n, CONDICIONES_PAGO as r, CATEGORIAS_CLIENTE as t };
