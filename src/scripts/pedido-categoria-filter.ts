import type { SelectChangeEvent } from "@/components/starwind/select";

type CatalogOption = {
	value: string;
	text: string;
	productoCodigo: string;
};

/** Reads the value of a Starwind Select via its hidden native `<select>`. */
export function getStarwindSelectValue(rootId: string): string {
	return (
		document.querySelector<HTMLSelectElement>(`#${CSS.escape(rootId)} select`)?.value ?? ""
	);
}

function createSelectItem(value: string, text: string, template: Element | null): HTMLElement {
	const item = document.createElement("div");
	item.className =
		template?.className ||
		"relative flex w-full cursor-default items-center rounded-sm py-1.5 pr-8 pl-2 outline-none select-none not-aria-selected:[&_svg]:hidden aria-selected:[&_svg]:flex";
	item.dataset.value = value;
	item.dataset.slot = "select-item";
	item.setAttribute("role", "option");
	item.setAttribute("aria-selected", "false");
	item.tabIndex = 0;

	const label = document.createElement("span");
	label.textContent = text;
	item.appendChild(label);

	const icon = template?.children[1];
	if (icon) item.appendChild(icon.cloneNode(true));

	return item;
}

/** Filters #presentacion_id options to the selected #categoria_id (producto_codigo). */
export function wireCategoriaPresentacionFilter() {
	const categoria = document.querySelector<HTMLElement>("#categoria_id");
	const presentacionEl = document.querySelector<HTMLElement>("#presentacion_id");
	const optionsHostEl = document.querySelector<HTMLElement>("#presentacion-options");
	if (!categoria || !presentacionEl || !optionsHostEl) return;

	const presentacion = presentacionEl;
	const optionsHost = optionsHostEl;
	const raw = presentacion.dataset.catalog ?? "[]";
	let allOptions: CatalogOption[] = [];
	try {
		allOptions = JSON.parse(raw) as CatalogOption[];
	} catch {
		allOptions = [];
	}

	const itemTemplate = optionsHost.querySelector('[role="option"]');

	function syncPresentaciones(codigo: string) {
		if (!codigo) return;

		const filtered = allOptions.filter((o) => o.productoCodigo === codigo);
		const previous = getStarwindSelectValue("presentacion_id");
		const nextValue = filtered.some((o) => o.value === previous)
			? previous
			: (filtered[0]?.value ?? "");
		const nextLabel = filtered.find((o) => o.value === nextValue)?.text ?? "";

		optionsHost.replaceChildren();
		for (const o of filtered) {
			optionsHost.appendChild(createSelectItem(o.value, o.text, itemTemplate));
		}

		const selectField = presentacion.querySelector("select");
		if (selectField) {
			const placeholder = selectField.querySelector('option[value=""]') ?? selectField.options[0];
			selectField.replaceChildren();
			if (placeholder) {
				selectField.appendChild(placeholder);
			} else {
				const ph = document.createElement("option");
				ph.value = "";
				ph.textContent = "Select";
				ph.disabled = true;
				selectField.appendChild(ph);
			}
			for (const o of filtered) {
				const opt = document.createElement("option");
				opt.value = o.value;
				opt.textContent = o.text;
				selectField.appendChild(opt);
			}
			selectField.value = nextValue;
		}

		const valueEl = presentacion.querySelector<HTMLElement>("[data-slot='select-value']");
		if (valueEl) {
			valueEl.textContent = nextLabel || "Seleccionar presentación";
		}

		// Click the matching item so SelectHandler updates its internal selectedItem.
		const nextItem = Array.from(
			optionsHost.querySelectorAll<HTMLElement>('[role="option"]'),
		).find((el) => el.dataset.value === nextValue);
		if (nextItem) {
			nextItem.dispatchEvent(new MouseEvent("click", { bubbles: true }));
		}
	}

	categoria.addEventListener("starwind-select:change", ((event: SelectChangeEvent) => {
		syncPresentaciones(event.detail.value);
	}) as EventListener);

	const codigo = getStarwindSelectValue("categoria_id");
	if (codigo) syncPresentaciones(codigo);
}
