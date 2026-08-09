import type { ClienteModalDetail, ClientePedidoSummary } from "@/lib/clientes/update-pedido";
import { getPedido, setCliente } from "@/stores/pedido";

const ERROR_MESSAGES: Record<string, string> = {
	missing: "Completá la razón social.",
	tipo: "Tipo de cliente inválido.",
	categoria: "Categoría inválida.",
	save: "No se pudo guardar el cliente.",
	invalid_body: "Datos inválidos.",
	unauthorized: "Sesión expirada.",
	not_found: "No se encontró el cliente.",
};

function qs<T extends HTMLElement>(sel: string): T | null {
	return document.querySelector(sel) as T | null;
}

function closeDialog(id: string) {
	qs<HTMLElement>(`#${id}`)?.dispatchEvent(new Event("dialog:close"));
}

function openDialog(id: string) {
	qs<HTMLElement>(`#${id}`)?.dispatchEvent(new Event("dialog:open"));
}

function labelCliente(cliente: Pick<ClientePedidoSummary, "razon_social" | "localidad">) {
	return cliente.localidad
		? `${cliente.razon_social} · ${cliente.localidad}`
		: cliente.razon_social;
}

function readClienteFormPayload(form: HTMLFormElement) {
	const formData = new FormData(form);
	return {
		razon_social: formData.get("razon_social")?.toString() ?? "",
		tipo_cliente: formData.get("tipo_cliente")?.toString() ?? "minorista",
		categoria: formData.get("categoria")?.toString() ?? "particular",
		cuit_dni: formData.get("cuit_dni")?.toString() ?? null,
		direccion: formData.get("direccion")?.toString() ?? null,
		localidad: formData.get("localidad")?.toString() ?? null,
		contacto_telefono: formData.get("contacto_telefono")?.toString() ?? null,
	};
}

function setField(form: HTMLFormElement, name: string, value: string | null | undefined) {
	const el = form.elements.namedItem(name);
	if (
		el instanceof HTMLInputElement ||
		el instanceof HTMLSelectElement ||
		el instanceof HTMLTextAreaElement
	) {
		el.value = value ?? "";
	}
}

function fillClienteForm(form: HTMLFormElement, cliente: ClienteModalDetail) {
	setField(form, "cliente_id", cliente.id);
	setField(form, "razon_social", cliente.razon_social);
	setField(form, "cuit_dni", cliente.cuit_dni);
	setField(form, "tipo_cliente", cliente.tipo_cliente);
	setField(form, "categoria", cliente.categoria);
	setField(form, "direccion", cliente.direccion);
	setField(form, "localidad", cliente.localidad);
	setField(form, "contacto_telefono", cliente.contacto_telefono);
}

function setModeUi(mode: "create" | "edit") {
	const title = qs<HTMLElement>("#cliente-dialog-title");
	const description = qs<HTMLElement>("#cliente-dialog-description");
	const submit = qs<HTMLButtonElement>("#cliente-form-submit");
	const modeInput = qs<HTMLInputElement>("#cliente_form_mode");
	if (modeInput) modeInput.value = mode;

	if (mode === "create") {
		if (title) title.textContent = "Nuevo cliente";
		if (description) {
			description.textContent =
				"Completá los datos del cliente. Al guardar se seleccionará en el pedido.";
		}
		if (submit) submit.textContent = "Crear cliente";
	} else {
		if (title) title.textContent = "Editar cliente";
		if (description) {
			description.textContent =
				"Modificá los datos del cliente. Al guardar se actualizarán en el pedido.";
		}
		if (submit) submit.textContent = "Guardar cambios";
	}
}

export function syncClienteSelectOption(cliente: ClientePedidoSummary | ClienteModalDetail) {
	const select = qs<HTMLSelectElement>("#cliente_id");
	if (!select) return;

	let option = select.querySelector<HTMLOptionElement>(`option[value="${cliente.id}"]`);
	if (!option) {
		option = document.createElement("option");
		option.value = cliente.id;
		select.appendChild(option);
	}
	option.textContent = labelCliente(cliente);

	const changed = select.value !== cliente.id;
	select.value = cliente.id;
	if (changed) {
		select.dispatchEvent(new Event("change", { bubbles: true }));
	}
}

export function applyClienteTipoVenta(cliente: { tipo_cliente: string }) {
	const tipoVenta = qs<HTMLSelectElement>("#tipo_venta");
	if (
		tipoVenta &&
		(cliente.tipo_cliente === "minorista" || cliente.tipo_cliente === "mayorista")
	) {
		tipoVenta.value = cliente.tipo_cliente;
		tipoVenta.dispatchEvent(new Event("change", { bubbles: true }));
	}
}

export type ClienteModalOptions = {
	onSaved?: (cliente: ClienteModalDetail) => void;
	clienteSelectId?: string;
	btnCreateId?: string;
	btnEditId?: string;
};

