import { heightPhrase } from "@/lib/novaduo-heights";
import { getOffer, getOfferMetadata } from "@/lib/novaduo-offer";
import { getOfferSummary } from "@/lib/novaduo-units";
import CurrentPrices from "@/components/CurrentPrices";
import NovaDuoStructuredData from "@/components/NovaDuoStructuredData";
import HomeContent from "./HomeContent";

export function generateMetadata(_, parent) {
  return getOfferMetadata(parent, `NovaDuo w Pogroszewie. Projektowana wysokość pokoi – ${heightPhrase}.`);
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
