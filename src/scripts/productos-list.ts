import type { SelectChangeEvent } from "@/components/starwind/select";
import { toast } from "@/components/starwind/toast";
import { CATEGORIAS, ORIGENES, labelOrigen } from "@/lib/domain/productos";
import type { ProductoListFilters, ProductoListRow } from "@/lib/productos/list";
import { productoFriendlyPath } from "@/lib/routing/friendly";
import { badgeClass, escapeHtml, qs } from "@/lib/ui/html";
import {
	onStarwindSelectChange,
	setStarwindSelectTriggerLabel,
	wireComboboxFilterReminder,
} from "@/lib/ui/starwind-select";
import {
	applyFieldEdit,
	batchPatch,
	checkboxCell,
	LIST_SELECT_CLASS,
	notifySaveError,
	notifySaveResult,
	setupBeforeUnload,
	setupRowSelection,
	setupSaveBar,
	setupSortHeaders,
	syncSelectAllCheckbox,
	syncUrlParams,
} from "@/scripts/list-common";
import { productosStore } from "@/stores/productos-list";

function options(values: readonly string[], selected: string, label?: (v: string) => string) {
	return values
		.map(
			(v) =>
				`<option value="${v}" ${v === selected ? "selected" : ""}>${escapeHtml(label ? label(v) : v)}</option>`,
		)
		.join("");
}

function renderRow(row: ProductoListRow, canEdit: boolean, dirty: boolean) {
	const effective = productosStore.getRow(row.id) ?? row;
	const dirtyClass = dirty ? "bg-warning/10" : "";
	const selected = productosStore.isSelected(effective.id);

	const nombreCell = canEdit
		? `<input
				data-edit-id="${effective.id}"
				data-edit-field="nombre"
				type="text"
				value="${escapeHtml(effective.nombre)}"
				class="border-input bg-background h-9 w-full min-w-32 rounded-md border px-3 text-sm"
			/>`
		: `<a class="hover:underline" href="${productoFriendlyPath(effective.nombre, effective.id)}">${escapeHtml(effective.nombre)}</a>`;

	const categoriaCell = canEdit
		? `<select data-edit-id="${effective.id}" data-edit-field="categoria" class="${LIST_SELECT_CLASS} capitalize">${options(CATEGORIAS, effective.categoria)}</select>`
		: `<span class="capitalize">${escapeHtml(effective.categoria)}</span>`;

	const origenCell = canEdit
		? `<select data-edit-id="${effective.id}" data-edit-field="origen" class="${LIST_SELECT_CLASS} capitalize">${options(ORIGENES, effective.origen, labelOrigen)}</select>`
		: `<span class="capitalize">${escapeHtml(labelOrigen(effective.origen))}</span>`;

	const activoCell = canEdit
		? `<select data-edit-id="${effective.id}" data-edit-field="activo" class="${LIST_SELECT_CLASS}">
				<option value="true" ${effective.activo ? "selected" : ""}>activo</option>
				<option value="false" ${!effective.activo ? "selected" : ""}>inactivo</option>
			</select>`
		: `<span class="${badgeClass(effective.activo ? "success" : "secondary")}">${effective.activo ? "activo" : "inactivo"}</span>`;

	return `<tr class="border-b ${dirtyClass}" data-row-id="${effective.id}">
		${checkboxCell(effective.id, selected, canEdit)}
		<td class="p-2 font-medium">
			<a class="hover:underline" href="${productoFriendlyPath(effective.nombre, effective.id)}">${escapeHtml(effective.codigo)}</a>
		</td>
		<td class="p-2">${nombreCell}</td>
		<td class="p-2">${categoriaCell}</td>
		<td class="p-2">${origenCell}</td>
		<td class="p-2 text-center">${effective.presentaciones_count}</td>
		<td class="p-2">${activoCell}</td>
	</tr>`;
}

function wireEdits(root: HTMLElement) {
	root.querySelectorAll<HTMLInputElement | HTMLSelectElement>("[data-edit-id]").forEach((el) => {
		const handler = () => {
			const id = el.dataset.editId;
			const field = el.dataset.editField as keyof ProductoListRow;
			if (!id || !field) return;
			let value: string | boolean = el.value;
			if (field === "activo") value = el.value === "true";
			applyFieldEdit(productosStore, id, field, value as never);
		};
		if (el instanceof HTMLInputElement) {
			el.addEventListener("input", handler);
		} else {
			el.addEventListener("change", handler);
		}
	});
}

function renderTable() {
	const visible = productosStore.$visible.get();
	const meta = productosStore.$meta.get();
	const tbody = qs<HTMLTableSectionElement>("#productos-body");
	const countEl = qs<HTMLElement>("#productos-count");
	const selectAll = document.querySelector<HTMLInputElement>("#list-select-all");
	const colSpan = meta.canEdit ? 7 : 6;

	countEl.textContent = `${visible.length} productos`;

	if (visible.length === 0) {
		tbody.innerHTML = `<tr><td colspan="${colSpan}" class="text-muted-foreground p-4 text-center">Sin productos.</td></tr>`;
		if (selectAll) syncSelectAllCheckbox(selectAll, [], productosStore.$selected.get());
		return;
	}

	tbody.innerHTML = visible
		.map((row) => renderRow(row, meta.canEdit, productosStore.isDirty(row.id)))
		.join("");
	wireEdits(tbody);

	if (selectAll) {
		syncSelectAllCheckbox(
			selectAll,
			visible.map((r) => r.id),
			productosStore.$selected.get(),
		);
	}
}

