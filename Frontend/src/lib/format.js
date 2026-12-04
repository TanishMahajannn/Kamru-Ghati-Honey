export const MIN_QTY = 1;
export const MAX_QTY = 50;

export function formatPricePaise(pricePaise, locale = "en") {
    if (typeof pricePaise !== "number" || !Number.isFinite(pricePaise) || pricePaise <= 0) {
        return null;
    }
    const rupees = pricePaise / 100;
    const hasFraction = pricePaise % 100 !== 0;
    const tag = locale === "hi" ? "hi-IN" : "en-IN";
    return new Intl.NumberFormat(tag, {
        style: "currency",
        currency: "INR",
        minimumFractionDigits: hasFraction ? 2 : 0,
        maximumFractionDigits: 2,
    }).format(rupees);
}

export function clampQuantity(value) {
    const n = Number(value);
    if (!Number.isFinite(n)) return MIN_QTY;
    const intVal = Math.trunc(n);
    if (intVal < MIN_QTY) return MIN_QTY;
    if (intVal > MAX_QTY) return MAX_QTY;
    return intVal;
}

export function isValidQuantity(value) {
    return Number.isInteger(value) && value >= MIN_QTY && value <= MAX_QTY;
}
