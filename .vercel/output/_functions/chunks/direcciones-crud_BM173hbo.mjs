//#region src/lib/clientes/direcciones.ts
var DIRECCION_PRINCIPAL_ID = "principal";
function formatDireccion(direccion, localidad) {
	const dir = direccion.trim();
	const loc = localidad?.trim();
	if (!dir) return loc ?? "";
	if (!loc) return dir;
	return `${dir}, ${loc}`;
}
async function fetchDireccionesCliente(supabase, clienteId) {
	const [{ data: cliente, error: clienteError }, { data: extras, error: extrasError }] = await Promise.all([supabase.from("clientes").select("direccion, localidad").eq("id", clienteId).single(), supabase.from("direcciones_entrega").select("id, alias, direccion, localidad, predeterminada").eq("cliente_id", clienteId).order("predeterminada", { ascending: false }).order("alias")]);
	if (clienteError) return {
		direcciones: [],
		error: clienteError.message
	};
	if (extrasError) return {
		direcciones: [],
		error: extrasError.message
	};
	const direcciones = [];
	if (cliente?.direccion?.trim()) direcciones.push({
		id: DIRECCION_PRINCIPAL_ID,
		alias: "Principal",
		direccion: cliente.direccion.trim(),
		localidad: cliente.localidad?.trim() || null,
		predeterminada: !(extras ?? []).some((e) => e.predeterminada),
		formatted: formatDireccion(cliente.direccion, cliente.localidad)
	});
	for (const extra of extras ?? []) direcciones.push({
		id: extra.id,
		alias: extra.alias?.trim() || null,
		direccion: extra.direccion.trim(),
		localidad: extra.localidad?.trim() || null,
		predeterminada: Boolean(extra.predeterminada),
		formatted: formatDireccion(extra.direccion, extra.localidad)
	});
	direcciones.sort((a, b) => {
		if (a.predeterminada !== b.predeterminada) return a.predeterminada ? -1 : 1;
		if (a.id === "principal") return -1;
		if (b.id === "principal") return 1;
		return (a.alias ?? a.direccion).localeCompare(b.alias ?? b.direccion, "es");
	});
	return {
		direcciones,
		error: null
	};
}
//#endregion
//#region src/lib/clientes/direcciones-crud.ts
async function clearPredeterminada(supabase, clienteId, exceptId) {
	let query = supabase.from("direcciones_entrega").update({ predeterminada: false }).eq("cliente_id", clienteId);
	if (exceptId) query = query.neq("id", exceptId);
	await query;
}
function toDetail(row, isPrincipal) {
	return {
		id: row.id,
		alias: row.alias,
		direccion: row.direccion,
		localidad: row.localidad,
		predeterminada: row.predeterminada,
		is_principal: isPrincipal,
		formatted: formatDireccion(row.direccion, row.localidad)
	};
}
async function fetchDireccionDetail(supabase, clienteId, direccionId) {
	if (direccionId === "principal") {
		const { data, error } = await supabase.from("clientes").select("direccion, localidad").eq("id", clienteId).single();
		if (error || !data?.direccion?.trim()) return {
			direccion: null,
			error: "not_found"
		};
		const { data: extras } = await supabase.from("direcciones_entrega").select("predeterminada").eq("cliente_id", clienteId).eq("predeterminada", true).limit(1);
		return {
			direccion: toDetail({
				id: DIRECCION_PRINCIPAL_ID,
				alias: "Principal",
				direccion: data.direccion.trim(),
				localidad: data.localidad?.trim() || null,
				predeterminada: !(extras ?? []).length
			}, true),
			error: null
		};
	}
	const { data, error } = await supabase.from("direcciones_entrega").select("id, alias, direccion, localidad, predeterminada").eq("id", direccionId).eq("cliente_id", clienteId).single();
	if (error || !data) return {
		direccion: null,
		error: "not_found"
	};
	return {
		direccion: toDetail({
			id: data.id,
			alias: data.alias?.trim() || null,
			direccion: data.direccion.trim(),
			localidad: data.localidad?.trim() || null,
			predeterminada: Boolean(data.predeterminada)
		}, false),
		error: null
	};
}
async function createDireccionEntrega(supabase, clienteId, input) {
	const direccion = input.direccion?.trim();
	if (!direccion) return {
		direccion: null,
		error: "missing"
	};
	const predeterminada = Boolean(input.predeterminada);
	if (predeterminada) await clearPredeterminada(supabase, clienteId);
	const { data, error } = await supabase.from("direcciones_entrega").insert({
		cliente_id: clienteId,
		alias: input.alias?.trim() || null,
		direccion,
		localidad: input.localidad?.trim() || null,
		predeterminada
	}).select("id, alias, direccion, localidad, predeterminada").single();
	if (error || !data) {
		console.error("[direcciones.create]", error?.message);
		return {
			direccion: null,
			error: "save"
		};
	}
	return {
		direccion: toDetail({
			id: data.id,
			alias: data.alias?.trim() || null,
			direccion: data.direccion.trim(),
			localidad: data.localidad?.trim() || null,
			predeterminada: Boolean(data.predeterminada)
		}, false),
		error: null
	};
}
async function updateDireccionEntrega(supabase, clienteId, direccionId, input) {
	const direccion = input.direccion?.trim();
	if (!direccion) return {
		direccion: null,
		error: "missing"
	};
	if (direccionId === "principal") {
		const { data, error } = await supabase.from("clientes").update({
			direccion,
			localidad: input.localidad?.trim() || null
		}).eq("id", clienteId).select("direccion, localidad").single();
		if (error || !data) {
			console.error("[direcciones.updatePrincipal]", error?.message);
			return {
				direccion: null,
				error: "save"
			};
		}
		const { data: extras } = await supabase.from("direcciones_entrega").select("predeterminada").eq("cliente_id", clienteId).eq("predeterminada", true).limit(1);
		return {
			direccion: toDetail({
				id: DIRECCION_PRINCIPAL_ID,
				alias: "Principal",
				direccion: data.direccion?.trim() ?? direccion,
				localidad: data.localidad?.trim() || null,
				predeterminada: !(extras ?? []).length
			}, true),
			error: null
		};
	}
	const predeterminada = Boolean(input.predeterminada);
	if (predeterminada) await clearPredeterminada(supabase, clienteId, direccionId);
	const { data, error } = await supabase.from("direcciones_entrega").update({
		alias: input.alias?.trim() || null,
		direccion,
		localidad: input.localidad?.trim() || null,
		predeterminada
	}).eq("id", direccionId).eq("cliente_id", clienteId).select("id, alias, direccion, localidad, predeterminada").single();
	if (error || !data) {
		console.error("[direcciones.update]", error?.message);
		return {
			direccion: null,
			error: "save"
		};
	}
	return {
		direccion: toDetail({
			id: data.id,
			alias: data.alias?.trim() || null,
			direccion: data.direccion.trim(),
			localidad: data.localidad?.trim() || null,
			predeterminada: Boolean(data.predeterminada)
		}, false),
		error: null
	};
}
//#endregion
export { fetchDireccionesCliente as i, fetchDireccionDetail as n, updateDireccionEntrega as r, createDireccionEntrega as t };
