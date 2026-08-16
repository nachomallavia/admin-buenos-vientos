import type { SelectChangeEvent } from "@/components/starwind/select";
import { toast } from "@/components/starwind/toast";
import { labelEnum } from "@/lib/domain/clientes";
import {
	clienteEstadoToUrlParam,
	parseClienteEstadoFilter,
	type ClienteListFilters,
	type ClienteListRow,
} from "@/lib/clientes/list";
import { clienteFriendlyPath } from "@/lib/routing/friendly";
import { badgeClass, escapeHtml, qs } from "@/lib/ui/html";
import {
	onStarwindSelectChange,
	setStarwindSelectTriggerLabel,
	wireComboboxFilterReminder,
} from "@/lib/ui/starwind-select";
import {
	batchPatch,
	checkboxCell,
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

function renderRow(row: ClienteListRow, canEdit: boolean, dirty: boolean) {
	const effective = clientesStore.getRow(row.id) ?? row;
	const dirtyClass = dirty ? "bg-warning/10" : "";
	const selected = clientesStore.isSelected(effective.id);
	const detailHref = clienteFriendlyPath(effective.razon_social, effective.id);

	return `<tr class="border-b ${dirtyClass}" data-row-id="${effective.id}">
		${checkboxCell(effective.id, selected, canEdit)}
		<td class="p-2 font-medium"><a href="${detailHref}" class="hover:underline">${escapeHtml(effective.razon_social)}</a></td>
		<td class="p-2">${escapeHtml(effective.cuit_dni ?? "—")}</td>
		<td class="p-2 capitalize">${escapeHtml(labelEnum(effective.tipo_cliente))}</td>
		<td class="p-2 capitalize">${escapeHtml(labelEnum(effective.categoria))}</td>
		<td class="p-2 capitalize">${escapeHtml(labelEnum(effective.condicion_pago))}</td>
		<td class="p-2">${escapeHtml(effective.contacto_telefono ?? "—")}</td>
		<td class="p-2">${escapeHtml(effective.localidad ?? "—")}</td>
		<td class="p-2"><span class="${badgeClass(effective.activo ? "success" : "secondary")}">${effective.activo ? "activo" : "inactivo"}</span></td>
		<td class="p-2 text-right" data-acciones-cell data-cliente-id="${effective.id}" data-detail-href="${detailHref}" data-activo="${effective.activo ? "true" : "false"}"></td>
	</tr>`;
}

function mountAccionesMenus(root: HTMLElement, canEdit: boolean) {
	const template = document.querySelector<HTMLTemplateElement>("#cliente-acciones-template");
	if (!template) return;

	root.querySelectorAll<HTMLElement>("[data-acciones-cell]").forEach((cell) => {
		const clone = template.content.cloneNode(true) as DocumentFragment;
		const menuRoot = clone.querySelector<HTMLElement>(".starwind-dropdown");
		if (!menuRoot) return;

		const clienteId = cell.dataset.clienteId ?? "";
		const detailHref = cell.dataset.detailHref ?? "";
		const activo = cell.dataset.activo === "true";

		// Stamp on items: DropdownContent is portaled outside the row.
		menuRoot.querySelectorAll<HTMLElement>("[data-action]").forEach((item) => {
			item.dataset.clienteId = clienteId;
			item.dataset.detailHref = detailHref;
		});

		menuRoot.querySelectorAll<HTMLElement>(".js-requires-edit").forEach((item) => {
			if (canEdit) {
				item.removeAttribute("data-disabled");
				item.removeAttribute("aria-disabled");
				item.tabIndex = 0;
				item.classList.remove("pointer-events-none", "opacity-50");
			} else {
				item.dataset.disabled = "true";
				item.setAttribute("aria-disabled", "true");
				item.tabIndex = -1;
				item.classList.add("pointer-events-none", "opacity-50");
			}
		});

		const desactivar = menuRoot.querySelector<HTMLElement>(".js-activo-desactivar");
		const activar = menuRoot.querySelector<HTMLElement>(".js-activo-activar");
		if (desactivar && activar) {
			if (activo) activar.remove();
			else desactivar.remove();
		}

		cell.replaceChildren(clone);
	});

	document.dispatchEvent(new Event("starwind:init"));
}

let accionesWired = false;

function wireAcciones() {
	if (accionesWired) return;
	accionesWired = true;

	document.addEventListener("click", (event) => {
		const target = event.target;
		if (!(target instanceof Element)) return;

		const item = target.closest<HTMLElement>("[data-action][data-cliente-id]");
		if (!item || item.dataset.disabled === "true") return;

		const clienteId = item.dataset.clienteId;
		if (!clienteId) return;

		const action = item.dataset.action;
		if (action === "editar") {
			const href = item.dataset.detailHref;
			if (href) window.location.href = href;
			return;
		}

		if (action === "nuevo-pedido") {
			if (!clientesStore.$meta.get().canEdit) return;
			window.open(`/pedidos/nuevo?cliente_id=${encodeURIComponent(clienteId)}`, "_blank");
			return;
		}

		if (action === "toggle-activo") {
			if (!clientesStore.$meta.get().canEdit) return;
			const row = clientesStore.getRow(clienteId);
			if (!row) return;
			void toggleActivo(clienteId, !row.activo);
		}
	});
}

async function toggleActivo(id: string, activo: boolean) {
	const loadingId = toast.loading(activo ? "Activando…" : "Desactivando…");
	clientesStore.setSaving(true);
	clientesStore.setError(null);
	clientesStore.editField(id, "activo", activo);

	try {
		const result = await batchPatch("/api/clientes", [{ id, activo }]);
		clientesStore.commitSaved(result.saved);
		if (result.failed.length > 0) {
			clientesStore.revertRow(id);
		}
		notifySaveResult(result, loadingId);
		renderTable();
	} catch (err) {
		clientesStore.revertRow(id);
		const message = err instanceof Error ? err.message : "Error al guardar";
		clientesStore.setError(message);
		notifySaveError(loadingId, message);
	} finally {
		clientesStore.setSaving(false);
	}
}

function renderTable() {
	const visible = clientesStore.$visible.get();
	const meta = clientesStore.$meta.get();
	const tbody = qs<HTMLTableSectionElement>("#clientes-body");
	const countEl = qs<HTMLElement>("#clientes-count");
	const selectAll = document.querySelector<HTMLInputElement>("#list-select-all");
	const colSpan = meta.canEdit ? 10 : 9;

	countEl.textContent = `${visible.length} clientes`;

	if (visible.length === 0) {
		tbody.innerHTML = `<tr><td colspan="${colSpan}" class="text-muted-foreground p-4 text-center">Sin clientes.</td></tr>`;
		if (selectAll) syncSelectAllCheckbox(selectAll, [], clientesStore.$selected.get());
		return;
	}

	tbody.innerHTML = visible
		.map((row) => renderRow(row, meta.canEdit, clientesStore.isDirty(row.id)))
		.join("");
	mountAccionesMenus(tbody, meta.canEdit);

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
		condicion_iva: data.get("condicion_iva")?.toString()?.trim() || undefined,
		estado: parseClienteEstadoFilter(data.get("activos")?.toString()),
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
		condicion_iva: filters.condicion_iva,
		activos: clienteEstadoToUrlParam(filters.estado),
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
	onStarwindSelectChange("condicion_iva", applyDiscrete);
	onStarwindSelectChange("activos", applyDiscrete);
	wireSearchCombobox(form);

	setupSortHeaders(qs("#clientes-table"), clientesStore.toggleSort, clientesStore.$sort);
	setupBeforeUnload(clientesStore.$dirtyCount);

	wireAcciones();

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
