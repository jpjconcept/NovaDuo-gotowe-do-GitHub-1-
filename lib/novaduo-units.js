export const NOVADUO_UNIT_IDS = [
  "58/1",
  "58/3",
  "58/5",
  "58/7",
  "58/2",
  "58/4",
  "58/6",
  "58/8",
];

export function getStatusType(status) {
  if (typeof status !== "string") return "unknown";

  switch (status.trim().toLowerCase()) {
    case "sprzedany":
    case "sprzedane":
    case "sold":
      return "sold";
    case "rezerwacja":
    case "zarezerwowany":
    case "zarezerwowane":
    case "reserved":
      return "reserved";
    case "dostępny":
    case "dostepny":
    case "dostępne":
    case "wolny":
    case "wolne":
    case "available":
      return "available";
    default:
      return "unknown";
  }
}

export function getStatusLabel(type) {
  switch (type) {
    case "sold":
      return "Sprzedany";
    case "reserved":
      return "Rezerwacja";
    case "available":
      return "Dostępny";
    default:
      return "Status niepotwierdzony";
  }
}

export function getOfferSummary(units) {
  // getOffer() zwraca pustą tablicę, gdy nie może potwierdzić oferty.
  if (!units.length) return null;
  const available = [];

  for (const unit of units) {
    if (!NOVADUO_UNIT_IDS.includes(unit?.id) || getStatusType(unit.status) !== "available") {
      continue;
    }

    const rawPrice = unit.total_price;
    const price = typeof rawPrice === "string" && /^\d+(?:\.\d+)?$/.test(rawPrice.trim())
      ? Number(rawPrice)
      : rawPrice;

    if (!Number.isFinite(price) || price <= 0) return null;
    available.push({ id: unit.id, price });
  }

  if (!available.length) return { available, range: null };
  const prices = available.map(unit => unit.price);
  const min = Math.min(...prices);
  const max = Math.max(...prices);
  const format = price => price.toLocaleString("pl-PL", { maximumFractionDigits: 2 });
  const range = min === max ? format(min) : `${format(min)} – ${format(max)}`;
  return { available, min, max, roadDay: units[0].roadDay, range: `${range} zł` };
}
