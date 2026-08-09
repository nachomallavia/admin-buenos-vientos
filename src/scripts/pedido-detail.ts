import { wireDireccionPedidoModals } from "@/scripts/direccion-pedido-modal";
import { wireClienteModal } from "@/scripts/cliente-modal";
import { wireContingenciaModal } from "@/scripts/contingencia-modal";
import { createPedidoDireccionController } from "@/scripts/pedido-direccion";
import { toast } from "@/components/starwind/toast";
import { formatDateTime, formatMoney } from "@/lib/domain/format";
import { labelEstado } from "@/lib/domain/pedidos";
import type { ClienteModalDetail } from "@/lib/clientes/update-pedido";
import type {
	CatalogItem,
	ContingenciaDetail,
	ItemPedidoDetail,
	PedidoHeaderDetail,
} from "@/lib/pedidos/detail";
import { escapeHtml, qs } from "@/lib/ui/html";
import {
	getStarwindSelectValue,
	onStarwindSelectChange,
	setStarwindSelectDisabled,
	setStarwindSelectValue,
} from "@/lib/ui/starwind-select";
import {
	notifySaveError,
	patchJson,
	setupBeforeUnload,
	setupSaveBar,
} from "@/scripts/list-common";
import {
	$canEdit,
	$comisionPreview,
	$contingencias,
	$dirtyCount,
	$editable,
	$items,
	$saving,
	$totalPreview,
	addItem,
	closeContingencia,
	commitSaved,
	removeContingencia,
	editItemQty,
	editPedidoField,
	getCatalog,
	getPedido,
	initPedido,
	removeItem,
	revertAll,
	recalculatePricesForTipoVenta,
	setCliente,
	toUpdatePatch,
	type PedidoWorking,
} from "@/stores/pedido";

type Boot = {
	pedido: PedidoHeaderDetail;
	cliente: ClienteModalDetail | null;
	items: ItemPedidoDetail[];
	contingencias: ContingenciaDetail[];
	catalog: CatalogItem[];
	canEdit: boolean;
	editable: boolean;
};

type SaveResponse = {
	ok: true;
	pedido: Partial<PedidoHeaderDetail>;
	items: ItemPedidoDetail[];
	contingencias: ContingenciaDetail[];
};

async function fetchPrecio(presentacionId: string, tipoVenta: string) {
	const res = await fetch(
		`/api/catalogo/precio?presentacion_id=${encodeURIComponent(presentacionId)}&tipo_venta=${encodeURIComponent(tipoVenta)}`,
	);
	if (!res.ok) return null;
	const data = (await res.json()) as { precio: number | null };
	return data.precio;
}

async function loadClienteDetail(id: string): Promise<ClienteModalDetail | null> {
	try {
		const res = await fetch(`/api/clientes/${encodeURIComponent(id)}`);
		if (!res.ok) return null;
		const data = (await res.json()) as { cliente?: ClienteModalDetail };
		return data.cliente ?? null;
	} catch {
		return null;
	}
}

function renderItems() {
	const tbody = qs<HTMLTableSectionElement>("#items-body");
	const items = $items.get();
	const canEditItems = $canEdit.get() && $editable.get();

	tbody.replaceChildren();

	if (items.length === 0) {
		const tr = document.createElement("tr");
		tr.innerHTML = `<td colspan="${canEditItems ? 5 : 4}" class="text-muted-foreground p-4 text-center">Sin ítems.</td>`;
		tbody.appendChild(tr);
		return;
	}

	for (const item of items) {
		const tr = document.createElement("tr");
		const qtyCell = canEditItems
			? `<input type="number" min="0.001" step="0.001" value="${item.cantidad}" data-item-qty="${item.key}" class="border-input bg-background w-24 rounded-md border px-2 py-1 text-right text-sm" />`
			: `<span>${item.cantidad}</span>`;
		const actionCell = canEditItems
			? `<button type="button" data-remove-item="${item.key}" class="text-error text-sm hover:underline">Quitar</button>`
			: "";

		tr.innerHTML = `
			<td class="p-2">${item.producto_nombre}<div class="text-muted-foreground text-xs">${item.sku}</div></td>
			<td class="p-2 text-right">${qtyCell}</td>
			<td class="p-2 text-right">${formatMoney(item.precio_unitario)}</td>
			<td class="p-2 text-right">${formatMoney(item.subtotal)}</td>
			${canEditItems ? `<td class="p-2 text-right">${actionCell}</td>` : ""}
		`;
		tbody.appendChild(tr);
	}

	tbody.querySelectorAll<HTMLInputElement>("[data-item-qty]").forEach((input) => {
		input.addEventListener("change", () => {
			const key = input.dataset.itemQty;
			if (!key) return;
			const cantidad = Number(input.value);
			if (!Number.isFinite(cantidad) || cantidad <= 0) {
				input.value = String($items.get().find((i) => i.key === key)?.cantidad ?? 1);
				return;
			}
			editItemQty(key, cantidad);
		});
	});

	tbody.querySelectorAll<HTMLButtonElement>("[data-remove-item]").forEach((btn) => {
		btn.addEventListener("click", () => {
			const key = btn.dataset.removeItem;
			if (key) removeItem(key);
		});
	});
}

