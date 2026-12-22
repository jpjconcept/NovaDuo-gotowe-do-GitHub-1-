import { heightPhrase } from "@/lib/novaduo-heights";
import RoadNotice, { RoadExtra } from "./RoadNotice";
import { areaRange, compareUnits, priceText } from "@/lib/novaduo-details";
import { getStatusLabel } from "@/lib/novaduo-units";
import { unitPath } from "@/lib/novaduo-catalog";

const tones = {
  available: "bg-[#e4eddd] text-[#23482e]",
  reserved: "bg-[#fff1d6] text-[#805412]",
  sold: "bg-stone-100 text-stone-600",
};

export default function UnitComparisonTable({ offer, summary }) {
  const { units, available, reserved, sold, net, usable, terrain } = compareUnits(offer);
  return (
    <section id="porownanie" className="mx-auto max-w-7xl scroll-mt-20 px-5 pb-14 text-[#1f3d2b] lg:scroll-mt-40">
      <h2 className="text-3xl font-semibold tracking-tight md:text-4xl">Porównaj lokale NovaDuo</h2>
      <p className="mt-3 max-w-3xl leading-7">
        We wszystkich ośmiu lokalach projektowana wysokość pomieszczeń mieszkalnych
        wynosi <strong>{heightPhrase}</strong>.
      </p>
      {!summary ? (
        <p className="mt-4">Nie udało się potwierdzić aktualnej oferty. <a href="/lokale" className="underline">Odśwież stronę</a></p>
      ) : (
        <>
          <p className="mt-3 flex flex-wrap gap-x-5 gap-y-1 text-sm font-medium">
            <span>Dostępne · {available.length}</span>
            <span>Rezerwacja · {reserved}</span>
            <span>Sprzedane · {sold}</span>
          </p>
          {available.length > 0 && (
            <div className="mt-6 rounded-3xl bg-[#1f3d2b] p-5 text-white md:p-7">
              <dl className="grid grid-cols-2 gap-4 md:grid-cols-[1.6fr_1fr_1fr_1fr]">
                {[["Ceny dostępnych lokali", summary.range], ["Netto", net], ["Użytkowa", usable], ["Teren do wyłącznego użytkowania", terrain]].map(([label, value], i) => (
                  <div key={label} className={i === 0 || i === 3 ? "col-span-2 md:col-span-1" : ""}>
                    <dt className="text-sm text-white/80">{label}</dt>
                    <dd className="mt-1 text-lg font-semibold tracking-tight xl:text-xl">{value}</dd>
                  </div>
                ))}
              </dl>
              <RoadNotice id={available[0].id} day={available[0].roadDay} />
            </div>
          )}
          <div className="mt-5 lg:overflow-hidden lg:rounded-3xl lg:bg-white">
            <table className="unit-comparison w-full text-left text-sm">
              <caption className="sr-only">Powierzchnie, ceny i statusy lokali w Pogroszewie</caption>
              <thead className="bg-[#e4e6d7]">
                <tr>{["Lokal", "Status", "Położenie", "Netto", "Użytkowa", "Teren do wyłącznego użytkowania", "Cena lokalu"].map(label => (
                  <th key={label} scope="col" className="px-3 py-4">{label}</th>
                ))}</tr>
              </thead>
              <tbody>
                {units.map(unit => (
                  <tr key={unit.id} className="border-t border-black/5 hover:bg-[#fafaf5]">
                    <th scope="row" className="px-3 py-4 text-base">
                      <a className="inline-block underline underline-offset-4" href={unitPath(unit.id)}>Lokal {unit.id}</a>
                    </th>
                    <td data-label="Status"><span className={`inline-block rounded-full px-3 py-1 text-xs font-medium ${tones[unit.status]}`}>{getStatusLabel(unit.status)}</span></td>
                    <td data-label="Położenie">{unit.position}</td>
                    <td data-label="Netto" className="font-semibold">{areaRange([unit.netArea])}</td>
                    <td data-label="Użytkowa">{areaRange([unit.usableArea])}</td>
                    <td data-label="Teren do wyłącznego użytkowania">{areaRange([unit.terrain])}</td>
                    <td data-label="Cena lokalu" className="font-semibold">
                      <div className="max-w-52 text-right lg:text-left">
                        {priceText(unit) ?? "—"}
                        {priceText(unit) && <RoadExtra id={unit.id} day={unit.roadDay} />}
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="mt-4 max-w-3xl text-sm leading-6 text-black/65">
            Podsumowanie dotyczy wyłącznie dostępnych lokali.
          </p>
        </>
      )}
    </section>
  );
}
