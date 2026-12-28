import test from "node:test";
import assert from "node:assert/strict";
import { compareUnits, priceText } from "../lib/novaduo-details.js";
import { unitGraph } from "../lib/novaduo-schema.js";
import { unitIdForSlug, unitPath } from "../lib/novaduo-catalog.js";
import { NOVADUO_UNIT_IDS } from "../lib/novaduo-units.js";
import { faqGroups, faqSchema, selectQuestions } from "../lib/novaduo-faq.js";

test("FAQ zawiera wszystkie 29 pytań dokładnie raz i nie zależy od cen ani statusów", () => {
  const items = faqGroups.flatMap(group => group.questions);
  assert.equal(items.length, 29);
  assert.equal(new Set(items.map(item => item.question)).size, 29);
  for (let id = 1; id <= 29; id++) assert.ok(items.includes(selectQuestions(id)[0]));
  const { mainEntity } = faqSchema(items);
  assert.deepEqual(mainEntity.map(item => item.name), items.map(item => item.question));
  for (const { name, acceptedAnswer } of mainEntity) {
    assert.ok(acceptedAnswer.text.length > 50);
    assert.doesNotMatch(name + acceptedAnswer.text, /\*\*|undefined|object Object|zł brutto|zakres cen|historii cen|status sprzedaży/i);
  }
});

test("FAQ podaje grubość izolacji elewacji i dwa rozważane warianty", () => {
  const text = faqSchema(selectQuestions(6)).mainEntity[0].acceptedAnswer.text;
  assert.match(text, /18 cm/);
  assert.match(text, /rozważamy zastosowanie styropianu grafitowego firmy Termo Organika/);
  assert.ok(text.includes("TERMONIUM fasada – λ = 0,032 W/(m·K)"));
  assert.ok(text.includes("TERMONIUM PLUS fasada – λ = 0,031 W/(m·K)"));
});

test("dane FAQPage przenoszą tabele, listy i zakres wyposażenia z wybranych pytań", () => {
  const items = selectQuestions(12, 14, 25, 26, 27, 28, 29);
  const answers = faqSchema(items).mainEntity.map(item => item.acceptedAnswer.text);
  assert.match(answers[0], /Rotenso Aquami Split 8 kW.*równoważnych/s);
  assert.match(answers[0], /−20°C.*4,74 kW/);
  assert.match(answers[1], /WANAS 400 V XF E.*91,2%/s);
  assert.match(answers[2], /trzech klimatyzatorów typu split.*Zakup i montaż.*nabywcy/s);
  assert.match(answers[3], /STANSAT.*LAN.*indywidualnej umowy/s);
  assert.match(answers[4], /8 metrów/);
  for (const answer of answers.slice(5)) assert.match(answer, /przyszłą wspólnotę osiedla/);
  assert.match(answers[6], /odśnieżanie/);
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
