import type { SelectChangeEvent } from "@/components/starwind/select";
import { toast } from "@/components/starwind/toast";
import { formatDate, formatMoney } from "@/lib/domain/format";
import { ESTADOS_PEDIDO, estadoBadgeVariant, labelEstado } from "@/lib/domain/pedidos";
import type { PedidoListFilters, PedidoListRow } from "@/lib/pedidos/list";
import { pedidoFriendlyPath } from "@/lib/routing/friendly";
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
import { pedidosStore } from "@/stores/pedidos-list";

function estadoOptions(selected: string) {
	return ESTADOS_PEDIDO.map(
		(e) =>
			`<option value="${e}" ${e === selected ? "selected" : ""}>${escapeHtml(labelEstado(e))}</option>`,
	).join("");
}

function vendedorOptions(
	vendedores: { id: string; nombre: string }[],
	selectedId: string | null,
) {
	const options = [`<option value="">Sin vendedor</option>`];
	for (const v of vendedores) {
		options.push(
			`<option value="${v.id}" ${v.id === selectedId ? "selected" : ""}>${escapeHtml(v.nombre)}</option>`,
		);
	}
	return options.join("");
}

function renderRow(pedido: PedidoListRow, canEdit: boolean, dirty: boolean) {
	const row = pedidosStore.getRow(pedido.id) ?? pedido;
	const meta = pedidosStore.$meta.get();
	const contingencia = row.tiene_contingencias_activas
		? `<span class="${badgeClass("warning")} ml-2">!</span>`
		: "";

	const estadoCell = canEdit
		? `<select
				data-edit-id="${row.id}"
				data-edit-field="estado"
				class="${LIST_SELECT_CLASS}"
			>${estadoOptions(row.estado)}</select>`
		: `<span class="${badgeClass(estadoBadgeVariant(row.estado))}">${escapeHtml(labelEstado(row.estado))}</span>`;

	const vendedorCell = canEdit
		? `<select
				data-edit-id="${row.id}"
				data-edit-field="vendedor_id"
				class="${LIST_SELECT_CLASS}"
			>${vendedorOptions(meta.vendedores, row.vendedor_id)}</select>`
		: escapeHtml(row.vendedor_nombre ?? "—");

	const fechaEntregaCell = canEdit
		? `<input
				type="date"
				data-edit-id="${row.id}"
				data-edit-field="fecha_entrega_estimada"
				value="${escapeHtml(row.fecha_entrega_estimada ?? "")}"
				class="border-input bg-background w-full rounded-md border px-2 py-1 text-sm"
			/>`
		: escapeHtml(formatDate(row.fecha_entrega_estimada));

	const dirtyClass = dirty ? "bg-warning/10" : "";
	const selected = pedidosStore.isSelected(row.id);

	return `<tr class="border-b ${dirtyClass}" data-row-id="${row.id}">
		${checkboxCell(row.id, selected, canEdit)}
		<td class="p-2 font-medium">
			<a class="hover:underline" href="${pedidoFriendlyPath(row.numero)}">#${row.numero}</a>
			${contingencia}
		</td>
		<td class="p-2">${escapeHtml(formatDate(row.created_at))}</td>
		<td class="p-2">${escapeHtml(row.cliente_nombre ?? "—")}</td>
		<td class="p-2 capitalize">${escapeHtml(row.tipo_venta)}</td>
		<td class="p-2">${estadoCell}</td>
		
		<td class="p-2">${fechaEntregaCell}</td>
		<td class="p-2 text-right">${escapeHtml(formatMoney(row.total))}</td>
	</tr>`;
}

function renderTable() {
	const visible = pedidosStore.$visible.get();
	const meta = pedidosStore.$meta.get();
	const tbody = qs<HTMLTableSectionElement>("#pedidos-body");
	const countEl = qs<HTMLElement>("#pedidos-count");
	const selectAll = document.querySelector<HTMLInputElement>("#list-select-all");
	const colSpan = meta.canEdit ? 9 : 8;

	countEl.textContent = `${visible.length} pedidos`;

	if (visible.length === 0) {
		tbody.innerHTML = `<tr><td colspan="${colSpan}" class="text-muted-foreground p-4 text-center">No hay pedidos para mostrar.</td></tr>`;
		if (selectAll) syncSelectAllCheckbox(selectAll, [], pedidosStore.$selected.get());
		return;
	}

	tbody.innerHTML = visible
		.map((row) => renderRow(row, meta.canEdit, pedidosStore.isDirty(row.id)))
		.join("");

	if (selectAll) {
		syncSelectAllCheckbox(
			selectAll,
			visible.map((r) => r.id),
			pedidosStore.$selected.get(),
		);
	}

	tbody.querySelectorAll<HTMLSelectElement>("[data-edit-id]").forEach((el) => {
		el.addEventListener("change", () => {
			const id = el.dataset.editId;
			const field = el.dataset.editField as keyof PedidoListRow;
			if (!id || !field) return;
			let value: unknown = el.value;
			if (field === "vendedor_id") value = el.value || null;
			if (field === "fecha_entrega_estimada") value = el.value || null;
			applyFieldEdit(pedidosStore, id, field, value as never);
		});
	});

	tbody.querySelectorAll<HTMLInputElement>("[data-edit-field='fecha_entrega_estimada']").forEach(
		(el) => {
			el.addEventListener("change", () => {
				const id = el.dataset.editId;
				if (!id) return;
				applyFieldEdit(pedidosStore, id, "fecha_entrega_estimada", el.value || null);
			});
		},
	);
}

