// Wszystkie daty taryf oznaczają początek dnia w Warszawie.
// Wyjątek jest przypisany do numeru lokalu, niezależnie od statusu.
export const ROAD_CHANGE = "2026-12-23T00:00:00+01:00";
const initial = { from: "2026-07-23", price: 1 };
const updated = { from: ROAD_CHANGE.slice(0, 10), price: 12300 };
const roads = [
  { plot: "24/10", name: "droga wewnętrzna" },
  { plot: "24/3", name: "droga dojazdowa" },
];

// Pole name powyżej trafia do eksportu panelu. Poniższe nazwy służą wyłącznie do prezentacji.
export const roadLabels = {
  "24/10": "droga wewnętrzna osiedla",
  "24/3": "droga dojazdowa do osiedla",
};

const dayFormatter = new Intl.DateTimeFormat("sv-SE", { timeZone: "Europe/Warsaw" });

export function warsawDay(instant = new Date()) {
  // Tak jak w CSV, znacznik bez strefy jest już czasem lokalnym.
  if (typeof instant === "string" && /^\d{4}-\d{2}-\d{2}(?:[ T]\d{2}:\d{2}:\d{2}(?:\.\d+)?)?$/.test(instant)) {
    return instant.slice(0, 10);
  }
  return dayFormatter.format(new Date(instant));
}

export function roadHistory(id, day = warsawDay()) {
  const periods = id === "58/5" ? [initial] : [initial, updated];
  return periods.filter(period => period.from <= day).map(({ from, price }) => ({
    from,
    rights: roads.map(road => ({ ...road, price })),
    total: price * roads.length,
  }));
}

export function roadsAt(id, day) {
  return roadHistory(id, day).at(-1) ?? roadHistory(id, initial.from)[0];
}

export function roadMoney(value) {
  return value.toLocaleString("pl-PL") + " zł brutto";
}

export function roadText(id, day) {
  const { rights, total } = roadsAt(id, day);
  return [
    "Zakup lokalu wiąże się z obowiązkowym nabyciem udziałów w drogach, płatnych dodatkowo:",
    ...rights.map(({ plot, price }, i) =>
      `– działka nr ${plot}, ${roadLabels[plot]}: ${roadMoney(price)}${i === rights.length - 1 ? "." : ","}`),
    `Łączna cena udziałów w drogach wynosi ${roadMoney(total)}.`,
  ].join("\n");
}

export function roadExtra(id, day) {
  return "Obowiązkowe udziały w drogach kosztują dodatkowo " + roadMoney(roadsAt(id, day).total) + ".";
}

export function roadEntries(ids, day) {
  return ids.flatMap(id => {
    const periods = roadHistory(id, day);
    return periods.map((period, index) => ({
      ...period, id, until: periods[index + 1]?.from,
    }));
  });
}