function renderTotals() {
	const totalEl = qs<HTMLElement>("#pedido-total");
	totalEl.textContent = formatMoney($totalPreview.get());
	const comisionEl = document.querySelector<HTMLElement>("#pedido-comision");
	if (comisionEl) {
		comisionEl.textContent = formatMoney($comisionPreview.get());
	}
}

function renderContingenciasStatus() {
	const badge = document.querySelector<HTMLElement>("#pedido-contingencias-badge");
	if (!badge) return;
	const active = Boolean(getPedido().tiene_contingencias_activas);
	badge.classList.toggle("hidden", !active);
}

function renderContingencias(
	contingenciaModal: { openEdit: (key: string) => void } = { openEdit: () => {} },
) {
	const tbody = document.querySelector<HTMLTableSectionElement>("#contingencias-body");
	if (!tbody) return;

	const list = $contingencias.get();
	const canEdit = $canEdit.get();
	const colSpan = canEdit ? 6 : 5;

	tbody.replaceChildren();

	if (list.length === 0) {
		const tr = document.createElement("tr");
		tr.innerHTML = `<td colspan="${colSpan}" class="text-muted-foreground p-4 text-center">Sin contingencias.</td>`;
		tbody.appendChild(tr);
		renderContingenciasStatus();
		return;
	}

	for (const c of list) {
		const tr = document.createElement("tr");
		const estadoBadge =
			c.estado === "resuelta"
				? "bg-success text-success-foreground"
				: "bg-warning text-warning-foreground";
		const actions = canEdit
			? `<td class="p-2 text-right whitespace-nowrap">
					<button type="button" data-edit-contingencia="${escapeHtml(c.key)}" class="text-sm hover:underline">Editar</button>
					${
						c.estado !== "resuelta"
							? ` · <button type="button" data-close-contingencia="${escapeHtml(c.key)}" class="text-sm hover:underline">Cerrar</button>`
							: ""
					}
					 · <button type="button" data-remove-contingencia="${escapeHtml(c.key)}" class="text-error text-sm hover:underline">Eliminar</button>
				</td>`
			: "";

		tr.innerHTML = `
			<td class="p-2 capitalize">${escapeHtml(labelEstado(c.tipo))}</td>
			<td class="p-2">${escapeHtml(c.descripcion ?? "—")}</td>
			<td class="p-2">
				<span class="inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium capitalize ${estadoBadge}">
					${escapeHtml(labelEstado(c.estado))}
				</span>
			</td>
			<td class="p-2 text-muted-foreground">${escapeHtml(formatDateTime(c.created_at))}</td>
			<td class="p-2 text-muted-foreground">${escapeHtml(formatDateTime(c.resuelto_at))}</td>
			${actions}
		`;
		tbody.appendChild(tr);
	}

	tbody.querySelectorAll<HTMLButtonElement>("[data-edit-contingencia]").forEach((btn) => {
		btn.addEventListener("click", () => {
			const key = btn.dataset.editContingencia;
			if (key) contingenciaModal.openEdit(key);
		});
	});

	tbody.querySelectorAll<HTMLButtonElement>("[data-close-contingencia]").forEach((btn) => {
		btn.addEventListener("click", () => {
			const key = btn.dataset.closeContingencia;
			if (key) closeContingencia(key);
		});
	});

	tbody.querySelectorAll<HTMLButtonElement>("[data-remove-contingencia]").forEach((btn) => {
		btn.addEventListener("click", () => {
			const key = btn.dataset.removeContingencia;
			if (key) removeContingencia(key);
		});
	});

	renderContingenciasStatus();
}

