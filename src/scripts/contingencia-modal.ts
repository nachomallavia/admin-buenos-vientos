import {
	addContingencia,
	editContingencia,
	getContingenciaByKey,
	type ContingenciaWorking,
} from "@/stores/pedido";

function qs<T extends HTMLElement>(sel: string): T | null {
	return document.querySelector(sel) as T | null;
}

function closeDialog(id: string) {
	qs<HTMLElement>(`#${id}`)?.dispatchEvent(new Event("dialog:close"));
}

function openDialog(id: string) {
	qs<HTMLElement>(`#${id}`)?.dispatchEvent(new Event("dialog:open"));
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

function setModeUi(mode: "create" | "edit") {
	const title = qs<HTMLElement>("#contingencia-dialog-title");
	const description = qs<HTMLElement>("#contingencia-dialog-description");
	const submit = qs<HTMLButtonElement>("#contingencia-form-submit");
	const modeInput = qs<HTMLInputElement>("#contingencia_form_mode");
	if (modeInput) modeInput.value = mode;

	if (mode === "create") {
		if (title) title.textContent = "Nueva contingencia";
		if (description) {
			description.textContent =
				"Completá los datos. Los cambios se guardan con Guardar del pedido.";
		}
		if (submit) submit.textContent = "Agregar";
	} else {
		if (title) title.textContent = "Editar contingencia";
		if (description) {
			description.textContent =
				"Modificá los datos. Los cambios se guardan con Guardar del pedido.";
		}
		if (submit) submit.textContent = "Aplicar";
	}
}

function fillForm(form: HTMLFormElement, c: ContingenciaWorking) {
	setField(form, "key", c.key);
	setField(form, "tipo", c.tipo);
	setField(form, "estado", c.estado);
	setField(form, "descripcion", c.descripcion);
}

function resetCreateForm(form: HTMLFormElement) {
	form.reset();
	setField(form, "key", "");
	setField(form, "estado", "abierta");
	setModeUi("create");
	const errorEl = qs<HTMLElement>("#contingencia-form-error");
	if (errorEl) errorEl.textContent = "";
}

export type ContingenciaModalOptions = {
	btnCreateId?: string;
	onSaved?: () => void;
};

export function wireContingenciaModal(opts: ContingenciaModalOptions = {}) {
	const dialogId = "contingencia-dialog";
	const form = qs<HTMLFormElement>("#contingencia-form");
	const errorEl = qs<HTMLElement>("#contingencia-form-error");
	const btnCreate = qs<HTMLButtonElement>(`#${opts.btnCreateId ?? "btn-crear-contingencia"}`);

	if (!form) {
		return {
			openCreate: () => {},
			openEdit: (_key: string) => {},
		};
	}

	const formEl = form;

	function openCreate() {
		resetCreateForm(formEl);
		openDialog(dialogId);
	}

	function openEdit(key: string) {
		const c = getContingenciaByKey(key);
		if (!c) return;
		if (errorEl) errorEl.textContent = "";
		setModeUi("edit");
		fillForm(formEl, c);
		openDialog(dialogId);
	}

	btnCreate?.addEventListener("click", openCreate);

	formEl.addEventListener("submit", (event) => {
		event.preventDefault();
		if (errorEl) errorEl.textContent = "";

		const mode =
			(qs<HTMLInputElement>("#contingencia_form_mode")?.value as "create" | "edit") ?? "create";
		const formData = new FormData(formEl);
		const key = formData.get("key")?.toString() || "";
		const tipo = formData.get("tipo")?.toString() ?? "";
		const estado = formData.get("estado")?.toString() ?? "abierta";
		const descripcion = formData.get("descripcion")?.toString()?.trim() || null;

		if (!tipo) {
			if (errorEl) errorEl.textContent = "Elegí un tipo de contingencia.";
			return;
		}

		if (mode === "create") {
			addContingencia({ tipo, descripcion, estado });
		} else {
			if (!key) {
				if (errorEl) errorEl.textContent = "No se encontró la contingencia.";
				return;
			}
			editContingencia(key, { tipo, descripcion, estado });
		}

		opts.onSaved?.();
		closeDialog(dialogId);
		if (mode === "create") resetCreateForm(formEl);
	});

	return { openCreate, openEdit };
}
