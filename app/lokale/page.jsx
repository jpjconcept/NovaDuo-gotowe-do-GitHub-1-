import { getOffer } from "@/lib/novaduo-offer";
import UnitPicker from "./UnitPicker";

export default async function LokalePage() {
  return <UnitPicker offer={await getOffer()} />;
}
