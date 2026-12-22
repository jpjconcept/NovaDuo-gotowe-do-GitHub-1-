import RoadNotice, { RoadExtra } from "./RoadNotice";
import { unitPath } from "@/lib/novaduo-catalog";
import { compareUnits, areaRange, priceText } from "@/lib/novaduo-details";

export default function AvailableHomes({ offer, byTerrain = false }) {
  const { available } = compareUnits(offer);
  if (!offer.length) return <p>Nie udało się pobrać oferty.</p>;
  if (!available.length) return <p>Obecnie nie ma dostępnych lokali.</p>;
  if (byTerrain) available.sort((a, b) => b.terrain - a.terrain);

  return (
    <div className="text-[#1f3d2b]">
      <RoadNotice id={available[0].id} day={available[0].roadDay} />
      <ul className="mt-5 divide-y divide-black/10 text-[#1f3d2b]" aria-label="Dostępne lokale">
        {available.map(unit => (
          <li key={unit.id}>
            <a href={unitPath(unit.id)} className="flex flex-wrap items-baseline justify-between gap-x-3 py-3 hover:underline">
              <strong>{unit.id}</strong>
              <span className="text-sm">{areaRange([unit.netArea])} netto · teren {areaRange([unit.terrain])}</span>
              <span className="font-medium">{priceText(unit) ?? "Zapytaj o cenę"}</span>
              <span className="w-full text-black/70"><RoadExtra id={unit.id} day={unit.roadDay} /></span>
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
}
