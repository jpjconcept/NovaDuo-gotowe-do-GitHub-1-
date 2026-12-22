import {
  commonEquipment,
  construction,
  getUnitAreas,
  installedEquipment,
  installationPreparation,
  netAreaRange,
} from "../lib/novaduo-standard";
import { NOVADUO_UNIT_IDS } from "../lib/novaduo-units";
import SchemaGraph from "./SchemaGraph";
import { breadcrumbs, estateId, offerListing, estateWithHeights, roomHeightProperties, unitUrl } from "../lib/novaduo-schema";

function property(name, value) {
  return { "@type": "PropertyValue", name, value };
}

export default function NovaDuoStructuredData({ includeUnits = false, summary }) {
  const place = estateWithHeights(summary);
  const estate = {
    ...place,
    url: "https://www.jpjconcept.pl/inwestycja",
    amenityFeature: commonEquipment.map((name) => ({
      "@type": "LocationFeatureSpecification",
      name,
      value: true,
    })),
    additionalProperty: [
      ...(place.additionalProperty ?? []),
      property("Powierzchnia netto lokali", netAreaRange),
      property("Liczba lokali", NOVADUO_UNIT_IDS.length),
      ...installedEquipment.map((item) => property("Gotowe wyposażenie każdego lokalu w cenie", item)),
      ...installationPreparation.map((item) => property("Przygotowana instalacja każdego lokalu w cenie", item)),
      ...construction.map((item) => property("Technologia budowy", item)),
    ],
  };

  const units = includeUnits ? NOVADUO_UNIT_IDS.map((id) => ({
    "@type": "Residence",
    "@id": unitUrl(id) + "#lokal",
    url: unitUrl(id),
    name: `Lokal ${id} NovaDuo`,
    containedInPlace: { "@id": estateId },
    additionalProperty: [
      ...roomHeightProperties,
      {
        "@type": "PropertyValue",
        name: "Powierzchnia netto",
        value: getUnitAreas(id).netArea,
        unitCode: "MTK",
      },
    ],
  })) : [];

  const graph = includeUnits ? [
    place,
    breadcrumbs(["Lokale", "/lokale"]),
    {
      "@type": "ItemList", name: "Wszystkie lokale NovaDuo",
      numberOfItems: units.length,
      itemListElement: units.map((item, index) => ({ "@type": "ListItem", position: index + 1, item })),
    },
  ] : [estate];
  if (includeUnits && summary?.available.length) graph.push(offerListing(summary));

  return <SchemaGraph nodes={graph} />;
}
