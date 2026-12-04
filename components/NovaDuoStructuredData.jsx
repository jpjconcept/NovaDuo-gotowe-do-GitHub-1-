import {
  commonEquipment,
  construction,
  getUnitAreas,
  installedEquipment,
  installationPreparation,
  netAreaRange,
} from "../lib/novaduo-standard";
import { NOVADUO_UNIT_IDS } from "../lib/novaduo-units";
import { estateId } from "../lib/novaduo-schema";

const address = {
  "@type": "PostalAddress",
  streetAddress: "ul. Nowowiejska 58",
  addressLocality: "Pogroszew",
  postalCode: "05-850",
  addressCountry: "PL",
};

function property(name, value) {
  return { "@type": "PropertyValue", name, value };
}

export default function NovaDuoStructuredData({ includeUnits = false }) {
  const estate = {
    "@type": "Place",
    "@id": estateId,
    name: "Osiedle NovaDuo",
    url: "https://www.jpjconcept.pl/inwestycja",
    address,
    amenityFeature: commonEquipment.map((name) => ({
      "@type": "LocationFeatureSpecification",
      name,
      value: true,
    })),
    additionalProperty: [
      property("Powierzchnia netto lokali", netAreaRange),
      property("Liczba lokali", 8),
      ...installedEquipment.map((item) => property("Gotowe wyposażenie każdego lokalu w cenie", item)),
      ...installationPreparation.map((item) => property("Przygotowana instalacja każdego lokalu w cenie", item)),
      ...construction.map((item) => property("Technologia budowy", item)),
    ],
  };

  const units = includeUnits ? NOVADUO_UNIT_IDS.map((id) => ({
    "@type": "Residence",
    "@id": `https://www.jpjconcept.pl/lokale#lokal-${id.replace("/", "-")}`,
    name: `Lokal ${id} NovaDuo`,
    containedInPlace: { "@id": estateId },
    additionalProperty: [
      {
        "@type": "PropertyValue",
        name: "Powierzchnia netto",
        value: getUnitAreas(id).netArea,
        unitCode: "MTK",
      },
    ],
  })) : [];

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: JSON.stringify({ "@context": "https://schema.org", "@graph": includeUnits ? units : [estate] }),
      }}
    />
  );
}
