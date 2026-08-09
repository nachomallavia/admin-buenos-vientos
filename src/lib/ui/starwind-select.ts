/** Helpers for Starwind Select (id on root div, value on hidden native `<select>`). */

export function getStarwindSelectRoot(rootId: string): HTMLElement | null {
	return document.querySelector<HTMLElement>(`#${CSS.escape(rootId)}`);
}

export function getStarwindSelectField(rootId: string): HTMLSelectElement | null {
	return document.querySelector<HTMLSelectElement>(`#${CSS.escape(rootId)} select`);
}

/** Reads the value of a Starwind Select via its hidden native `<select>`. */
export function getStarwindSelectValue(rootId: string): string {
	return getStarwindSelectField(rootId)?.value ?? "";
}

export function getStarwindSelectLabel(rootId: string): string {
	const root = getStarwindSelectRoot(rootId);
	const value = getStarwindSelectValue(rootId);
	if (!root || !value) return "";
	const item = root.querySelector<HTMLElement>(`[data-slot="select-item"][data-value="${CSS.escape(value)}"]`);
	return item?.querySelector("span")?.textContent?.trim() ?? "";
}

/** Updates the visible SelectValue label without changing the selected option. */
export function setStarwindSelectTriggerLabel(rootId: string, label: string) {
	const root = getStarwindSelectRoot(rootId);
	if (!root) return;
	const valueEl =
		root.querySelector<HTMLElement>('[data-slot="select-value"]') ??
		root.querySelector<HTMLElement>('[data-slot="select-trigger"] > span');
	if (valueEl) valueEl.textContent = label;
}

/**
 * For searchable list filters: keep the closed trigger showing the active free-text
 * query (reminder), and restore that query into SelectSearch when reopening.
 */
export function wireComboboxFilterReminder(
	rootId: string,
	placeholder: string,
	getFilter: () => { q?: string; selectedId?: string },
) {
	const root = getStarwindSelectRoot(rootId);
	if (!root) return;

	const searchInput = root.querySelector<HTMLInputElement>('[data-slot="select-search"]');
	const content = root.querySelector<HTMLElement>(
		'[data-slot="select-content"], .starwind-select-content',
	);

	const syncTriggerFromFilter = () => {
		const { q, selectedId } = getFilter();
		if (selectedId) return;
		setStarwindSelectTriggerLabel(rootId, q || placeholder);
	};

	searchInput?.addEventListener("blur", syncTriggerFromFilter);

	// Select clears SelectSearch on open; put the active query back so editing continues.
	if (content && searchInput) {
		const restoreSearchOnOpen = () => {
			if (content.getAttribute("data-state") !== "open") return;
			const { q, selectedId } = getFilter();
			if (selectedId || !q) return;
			requestAnimationFrame(() => {
				if (searchInput.value === q) return;
				searchInput.value = q;
				searchInput.dispatchEvent(new Event("input", { bubbles: true }));
			});
		};
		new MutationObserver(restoreSearchOnOpen).observe(content, {
			attributes: true,
			attributeFilter: ["data-state"],
		});
	}

	syncTriggerFromFilter();
}

/** Programmatically select a value (updates UI + hidden field). */
export function setStarwindSelectValue(rootId: string, value: string) {
	document.dispatchEvent(
		new CustomEvent("starwind-select:select", {
			detail: { selectId: rootId, value },
		}),
	);
}

