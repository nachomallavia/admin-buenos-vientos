import { r as __exportAll } from "./rolldown-runtime_BMI-E3GI.mjs";
import { t as createSupabaseServerClient } from "./server_so6g2NWX.mjs";
import { n as ORIGENES, t as CATEGORIAS } from "./productos_B-6cGPoM.mjs";
//#region src/pages/api/productos/index.ts
var productos_exports = /* @__PURE__ */ __exportAll({
	PATCH: () => PATCH,
	POST: () => POST
});
var PATCH = async ({ request, cookies, locals }) => {
	if (!locals.user) return Response.json({ error: "unauthorized" }, { status: 401 });
	let body;
	try {
		body = await request.json();
	} catch {
		return Response.json({ error: "invalid_body" }, { status: 400 });
	}
	const changes = body.changes ?? [];
	if (changes.length === 0) return Response.json({
		saved: [],
		failed: []
	});
	const supabase = createSupabaseServerClient(request, cookies);
	const saved = [];
	const failed = [];
	for (const change of changes) {
		if (!change.id) {
			failed.push({
				id: "",
				error: "missing_id"
			});
			continue;
		}
		const patch = {};
		if (change.nombre !== void 0) {
			const nombre = change.nombre.trim();
			if (!nombre) {
				failed.push({
					id: change.id,
					error: "nombre_invalid"
				});
				continue;
			}
			patch.nombre = nombre;
		}
		if (change.categoria !== void 0) {
			if (!CATEGORIAS.includes(change.categoria)) {
				failed.push({
					id: change.id,
					error: "categoria_invalid"
				});
				continue;
			}
			patch.categoria = change.categoria;
		}
		if (change.origen !== void 0) {
			if (!ORIGENES.includes(change.origen)) {
				failed.push({
					id: change.id,
					error: "origen_invalid"
				});
				continue;
			}
			patch.origen = change.origen;
		}
		if (change.activo !== void 0) patch.activo = Boolean(change.activo);
		if (Object.keys(patch).length === 0) {
			failed.push({
				id: change.id,
				error: "empty_change"
			});
			continue;
		}
		const { error } = await supabase.from("productos").update(patch).eq("id", change.id);
		if (error) {
			console.error("[productos.batch]", change.id, error.message);
			failed.push({
				id: change.id,
				error: "save_failed"
			});
		} else saved.push(change.id);
	}
	return Response.json({
		saved,
		failed
	});
};
var POST = async ({ request, cookies, redirect }) => {
	const form = await request.formData();
	const codigo = form.get("codigo")?.toString()?.trim();
	const nombre = form.get("nombre")?.toString()?.trim();
	const categoria = form.get("categoria")?.toString()?.trim();
	const origen = form.get("origen")?.toString()?.trim();
	if (!codigo || !nombre || !categoria || !origen) return redirect("/productos?error=missing");
	if (!CATEGORIAS.includes(categoria)) return redirect("/productos?error=categoria");
	if (!ORIGENES.includes(origen)) return redirect("/productos?error=origen");
	const { data, error } = await createSupabaseServerClient(request, cookies).from("productos").insert({
		codigo,
		nombre,
		categoria,
		origen,
		activo: true
	}).select("id").single();
	if (error || !data) {
		console.error("[productos.create]", error?.message);
		return redirect("/productos?error=save");
	}
	return redirect(`/productos/${data.id}?ok=1`);
};
//#endregion
//#region \0virtual:astro:page:src/pages/api/productos/index@_@ts
var page = () => productos_exports;
//#endregion
export { page };