function syncHeaderFieldToDom(el: HTMLElement, pedido: PedidoWorking) {
	const field = el.dataset.headerField;
	if (!field) return;

	if (el.classList.contains("starwind-select") || el.dataset.slot === "select") {
		if (field === "cliente_id") {
			setStarwindSelectValue(el.id, pedido.cliente?.id ?? "");
			return;
		}
		const value = pedido[field as keyof PedidoWorking];
		setStarwindSelectValue(el.id, String(value ?? ""));
		return;
	}

	if (!(el instanceof HTMLInputElement || el instanceof HTMLTextAreaElement)) return;

	if (field === "cliente_id") {
		el.value = pedido.cliente?.id ?? "";
		return;
	}
	const value = pedido[field as keyof PedidoWorking];
	if (el instanceof HTMLInputElement && el.type === "number") {
		el.value = String(value ?? "");
	} else {
		el.value = String(value ?? "");
	}
}

function applyHeaderFieldChange(field: string, rawValue: string, label = "") {
	if (field === "cliente_id") {
		const id = rawValue || null;
		if (!id) {
			setCliente(null);
			return;
		}
		const cached = getPedido().cliente;
		// Already hydrated (boot / modal) — don't clobber with a placeholder.
		if (cached?.id === id && cached.categoria) return;
		setCliente({
			id,
			razon_social: label.trim() || id,
			cuit_dni: null,
			tipo_cliente: "minorista",
			categoria: "particular",
			condicion_pago: "contado",
			direccion: null,
			localidad: null,
			contacto_telefono: null,
		});
		void loadClienteDetail(id).then((cliente) => {
			if (cliente && getPedido().cliente?.id === id) setCliente(cliente);
		});
		return;
	}

	let value: string | number | null = rawValue;
	if (field === "comision_pct") value = Number(rawValue);
	if (field === "vendedor_id") value = rawValue || null;
	if (field === "fecha_entrega_estimada") value = rawValue || null;
	if (field === "notas") value = rawValue.trim() || null;

	editPedidoField(field as keyof PedidoWorking, value as never);

	if (field === "tipo_venta") {
		const tipoVenta = String(value);
		if ($items.get().length === 0) return;

		setStarwindSelectDisabled("tipo_venta", true);
		void recalculatePricesForTipoVenta(tipoVenta, fetchPrecio)
			.then((result) => {
				if (!result.ok) {
					toast.error(result.message, { title: "Precios" });
				}
			})
			.finally(() => {
				setStarwindSelectDisabled("tipo_venta", false);
			});
	}
}

function wireHeaderFields() {
	document.querySelectorAll<HTMLElement>("[data-header-field]").forEach((el) => {
		const field = el.dataset.headerField;
		if (!field) return;

		if (el.classList.contains("starwind-select") || el.dataset.slot === "select") {
			onStarwindSelectChange(el.id, ({ value, label }) => {
				applyHeaderFieldChange(field, value, label);
			});
			return;
		}

		if (!(el instanceof HTMLInputElement || el instanceof HTMLTextAreaElement)) return;

		el.addEventListener("change", () => {
			applyHeaderFieldChange(field, el.value);
		});
	});
}

async function saveChanges(contingenciaModal: { openEdit: (key: string) => void }) {
	const pedido = getPedido();
	if (!pedido.id) return;

	const payload = toUpdatePatch();
	if (
		!payload.header &&
		!payload.items &&
		!payload.contingencias &&
		!payload.recalcular_precios
	) {
		return;
	}

	const loadingId = toast.loading("Guardando…");
	$saving.set(true);

	try {
		const result = await patchJson<SaveResponse>(`/api/pedidos/${pedido.id}`, payload);
		commitSaved(result.pedido, result.items, undefined, result.contingencias);
		renderItems();
		renderTotals();
		renderContingencias(contingenciaModal);
		toast.update(loadingId, {
			variant: "success",
			title: "Pedido actualizado",
			description: `Pedido #${pedido.numero}`,
		});
	} catch (err) {
		const message = err instanceof Error ? err.message : "Error al guardar";
		notifySaveError(loadingId, message);
	} finally {
		$saving.set(false);
	}
}

async function recalcularPrecios() {
	const pedido = getPedido();
	if (!pedido.id) return;

	const loadingId = toast.loading("Recalculando precios…");
	$saving.set(true);

	try {
		const result = await patchJson<SaveResponse>(`/api/pedidos/${pedido.id}`, {
			recalcular_precios: true,
		});
		commitSaved(result.pedido, result.items, undefined, result.contingencias);
		renderItems();
		renderTotals();
		toast.update(loadingId, {
			variant: "success",
			title: "Precios actualizados",
			description: "Se aplicó la lista vigente a todos los ítems.",
		});
	} catch (err) {
		const message = err instanceof Error ? err.message : "Error al recalcular";
		notifySaveError(loadingId, message);
	} finally {
		$saving.set(false);
	}
}

