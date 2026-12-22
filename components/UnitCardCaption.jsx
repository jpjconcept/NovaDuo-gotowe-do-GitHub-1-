import RoadNotice from "./RoadNotice";
import { cardVisualizationNote } from "../lib/novaduo-standard";

const areaFormat = new Intl.NumberFormat("pl-PL", {
  minimumFractionDigits: 2,
  maximumFractionDigits: 2,
});

export default function UnitCardCaption({ home }) {
  return (
    <div className="max-h-[42dvh] shrink-0 overflow-y-auto border-b border-black/10 bg-white px-3 py-2 text-xs leading-5 text-black/75 sm:px-6">
      <dl className="grid gap-x-4 sm:grid-cols-2">
        <div>
          <dt className="inline font-semibold">Pow. netto </dt>
          <dd className="inline">
            {areaFormat.format(home.netArea)} m² · {home.pricePerNetSquareMeter}
          </dd>
        </div>
        <div>
          <dt className="inline font-semibold">Pow. użytkowa </dt>
          <dd className="inline">
            {areaFormat.format(home.usableArea)} m² · {home.pricePerUsableSquareMeter}
          </dd>
        </div>
      </dl>
      <RoadNotice compact id={home.id} day={home.roadDay} />
      <p className="mt-1">{cardVisualizationNote}</p>
    </div>
  );
}
