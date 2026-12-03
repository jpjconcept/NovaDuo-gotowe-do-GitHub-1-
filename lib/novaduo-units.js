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

export function getMinimumAvailablePrice(units) {
  let minimum = null;

  for (const unit of units) {
    if (!NOVADUO_UNIT_IDS.includes(unit?.id) || getStatusType(unit.status) !== "available") {
      continue;
    }

    const rawPrice = unit.total_price;
    const price = typeof rawPrice === "string" && /^\d+(?:\.\d+)?$/.test(rawPrice.trim())
      ? Number(rawPrice)
      : rawPrice;

    if (Number.isFinite(price) && price > 0 && (minimum === null || price < minimum)) {
      minimum = price;
    }
  }

  return minimum;
}
