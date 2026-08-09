import type { SelectChangeEvent } from "@/components/starwind/select";
import { toast } from "@/components/starwind/toast";
import {
	CATEGORIAS_CLIENTE,
	CONDICIONES_PAGO,
	TIPOS_CLIENTE,
	labelEnum,
} from "@/lib/domain/clientes";
import type { ClienteListFilters, ClienteListRow } from "@/lib/clientes/list";
import { clienteFriendlyPath } from "@/lib/routing/friendly";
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
import { clientesStore } from "@/stores/clientes-list";

function options(values: readonly string[], selected: string) {
	return values
		.map(
			(v) =>
				`<option value="${v}" ${v === selected ? "selected" : ""}>${escapeHtml(labelEnum(v))}</option>`,
		)
		.join("");
}

function renderRow(row: ClienteListRow, canEdit: boolean, dirty: boolean) {
	const effective = clientesStore.getRow(row.id) ?? row;
	const dirtyClass = dirty ? "bg-warning/10" : "";
	const selected = clientesStore.isSelected(effective.id);

	const tipoCell = canEdit
		? `<select data-edit-id="${effective.id}" data-edit-field="tipo_cliente" class="${LIST_SELECT_CLASS}">${options(TIPOS_CLIENTE, effective.tipo_cliente)}</select>`
		: `<span class="capitalize">${escapeHtml(labelEnum(effective.tipo_cliente))}</span>`;

	const categoriaCell = canEdit
		? `<select data-edit-id="${effective.id}" data-edit-field="categoria" class="${LIST_SELECT_CLASS}">${options(CATEGORIAS_CLIENTE, effective.categoria)}</select>`
		: `<span class="capitalize">${escapeHtml(labelEnum(effective.categoria))}</span>`;

	const pagoCell = canEdit
		? `<select data-edit-id="${effective.id}" data-edit-field="condicion_pago" class="${LIST_SELECT_CLASS}">${options(CONDICIONES_PAGO, effective.condicion_pago)}</select>`
		: `<span class="capitalize">${escapeHtml(labelEnum(effective.condicion_pago))}</span>`;

	const telCell = canEdit
		? `<input data-edit-id="${effective.id}" data-edit-field="contacto_telefono" type="text" value="${escapeHtml(effective.contacto_telefono ?? "")}" class="border-input bg-background h-9 w-full min-w-28 rounded-md border px-3 text-sm" />`
		: escapeHtml(effective.contacto_telefono ?? "—");

	const activoCell = canEdit
		? `<select data-edit-id="${effective.id}" data-edit-field="activo" class="${LIST_SELECT_CLASS}">
				<option value="true" ${effective.activo ? "selected" : ""}>activo</option>
				<option value="false" ${!effective.activo ? "selected" : ""}>inactivo</option>
			</select>`
		: `<span class="${badgeClass(effective.activo ? "success" : "secondary")}">${effective.activo ? "activo" : "inactivo"}</span>`;

	return `<tr class="border-b ${dirtyClass}" data-row-id="${effective.id}">
		${checkboxCell(effective.id, selected, canEdit)}
		<td class="p-2 font-medium"><a href="${clienteFriendlyPath(effective.razon_social, effective.id)}" class="hover:underline">${escapeHtml(effective.razon_social)}</a></td>
		<td class="p-2">${escapeHtml(effective.cuit_dni ?? "—")}</td>
		<td class="p-2">${tipoCell}</td>
		<td class="p-2">${categoriaCell}</td>
		<td class="p-2">${pagoCell}</td>
		<td class="p-2">${telCell}</td>
		<td class="p-2">${escapeHtml(effective.localidad ?? "—")}</td>
		<td class="p-2">${activoCell}</td>
	</tr>`;
}

function wireEdits(root: HTMLElement) {
	root.querySelectorAll<HTMLInputElement | HTMLSelectElement>("[data-edit-id]").forEach((el) => {
		const handler = () => {
			const id = el.dataset.editId;
			const field = el.dataset.editField as keyof ClienteListRow;
			if (!id || !field) return;
			let value: string | boolean | null = el.value;
			if (field === "activo") value = el.value === "true";
			if (field === "contacto_telefono") value = el.value.trim() || null;
			applyFieldEdit(clientesStore, id, field, value as never);
		};
		if (el instanceof HTMLInputElement) {
			el.addEventListener("input", handler);
		} else {
			el.addEventListener("change", handler);
		}
	});
}

