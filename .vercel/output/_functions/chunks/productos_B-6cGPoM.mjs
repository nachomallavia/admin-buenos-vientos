//#region src/lib/domain/productos.ts
var CATEGORIAS = [
	"almendra",
	"nuez",
	"mix",
	"avellana",
	"pasas",
	"caju",
	"pistacho",
	"deshidratado"
];
var ORIGENES = [
	"produccion_propia",
	"comprado",
	"mixto"
];
var TIPOS_ENVASE = [
	"pote",
	"doypack",
	"bolsa",
	"granel",
	"caja"
];
function labelOrigen(origen) {
	return origen.replaceAll("_", " ");
}
//#endregion
export { labelOrigen as i, ORIGENES as n, TIPOS_ENVASE as r, CATEGORIAS as t };
