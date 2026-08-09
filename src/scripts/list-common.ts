import { toast } from "@/components/starwind/toast";
import { qs } from "@/lib/ui/html";
import type { ListStore } from "@/stores/create-list-store";
import type { ReadableAtom } from "nanostores";

export type BatchSaveResult = {
	saved: string[];
	failed: { id: string; error: string }[];
};

/** Native row-edit selects styled to match Starwind SelectTrigger (sm). */
export const LIST_SELECT_CLASS =
	"list-cell-select border-input dark:bg-input/30 text-foreground ring-offset-background h-9 w-full appearance-none rounded-md border bg-transparent px-2 text-sm shadow-xs outline-none transition-[color,box-shadow] focus-visible:border-outline focus-visible:ring-outline/50 focus-visible:ring-3";

export const LIST_CHECKBOX_CLASS =
	"border-input size-4 shrink-0 cursor-pointer rounded-sm border accent-primary";

export function syncUrlParams(basePath: string, params: Record<string, string | undefined>) {
	const search = new URLSearchParams();
	for (const [key, value] of Object.entries(params)) {
		if (value) search.set(key, value);
	}
	const qsStr = search.toString();
	history.replaceState(null, "", qsStr ? `${basePath}?${qsStr}` : basePath);
}

export function setupBeforeUnload($dirtyCount: ReadableAtom<number>) {
	window.addEventListener("beforeunload", (event) => {
		if ($dirtyCount.get() > 0) {
			event.preventDefault();
		}
	});
}

export function setupSaveBar(opts: {
	$dirtyCount: ReadableAtom<number>;
	$saving: ReadableAtom<boolean>;
	onSave: () => void | Promise<void>;
	onRevert: () => void;
	barId?: string;
}) {
	const bar = qs<HTMLElement>(opts.barId ?? "#list-save-bar");
	const countEl = qs<HTMLElement>("#list-dirty-count");
	const saveBtn = qs<HTMLButtonElement>("#list-save-btn");
	const revertBtn = qs<HTMLButtonElement>("#list-revert-btn");

	function updateBar() {
		const count = opts.$dirtyCount.get();
		const saving = opts.$saving.get();

		bar.classList.toggle("hidden", count === 0);
		bar.classList.toggle("flex", count > 0);
		countEl.textContent =
			count === 1 ? "1 cambio sin guardar" : `${count} cambios sin guardar`;
		saveBtn.disabled = saving || count === 0;
		revertBtn.disabled = saving || count === 0;
	}

	opts.$dirtyCount.subscribe(updateBar);
	opts.$saving.subscribe(updateBar);

	saveBtn.addEventListener("click", () => void opts.onSave());
	revertBtn.addEventListener("click", opts.onRevert);
	updateBar();
}

export async function batchPatch(
	url: string,
	changes: { id: string; [key: string]: unknown }[],
): Promise<BatchSaveResult> {
	const res = await fetch(url, {
		method: "PATCH",
		headers: { "Content-Type": "application/json", Accept: "application/json" },
		body: JSON.stringify({ changes }),
	});
	if (!res.ok) {
		const data = (await res.json().catch(() => ({}))) as { error?: string };
		throw new Error(data.error ?? "save_failed");
	}
	return (await res.json()) as BatchSaveResult;
}

export async function patchJson<T>(url: string, body: unknown): Promise<T> {
	const res = await fetch(url, {
		method: "PATCH",
		headers: { "Content-Type": "application/json", Accept: "application/json" },
		body: JSON.stringify(body),
	});
	const data = (await res.json().catch(() => ({}))) as T & { error?: string };
	if (!res.ok) {
		throw new Error(data.error ?? "save_failed");
	}
	return data;
}

export function notifySaveResult(result: BatchSaveResult, loadingId: string) {
	if (result.failed.length === 0) {
		toast.update(loadingId, {
			variant: "success",
			title: "Cambios guardados",
			description: `${result.saved.length} fila(s) actualizadas`,
		});
		return;
	}
	if (result.saved.length > 0) {
		toast.update(loadingId, {
			variant: "warning",
			title: "Guardado parcial",
			description: `${result.saved.length} ok, ${result.failed.length} con error`,
		});
		return;
	}
	toast.update(loadingId, {
		variant: "error",
		title: "No se pudieron guardar los cambios",
		description: `${result.failed.length} fila(s) fallaron`,
	});
}

export function notifySaveError(loadingId: string, message: string) {
	toast.update(loadingId, {
		variant: "error",
		title: "No se pudieron guardar los cambios",
		description: message,
	});
}

