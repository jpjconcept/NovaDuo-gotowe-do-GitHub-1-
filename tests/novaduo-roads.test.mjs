import assert from "node:assert/strict";
import test from "node:test";
import { NOVADUO_UNIT_IDS, getOfferSummary } from "../lib/novaduo-units.js";
import { roadsAt, warsawDay, roadHistory } from "../lib/novaduo-roads.js";
import { priceHistoryRows, roadHistoryRows } from "../lib/novaduo-road-exports.js";
import { offerListing } from "../lib/novaduo-schema.js";
import { faqSchema, selectQuestions } from "../lib/novaduo-faq.js";

const before = "2026-12-22T22:59:59.999Z";
const after = "2026-12-22T23:00:00.000Z";

test("zmiana stawek o północy w Warszawie również dla czasu UTC", () => {
  assert.equal(warsawDay(before), "2026-12-22");
  assert.equal(warsawDay(after), "2026-12-23");
  assert.equal(warsawDay("2026-12-23T00:00:00+01:00"), "2026-12-23");
  assert.equal(warsawDay("2026-12-22 23:59:59"), "2026-12-22");
  assert.equal(roadsAt("58/3", warsawDay(before)).total, 2);
  assert.equal(roadsAt("58/3", warsawDay(after)).total, 24600);
});

for (const date of ["2026-12-21", "2026-12-22", "2026-12-23", "2026-12-24"]) {
  test("dwa odrębne prawa i daty dla ośmiu lokali " + date, () => {
    for (const id of NOVADUO_UNIT_IDS) {
      const updated = id !== "58/5" && date >= "2026-12-23";
      const { rights, total, from } = roadsAt(id, date);
      assert.equal(from, updated ? "2026-12-23" : "2026-07-23");
      assert.deepEqual(rights.map(r => r.plot), ["24/10", "24/3"]);
      for (const right of rights) assert.equal(right.price, updated ? 12300 : 1);
      assert.equal(total, updated ? 24600 : 2);
      assert.equal(roadHistory(id, date).length, updated ? 2 : 1);
    }
  });
}

test("eksport panelu korzysta z daty wpisu i nie tworzy zdarzenia ceny lokalu", () => {
  const events = [before, after].map(changed_at => ({
    changed_at, unit_id: "58/3", old_total_price: 110, new_total_price: 120,
  }));
  const rows = priceHistoryRows(events, [{ id: "58/3", usable_area: 10 }]);
  assert.equal(rows.length, 2);
  assert.deepEqual(rows.map(r => r.prawa_drogowe_brutto_pln), ["2.00", "24600.00"]);
  for (const row of rows) {
    assert.equal(row.nowa_cena_lokalu_brutto_pln, "120.00");
    assert.equal(row.nowa_cena_m2_brutto_pln, "12.000000");
  }
  const history = roadHistoryRows(NOVADUO_UNIT_IDS, warsawDay(after));
  assert.equal(history.length, 30);
  assert.deepEqual(Object.fromEntries(history.map(row => [row.dzialka, row.rodzaj_drogi])), {
    "24/10": "droga wewnętrzna",
    "24/3": "droga dojazdowa",
  });
  assert.deepEqual(history.filter(r => r.numer_lokalu === "58/5").map(r => r.wartosc_udzialu_brutto_pln), ["1.00", "1.00"]);
  assert.equal(roadHistoryRows(NOVADUO_UNIT_IDS, warsawDay(before)).length, 16);
});

test("obowiązkowe prawa są osobno w FAQ i JSON-LD, zakres obejmuje tylko lokale", () => {
  const purchase = faqSchema(selectQuestions(21)).mainEntity[0].acceptedAnswer.text;
  assert.match(purchase, /obowiązkowym nabyciem udziałów w dwóch drogach/);
  assert.ok(purchase.includes("działka 24/10 – droga wewnętrzna osiedla"));
  assert.ok(purchase.includes("działka 24/3 – droga dojazdowa do osiedla"));
  assert.match(purchase, /ceny prezentowane są oddzielnie przy poszczególnych lokalach/);
  for (const instant of [before, after]) {
    const offer = [{ id: "58/3", status: "available", total_price: 100, roadDay: warsawDay(instant) }];
    const summary = getOfferSummary(offer);
    assert.deepEqual([summary.min, summary.max], [100, 100]);
    const [item] = offerListing(summary).mainEntity.itemListElement;
    assert.equal(item.price, 100);
    assert.ok(item.description.includes("24/10, droga wewnętrzna osiedla"));
    assert.ok(item.description.includes("24/3, droga dojazdowa do osiedla"));
    const total = instant === before ? "2 zł brutto" : "24 600 zł brutto";
    assert.ok(item.description.replaceAll("\u00a0", " ").includes(total));
  }
});
