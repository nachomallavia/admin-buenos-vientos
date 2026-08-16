import { wireDireccionPedidoModals } from "@/scripts/direccion-pedido-modal";
import { applyClienteTipoVenta, wireClienteModal } from "@/scripts/cliente-modal";
import { createPedidoDireccionController } from "@/scripts/pedido-direccion";
import { formatMoney } from "@/lib/domain/format";
import type { ClienteModalDetail } from "@/lib/clientes/update-pedido";
import type { CatalogItem } from "@/lib/pedidos/detail";
import {
	getStarwindSelectValue,
	onStarwindSelectChange,
	setStarwindSelectDisabled,
	setStarwindSelectValue,
} from "@/lib/ui/starwind-select";
import {
	$items,
	$totalPreview,
	addItem,
	editPedidoField,
	getCatalog,
	getPedido,
	initPedido,
	recalculatePricesForTipoVenta,
	removeItem,
	setCliente,
	toCreateItemsPayload,
} from "@/stores/pedido";

function qs<T extends HTMLElement>(sel: string) {
	const el = document.querySelector(sel);
	if (!el) throw new Error(`Missing ${sel}`);
	return el as T;
}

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

function render() {
	const tbody = qs<HTMLTableSectionElement>("#items-body");
	const totalEl = qs<HTMLElement>("#pedido-total");
	const itemsInput = qs<HTMLInputElement>("#items-json");
	const items = $items.get();

	tbody.replaceChildren();
	for (const linea of items) {
		const tr = document.createElement("tr");
		const label = linea.producto_codigo
			? `${linea.producto_codigo} · ${linea.producto_nombre}`
			: linea.producto_nombre;
		tr.innerHTML = `
			<td>${label}<div class="text-muted-foreground text-xs">${linea.sku}</div></td>
			<td class="text-right">${linea.cantidad}</td>
			<td class="text-right">${formatMoney(linea.precio_unitario)}</td>
			<td class="text-right">${formatMoney(linea.subtotal)}</td>
			<td class="text-right"><button type="button" data-remove="${linea.key}" class="text-error text-sm hover:underline">Quitar</button></td>
		`;
		tbody.appendChild(tr);
	}

	totalEl.textContent = formatMoney($totalPreview.get());
	itemsInput.value = JSON.stringify(toCreateItemsPayload());

	tbody.querySelectorAll<HTMLButtonElement>("[data-remove]").forEach((btn) => {
		btn.addEventListener("click", () => {
			const key = btn.dataset.remove;
			if (key) removeItem(key);
		});
	});
}

function wireCreateHeader() {
	const fechaInput = document.querySelector<HTMLInputElement>("#fecha_entrega_estimada");
	const notasInput = document.querySelector<HTMLTextAreaElement>("#notas");

	onStarwindSelectChange("cliente_id", ({ value, label }) => {
		const id = value || null;
		if (!id) {
			setCliente(null);
			return;
		}
		const cached = getPedido().cliente;
		// Already set by modal save — keep full detail, just align tipo_venta.
		if (cached?.id === id && cached.categoria) {
			applyClienteTipoVenta(cached);
			return;
		}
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
			if (cliente && getPedido().cliente?.id === id) {
				setCliente(cliente);
				applyClienteTipoVenta(cliente);
			}
		});
	});

	onStarwindSelectChange("tipo_venta", ({ value: tipoVenta }) => {
		editPedidoField("tipo_venta", tipoVenta);
		const errorEl = qs<HTMLElement>("#lineas-error");
		errorEl.textContent = "";
		if ($items.get().length === 0) return;

		setStarwindSelectDisabled("tipo_venta", true);
		void recalculatePricesForTipoVenta(tipoVenta, fetchPrecio)
			.then((result) => {
				if (!result.ok) errorEl.textContent = result.message;
			})
			.finally(() => {
				setStarwindSelectDisabled("tipo_venta", false);
			});
	});

	onStarwindSelectChange("vendedor_id", ({ value }) => {
		editPedidoField("vendedor_id", value || null);
	});
	onStarwindSelectChange("modalidad_entrega", ({ value }) => {
		editPedidoField("modalidad_entrega", value);
	});
	fechaInput?.addEventListener("change", () => {
		editPedidoField("fecha_entrega_estimada", fechaInput.value || null);
	});
	notasInput?.addEventListener("change", () => {
		editPedidoField("notas", notasInput.value.trim() || null);
	});
}

function init() {
	const catalog = JSON.parse(
		qs<HTMLScriptElement>("#catalog-data").textContent || "[]",
	) as CatalogItem[];
	initPedido({ mode: "create", catalog });

	let direccionModals = { updateButtons: () => {} };
	const direccionController = createPedidoDireccionController({
		onDireccionChange: (formatted) => {
			editPedidoField("direccion_entrega", formatted);
		},
		onAddressesLoaded: () => direccionModals.updateButtons(),
	});
	direccionModals =
		wireDireccionPedidoModals({
			onSaved: (direccionId) => {
				const clienteId = getPedido().cliente?.id ?? getStarwindSelectValue("cliente_id");
				if (!clienteId) return;
				void direccionController.loadForCliente(clienteId, false, direccionId).then(() => {
					direccionController.selectDireccion(direccionId);
				});
			},
		}) ?? direccionModals;

	wireClienteModal({
		onSaved: (cliente) => {
			setCliente(cliente);
			void direccionController.loadForCliente(cliente.id, false);
		},
	});

	wireCreateHeader();

	const prefillClienteId = new URLSearchParams(window.location.search).get("cliente_id")?.trim();
	if (prefillClienteId) {
		const option = document.querySelector(
			`#cliente_id [data-slot="select-item"][data-value="${CSS.escape(prefillClienteId)}"]`,
		);
		if (option) {
			setStarwindSelectValue("cliente_id", prefillClienteId);
		}
	}

	const cantidadInput = qs<HTMLInputElement>("#cantidad");
	const addBtn = qs<HTMLButtonElement>("#add-linea");
	const form = qs<HTMLFormElement>("#nuevo-pedido-form");
	const errorEl = qs<HTMLElement>("#lineas-error");

	$items.subscribe(render);
	$totalPreview.subscribe(render);
	render();

	addBtn.addEventListener("click", async () => {
		errorEl.textContent = "";
		const presentacionId = getStarwindSelectValue("presentacion_id");
		const cantidad = Number(cantidadInput.value);
		const tipoVenta = getStarwindSelectValue("tipo_venta");
		const item = getCatalog().find((c) => c.presentacion_id === presentacionId);

		if (!item || !Number.isFinite(cantidad) || cantidad <= 0) {
			errorEl.textContent = "Elegí presentación y cantidad válidas.";
			return;
		}

		addBtn.disabled = true;
		try {
			const precio = await fetchPrecio(presentacionId, tipoVenta);
			if (precio == null) {
				errorEl.textContent = "No hay precio vigente para esa presentación y tipo de venta.";
				return;
			}
			addItem({
				presentacion_id: presentacionId,
				sku: item.sku,
				producto_nombre: item.nombre,
				producto_codigo: item.producto_codigo,
				cantidad,
				precio_unitario: precio,
			});
			cantidadInput.value = "1";
		} finally {
			addBtn.disabled = false;
		}
	});

	form.addEventListener("submit", (event) => {
		if ($items.get().length === 0) {
			event.preventDefault();
			errorEl.textContent = "Agregá al menos un ítem.";
			return;
		}
		qs<HTMLInputElement>("#items-json").value = JSON.stringify(toCreateItemsPayload());
	});
}

init();
