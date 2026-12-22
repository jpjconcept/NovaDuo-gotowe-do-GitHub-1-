export const estateId = "https://www.jpjconcept.pl/inwestycja#novaduo";
const listingUrl = "https://www.jpjconcept.pl/lokale";

export function unitUrl(id) {
  return `${listingUrl}#lokal-${id.replace("/", "-")}`;
}

export function offerPlace(summary) {
  const place = { "@type": "Place", "@id": estateId, name: "Osiedle NovaDuo" };
  if (!summary) return place;

  place.additionalProperty = [{
    "@type": "PropertyValue",
    name: "Liczba dostępnych lokali",
    value: summary.available.length,
  }];
  if (summary.available.length) {
    place.additionalProperty.push({
      "@type": "PropertyValue",
      name: "Aktualne ceny ofertowe dostępnych lokali",
      minValue: summary.min,
      maxValue: summary.max,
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
      itemListElement: summary.available.map(({ id, price }) => ({
        "@type": "Offer",
        name: `Lokal ${id} NovaDuo`,
        url: unitUrl(id),
        price,
        priceCurrency: "PLN",
        availability: "https://schema.org/InStock",
      })),
    },
  };
}
