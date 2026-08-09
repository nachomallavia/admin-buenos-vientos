//#region src/lib/domain/format.ts
function formatMoney(value, fractionDigits = 0) {
	if (value == null || Number.isNaN(Number(value))) return "—";
	return new Intl.NumberFormat("es-AR", {
		style: "currency",
		currency: "ARS",
		maximumFractionDigits: fractionDigits
	}).format(Number(value));
}
function formatDate(value) {
	if (!value) return "—";
	const date = new Date(value);
	if (Number.isNaN(date.getTime())) return "—";
	return new Intl.DateTimeFormat("es-AR", { dateStyle: "short" }).format(date);
}
function formatDateTime(value) {
	if (!value) return "—";
	const date = new Date(value);
	if (Number.isNaN(date.getTime())) return "—";
	return new Intl.DateTimeFormat("es-AR", {
		dateStyle: "short",
		timeStyle: "short"
	}).format(date);
}
//#endregion
export { formatDateTime as n, formatMoney as r, formatDate as t };
