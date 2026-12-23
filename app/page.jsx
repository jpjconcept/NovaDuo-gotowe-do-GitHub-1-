import { heightPhrase } from "@/lib/novaduo-heights";
import { getOffer, getOfferMetadata } from "@/lib/novaduo-offer";
import { getOfferSummary } from "@/lib/novaduo-units";
import CurrentPrices from "@/components/CurrentPrices";
import NovaDuoStructuredData from "@/components/NovaDuoStructuredData";
import HomeContent from "./HomeContent";

export async function generateMetadata(_, parent) {
  const { openGraph, twitter } = await parent;
  const title = "Segmenty pod Warszawą | NovaDuo · Warszawa Zachód";
  const description = `Segmenty pod Warszawą na pograniczu gmin Ożarów Mazowiecki i Stare Babice. NovaDuo to 8 lokali w zabudowie bliźniaczej z ogrodami i garażami w Pogroszewie. Projektowana wysokość pokoi – ${heightPhrase}.`;
  const metadata = {
    title: { absolute: title },
    description,
    openGraph: { ...openGraph, title, description },
    twitter: { ...twitter, title, description },
  };
  return { ...metadata, ...await getOfferMetadata(metadata, description) };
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
