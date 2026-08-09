import type { SupabaseClient } from "@supabase/supabase-js";
import { CATEGORIAS, ORIGENES, TIPOS_ENVASE } from "@/lib/domain/productos";

export type CreateProductoInput = {
	codigo: string;
	nombre: string;
	categoria: string;
	origen: string;
	tipo_envase: string;
	peso_g: number;
	codigo_origen?: string | null;
	precio_publico?: number | null;
	precio_mayorista?: number | null;
};

export type CreatedProducto = {
	id: string;
	nombre: string;
	codigo: string;
};

export function validateCreateProductoInput(input: CreateProductoInput): string | null {
	const codigo = input.codigo?.trim();
	const nombre = input.nombre?.trim();
	const categoria = input.categoria?.trim();
	const origen = input.origen?.trim();
	const tipoEnvase = input.tipo_envase?.trim();
	const pesoG = input.peso_g;

	if (!codigo || !nombre || !categoria || !origen || !tipoEnvase) return "missing";
	if (!CATEGORIAS.includes(categoria as (typeof CATEGORIAS)[number])) return "categoria";
	if (!ORIGENES.includes(origen as (typeof ORIGENES)[number])) return "origen";
	if (!TIPOS_ENVASE.includes(tipoEnvase as (typeof TIPOS_ENVASE)[number])) return "envase";
	if (!Number.isFinite(pesoG) || pesoG <= 0) return "presentacion";

	const hasPublico =
		input.precio_publico != null &&
		Number.isFinite(input.precio_publico) &&
		input.precio_publico >= 0;
	const hasMayorista =
		input.precio_mayorista != null &&
		Number.isFinite(input.precio_mayorista) &&
		input.precio_mayorista >= 0;

	if (!hasPublico && !hasMayorista) return "precio";

	return null;
}

async function cleanupProducto(supabase: SupabaseClient, productoId: string) {
	await supabase.from("productos").delete().eq("id", productoId);
}

export async function createProductoConPresentacionYPrecios(
	supabase: SupabaseClient,
	input: CreateProductoInput,
): Promise<{ producto: CreatedProducto | null; error: string | null }> {
	const validationError = validateCreateProductoInput(input);
	if (validationError) {
		return { producto: null, error: validationError };
	}

	const codigo = input.codigo.trim();
	const nombre = input.nombre.trim();
	const categoria = input.categoria.trim();
	const origen = input.origen.trim();
	const tipoEnvase = input.tipo_envase.trim();
	const pesoG = Number(input.peso_g);
	const sku = `${codigo}-${tipoEnvase}-${pesoG}`;
	const hoy = new Date().toISOString().slice(0, 10);

	const { data: producto, error: productoError } = await supabase
		.from("productos")
		.insert({
			codigo,
			nombre,
			categoria,
			origen,
			activo: true,
		})
		.select("id, nombre, codigo")
		.single();

	if (productoError || !producto) {
		console.error("[productos.create]", productoError?.message);
		return { producto: null, error: "save" };
	}

	const { data: presentacion, error: presentacionError } = await supabase
		.from("presentaciones")
		.insert({
			producto_id: producto.id,
			sku,
			tipo_envase: tipoEnvase,
			peso_g: pesoG,
			codigo_origen: input.codigo_origen?.trim() || null,
			activo: true,
		})
		.select("id")
		.single();

	if (presentacionError || !presentacion) {
		console.error("[productos.create.presentacion]", presentacionError?.message);
		await cleanupProducto(supabase, producto.id);
		return { producto: null, error: "presentacion_save" };
	}

	const precios: {
		presentacion_id: string;
		tipo_venta: "publico" | "mayorista";
		precio: number;
		incluye_iva: boolean;
		iva_pct: number;
		vigente_desde: string;
		vigente_hasta: null;
	}[] = [];

	if (
		input.precio_publico != null &&
		Number.isFinite(input.precio_publico) &&
		input.precio_publico >= 0
	) {
		precios.push({
			presentacion_id: presentacion.id,
			tipo_venta: "publico",
			precio: Number(input.precio_publico),
			incluye_iva: true,
			iva_pct: 21,
			vigente_desde: hoy,
			vigente_hasta: null,
		});
	}

	if (
		input.precio_mayorista != null &&
		Number.isFinite(input.precio_mayorista) &&
		input.precio_mayorista >= 0
	) {
		precios.push({
			presentacion_id: presentacion.id,
			tipo_venta: "mayorista",
			precio: Number(input.precio_mayorista),
			incluye_iva: false,
			iva_pct: 21,
			vigente_desde: hoy,
			vigente_hasta: null,
		});
	}

	if (precios.length > 0) {
		const { error: preciosError } = await supabase.from("precios").insert(precios);
		if (preciosError) {
			console.error("[productos.create.precios]", preciosError.message);
			await cleanupProducto(supabase, producto.id);
			return { producto: null, error: "precio_save" };
		}
	}

	return { producto: producto as CreatedProducto, error: null };
}
