import { roadEntries, roadsAt, warsawDay } from "./novaduo-roads.js";

// Wewnętrzny eksport panelu zachowuje dotychczasowe kolumny.
// Kwota praw odpowiada chwili wpisu, a nie chwili pobierania pliku.
export function priceHistoryRows(priceHistory, units) {
  return priceHistory.map((entry) => {
    const { total } = roadsAt(entry.unit_id, warsawDay(entry.changed_at));
    const unit = units.find((item) => item.id === entry.unit_id);
    const usableArea = Number(unit?.usable_area ?? 0);

    const oldPrice =
      entry.old_total_price === null
        ? null
        : Number(entry.old_total_price);

    const newPrice = Number(entry.new_total_price);

    return {
      data_i_czas_zmiany: entry.changed_at,
      numer_lokalu: entry.unit_id,

      stara_cena_lokalu_brutto_pln:
        oldPrice === null ? "" : oldPrice.toFixed(2),

      nowa_cena_lokalu_brutto_pln: newPrice.toFixed(2),

      stara_cena_m2_brutto_pln:
        oldPrice === null || !usableArea
          ? ""
          : (oldPrice / usableArea).toFixed(6),

      nowa_cena_m2_brutto_pln: usableArea
        ? (newPrice / usableArea).toFixed(6)
        : "",

      prawa_drogowe_brutto_pln: total.toFixed(2),

      stara_cena_laczna_brutto_pln:
        oldPrice === null
          ? ""
          : (oldPrice + total).toFixed(2),

      nowa_cena_laczna_brutto_pln: (
        newPrice + total
      ).toFixed(2),
    };
  });
}

export function roadHistoryRows(ids, day) {
  return roadEntries(ids, day).flatMap(({ id, from, rights }) =>
    rights.map(({ plot, name, price }) => ({
      numer_lokalu: id,
      dzialka: plot,
      rodzaj_drogi: name,
      wartosc_udzialu_brutto_pln: price.toFixed(2),
      obowiazuje_od_czas_warszawski: from + " 00:00:00",
    }))
  );
}