function readDiscreteFilters(form: HTMLFormElement): Omit<PedidoListFilters, "clienteId" | "clienteQ"> {
	const data = new FormData(form);
	return {
		estado: data.get("estado")?.toString()?.trim() || undefined,
		tipo_venta: data.get("tipo_venta")?.toString()?.trim() || undefined,
		desde: data.get("desde")?.toString()?.trim() || undefined,
		hasta: data.get("hasta")?.toString()?.trim() || undefined,
	};
}

function applyFilters(
	form: HTMLFormElement,
	patch: Pick<PedidoListFilters, "clienteId" | "clienteQ">,
) {
	const filters: PedidoListFilters = { ...readDiscreteFilters(form), ...patch };
	pedidosStore.setFilters(filters);
	syncUrlParams("/pedidos", {
		estado: filters.estado,
		tipo_venta: filters.tipo_venta,
		desde: filters.desde,
		hasta: filters.hasta,
		cliente_id: filters.clienteId,
		cliente: filters.clienteId ? undefined : filters.clienteQ,
	});
}

const CLIENTE_SEARCH_PLACEHOLDER = "Buscar cliente…";

function wireClienteCombobox(form: HTMLFormElement) {
	const selectRoot = qs<HTMLElement>("#cliente");

	selectRoot.addEventListener("starwind-select:change", ((event: SelectChangeEvent) => {
		const id = event.detail.value?.trim() || "";
		applyFilters(
			form,
			id ? { clienteId: id, clienteQ: undefined } : { clienteId: undefined, clienteQ: undefined },
		);
		if (!id) setStarwindSelectTriggerLabel("cliente", CLIENTE_SEARCH_PLACEHOLDER);
	}) as EventListener);

	const searchInput = selectRoot.querySelector<HTMLInputElement>('[data-slot="select-search"]');
	searchInput?.addEventListener("input", () => {
		applyFilters(form, {
			clienteQ: searchInput.value.trim() || undefined,
			clienteId: undefined,
		});
	});

	wireComboboxFilterReminder("cliente", CLIENTE_SEARCH_PLACEHOLDER, () => {
		const { clienteQ, clienteId } = pedidosStore.$filters.get();
		return { q: clienteQ, selectedId: clienteId };
	});
}

async function saveChanges() {
	const dirty = pedidosStore.$dirty.get();
	const changes = Object.entries(dirty).map(([id, patch]) => ({
		id,
		estado: patch.estado,
		vendedor_id: patch.vendedor_id === "" ? null : patch.vendedor_id,
		fecha_entrega_estimada:
			patch.fecha_entrega_estimada === "" ? null : patch.fecha_entrega_estimada,
	}));

	if (changes.length === 0) return;

	const loadingId = toast.loading("Guardando…");
	pedidosStore.setSaving(true);
	pedidosStore.setError(null);

	try {
		const result = await batchPatch("/api/pedidos", changes);
		pedidosStore.commitSaved(result.saved);
		notifySaveResult(result, loadingId);
		renderTable();
	} catch (err) {
		const message = err instanceof Error ? err.message : "Error al guardar";
		pedidosStore.setError(message);
		notifySaveError(loadingId, message);
	} finally {
		pedidosStore.setSaving(false);
	}
}

function init() {
	const boot = JSON.parse(
		qs<HTMLScriptElement>("#pedidos-boot").textContent || "{}",
	) as {
		rows: PedidoListRow[];
		filters: PedidoListFilters;
		canEdit: boolean;
		vendedores: { id: string; nombre: string }[];
	};

	pedidosStore.init({
		rows: boot.rows,
		filters: boot.filters,
		meta: { canEdit: boot.canEdit, vendedores: boot.vendedores },
	});

	pedidosStore.$visible.subscribe(renderTable);

	pedidosStore.$dirty.subscribe(() => {
		const dirty = pedidosStore.$dirty.get();
		document.querySelectorAll<HTMLElement>("[data-row-id]").forEach((tr) => {
			const id = tr.dataset.rowId;
			tr.classList.toggle("bg-warning/10", Boolean(id && id in dirty));
		});
	});

	const form = qs<HTMLFormElement>("#pedidos-filters");
	const applyDiscrete = () => {
		const { clienteId, clienteQ } = pedidosStore.$filters.get();
		applyFilters(form, { clienteId, clienteQ });
	};
	form.addEventListener("change", applyDiscrete);
	onStarwindSelectChange("estado", applyDiscrete);
	onStarwindSelectChange("tipo_venta", applyDiscrete);
	wireClienteCombobox(form);

	setupSortHeaders(qs("#pedidos-table"), pedidosStore.toggleSort, pedidosStore.$sort);
	setupBeforeUnload(pedidosStore.$dirtyCount);

	if (boot.canEdit) {
		setupRowSelection({
			store: pedidosStore,
			tbodyId: "#pedidos-body",
			selectAllId: "#list-select-all",
			canEdit: () => pedidosStore.$meta.get().canEdit,
		});
	}

	setupSaveBar({
		$dirtyCount: pedidosStore.$dirtyCount,
		$saving: pedidosStore.$saving,
		onSave: saveChanges,
		onRevert: () => {
			const hadDirty = pedidosStore.$dirtyCount.get() > 0;
			pedidosStore.revertAll();
			renderTable();
			if (hadDirty) toast.info("Cambios descartados");
		},
	});

	renderTable();
}

init();