function init() {
	const boot = JSON.parse(qs<HTMLScriptElement>("#pedido-boot").textContent || "{}") as Boot;
	initPedido({
		mode: "edit",
		pedido: boot.pedido,
		items: boot.items,
		cliente: boot.cliente,
		contingencias: boot.contingencias ?? [],
		catalog: boot.catalog,
		canEdit: boot.canEdit,
		editable: boot.editable,
	});

	let direccionModals = { updateButtons: () => {} };
	const direccionController = createPedidoDireccionController({
		savedFormatted: boot.pedido.direccion_entrega,
		onDireccionChange: (formatted) => {
			editPedidoField("direccion_entrega", formatted);
		},
		onAddressesLoaded: () => direccionModals.updateButtons(),
	});
	direccionModals =
		wireDireccionPedidoModals({
			onSaved: (direccionId) => {
				const clienteId = getPedido().cliente?.id;
				if (!clienteId) return;
				void direccionController.loadForCliente(clienteId, false, direccionId).then(() => {
					direccionController.selectDireccion(direccionId);
				});
			},
		}) ?? direccionModals;

	const clienteModal = wireClienteModal({
		onSaved: (cliente) => {
			setCliente(cliente);
			void direccionController.loadForCliente(cliente.id, false);
		},
	});

	const contingenciaModal = wireContingenciaModal({
		onSaved: () => renderContingencias(contingenciaModal),
	});

	$items.subscribe(renderItems);
	$totalPreview.subscribe(renderTotals);
	$comisionPreview.subscribe(renderTotals);
	$contingencias.subscribe(() => renderContingencias(contingenciaModal));

	wireHeaderFields();
	renderItems();
	renderTotals();
	renderContingencias(contingenciaModal);

	const addBtn = document.querySelector<HTMLButtonElement>("#add-linea");
	if (addBtn) {
		addBtn.addEventListener("click", async () => {
			const errorEl = qs<HTMLElement>("#lineas-error");
			errorEl.textContent = "";

			const presentacionId = getStarwindSelectValue("presentacion_id");
			const cantidad = Number(qs<HTMLInputElement>("#cantidad").value);
			const pedido = getPedido();

			const catalogItem = getCatalog().find((c) => c.presentacion_id === presentacionId);
			if (!catalogItem || !Number.isFinite(cantidad) || cantidad <= 0) {
				errorEl.textContent = "Elegí presentación y cantidad válidas.";
				return;
			}

			addBtn.disabled = true;
			try {
				const precio = await fetchPrecio(presentacionId, String(pedido.tipo_venta));
				if (precio == null) {
					errorEl.textContent = "No hay precio vigente para esa presentación.";
					return;
				}
				addItem({
					presentacion_id: presentacionId,
					cantidad,
					precio_unitario: precio,
					subtotal: Math.round(precio * cantidad * 100) / 100,
					sku: catalogItem.sku,
					producto_nombre: catalogItem.nombre,
					producto_codigo: catalogItem.producto_codigo,
				});
				qs<HTMLInputElement>("#cantidad").value = "1";
			} finally {
				addBtn.disabled = false;
			}
		});
	}

	const recalcBtn = document.querySelector<HTMLButtonElement>("#recalcular-precios-btn");
	recalcBtn?.addEventListener("click", () => void recalcularPrecios());

	setupBeforeUnload($dirtyCount);
	setupSaveBar({
		$dirtyCount,
		$saving,
		onSave: () => void saveChanges(contingenciaModal),
		onRevert: () => {
			const hadDirty = $dirtyCount.get() > 0;
			revertAll();
			renderItems();
			renderTotals();
			renderContingencias(contingenciaModal);
			const pedido = getPedido();
			document
				.querySelectorAll<HTMLElement>("[data-header-field]")
				.forEach((el) => syncHeaderFieldToDom(el, pedido));
			direccionController.setSavedFormatted(pedido.direccion_entrega);
			if (pedido.cliente?.id) {
				void direccionController.loadForCliente(pedido.cliente.id, false);
			}
			clienteModal.updateButton();
			direccionModals.updateButtons();
			if (hadDirty) toast.info("Cambios descartados");
		},
	});
}

init();
