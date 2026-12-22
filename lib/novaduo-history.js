// Wpisy przychodzą od najnowszego. Powrót do dawnej kwoty nie przywraca
// ważności wcześniejszego okresu, nawet jeśli w obu widnieje ta sama cena.
export function describeHistory(rows, offer) {
  const units = new Map(offer.map(unit => [unit.id, unit]));
  const nextChange = new Map();
  return rows.map(row => {
    const unit = units.get(row.unitId);
    const until = nextChange.get(row.unitId);
    const anchor = "lokal-" + row.unitId.replace("/", "-");
    const id = until ? anchor + "-" + String(row.key).replace("/", "-") : anchor;
    const outdated = Boolean(until) || unit?.status === "sold" ||
      (unit != null && Number(unit.total_price) !== row.newPrice);
    nextChange.set(row.unitId, row.date);
    return { ...row, id, until, outdated, status: unit?.status };
  });
}
