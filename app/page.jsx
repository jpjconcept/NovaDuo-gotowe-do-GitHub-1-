import { getOffer } from "@/lib/novaduo-offer";
import { getMinimumAvailablePrice } from "@/lib/novaduo-units";
import HomeContent from "./HomeContent";

export default async function Page() {
  return <HomeContent minPrice={getMinimumAvailablePrice(await getOffer())} />;
}
