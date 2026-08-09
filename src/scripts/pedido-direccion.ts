import type { DireccionCliente } from "@/lib/clientes/direcciones";
import {
	DIRECCION_LEGACY_ID,
	defaultDireccionId,
	direccionById,
	matchDireccionGuardada,
	optionLabel,
} from "@/lib/clientes/direcciones";

export type PedidoDireccionControllerOptions = {
	clienteSelectId?: string;
	direccionSelectId?: string;
	hiddenInputId?: string;
	fichaId?: string;
	linksId?: string;
	emptyId?: string;
	linkEditarId?: string;
	linkNuevaId?: string;
	onAddressesLoaded?: () => void;
	/** When set, sync formatted value to pedido header store */
	onDireccionChange?: (formatted: string | null) => void;
	/** Initial saved snapshot for edit mode */
	savedFormatted?: string | null;
};

function qs<T extends HTMLElement>(sel: string): T | null {
	return document.querySelector(sel) as T | null;
}

function renderFicha(container: HTMLElement, d: DireccionCliente | null) {
	if (!d) {
		container.classList.add("hidden");
		container.replaceChildren();
		return;
	}
	container.classList.remove("hidden");

	const alias = d.alias?.trim();
	const parts: string[] = [];
	if (alias && d.id !== DIRECCION_LEGACY_ID) {
		parts.push(`<p class="font-medium">${escapeHtml(alias)}</p>`);
	}
	if (d.id === DIRECCION_LEGACY_ID) {
		parts.push(`<p class="text-muted-foreground text-xs">No coincide con direcciones del cliente</p>`);
	}
	parts.push(`<p>${escapeHtml(d.direccion)}</p>`);
	if (d.localidad) {
		parts.push(`<p class="text-muted-foreground">${escapeHtml(d.localidad)}</p>`);
	}
	container.innerHTML = parts.join("");
}

function escapeHtml(text: string) {
	return text
		.replaceAll("&", "&amp;")
		.replaceAll("<", "&lt;")
		.replaceAll(">", "&gt;")
		.replaceAll('"', "&quot;");
}

export function createPedidoDireccionController(opts: PedidoDireccionControllerOptions = {}) {
	const clienteSelect = qs<HTMLSelectElement>(`#${opts.clienteSelectId ?? "cliente_id"}`);
	const direccionSelect = qs<HTMLSelectElement>(`#${opts.direccionSelectId ?? "direccion_select"}`);
	const hiddenInput = qs<HTMLInputElement>(`#${opts.hiddenInputId ?? "direccion_entrega"}`);
	const ficha = qs<HTMLElement>(`#${opts.fichaId ?? "direccion-ficha"}`);
	const links = qs<HTMLElement>(`#${opts.linksId ?? "direccion-links"}`);
	const empty = qs<HTMLElement>(`#${opts.emptyId ?? "direccion-empty"}`);

	if (!clienteSelect || !direccionSelect || !hiddenInput || !ficha) {
		return {
			loadForCliente: async () => {},
			setSavedFormatted: () => {},
			selectDireccion: () => {},
			destroy: () => {},
		};
	}

	const clienteEl = clienteSelect;
	const direccionEl = direccionSelect;
	const hiddenEl = hiddenInput;
	const fichaEl = ficha;

	let direcciones: DireccionCliente[] = [];
	let legacyFormatted = opts.savedFormatted ?? null;

	function setSavedFormatted(formatted: string | null) {
		legacyFormatted = formatted;
	}

	function notifyLoaded() {
		opts.onAddressesLoaded?.();
	}

	function applySelection(selectedId: string | null) {
		const d = selectedId
			? direccionById(selectedId, direcciones, legacyFormatted)
			: null;
		renderFicha(fichaEl, d);
		const formatted = d?.formatted ?? null;
		hiddenEl.value = formatted ?? "";
		opts.onDireccionChange?.(formatted);
	}

	function populateSelect(preferredId?: string | null) {
		direccionEl.replaceChildren();

		if (direcciones.length === 0) {
			direccionEl.disabled = true;
			const opt = document.createElement("option");
			opt.value = "";
			opt.textContent = "Sin direcciones";
			direccionEl.appendChild(opt);
			links?.classList.remove("hidden");
			empty?.classList.remove("hidden");
			const btnEdit = qs<HTMLButtonElement>(`#${opts.linkEditarId ?? "btn-editar-direccion"}`);
			const btnNueva = qs<HTMLButtonElement>(`#${opts.linkNuevaId ?? "btn-nueva-direccion"}`);
			if (btnEdit) {
				btnEdit.disabled = true;
				btnEdit.classList.add("hidden");
			}
			if (btnNueva) {
				btnNueva.classList.remove("hidden");
			}
			applySelection(null);
			return;
		}

		direccionEl.disabled = false;
		links?.classList.remove("hidden");
		empty?.classList.add("hidden");
		const btnEdit = qs<HTMLButtonElement>(`#${opts.linkEditarId ?? "btn-editar-direccion"}`);
		if (btnEdit) btnEdit.classList.remove("hidden");

		const matched =
			preferredId ??
			matchDireccionGuardada(legacyFormatted, direcciones) ??
			defaultDireccionId(direcciones);

		if (matched === DIRECCION_LEGACY_ID && legacyFormatted?.trim()) {
			const legacyOpt = document.createElement("option");
			legacyOpt.value = DIRECCION_LEGACY_ID;
			legacyOpt.textContent = "Dirección del pedido (sin match)";
			direccionEl.appendChild(legacyOpt);
		}

		for (const d of direcciones) {
			const opt = document.createElement("option");
			opt.value = d.id;
			opt.textContent = optionLabel(d);
			if (d.id === matched) opt.selected = true;
			direccionEl.appendChild(opt);
		}

		applySelection(matched);
	}

	async function loadForCliente(clienteId: string, resetLegacy = false, preferredId?: string | null) {
		if (!clienteId) {
			direcciones = [];
			populateSelect(null);
			direccionEl.disabled = true;
			links?.classList.add("hidden");
			notifyLoaded();
			return;
		}

		if (resetLegacy) legacyFormatted = null;

		try {
			const res = await fetch(`/api/clientes/${encodeURIComponent(clienteId)}/direcciones`);
			if (!res.ok) throw new Error("fetch_failed");
			const data = (await res.json()) as { direcciones: DireccionCliente[] };
			direcciones = data.direcciones ?? [];
		} catch {
			direcciones = [];
		}

		populateSelect(
			preferredId ?? (resetLegacy ? defaultDireccionId(direcciones) : undefined),
		);
		notifyLoaded();
	}

	const onClienteChange = () => {
		void loadForCliente(clienteEl.value, true);
	};

	const onDireccionChange = () => {
		applySelection(direccionEl.value || null);
	};

	clienteEl.addEventListener("change", onClienteChange);
	direccionEl.addEventListener("change", onDireccionChange);

	if (clienteEl.value) {
		void loadForCliente(clienteEl.value, false);
	} else {
		direccionEl.disabled = true;
		notifyLoaded();
	}

	return {
		loadForCliente,
		setSavedFormatted,
		selectDireccion: (id: string) => {
			direccionEl.value = id;
			applySelection(id);
			notifyLoaded();
		},
		destroy: () => {
			clienteEl.removeEventListener("change", onClienteChange);
			direccionEl.removeEventListener("change", onDireccionChange);
		},
	};
}