function renderTable() {
	const visible = clientesStore.$visible.get();
	const meta = clientesStore.$meta.get();
	const tbody = qs<HTMLTableSectionElement>("#clientes-body");
	const countEl = qs<HTMLElement>("#clientes-count");
	const selectAll = document.querySelector<HTMLInputElement>("#list-select-all");
	const colSpan = meta.canEdit ? 9 : 8;

	countEl.textContent = `${visible.length} clientes`;

	if (visible.length === 0) {
		tbody.innerHTML = `<tr><td colspan="${colSpan}" class="text-muted-foreground p-4 text-center">Sin clientes.</td></tr>`;
		if (selectAll) syncSelectAllCheckbox(selectAll, [], clientesStore.$selected.get());
		return;
	}

	tbody.innerHTML = visible
		.map((row) => renderRow(row, meta.canEdit, clientesStore.isDirty(row.id)))
		.join("");
	wireEdits(tbody);

	if (selectAll) {
		syncSelectAllCheckbox(
			selectAll,
			visible.map((r) => r.id),
			clientesStore.$selected.get(),
		);
	}
}

function readDiscreteFilters(form: HTMLFormElement): Omit<ClienteListFilters, "q" | "selectedId"> {
	const data = new FormData(form);
	return {
		tipo_cliente: data.get("tipo_cliente")?.toString()?.trim() || undefined,
		categoria: data.get("categoria")?.toString()?.trim() || undefined,
		soloActivos: data.get("activos")?.toString() !== "0",
	};
}

function applyFilters(
	form: HTMLFormElement,
	patch: Pick<ClienteListFilters, "q" | "selectedId">,
) {
	const filters: ClienteListFilters = { ...readDiscreteFilters(form), ...patch };
	clientesStore.setFilters(filters);
	syncUrlParams("/clientes", {
		q: filters.selectedId ? undefined : filters.q,
		id: filters.selectedId,
		tipo_cliente: filters.tipo_cliente,
		categoria: filters.categoria,
		activos: filters.soloActivos === false ? "0" : undefined,
	});
}

const SEARCH_PLACEHOLDER = "Razón social o CUIT/DNI";

function wireSearchCombobox(form: HTMLFormElement) {
	const selectRoot = qs<HTMLElement>("#q");

	selectRoot.addEventListener("starwind-select:change", ((event: SelectChangeEvent) => {
		const id = event.detail.value?.trim() || "";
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
		const { q, selectedId } = clientesStore.$filters.get();
		return { q, selectedId };
	});
}

async function saveChanges() {
	const dirty = clientesStore.$dirty.get();
	const changes = Object.entries(dirty).map(([id, patch]) => ({ id, ...patch }));
	if (changes.length === 0) return;

	const loadingId = toast.loading("Guardando…");
	clientesStore.setSaving(true);
	clientesStore.setError(null);

	try {
		const result = await batchPatch("/api/clientes", changes);
		clientesStore.commitSaved(result.saved);
		notifySaveResult(result, loadingId);
		renderTable();
	} catch (err) {
		const message = err instanceof Error ? err.message : "Error al guardar";
		clientesStore.setError(message);
		notifySaveError(loadingId, message);
	} finally {
		clientesStore.setSaving(false);
	}
}

function init() {
	const boot = JSON.parse(
		qs<HTMLScriptElement>("#clientes-boot").textContent || "{}",
	) as {
		rows: ClienteListRow[];
		filters: ClienteListFilters;
		canEdit: boolean;
	};

	clientesStore.init({
		rows: boot.rows,
		filters: boot.filters,
		meta: { canEdit: boot.canEdit },
	});

	clientesStore.$visible.subscribe(renderTable);

	clientesStore.$dirty.subscribe(() => {
		const dirty = clientesStore.$dirty.get();
		document.querySelectorAll<HTMLElement>("[data-row-id]").forEach((tr) => {
			const id = tr.dataset.rowId;
			tr.classList.toggle("bg-warning/10", Boolean(id && id in dirty));
		});
	});

	const form = qs<HTMLFormElement>("#clientes-filters");
	const applyDiscrete = () => {
		const { q, selectedId } = clientesStore.$filters.get();
		applyFilters(form, { q, selectedId });
	};
	onStarwindSelectChange("tipo_cliente", applyDiscrete);
	onStarwindSelectChange("categoria", applyDiscrete);
	onStarwindSelectChange("activos", applyDiscrete);
	wireSearchCombobox(form);

	setupSortHeaders(qs("#clientes-table"), clientesStore.toggleSort, clientesStore.$sort);
	setupBeforeUnload(clientesStore.$dirtyCount);

	if (boot.canEdit) {
		setupRowSelection({
			store: clientesStore,
			tbodyId: "#clientes-body",
			selectAllId: "#list-select-all",
			canEdit: () => clientesStore.$meta.get().canEdit,
		});
	}

	setupSaveBar({
		$dirtyCount: clientesStore.$dirtyCount,
		$saving: clientesStore.$saving,
		onSave: saveChanges,
		onRevert: () => {
			const hadDirty = clientesStore.$dirtyCount.get() > 0;
			clientesStore.revertAll();
			renderTable();
			if (hadDirty) toast.info("Cambios descartados");
		},
	});

	renderTable();
}

init();
