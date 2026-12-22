import assert from "node:assert/strict";
import test from "node:test";
import { getOfferSummary, NOVADUO_UNIT_IDS } from "../lib/novaduo-units.js";
import { publicStatuses } from "../lib/novaduo-public-status.js";
import { offerListing, offerPlace } from "../lib/novaduo-schema.js";

// Symulacja wyniku getOffer() bez połączenia z bazą.
function offer(changes = [], prices = {}) {
  const statuses = publicStatuses(changes);
  return NOVADUO_UNIT_IDS.map(id => ({
    id,
    status: statuses[id],
    total_price: prices[id] ?? 500000,
  }));
}

test("zakres i katalog obejmują tylko dostępne lokale", () => {
  const units = offer([], { "58/2": 1, "58/5": 999999, "58/3": "420000.25" });
  const summary = getOfferSummary(units);
  assert.equal(summary.range.replaceAll("\u00a0", " "), "420 000,25 – 500 000 zł");
  const [count, prices] = offerPlace(summary).additionalProperty;
  assert.equal(count.value, 4);
  assert.equal(prices.minValue, 420000.25);
  assert.equal(prices.maxValue, 500000);
  assert.equal(prices.unitText, "PLN");

  const catalog = offerListing(summary).mainEntity;
  assert.equal(catalog.numberOfItems, count.value);
  assert.deepEqual(catalog.itemListElement.map(item => item.name), [
    "Lokal 58/1 NovaDuo", "Lokal 58/3 NovaDuo", "Lokal 58/4 NovaDuo", "Lokal 58/8 NovaDuo",
  ]);
  for (const item of catalog.itemListElement) {
    assert.equal(item.priceCurrency, "PLN");
    assert.equal(item.availability, "https://schema.org/InStock");
    assert.equal(item.price, item.url.endsWith("/lokale/58-3") ? 420000.25 : 500000);
  }
});

test("zmiana ceny, rezerwacja, sprzedaż i powrót lokalu do oferty", () => {
  const changes = [];
  const prices = { "58/3": 400000, "58/8": 700000 };
  const summary = () => getOfferSummary(offer(changes, prices));
  assert.equal(summary().min, 400000);
  prices["58/3"] = 450000;
  assert.equal(summary().min, 450000);
  changes.push({ unit_id: "58/3", old_status: "Dostępny", new_status: "Rezerwacja" });
  assert.equal(summary().min, 500000);
  changes.push({ unit_id: "58/8", old_status: "Dostępny", new_status: "Sprzedany" });
  assert.equal(summary().range.replaceAll("\u00a0", " "), "500 000 zł");
  changes.push({ unit_id: "58/3", old_status: "Rezerwacja", new_status: "Dostępny" });
  assert.equal(summary().min, 450000);
  assert.equal(summary().available.length, 3);
});

test("brak dostępnych lokali różni się od błędu odczytu", () => {
  const summary = getOfferSummary(offer().map(unit => ({ ...unit, status: "sold" })));
  assert.equal(summary.range, null);
  assert.deepEqual(offerPlace(summary).additionalProperty.map(p => p.value), [0]);
  assert.equal(getOfferSummary([]), null);
  assert.equal(getOfferSummary(offer([], { "58/3": "błąd" })), null);
  assert.equal(offerPlace(null).additionalProperty, undefined);
});
