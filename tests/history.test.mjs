import test from "node:test";
import assert from "node:assert/strict";
import { describeHistory } from "../lib/novaduo-history.js";

const id = "58/3";
const row = (key, price, unitId = id) => ({
  key, unitId, newPrice: price, date: "2026-09-0" + key,
});

test("kolejna zmiana i powrót do poprzedniej kwoty zachowują granice okresów każdego lokalu", () => {
  const rows = [row(3, 10), row(2, 20), row(2, 10, "58/4"), row(1, 10)];
  const result = describeHistory(rows, [
    { id, status: "available", total_price: "10.00" },
    { id: "58/4", status: "reserved", total_price: 10 },
  ]);
  assert.deepEqual(result.map(r => r.outdated), [false, true, false, true]);
  assert.deepEqual(result.map(r => r.until), [undefined, rows[0].date, undefined, rows[1].date]);
  assert.equal(result[0].id, "lokal-58-3");
  assert.equal(new Set(result.map(r => r.id)).size, rows.length);
});

test("sprzedaż i rozbieżność ceny wykluczają ofertę, awaria nie potwierdza ceny", () => {
  const rows = [row(2, 20), row(1, 10)];
  for (const unit of [{ id, status: "sold", total_price: 20 }, { id, status: "available", total_price: 30 }]) {
    assert.ok(describeHistory(rows, [unit]).every(r => r.outdated));
  }
  const [latest, previous] = describeHistory(rows, []);
  assert.equal(latest.status, undefined);
  assert.ok(previous.outdated);
});
