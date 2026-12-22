import test from "node:test";
import assert from "node:assert/strict";
import { heightPhrase, roomHeightCm } from "../lib/novaduo-heights.js";
import { estateWithHeights, unitGraph } from "../lib/novaduo-schema.js";
import { buyerQuestions } from "../lib/novaduo-faq.js";
import { NOVADUO_UNIT_IDS } from "../lib/novaduo-units.js";

test("wysokości pomieszczeń mieszkalnych odpowiadają kondygnacjom", () => {
  assert.deepEqual(roomHeightCm, { ground: 290, upper: 280 });
  assert.equal(heightPhrase, "2,90 m na parterze i 2,80 m na piętrze");
});

test("dwie projektowane wysokości w danych osiedla i wszystkich ośmiu lokali", () => {
  const apartments = NOVADUO_UNIT_IDS.map(id => unitGraph({ id }).at(-1).mainEntity);
  assert.equal(apartments.length, 8);
  for (const entity of [estateWithHeights(), ...apartments]) {
    const heights = entity.additionalProperty.filter(p => p.name.includes("wysokość"));
    assert.deepEqual(heights.map(p => [p.name, p.value, p.unitCode]), [
      ["Projektowana wysokość pomieszczeń mieszkalnych – parter", 2.9, "MTR"],
      ["Projektowana wysokość pomieszczeń mieszkalnych – piętro", 2.8, "MTR"],
    ]);
  }
});

test("odpowiedź FAQ o wysokości pozostaje dostępna również bez danych oferty", () => {
  const questions = buyerQuestions([]).flatMap(group => group.questions);
  const matches = questions.filter(([q]) => q === "Jaka jest wysokość pomieszczeń w NovaDuo?");
  assert.equal(matches.length, 1);
  assert.equal(matches[0][1], "Projektowana wysokość pomieszczeń mieszkalnych w NovaDuo wynosi około 2,90 m na parterze oraz 2,80 m na piętrze. Obie kondygnacje są pełnowartościowe, bez ograniczających skosów.");
});
