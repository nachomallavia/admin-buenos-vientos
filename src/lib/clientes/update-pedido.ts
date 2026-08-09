import type { SupabaseClient } from "@supabase/supabase-js";
import { validateCreateClienteInput, type CreateClienteInput } from "@/lib/clientes/create";

export type ClienteModalDetail = {
	id: string;
	razon_social: string;
	cuit_dni: string | null;
	tipo_cliente: string;
	categoria: string;
	condicion_pago: string;
	direccion: string | null;
	localidad: string | null;
	contacto_telefono: string | null;
};

export type ClientePedidoSummary = {
	id: string;
	razon_social: string;
	localidad: string | null;
	tipo_cliente: string;
};

export async function fetchClienteModalDetail(
	supabase: SupabaseClient,
	id: string,
): Promise<{ cliente: ClienteModalDetail | null; error: string | null }> {
	const { data, error } = await supabase
		.from("clientes")
		.select(
			"id, razon_social, cuit_dni, tipo_cliente, categoria, condicion_pago, direccion, localidad, contacto_telefono",
		)
		.eq("id", id)
		.single();

	if (error || !data) {
		return { cliente: null, error: error?.message ?? "not_found" };
	}

	return { cliente: data as ClienteModalDetail, error: null };
}

export async function updateClientePedido(
	supabase: SupabaseClient,
	id: string,
	input: CreateClienteInput,
): Promise<{ cliente: ClientePedidoSummary | null; error: string | null }> {
	const validationError = validateCreateClienteInput(input);
	if (validationError) {
		return { cliente: null, error: validationError };
	}

	const { data, error } = await supabase
		.from("clientes")
		.update({
			razon_social: input.razon_social.trim(),
			tipo_cliente: input.tipo_cliente?.trim() ?? "minorista",
			categoria: input.categoria?.trim() ?? "particular",
			condicion_pago: input.condicion_pago?.trim() ?? "contado",
			cuit_dni: input.cuit_dni?.trim() || null,
			direccion: input.direccion?.trim() || null,
			localidad: input.localidad?.trim() || null,
			contacto_telefono: input.contacto_telefono?.trim() || null,
		})
		.eq("id", id)
		.select("id, razon_social, localidad, tipo_cliente")
		.single();

	if (error) {
		console.error("[clientes.updatePedido]", error.message);
		return { cliente: null, error: "save" };
	}

	return { cliente: data as ClientePedidoSummary, error: null };
}
