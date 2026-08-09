import type { SupabaseClient } from "@supabase/supabase-js";
import {
	CATEGORIAS_CLIENTE,
	CONDICIONES_PAGO,
	TIPOS_CLIENTE,
} from "@/lib/domain/clientes";

export type CreateClienteInput = {
	razon_social: string;
	tipo_cliente?: string;
	categoria?: string;
	condicion_pago?: string;
	cuit_dni?: string | null;
	direccion?: string | null;
	localidad?: string | null;
	contacto_telefono?: string | null;
};

export type CreatedCliente = {
	id: string;
	razon_social: string;
	localidad: string | null;
	tipo_cliente: string;
};

export function validateCreateClienteInput(input: CreateClienteInput): string | null {
	const razonSocial = input.razon_social?.trim();
	if (!razonSocial) return "missing";

	const tipoCliente = input.tipo_cliente?.trim() ?? "minorista";
	const categoria = input.categoria?.trim() ?? "particular";
	const condicionPago = input.condicion_pago?.trim() ?? "contado";

	if (!TIPOS_CLIENTE.includes(tipoCliente as (typeof TIPOS_CLIENTE)[number])) return "tipo";
	if (!CATEGORIAS_CLIENTE.includes(categoria as (typeof CATEGORIAS_CLIENTE)[number])) {
		return "categoria";
	}
	if (!CONDICIONES_PAGO.includes(condicionPago as (typeof CONDICIONES_PAGO)[number])) {
		return "condicion_pago";
	}

	return null;
}

export async function createCliente(
	supabase: SupabaseClient,
	input: CreateClienteInput,
): Promise<{ cliente: CreatedCliente | null; error: string | null }> {
	const validationError = validateCreateClienteInput(input);
	if (validationError) {
		return { cliente: null, error: validationError };
	}

	const razonSocial = input.razon_social.trim();
	const tipoCliente = input.tipo_cliente?.trim() ?? "minorista";
	const categoria = input.categoria?.trim() ?? "particular";
	const condicionPago = input.condicion_pago?.trim() ?? "contado";

	const { data, error } = await supabase
		.from("clientes")
		.insert({
			razon_social: razonSocial,
			tipo_cliente: tipoCliente,
			categoria,
			condicion_pago: condicionPago,
			cuit_dni: input.cuit_dni?.trim() || null,
			direccion: input.direccion?.trim() || null,
			localidad: input.localidad?.trim() || null,
			contacto_telefono: input.contacto_telefono?.trim() || null,
			activo: true,
		})
		.select("id, razon_social, localidad, tipo_cliente")
		.single();

	if (error) {
		console.error("[clientes.create]", error.message);
		return { cliente: null, error: "save" };
	}

	return { cliente: data as CreatedCliente, error: null };
}
