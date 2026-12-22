import { getUnitAreas } from "./novaduo-standard.js";
import { unitPosition } from "./novaduo-public-status.js";

export function unitDetails(unit) {
  return {
    ...unit,
    ...getUnitAreas(unit.id),
    position: unitPosition(unit.id),
    terrain: Number(unit.garden_area) > 0 ? Number(unit.garden_area) : null,
  };
}

export function priceText(unit) {
  if (!["available", "reserved"].includes(unit.status)) return null;
  const amount = Number(unit.total_price);
  if (!Number.isFinite(amount) || amount <= 0) return null;
  return amount.toLocaleString("pl-PL", { maximumFractionDigits: 2 }) + " zł";
}

export function areaRange(values) {
  if (!values.length || values.some(value => !Number.isFinite(value))) return "—";
  const min = Math.min(...values);
  const max = Math.max(...values);
  const format = n => n.toLocaleString("pl-PL", { maximumFractionDigits: 2 });
  return (min === max ? format(min) : format(min) + "–" + format(max)) + " m²";
}

export function compareUnits(offer) {
  const units = offer.map(unitDetails);
  const available = units.filter(unit => unit.status === "available");
  return {
    units,
    available,
    reserved: units.filter(unit => unit.status === "reserved").length,
    sold: units.filter(unit => unit.status === "sold").length,
    net: areaRange(available.map(unit => unit.netArea)),
    usable: areaRange(available.map(unit => unit.usableArea)),
    terrain: areaRange(available.map(unit => unit.terrain)),
  };
}
