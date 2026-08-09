/**
 * Utility store for filterable/sortable list screens.
 * Entity editors (pedido, cliente, producto) use dedicated working-document stores instead.
 */
import { atom, computed, type ReadableAtom } from "nanostores";

export type SortState<K extends string = string> = {
	key: K;
	dir: "asc" | "desc";
};

export type ListStore<T extends { id: string }, F, M = Record<string, never>> = {
	$rows: ReadableAtom<T[]>;
	$filters: ReadableAtom<F>;
	$sort: ReadableAtom<SortState>;
	$dirty: ReadableAtom<Record<string, Partial<T>>>;
	$selected: ReadableAtom<Set<string>>;
	$saving: ReadableAtom<boolean>;
	$error: ReadableAtom<string | null>;
	$meta: ReadableAtom<M>;
	$visible: ReadableAtom<T[]>;
	$dirtyCount: ReadableAtom<number>;
	$selectedCount: ReadableAtom<number>;
	init: (input: { rows: T[]; filters?: Partial<F>; meta?: M }) => void;
	setFilters: (filters: F) => void;
	setSort: (sort: SortState) => void;
	toggleSort: (key: string) => void;
	editField: <K extends keyof T>(id: string, field: K, value: T[K]) => void;
	revertRow: (id: string) => void;
	revertAll: () => void;
	commitSaved: (savedIds: string[]) => void;
	setSaving: (saving: boolean) => void;
	setError: (error: string | null) => void;
	getRow: (id: string) => T | undefined;
	isDirty: (id: string) => boolean;
	toggleSelected: (id: string) => void;
	selectVisible: (ids: string[], select: boolean) => void;
	clearSelection: () => void;
	isSelected: (id: string) => boolean;
};

export function createListStore<T extends { id: string }, F, M = Record<string, never>>(opts: {
	filter: (rows: T[], filters: F) => T[];
	sort: (rows: T[], sort: SortState) => T[];
	defaultSort: SortState;
	defaultFilters: F;
	defaultMeta?: M;
}): ListStore<T, F, M> {
	const $rows = atom<T[]>([]);
	const $filters = atom<F>(opts.defaultFilters);
	const $sort = atom<SortState>(opts.defaultSort);
	const $dirty = atom<Record<string, Partial<T>>>({});
	const $selected = atom<Set<string>>(new Set());
	const $saving = atom(false);
	const $error = atom<string | null>(null);
	const $meta = atom<M>((opts.defaultMeta ?? {}) as M);

	const $visible = computed([$rows, $filters, $sort], (rows, filters, sort) => {
		return opts.sort(opts.filter(rows, filters), sort);
	});

	const $dirtyCount = computed($dirty, (dirty) => Object.keys(dirty).length);
	const $selectedCount = computed($selected, (selected) => selected.size);

	function clearSelection() {
		$selected.set(new Set());
	}

	function init(input: { rows: T[]; filters?: Partial<F>; meta?: M }) {
		$rows.set(input.rows);
		$filters.set({ ...opts.defaultFilters, ...input.filters });
		$sort.set(opts.defaultSort);
		$dirty.set({});
		clearSelection();
		$saving.set(false);
		$error.set(null);
		if (input.meta) $meta.set(input.meta);
	}

	function setFilters(filters: F) {
		$filters.set(filters);
	}

	function setSort(sort: SortState) {
		$sort.set(sort);
	}

	function toggleSort(key: string) {
		const current = $sort.get();
		if (current.key === key) {
			setSort({ key, dir: current.dir === "asc" ? "desc" : "asc" });
		} else {
			setSort({ key, dir: "asc" });
		}
	}

	function editField<K extends keyof T>(id: string, field: K, value: T[K]) {
		const rows = $rows.get();
		const original = rows.find((r) => r.id === id);
		if (!original) return;

		const dirty = { ...$dirty.get() };
		const rowDirty = { ...dirty[id] };
		rowDirty[field] = value;

		if (original[field] === value) {
			delete rowDirty[field];
		}

		if (Object.keys(rowDirty).length === 0) {
			delete dirty[id];
		} else {
			dirty[id] = rowDirty;
		}

		$dirty.set(dirty);
		$error.set(null);
	}

	function revertRow(id: string) {
		const dirty = { ...$dirty.get() };
		delete dirty[id];
		$dirty.set(dirty);
	}

	function revertAll() {
		$dirty.set({});
		$error.set(null);
		clearSelection();
	}

	function commitSaved(savedIds: string[]) {
		const dirty = { ...$dirty.get() };
		const rows = $rows.get().map((row) => {
			if (!savedIds.includes(row.id)) return row;
			const changes = dirty[row.id];
			if (!changes) return row;
			delete dirty[row.id];
			return { ...row, ...changes };
		});
		$rows.set(rows);
		$dirty.set(dirty);
	}

	function getRow(id: string): T | undefined {
		const row = $rows.get().find((r) => r.id === id);
		if (!row) return undefined;
		return { ...row, ...$dirty.get()[id] };
	}

	function isDirty(id: string) {
		return id in $dirty.get();
	}

	function toggleSelected(id: string) {
		const next = new Set($selected.get());
		if (next.has(id)) next.delete(id);
		else next.add(id);
		$selected.set(next);
	}

	function selectVisible(ids: string[], select: boolean) {
		const next = new Set($selected.get());
		for (const id of ids) {
			if (select) next.add(id);
			else next.delete(id);
		}
		$selected.set(next);
	}

	function isSelected(id: string) {
		return $selected.get().has(id);
	}

	return {
		$rows,
		$filters,
		$sort,
		$dirty,
		$selected,
		$saving,
		$error,
		$meta,
		$visible,
		$dirtyCount,
		$selectedCount,
		init,
		setFilters,
		setSort,
		toggleSort,
		editField,
		revertRow,
		revertAll,
		commitSaved,
		setSaving: (saving) => $saving.set(saving),
		setError: (error) => $error.set(error),
		getRow,
		isDirty,
		toggleSelected,
		selectVisible,
		clearSelection,
		isSelected,
	};
}
