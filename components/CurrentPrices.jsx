import RoadNotice from "./RoadNotice";
import { NOVADUO_UNIT_IDS } from "@/lib/novaduo-units";

export default function CurrentPrices({ summary }) {
  if (!summary) return null;
  if (!summary.available.length) {
    return <p className="font-medium">Obecnie brak dostępnych lokali.</p>;
  }

  return (
    <p>
      <span className="block text-xs font-medium opacity-80 md:text-sm">
        Aktualne ceny dostępnych lokali ({summary.available.length} z {NOVADUO_UNIT_IDS.length})
      </span>
      <strong className="mt-1 block text-[clamp(1rem,5.3vw,1.5rem)] font-semibold leading-tight tracking-tight">
        {summary.range}
      </strong>
      <RoadNotice id={summary.available[0].id} day={summary.roadDay} />
    </p>
  );
}
