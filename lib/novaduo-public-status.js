import { getStatusType, NOVADUO_UNIT_IDS } from "./novaduo-units.js";

// Potwierdzony stan oferty na 16 grudnia. Późniejsze zmiany statusu
// w panelu zastępują stan początkowy, sama zmiana ceny go nie zmienia.
export const STATUS_DATE = "2026-12-16";
const confirmed = {
  "58/2": "reserved",
  "58/5": "sold",
  "58/6": "reserved",
  "58/7": "reserved",
};

export function publicStatuses(events) {
  const statuses = Object.fromEntries(
    NOVADUO_UNIT_IDS.map(id => [id, confirmed[id] ?? "available"])
  );
  for (const event of events) {
    if (!NOVADUO_UNIT_IDS.includes(event.unit_id) || !event.old_status) continue;
    const next = getStatusType(event.new_status);
    if (getStatusType(event.old_status) === next) continue;
    if (next === "unknown") throw new Error("Nieznany status lokalu " + event.unit_id);
    statuses[event.unit_id] = next;
  }
  return statuses;
}

export function unitPosition(id) {
  return ["58/3", "58/4", "58/5", "58/6"].includes(id) ? "Środkowy" : "Skrajny";
}
