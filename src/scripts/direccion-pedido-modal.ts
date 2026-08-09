import { DIRECCION_LEGACY_ID, DIRECCION_PRINCIPAL_ID } from "@/lib/clientes/direcciones";
import type { DireccionEntregaDetail } from "@/lib/clientes/direcciones-crud";
import {
	getStarwindSelectRoot,
	getStarwindSelectValue,
	onStarwindSelectChange,
} from "@/lib/ui/starwind-select";

const ERROR_MESSAGES: Record<string, string> = {
	missing: "Completá la dirección.",
	save: "No se pudo guardar la dirección.",
	invalid_body: "Datos inválidos.",
	unauthorized: "Sesión expirada.",
	not_found: "No se encontró la dirección.",
	no_cliente: "Elegí un cliente primero.",
	not_editable: "Esta dirección no se puede editar acá.",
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

function readPayload(form: HTMLFormElement) {
	const formData = new FormData(form);
	return {
		alias: formData.get("alias")?.toString() ?? null,
		direccion: formData.get("direccion")?.toString() ?? "",
		localidad: formData.get("localidad")?.toString() ?? null,
		predeterminada: formData.get("predeterminada") === "on",
	};
}

function setCheckbox(name: string, checked: boolean, form: HTMLFormElement) {
	const el = form.elements.namedItem(name);
	if (el instanceof HTMLInputElement && el.type === "checkbox") {
		el.checked = checked;
	}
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

function fillEditForm(form: HTMLFormElement, direccion: DireccionEntregaDetail) {
	setField(form, "direccion_id", direccion.id);
	setField(form, "alias", direccion.alias);
	setField(form, "direccion", direccion.direccion);
	setField(form, "localidad", direccion.localidad);
	setCheckbox("predeterminada", direccion.predeterminada, form);

	const aliasWrap = qs<HTMLElement>("#editar-direccion-alias-wrap");
	const predWrap = qs<HTMLElement>("#editar-direccion-predeterminada-wrap");
	const description = qs<HTMLElement>("#editar-direccion-description");

	if (direccion.is_principal) {
		aliasWrap?.classList.add("hidden");
		predWrap?.classList.add("hidden");
		if (description) {
			description.textContent = "Editás la dirección principal del cliente.";
		}
	} else {
		aliasWrap?.classList.remove("hidden");
		predWrap?.classList.remove("hidden");
		if (description) {
			description.textContent = "Modificá la dirección seleccionada.";
		}
	}
}

export type DireccionPedidoModalOptions = {
	clienteSelectId?: string;
	direccionSelectId?: string;
	onSaved?: (direccionId: string) => void;
};

export function wireDireccionPedidoModals(opts: DireccionPedidoModalOptions = {}) {
	const clienteSelectId = opts.clienteSelectId ?? "cliente_id";
	const direccionSelectId = opts.direccionSelectId ?? "direccion_select";
	const clienteRoot = getStarwindSelectRoot(clienteSelectId);
	const createForm = qs<HTMLFormElement>("#nueva-direccion-form");
	const editForm = qs<HTMLFormElement>("#editar-direccion-form");
	const createError = qs<HTMLElement>("#nueva-direccion-error");
	const editError = qs<HTMLElement>("#editar-direccion-error");
	const btnCreate = qs<HTMLButtonElement>("#btn-nueva-direccion");
	const btnEdit = qs<HTMLButtonElement>("#btn-editar-direccion");

	if (!clienteRoot || !createForm || !editForm) return;

	const createFormEl = createForm;
	const editFormEl = editForm;

	function getClienteId() {
		return getStarwindSelectValue(clienteSelectId);
	}

	function getSelectedDireccionId() {
		return getStarwindSelectValue(direccionSelectId);
	}

	function updateButtons() {
		const hasCliente = Boolean(getClienteId());
		if (btnCreate) {
			btnCreate.disabled = !hasCliente;
			btnCreate.classList.toggle("opacity-50", !hasCliente);
			btnCreate.classList.toggle("pointer-events-none", !hasCliente);
		}

		const selected = getSelectedDireccionId();
		const canEdit =
			hasCliente &&
			Boolean(selected) &&
			selected !== DIRECCION_LEGACY_ID &&
			selected !== "" &&
			!btnEdit?.classList.contains("hidden");
		if (btnEdit) {
			btnEdit.disabled = !canEdit;
			btnEdit.classList.toggle("opacity-50", !canEdit);
			btnEdit.classList.toggle("pointer-events-none", !canEdit);
		}
	}

	function resetCreateForm() {
		createFormEl.reset();
		if (createError) createError.textContent = "";
	}

	function openCreateModal() {
		const clienteId = getClienteId();
		if (!clienteId) {
			if (createError) createError.textContent = ERROR_MESSAGES.no_cliente;
			return;
		}
		resetCreateForm();
		openDialog("nueva-direccion-dialog");
	}

	async function openEditModal() {
		const clienteId = getClienteId();
		const direccionId = getSelectedDireccionId();
		if (!clienteId) {
			if (editError) editError.textContent = ERROR_MESSAGES.no_cliente;
			openDialog("editar-direccion-dialog");
			return;
		}
		if (!direccionId || direccionId === DIRECCION_LEGACY_ID) {
			if (editError) editError.textContent = ERROR_MESSAGES.not_editable;
			openDialog("editar-direccion-dialog");
			return;
		}

		if (editError) editError.textContent = "";
		if (btnEdit) btnEdit.disabled = true;

		try {
			const res = await fetch(
				`/api/clientes/${encodeURIComponent(clienteId)}/direcciones/${encodeURIComponent(direccionId)}`,
			);
			const data = (await res.json()) as { direccion?: DireccionEntregaDetail; error?: string };

			if (!res.ok || !data.direccion) {
				if (editError) {
					editError.textContent =
						ERROR_MESSAGES[data.error ?? "not_found"] ?? ERROR_MESSAGES.not_found;
				}
				openDialog("editar-direccion-dialog");
				return;
			}

			fillEditForm(editFormEl, data.direccion);
			openDialog("editar-direccion-dialog");
		} catch {
			if (editError) editError.textContent = ERROR_MESSAGES.not_found;
			openDialog("editar-direccion-dialog");
		} finally {
			updateButtons();
		}
	}

	btnCreate?.addEventListener("click", openCreateModal);
	btnEdit?.addEventListener("click", () => void openEditModal());

	document
		.querySelectorAll(
			'#nueva-direccion-dialog .starwind-dialog-trigger, .starwind-dialog-trigger[data-dialog-for="nueva-direccion-dialog"]',
		)
		.forEach((trigger) => {
			trigger.addEventListener("click", resetCreateForm);
		});

	onStarwindSelectChange(clienteSelectId, updateButtons);
	onStarwindSelectChange(direccionSelectId, updateButtons);
	updateButtons();

	createFormEl.addEventListener("submit", async (event) => {
		event.preventDefault();
		if (createError) createError.textContent = "";

		const clienteId = getClienteId();
		if (!clienteId) {
			if (createError) createError.textContent = ERROR_MESSAGES.no_cliente;
			return;
		}

		const payload = readPayload(createFormEl);
		const submitBtn = createFormEl.querySelector<HTMLButtonElement>('button[type="submit"]');
		if (submitBtn) submitBtn.disabled = true;

		try {
			const res = await fetch(`/api/clientes/${encodeURIComponent(clienteId)}/direcciones`, {
				method: "POST",
				headers: { "Content-Type": "application/json" },
				body: JSON.stringify(payload),
			});
			const data = (await res.json()) as { direccion?: DireccionEntregaDetail; error?: string };

			if (!res.ok || !data.direccion) {
				const code = data.error ?? "save";
				if (createError) createError.textContent = ERROR_MESSAGES[code] ?? ERROR_MESSAGES.save;
				return;
			}

			opts.onSaved?.(data.direccion.id);
			closeDialog("nueva-direccion-dialog");
			createFormEl.reset();
		} catch {
			if (createError) createError.textContent = ERROR_MESSAGES.save;
		} finally {
			if (submitBtn) submitBtn.disabled = false;
		}
	});

	editFormEl.addEventListener("submit", async (event) => {
		event.preventDefault();
		if (editError) editError.textContent = "";

		const clienteId = getClienteId();
		const formData = new FormData(editFormEl);
		const direccionId = formData.get("direccion_id")?.toString();
		if (!clienteId || !direccionId) {
			if (editError) editError.textContent = ERROR_MESSAGES.not_found;
			return;
		}

		const payload = readPayload(editFormEl);
		const submitBtn = editFormEl.querySelector<HTMLButtonElement>('button[type="submit"]');
		if (submitBtn) submitBtn.disabled = true;

		try {
			const res = await fetch(
				`/api/clientes/${encodeURIComponent(clienteId)}/direcciones/${encodeURIComponent(direccionId)}`,
				{
					method: "PATCH",
					headers: { "Content-Type": "application/json" },
					body: JSON.stringify(payload),
				},
			);
			const data = (await res.json()) as { direccion?: DireccionEntregaDetail; error?: string };

			if (!res.ok || !data.direccion) {
				const code = data.error ?? "save";
				if (editError) editError.textContent = ERROR_MESSAGES[code] ?? ERROR_MESSAGES.save;
				return;
			}

			opts.onSaved?.(data.direccion.id);
			closeDialog("editar-direccion-dialog");
		} catch {
			if (editError) editError.textContent = ERROR_MESSAGES.save;
		} finally {
			if (submitBtn) submitBtn.disabled = false;
		}
	});

	return { updateButtons };
}

export { DIRECCION_PRINCIPAL_ID };
