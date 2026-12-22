import { getOffer, getOfferMetadata } from "@/lib/novaduo-offer";
import { getOfferSummary } from "@/lib/novaduo-units";
import CurrentPrices from "@/components/CurrentPrices";
import NovaDuoStructuredData from "@/components/NovaDuoStructuredData";
import HomeContent from "./HomeContent";

export function generateMetadata(_, parent) {
  return getOfferMetadata(parent, "NovaDuo w Pogroszewie. Domy 154,02–154,57 m² netto z garażem i ogrodem.");
}

export default async function Page() {
  const summary = getOfferSummary(await getOffer());
  return (
    <>
      <NovaDuoStructuredData summary={summary} />
      <HomeContent prices={summary && <CurrentPrices summary={summary} />} />
    </>
  );
}
