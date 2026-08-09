import type { SelectChangeEvent } from "@/components/starwind/select";
import {
	getStarwindSelectValue,
	replaceStarwindSelectOptions,
} from "@/lib/ui/starwind-select";

export { getStarwindSelectValue };

type CatalogOption = {
	value: string;
	text: string;
	productoCodigo: string;
};

/** Filters #presentacion_id options to the selected #categoria_id (producto_codigo). */
export function wireCategoriaPresentacionFilter() {
	const categoria = document.querySelector<HTMLElement>("#categoria_id");
	const presentacionEl = document.querySelector<HTMLElement>("#presentacion_id");
	if (!categoria || !presentacionEl) return;

	const raw = presentacionEl.dataset.catalog ?? "[]";
	let allOptions: CatalogOption[] = [];
	try {
		allOptions = JSON.parse(raw) as CatalogOption[];
	} catch {
		allOptions = [];
	}

	function syncPresentaciones(codigo: string) {
		if (!codigo) return;

		const filtered = allOptions.filter((o) => o.productoCodigo === codigo);
		const previous = getStarwindSelectValue("presentacion_id");
		const nextValue = filtered.some((o) => o.value === previous)
			? previous
			: (filtered[0]?.value ?? "");

		replaceStarwindSelectOptions(
			"presentacion_id",
			filtered.map((o) => ({ value: o.value, text: o.text })),
			nextValue,
		);
	}

	categoria.addEventListener("starwind-select:change", ((event: SelectChangeEvent) => {
		syncPresentaciones(event.detail.value);
	}) as EventListener);

	const codigo = getStarwindSelectValue("categoria_id");
	if (codigo) syncPresentaciones(codigo);
}
