import { NOVADUO_UNIT_IDS } from "@/lib/novaduo-units";
import { roadLabels, roadEntries, roadMoney } from "@/lib/novaduo-roads";

const displayDate = iso => iso.split("-").reverse().join(".");

export default function RoadHistory({ day }) {
  const groups = new Map();
  for (const entry of roadEntries([...NOVADUO_UNIT_IDS].sort(), day)) {
    const key = [entry.from, entry.until, ...entry.rights.map(r => r.price)].join("/");
    if (!groups.has(key)) groups.set(key, { ...entry, ids: [] });
    groups.get(key).ids.push(entry.id);
  }

  return (
    <section id="historia-udzialow" className="mx-auto max-w-7xl scroll-mt-40 px-6 py-12">
      <h2 className="text-3xl font-semibold tracking-tight text-[#1f3d2b]">Historia cen udziałów w drogach</h2>
      <p className="mt-3 max-w-3xl leading-7 text-black/70">
        Każdy lokal ma dwa obowiązkowe udziały. Zmiana ich wartości nie zmienia ceny lokalu,
        ceny za m² ani daty obowiązywania ceny lokalu. Stawki obowiązują od północy czasu warszawskiego.
      </p>
      <div className="mt-6 grid gap-4 md:grid-cols-2 xl:grid-cols-3">
        {[...groups.values()].sort((a, b) => b.from.localeCompare(a.from)).map(({ ids, from, until, rights, total }) => (
          <article key={from + ids[0]} className="rounded-3xl bg-white p-6 text-sm leading-6 shadow-sm">
            <h3 className="text-lg font-semibold text-[#1f3d2b]">Od {displayDate(from)}</h3>
            <p className="mt-2">{ids.length === 1 ? "Lokal" : "Lokale"} {ids.join(", ")}</p>
            {until && <p className="mt-2 font-medium text-[#805412]">Cena historyczna – nieaktualna od {displayDate(until)}</p>}
            {rights.map(({ plot, price }) => (
              <p key={plot} className="mt-3">
                Działka {plot}, {roadLabels[plot]}
                <span className="block font-bold" data-nosnippet={until ? "" : undefined}>{roadMoney(price)}</span>
              </p>
            ))}
            <p className="mt-3 border-t border-black/10 pt-3">
              Razem za udziały <span className="font-bold" data-nosnippet={until ? "" : undefined}>{roadMoney(total)}</span>
            </p>
          </article>
        ))}
      </div>
    </section>
  );
}