export function setStarwindSelectDisabled(rootId: string, disabled: boolean) {
	const root = getStarwindSelectRoot(rootId);
	if (!root) return;
	const trigger = root.querySelector<HTMLButtonElement>("[data-slot='select-trigger'], .starwind-select-trigger");
	if (trigger) trigger.disabled = disabled;
	const field = getStarwindSelectField(rootId);
	if (field) field.disabled = disabled;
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

export type StarwindSelectOption = {
	value: string;
	text: string;
	dataset?: Record<string, string>;
};

function getOptionsHost(root: HTMLElement): HTMLElement {
	const existingItem = root.querySelector<HTMLElement>('[data-slot="select-item"], [role="option"]');
	if (existingItem?.parentElement) return existingItem.parentElement;

	return (
		root.querySelector<HTMLElement>("[data-select-options]") ??
		root.querySelector<HTMLElement>(".starwind-select-content [class*='overflow']") ??
		root.querySelector<HTMLElement>("[data-slot='select-content']") ??
		root
	);
}

/** Replace visible options + hidden `<option>`s, then select `selected`. */
export function replaceStarwindSelectOptions(
	rootId: string,
	options: StarwindSelectOption[],
	selected = "",
) {
	const root = getStarwindSelectRoot(rootId);
	const field = getStarwindSelectField(rootId);
	if (!root || !field) return;

	const optionsHost = getOptionsHost(root);
	const itemTemplate = optionsHost.querySelector('[role="option"]');
	optionsHost
		.querySelectorAll(':scope > [data-slot="select-item"], :scope > [role="option"]')
		.forEach((el) => el.remove());

	for (const o of options) {
		const item = createSelectItem(o.value, o.text, itemTemplate);
		if (o.dataset) {
			for (const [k, v] of Object.entries(o.dataset)) {
				item.dataset[k] = v;
			}
		}
		optionsHost.appendChild(item);
	}

	const placeholder =
		field.querySelector<HTMLOptionElement>('option[value=""]') ?? field.options[0] ?? null;
	field.replaceChildren();
	if (placeholder && placeholder.value === "") {
		field.appendChild(placeholder);
	} else {
		const ph = document.createElement("option");
		ph.value = "";
		ph.textContent = "Select";
		ph.disabled = true;
		field.appendChild(ph);
	}
	for (const o of options) {
		if (o.value === "") continue;
		const opt = document.createElement("option");
		opt.value = o.value;
		opt.textContent = o.text;
		field.appendChild(opt);
	}

	const nextValue = options.some((o) => o.value === selected) ? selected : (options[0]?.value ?? "");
	setStarwindSelectValue(rootId, nextValue);
}

/** Ensure an option exists (e.g. newly created cliente), then select it. */
export function ensureStarwindSelectOption(rootId: string, value: string, text: string) {
	const root = getStarwindSelectRoot(rootId);
	const field = getStarwindSelectField(rootId);
	if (!root || !field) return;

	const optionsHost = getOptionsHost(root);

	let item = optionsHost.querySelector<HTMLElement>(
		`[data-slot="select-item"][data-value="${CSS.escape(value)}"]`,
	);
	if (!item) {
		const template = optionsHost.querySelector('[role="option"]');
		item = createSelectItem(value, text, template);
		optionsHost.appendChild(item);
	} else {
		const label = item.querySelector("span");
		if (label) label.textContent = text;
	}

	let opt = field.querySelector<HTMLOptionElement>(`option[value="${CSS.escape(value)}"]`);
	if (!opt) {
		opt = document.createElement("option");
		opt.value = value;
		field.appendChild(opt);
	}
	opt.textContent = text;

	setStarwindSelectValue(rootId, value);
}

export function onStarwindSelectChange(
	rootId: string,
	handler: (detail: { value: string; label: string }) => void,
): () => void {
	const root = getStarwindSelectRoot(rootId);
	if (!root) return () => {};

	const listener = ((event: CustomEvent<{ value: string; label: string; selectId: string }>) => {
		if (event.detail.selectId !== rootId) return;
		handler({ value: event.detail.value, label: event.detail.label });
	}) as EventListener;

	root.addEventListener("starwind-select:change", listener);
	return () => root.removeEventListener("starwind-select:change", listener);
}

/** Set a form field that may be Input/Textarea or a Starwind Select (by name). */
export function setFormControlValue(
	form: HTMLFormElement,
	name: string,
	value: string | null | undefined,
) {
	const el = form.elements.namedItem(name);
	if (el instanceof HTMLSelectElement) {
		const root = el.closest<HTMLElement>(".starwind-select, [data-slot='select']");
		if (root?.id) {
			setStarwindSelectValue(root.id, value ?? "");
			return;
		}
		el.value = value ?? "";
		return;
	}
	if (el instanceof HTMLInputElement || el instanceof HTMLTextAreaElement) {
		el.value = value ?? "";
	}
}