function readDiscreteFilters(form: HTMLFormElement): Omit<ProductoListFilters, "q" | "selectedId"> {
	const data = new FormData(form);
	return {
		categoria: data.get("categoria")?.toString()?.trim() || undefined,
		soloActivos: data.get("activos")?.toString() !== "0",
	};
}

function applyFilters(
	form: HTMLFormElement,
	patch: Pick<ProductoListFilters, "q" | "selectedId">,
) {
	const filters: ProductoListFilters = { ...readDiscreteFilters(form), ...patch };
	productosStore.setFilters(filters);
	syncUrlParams("/productos", {
		q: filters.selectedId ? undefined : filters.q,
		id: filters.selectedId,
		categoria: filters.categoria,
		activos: filters.soloActivos === false ? "0" : undefined,
	});
}

const SEARCH_PLACEHOLDER = "Nombre o código";

function wireSearchCombobox(form: HTMLFormElement) {
	const selectRoot = qs<HTMLElement>("#q");

	selectRoot.addEventListener("starwind-select:change", ((event: SelectChangeEvent) => {
		const id = event.detail.value?.trim() || "";
		// Combobox value is the product id — filter by id, not a rebuilt text query
		// (codigo+nombre vs nombre+codigo previously made includes() fail).
		applyFilters(
			form,
			id ? { selectedId: id, q: undefined } : { selectedId: undefined, q: undefined },
		);
		if (!id) setStarwindSelectTriggerLabel("q", SEARCH_PLACEHOLDER);
	}) as EventListener);

	const searchInput = selectRoot.querySelector<HTMLInputElement>('[data-slot="select-search"]');
	searchInput?.addEventListener("input", () => {
		applyFilters(form, {
			q: searchInput.value.trim() || undefined,
			selectedId: undefined,
		});
	});

	wireComboboxFilterReminder("q", SEARCH_PLACEHOLDER, () => {
		const { q, selectedId } = productosStore.$filters.get();
		return { q, selectedId };
	});
}

async function saveChanges() {
	const dirty = productosStore.$dirty.get();
	const changes = Object.entries(dirty).map(([id, patch]) => ({ id, ...patch }));
	if (changes.length === 0) return;

	const loadingId = toast.loading("Guardando…");
	productosStore.setSaving(true);
	productosStore.setError(null);

	try {
		const result = await batchPatch("/api/productos", changes);
		productosStore.commitSaved(result.saved);
		notifySaveResult(result, loadingId);
		renderTable();
	} catch (err) {
		const message = err instanceof Error ? err.message : "Error al guardar";
		productosStore.setError(message);
		notifySaveError(loadingId, message);
	} finally {
		productosStore.setSaving(false);
	}
}

function init() {
	const boot = JSON.parse(
		qs<HTMLScriptElement>("#productos-boot").textContent || "{}",
	) as {
		rows: ProductoListRow[];
		filters: ProductoListFilters;
		canEdit: boolean;
	};

	productosStore.init({
		rows: boot.rows,
		filters: boot.filters,
		meta: { canEdit: boot.canEdit },
	});

	productosStore.$visible.subscribe(renderTable);

	productosStore.$dirty.subscribe(() => {
		const dirty = productosStore.$dirty.get();
		document.querySelectorAll<HTMLElement>("[data-row-id]").forEach((tr) => {
			const id = tr.dataset.rowId;
			tr.classList.toggle("bg-warning/10", Boolean(id && id in dirty));
		});
	});

	const form = qs<HTMLFormElement>("#productos-filters");
	const applyDiscrete = () => {
		const { q, selectedId } = productosStore.$filters.get();
		applyFilters(form, { q, selectedId });
	};
	onStarwindSelectChange("categoria", applyDiscrete);
	onStarwindSelectChange("activos", applyDiscrete);
	wireSearchCombobox(form);

	setupSortHeaders(qs("#productos-table"), productosStore.toggleSort, productosStore.$sort);
	setupBeforeUnload(productosStore.$dirtyCount);

	if (boot.canEdit) {
		setupRowSelection({
			store: productosStore,
			tbodyId: "#productos-body",
			selectAllId: "#list-select-all",
			canEdit: () => productosStore.$meta.get().canEdit,
		});
	}

	setupSaveBar({
		$dirtyCount: productosStore.$dirtyCount,
		$saving: productosStore.$saving,
		onSave: saveChanges,
		onRevert: () => {
			const hadDirty = productosStore.$dirtyCount.get() > 0;
			productosStore.revertAll();
			renderTable();
			if (hadDirty) toast.info("Cambios descartados");
		},
	});

	renderTable();
}

init();
