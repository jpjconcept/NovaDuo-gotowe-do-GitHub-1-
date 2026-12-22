import test from "node:test";
import assert from "node:assert/strict";
import { compareUnits, priceText } from "../lib/novaduo-details.js";
import { unitGraph } from "../lib/novaduo-schema.js";
import { unitIdForSlug, unitPath } from "../lib/novaduo-catalog.js";
import { NOVADUO_UNIT_IDS } from "../lib/novaduo-units.js";
import { buyerQuestions } from "../lib/novaduo-faq.js";

test("FAQ opisuje wyłącznie bieżącą ofertę i obsługuje brak danych", () => {
  const units = [
    { id: "58/2", status: "reserved", total_price: 111 },
    { id: "58/3", status: "available", total_price: 555 },
  ];
  const groups = buyerQuestions(units);
  const questions = groups.flatMap(group => group.questions.map(([q]) => q));
  assert.equal(new Set(questions).size, questions.length);
  assert.equal(groups.length, 9);
  assert.match(groups[0].questions[0][1], /555/);
  assert.doesNotMatch(groups[0].questions[0][1], /111/);
  assert.match(buyerQuestions([])[0].questions[0][1], /potwierdzić/);
});

test("adresy lokali i oferty w JSON-LD respektują status publiczny", () => {
  for (const id of NOVADUO_UNIT_IDS) {
    assert.equal(unitIdForSlug(unitPath(id).split("/").pop()), id);
    for (const status of ["sold", "reserved", "unknown", "available"]) {
      const page = unitGraph({ id, status, total_price: 321 }).at(-1);
      assert.equal(page.offers?.price, status === "available" ? 321 : undefined);
      assert.equal(Boolean(page.mainEntity.image), ["available", "reserved"].includes(status));
    }
  }
  assert.equal(unitIdForSlug("58-9"), undefined);
});

test("porównanie rozdziela zasób inwestycji i dostępną ofertę", () => {
  const units = [
    { id: "58/1", status: "available", garden_area: 322, total_price: 123 },
    { id: "58/7", status: "reserved", garden_area: 400, total_price: 456 },
    { id: "58/5", status: "sold", garden_area: 210, total_price: 222 },
  ];
  const result = compareUnits(units);
  assert.equal(result.terrain, "322 m²");
  assert.equal(result.available.length, 1);
  assert.equal(result.reserved, 1);
  assert.equal(result.sold, 1);
  assert.equal(priceText(units[1]), "456 zł");
  assert.equal(priceText(units[2]), null);
  units[1].status = "available";
  assert.equal(compareUnits(units).terrain, "322–400 m²");
  assert.equal(compareUnits([]).net, "—");
});
