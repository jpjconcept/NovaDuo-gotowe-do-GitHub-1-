import { getOffer, getOfferMetadata } from "@/lib/novaduo-offer";
import { getOfferSummary } from "@/lib/novaduo-units";
import CurrentPrices from "@/components/CurrentPrices";
import NovaDuoStructuredData from "@/components/NovaDuoStructuredData";
import UnitPicker from "./UnitPicker";
import UnitComparisonTable from "@/components/UnitComparisonTable";

export function generateMetadata(_, parent) {
  return getOfferMetadata(parent, "Zobacz plan i układy lokali NovaDuo w Pogroszewie, 154,02–154,57 m² netto.");
}

export default async function LokalePage() {
  const offer = await getOffer();
  const summary = getOfferSummary(offer);
  return (
    <>
      <NovaDuoStructuredData includeUnits summary={summary} />
      <UnitPicker
        offer={offer.map(unit => unit.status === "sold" ? { id: unit.id, status: unit.status } : unit)}
        prices={<CurrentPrices summary={summary} />}
        comparison={<UnitComparisonTable offer={offer} summary={summary} />}
      />
    </>
  );
}
