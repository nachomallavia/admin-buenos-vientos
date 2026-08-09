import { i as TIPOS_CLIENTE, t as CATEGORIAS_CLIENTE } from "./clientes_BrM_i5Bq.mjs";
//#region src/lib/clientes/create.ts
function validateCreateClienteInput(input) {
	if (!input.razon_social?.trim()) return "missing";
	const tipoCliente = input.tipo_cliente?.trim() ?? "minorista";
	const categoria = input.categoria?.trim() ?? "particular";
	if (!TIPOS_CLIENTE.includes(tipoCliente)) return "tipo";
	if (!CATEGORIAS_CLIENTE.includes(categoria)) return "categoria";
	return null;
}
async function createCliente(supabase, input) {
	const validationError = validateCreateClienteInput(input);
	if (validationError) return {
		cliente: null,
		error: validationError
	};
	const razonSocial = input.razon_social.trim();
	const tipoCliente = input.tipo_cliente?.trim() ?? "minorista";
	const categoria = input.categoria?.trim() ?? "particular";
	const { data, error } = await supabase.from("clientes").insert({
		razon_social: razonSocial,
		tipo_cliente: tipoCliente,
		categoria,
		cuit_dni: input.cuit_dni?.trim() || null,
		direccion: input.direccion?.trim() || null,
		localidad: input.localidad?.trim() || null,
		contacto_telefono: input.contacto_telefono?.trim() || null,
		activo: true
	}).select("id, razon_social, localidad, tipo_cliente").single();
	if (error) {
		console.error("[clientes.create]", error.message);
		return {
			cliente: null,
			error: "save"
		};
	}
	return {
		cliente: data,
		error: null
	};
}
//#endregion
export { validateCreateClienteInput as n, createCliente as t };
