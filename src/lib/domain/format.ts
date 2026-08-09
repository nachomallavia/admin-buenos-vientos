export function formatMoney(value: number | null | undefined, fractionDigits = 0) {
	if (value == null || Number.isNaN(Number(value))) return "—";
	return new Intl.NumberFormat("es-AR", {
		style: "currency",
		currency: "ARS",
		maximumFractionDigits: fractionDigits,
	}).format(Number(value));
}

export function formatDate(value: string | null | undefined) {
	if (!value) return "—";
	const date = new Date(value);
	if (Number.isNaN(date.getTime())) return "—";
	return new Intl.DateTimeFormat("es-AR", { dateStyle: "short" }).format(date);
}

export function formatDateTime(value: string | null | undefined) {
	if (!value) return "—";
	const date = new Date(value);
	if (Number.isNaN(date.getTime())) return "—";
	return new Intl.DateTimeFormat("es-AR", {
		dateStyle: "short",
		timeStyle: "short",
	}).format(date);
}
