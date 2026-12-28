import test from "node:test";
import assert from "node:assert/strict";
import { heightPhrase, roomHeightCm } from "../lib/novaduo-heights.js";
import { estateWithHeights, unitGraph } from "../lib/novaduo-schema.js";
import { faqGroups, faqSchema } from "../lib/novaduo-faq.js";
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
  const faq = faqSchema(faqGroups.flatMap(group => group.questions));
  const matches = faq.mainEntity.filter(item => item.name === "Jaka jest wysokość pomieszczeń?");
  assert.equal(matches.length, 1);
  const text = matches[0].acceptedAnswer.text;
  assert.match(text, /Parter – 2,90 m\nPiętro – 2,80 m/);
  assert.match(text, /nie obejmują miejscowych obniżeń sufitów, garaży oraz pomieszczeń technicznych/);
});
