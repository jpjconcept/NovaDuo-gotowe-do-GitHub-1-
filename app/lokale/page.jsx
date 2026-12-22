import { getOffer, getOfferMetadata } from "@/lib/novaduo-offer";
import { getOfferSummary } from "@/lib/novaduo-units";
import CurrentPrices from "@/components/CurrentPrices";
import NovaDuoStructuredData from "@/components/NovaDuoStructuredData";
import UnitPicker from "./UnitPicker";

export function generateMetadata(_, parent) {
  return getOfferMetadata(parent, "Zobacz plan i układy lokali NovaDuo w Pogroszewie, 154,02–154,57 m² netto.");
}

export default async function LokalePage() {
  const offer = await getOffer();
  const summary = getOfferSummary(offer);
  return (
    <>
      <NovaDuoStructuredData includeUnits summary={summary} />
      <UnitPicker offer={offer} prices={<CurrentPrices summary={summary} />} />
    </>
  );
}
