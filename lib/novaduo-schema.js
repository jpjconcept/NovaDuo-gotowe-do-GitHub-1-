import { roomHeightCm } from "./novaduo-heights.js";
import { roadText, roadsAt } from "./novaduo-roads.js";
import { unitDocuments, unitPath } from "./novaduo-catalog.js";
import { getStatusLabel } from "./novaduo-units.js";

export const origin = "https://www.jpjconcept.pl";
export const organizationId = origin + "/o-firmie#jpj-concept";
export const websiteId = origin + "/#website";
export const address = {
  "@type": "PostalAddress",
  streetAddress: "ul. Nowowiejska 58",
  addressLocality: "Pogroszew",
  addressRegion: "mazowieckie",
  postalCode: "05-850",
  addressCountry: "PL",
};

export function breadcrumbs(...pages) {
  return {
    "@type": "BreadcrumbList",
    itemListElement: [["NovaDuo", "/"], ...pages].map(([name, path], i) => ({
      "@type": "ListItem", position: i + 1, name, item: origin + path,
    })),
  };
}

export function unitOffer(id, price, day) {
  return {
    "@type": "Offer",
    "@id": unitUrl(id) + "#oferta",
    name: `Lokal ${id} NovaDuo`,
    url: unitUrl(id),
    description: "Cena dotyczy samego lokalu. " + roadText(id, day).replaceAll("\n", " "),
    price,
    priceCurrency: "PLN",
    availability: "https://schema.org/InStock",
    seller: { "@id": organizationId },
  };
}

export const roomHeightProperties = [
  ["parter", roomHeightCm.ground],
  ["piętro", roomHeightCm.upper],
].map(([level, cm]) => ({
  "@type": "PropertyValue",
  name: "Projektowana wysokość pomieszczeń mieszkalnych – " + level,
  value: cm / 100,
  unitCode: "MTR",
  unitText: "m",
}));

export function estateWithHeights(summary) {
  const place = offerPlace(summary);
  return {
    ...place,
    additionalProperty: [...(place.additionalProperty ?? []), ...roomHeightProperties],
  };
}

export function unitGraph(unit) {
  const { id, status, netArea, usableArea, terrain } = unit;
  const url = unitUrl(id);
  const documents = unitDocuments(id);
  const active = status === "available";
  const image = ["reserved", "available"].includes(status) ? {
    "@type": "ImageObject",
    contentUrl: origin + documents.href,
    caption: "Karta i rzuty lokalu " + id,
  } : undefined;
  const apartment = {
    "@type": "Apartment", "@id": url + "#lokal", name: "Lokal " + id + " NovaDuo", url,
    address, numberOfRooms: 6, containedInPlace: { "@id": estateId }, image,
    additionalProperty: [
      { "@type": "PropertyValue", name: "Status", value: getStatusLabel(status) },
      { "@type": "PropertyValue", name: "Położenie", value: unit.position },
      ...roomHeightProperties,
      ...[["Powierzchnia netto", netArea], ["Powierzchnia użytkowa", usableArea], ["Teren do wyłącznego użytkowania", terrain]]
        .filter(([, value]) => value != null)
        .map(([name, value]) => ({ "@type": "PropertyValue", name, value, unitCode: "MTK" })),
    ],
  };
  return [
    breadcrumbs(["Lokale", "/lokale"], ["Lokal " + id, unitPath(id)]),
    offerPlace(),
    {
      "@type": active ? "RealEstateListing" : "WebPage",
      "@id": url + "#strona", name: apartment.name, url,
      isPartOf: { "@id": websiteId }, publisher: { "@id": organizationId },
      mainEntity: apartment,
      offers: active ? unitOffer(id, Number(unit.total_price), unit.roadDay) : undefined,
    },
  ];
}

export const estateId = "https://www.jpjconcept.pl/inwestycja#novaduo";
const listingUrl = "https://www.jpjconcept.pl/lokale";

export function unitUrl(id) {
  return origin + unitPath(id);
}

export function offerPlace(summary) {
  const place = { "@type": "Place", "@id": estateId, name: "Osiedle NovaDuo", address };
  if (!summary) return place;

  place.additionalProperty = [{
    "@type": "PropertyValue",
    name: "Liczba dostępnych lokali",
    value: summary.available.length,
  }];
  if (summary.available.length) {
    place.additionalProperty.push({
      "@type": "PropertyValue",
      name: "Aktualne ceny ofertowe dostępnych lokali bez udziałów drogowych",
      minValue: summary.min,
      maxValue: summary.max,
      unitText: "PLN",
    });
    const roads = roadsAt(summary.available[0].id, summary.roadDay);
    place.additionalProperty.push({
      "@type": "PropertyValue",
      name: "Obowiązkowe udziały w drogach płatne dodatkowo za lokal",
      value: roads.total,
      unitText: "PLN",
    });
  }
  return place;
}

// Każda oferta dotyczy innej nieruchomości, z własnym adresem na planie.
export function offerListing(summary) {
  return {
    "@type": "RealEstateListing",
    url: listingUrl,
    about: { "@id": estateId },
    mainEntity: {
      "@type": "OfferCatalog",
      name: "Dostępne lokale NovaDuo",
      numberOfItems: summary.available.length,
      itemListElement: summary.available.map(({ id, price }) => unitOffer(id, price, summary.roadDay)),
    },
  };
}