export function setupSortHeaders(
	container: HTMLElement,
	toggleSort: (key: string) => void,
	$sort: ReadableAtom<{ key: string; dir: "asc" | "desc" }>,
) {
	container.querySelectorAll<HTMLElement>("[data-sort-key]").forEach((th) => {
		th.addEventListener("click", () => {
			const key = th.dataset.sortKey;
			if (key) toggleSort(key);
		});
	});

	$sort.subscribe((sort) => {
		container.querySelectorAll<HTMLElement>("[data-sort-key]").forEach((th) => {
			const key = th.dataset.sortKey;
			const active = key === sort.key;
			th.dataset.sortActive = active ? "true" : "false";
			th.dataset.sortDir = active ? sort.dir : "";
		});
	});
}

export function syncSelectAllCheckbox(
	selectAll: HTMLInputElement,
	visibleIds: string[],
	selected: Set<string>,
) {
	if (visibleIds.length === 0) {
		selectAll.checked = false;
		selectAll.indeterminate = false;
		return;
	}
	const selectedVisible = visibleIds.filter((id) => selected.has(id));
	selectAll.checked = selectedVisible.length === visibleIds.length;
	selectAll.indeterminate =
		selectedVisible.length > 0 && selectedVisible.length < visibleIds.length;
}

export function syncVisibleRowCheckboxes(root: HTMLElement, selected: Set<string>) {
	root.querySelectorAll<HTMLInputElement>("[data-row-select]").forEach((cb) => {
		const id = cb.dataset.rowSelect;
		if (id) cb.checked = selected.has(id);
	});
}

export function setupRowSelection<T extends { id: string }, F, M>(opts: {
	store: ListStore<T, F, M>;
	tbodyId: string;
	selectAllId: string;
	canEdit: () => boolean;
	onSelectionChange?: () => void;
}) {
	const tbody = qs<HTMLTableSectionElement>(opts.tbodyId);
	const selectAll = qs<HTMLInputElement>(opts.selectAllId);

	function syncAllCheckboxes() {
		const visibleIds = opts.store.$visible.get().map((r) => r.id);
		const selected = opts.store.$selected.get();
		syncSelectAllCheckbox(selectAll, visibleIds, selected);
		syncVisibleRowCheckboxes(tbody, selected);
	}

	tbody.addEventListener("change", (event) => {
		const target = event.target as HTMLInputElement;
		if (!target.matches("[data-row-select]")) return;
		const id = target.dataset.rowSelect;
		if (!id) return;
		opts.store.toggleSelected(id);
		syncAllCheckboxes();
		opts.onSelectionChange?.();
	});

	selectAll.addEventListener("change", () => {
		const visibleIds = opts.store.$visible.get().map((r) => r.id);
		opts.store.selectVisible(visibleIds, selectAll.checked);
		syncVisibleRowCheckboxes(tbody, opts.store.$selected.get());
		opts.onSelectionChange?.();
	});

	opts.store.$selected.subscribe(() => {
		syncAllCheckboxes();
		opts.onSelectionChange?.();
	});
}

export function applyFieldEdit<T extends { id: string }, F, M, K extends keyof T>(
	store: ListStore<T, F, M>,
	id: string,
	field: K,
	value: T[K],
) {
	const selected = store.$selected.get();
	const targets = selected.size > 1 && selected.has(id) ? [...selected] : [id];

	for (const targetId of targets) {
		store.editField(targetId, field, value);
	}

	if (targets.length > 1) {
		syncEditControls(String(field), value, id, selected);
	}
}

function syncEditControls(
	field: string,
	value: unknown,
	sourceId: string,
	selected: Set<string>,
) {
	const strValue =
		value === true ? "true" : value === false ? "false" : String(value ?? "");
	document
		.querySelectorAll<HTMLInputElement | HTMLSelectElement>(`[data-edit-field="${field}"]`)
		.forEach((el) => {
			const rowId = el.dataset.editId;
			if (!rowId || rowId === sourceId || !selected.has(rowId)) return;
			el.value = strValue;
		});
}

export function checkboxCell(id: string, checked: boolean, canEdit: boolean) {
	if (!canEdit) return "";
	return `<td class="w-10 p-2">
		<input type="checkbox" data-row-select="${id}" class="${LIST_CHECKBOX_CLASS}" ${checked ? "checked" : ""} aria-label="Seleccionar fila" />
	</td>`;
}