export function wireClienteModal(opts: ClienteModalOptions = {}) {
	const dialogId = "cliente-dialog";
	const form = qs<HTMLFormElement>("#cliente-form");
	const errorEl = qs<HTMLElement>("#cliente-form-error");
	const btnCreate = qs<HTMLButtonElement>(`#${opts.btnCreateId ?? "btn-crear-cliente"}`);
	const btnEdit = qs<HTMLButtonElement>(`#${opts.btnEditId ?? "btn-editar-cliente"}`);
	const clienteSelect = qs<HTMLSelectElement>(`#${opts.clienteSelectId ?? "cliente_id"}`);

	if (!form) return { updateButton: () => {} };

	const formEl = form;

	function updateButton() {
		if (!btnEdit || !clienteSelect) return;
		const enabled = Boolean(clienteSelect.value);
		btnEdit.disabled = !enabled;
		btnEdit.classList.toggle("pointer-events-none", !enabled);
		btnEdit.classList.toggle("opacity-50", !enabled);
		if (enabled) btnEdit.removeAttribute("aria-disabled");
		else btnEdit.setAttribute("aria-disabled", "true");
	}

	function resetCreateForm() {
		formEl.reset();
		setField(formEl, "cliente_id", "");
		setModeUi("create");
		if (errorEl) errorEl.textContent = "";
	}

	btnCreate?.addEventListener("click", () => {
		resetCreateForm();
		openDialog(dialogId);
	});

	btnEdit?.addEventListener("click", async () => {
		const id = clienteSelect?.value;
		if (!id) return;

		if (errorEl) errorEl.textContent = "";
		setModeUi("edit");

		const cached = getPedido().cliente;
		if (cached && cached.id === id) {
			fillClienteForm(formEl, cached);
			openDialog(dialogId);
			return;
		}

		if (btnEdit) btnEdit.disabled = true;
		try {
			const res = await fetch(`/api/clientes/${encodeURIComponent(id)}`);
			const data = (await res.json()) as { cliente?: ClienteModalDetail; error?: string };

			if (!res.ok || !data.cliente) {
				if (errorEl) {
					errorEl.textContent =
						ERROR_MESSAGES[data.error ?? "not_found"] ?? ERROR_MESSAGES.not_found;
				}
				openDialog(dialogId);
				return;
			}

			setCliente(data.cliente);
			fillClienteForm(formEl, data.cliente);
			openDialog(dialogId);
		} catch {
			if (errorEl) errorEl.textContent = ERROR_MESSAGES.not_found;
			openDialog(dialogId);
		} finally {
			updateButton();
		}
	});

	clienteSelect?.addEventListener("change", updateButton);
	updateButton();

	formEl.addEventListener("submit", async (event) => {
		event.preventDefault();
		if (errorEl) errorEl.textContent = "";

		const mode =
			(qs<HTMLInputElement>("#cliente_form_mode")?.value as "create" | "edit") ?? "create";
		const formData = new FormData(formEl);
		const id = formData.get("cliente_id")?.toString() || "";
		const payload = readClienteFormPayload(formEl);
		const submitBtn = formEl.querySelector<HTMLButtonElement>('button[type="submit"]');
		if (submitBtn) submitBtn.disabled = true;

		try {
			const res =
				mode === "create"
					? await fetch("/api/clientes", {
							method: "POST",
							headers: { "Content-Type": "application/json" },
							body: JSON.stringify(payload),
						})
					: await fetch(`/api/clientes/${encodeURIComponent(id)}`, {
							method: "PATCH",
							headers: { "Content-Type": "application/json" },
							body: JSON.stringify(payload),
						});

			const data = (await res.json()) as {
				cliente?: ClientePedidoSummary;
				error?: string;
			};

			if (!res.ok || !data.cliente) {
				const code = data.error ?? "save";
				if (errorEl) {
					errorEl.textContent =
						ERROR_MESSAGES[code] ??
						(mode === "create"
							? "No se pudo crear el cliente."
							: "No se pudo guardar el cliente.");
				}
				return;
			}

			const detail: ClienteModalDetail = {
				id: data.cliente.id,
				razon_social: data.cliente.razon_social,
				localidad: data.cliente.localidad,
				tipo_cliente: data.cliente.tipo_cliente,
				cuit_dni: payload.cuit_dni,
				categoria: payload.categoria,
				direccion: payload.direccion,
				contacto_telefono: payload.contacto_telefono,
			};

			setCliente(detail);
			syncClienteSelectOption(data.cliente);
			if (mode === "create") applyClienteTipoVenta(data.cliente);
			opts.onSaved?.(detail);
			closeDialog(dialogId);
			if (mode === "create") formEl.reset();
		} catch {
			if (errorEl) errorEl.textContent = ERROR_MESSAGES.save;
		} finally {
			if (submitBtn) submitBtn.disabled = false;
			updateButton();
		}
	});

	return { updateButton };
}

export { labelCliente };
