import RoadHistory from "@/components/RoadHistory";
import { RoadExtra } from "@/components/RoadNotice";
import { warsawDay } from "@/lib/novaduo-roads";
import { connection } from "next/server";
import SiteHeader from "../../components/SiteHeader";

import {
  ArrowRight,
  FileSpreadsheet,
  History,
  Info,
  ShieldCheck,
} from "lucide-react";

import { supabase } from "@/lib/supabase";
import { getOffer, getOfferMetadata } from "@/lib/novaduo-offer";
import { getOfferSummary } from "@/lib/novaduo-units";
import CurrentPrices from "@/components/CurrentPrices";
import { describeHistory } from "@/lib/novaduo-history";
import { offerPlace } from "@/lib/novaduo-schema";

export function generateMetadata(_, parent) {
  return getOfferMetadata(parent, "Historia cen NovaDuo. Ceny historyczne nie stanowią aktualnej oferty sprzedaży.");
}

const DISPLAY_ORDER = [
  "58/1",
  "58/3",
  "58/5",
  "58/7",
  "58/2",
  "58/4",
  "58/6",
  "58/8",
];

const INITIAL_DATE = "2026-07-23";

const INITIAL_PRICES = {
  "58/1": 1279000,
  "58/3": 1090000,
  "58/5": 1179000,
  "58/7": 1279000,
  "58/2": 1279000,
  "58/4": 1179000,
  "58/6": 1179000,
  "58/8": 1279000,
};

const USABLE_AREAS = {
  "58/1": 118.48,
  "58/3": 118.48,
  "58/5": 118.48,
  "58/7": 123.62,
  "58/2": 118.48,
  "58/4": 118.48,
  "58/6": 118.48,
  "58/8": 118.48,
};

function money(value) {
  return `${Number(value).toLocaleString("pl-PL", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  })} PLN`;
}

function pricePerM2(value, unitId) {
  return `${(
    Number(value) / Number(USABLE_AREAS[unitId])
  ).toLocaleString("pl-PL", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  })} PLN/m²`;
}

function polishDate(value) {
  return value.split("-").reverse().join(".");
}

function HistoryValue({ outdated, until, label, children }) {
  if (!outdated && !label) return children;
  return (
    <span className="block">
      {outdated ? <span data-nosnippet="">{children}</span> : children}
      <span className={`mt-1 block max-w-40 whitespace-normal text-xs font-medium leading-5 ${outdated ? "text-[#805412]" : "text-[#1f3d2b]"}`}>
        {outdated ? "Cena historyczna – nieaktualna" : label}
        {until && <span className="block">Obowiązywała do zmiany ceny {polishDate(until)}.</span>}
      </span>
    </span>
  );
}

export default async function PriceHistoryPage() {
  await connection();
  const historyQuery = supabase
    .from("unit_price_history")
    .select("id, unit_id, old_total_price, new_total_price, changed_at")
    .in("unit_id", DISPLAY_ORDER)
    .gte("changed_at", INITIAL_DATE + "T00:00:00+02:00")
    .order("changed_at", { ascending: false })
    .order("id", { ascending: false })
    .abortSignal(AbortSignal.timeout(6000));

  const [{ data: history, error }, offer] = await Promise.all([historyQuery, getOffer()]);
  const summary = getOfferSummary(offer);
  const day = offer[0]?.roadDay ?? warsawDay();

  const initialRows = DISPLAY_ORDER.map((unitId) => ({
    key: `initial-${unitId}`,
    unitId,
    date: INITIAL_DATE,
    oldPrice: null,
    newPrice: INITIAL_PRICES[unitId],
    kind: "Cena początkowa",
  }));

  const changedRows = (history ?? [])
    .filter(
      (entry) =>
        entry.old_total_price !== null &&
        Number(entry.old_total_price) !==
          Number(entry.new_total_price)
    )
    .map((entry) => ({
      key: entry.id,
      unitId: entry.unit_id,
      date: new Intl.DateTimeFormat("sv-SE", { timeZone: "Europe/Warsaw" }).format(new Date(entry.changed_at)),
      oldPrice: Number(entry.old_total_price),
      newPrice: Number(entry.new_total_price),
      kind: "Zmiana ceny",
    }));

  const rows = error ? [] : describeHistory([...changedRows, ...initialRows], offer);

  return (
    <main className="min-h-screen bg-[#f6f3ec] text-[#1f241f]">
      {/* WSPÓLNE MENU */}
      <SiteHeader />
      {summary && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify({ "@context": "https://schema.org", ...offerPlace(summary) }) }}
        />
      )}

      {/* HERO */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_75%_20%,rgba(78,113,76,0.18),transparent_36%),linear-gradient(120deg,#f6f3ec,#e8eadb)]" />

        <div className="relative mx-auto max-w-7xl px-6 py-16 md:py-24">
          <div className="max-w-4xl">
            <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-[#1f3d2b]/20 bg-white/60 px-4 py-2 text-sm font-medium text-[#1f3d2b]">
              <History className="h-4 w-4" />
              Ceny i historia cen
            </div>

            <h1 className="text-4xl font-semibold leading-tight tracking-tight md:text-6xl">
              Historia cen
              <br />
              <span className="text-[#1f3d2b]">
                lokali NovaDuo.
              </span>
            </h1>

            <p className="mt-7 max-w-3xl text-lg leading-8 text-black/65">
              Poniższe zestawienie przedstawia historię cen lokali inwestycji NovaDuo.{" "}
              <strong className="text-[#1f3d2b]">Ceny historyczne nie stanowią aktualnej oferty sprzedaży.</strong>
            </p>

            <div className="mt-6 text-[#1f3d2b]">
              <CurrentPrices summary={summary} />
            </div>
            <div className="mt-5 flex flex-wrap gap-3">
              <a
                href="/lokale#porownanie"
                className="inline-flex h-12 items-center justify-center rounded-full bg-[#1f3d2b] px-7 font-medium text-white transition hover:bg-[#152b1e]"
              >
                Aktualny cennik lokali
                <ArrowRight className="ml-2 h-4 w-4" />
              </a>

              <a
                href="/dokumenty"
                className="inline-flex h-12 items-center justify-center rounded-full border border-[#1f3d2b]/20 bg-white/70 px-7 font-medium text-[#1f3d2b] transition hover:bg-white"
              >
                Dokumenty inwestycji
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* WYJAŚNIENIE */}
      <section className="mx-auto max-w-7xl px-6 pb-8">
        <div className="grid gap-5 md:grid-cols-3">
          <div className="rounded-[2rem] bg-white p-7 shadow-sm">
            <History className="h-7 w-7 text-[#1f3d2b]" />

            <div className="mt-5 text-3xl font-semibold">
              23.07.2026
            </div>

            <p className="mt-2 text-sm leading-6 text-black/55">
              Początek publikowanej historii cen NovaDuo.
            </p>
          </div>

          <div className="rounded-[2rem] bg-white p-7 shadow-sm">
            <ShieldCheck className="h-7 w-7 text-[#1f3d2b]" />

            <div className="mt-5 text-3xl font-semibold">
              8 lokali
            </div>

            <p className="mt-2 text-sm leading-6 text-black/55">
              Historia prowadzona jest indywidualnie
              dla każdego lokalu.
            </p>
          </div>

          <div className="rounded-[2rem] bg-[#1f3d2b] p-7 text-white shadow-sm">
            <FileSpreadsheet className="h-7 w-7 text-[#e7c46a]" />

            <div className="mt-5 text-3xl font-semibold">
              {error ? "—" : changedRows.length}
            </div>

            <p className="mt-2 text-sm leading-6 text-white/65">
              Liczba zmian cen od początku raportowania.
            </p>
          </div>
        </div>
      </section>

      {/* INFORMACJA */}
      <section className="mx-auto max-w-7xl px-6 py-8">
        <div className="flex items-start gap-4 rounded-[1.75rem] border border-[#1f3d2b]/10 bg-[#e4e6d7] p-6 md:p-7">
          <Info className="mt-1 h-6 w-6 shrink-0 text-[#1f3d2b]" />

          <div className="leading-7 text-black/65">
            <strong className="text-[#1f3d2b]">
              Jak czytać historię?
            </strong>

            <p className="mt-2">
              „Cena początkowa” oznacza cenę obowiązującą
              w dniu rozpoczęcia raportowania. „Zmiana ceny”
              pokazuje poprzednią cenę i kwotę ustaloną w dniu zmiany.
              Zmiana samego statusu lokalu — np. na
              „Rezerwacja” — nie jest traktowana jako zmiana ceny.
            </p>
          </div>
        </div>
      </section>

      {/* TABELA */}
      <section className="mx-auto max-w-7xl px-6 py-12">
        <div className="mb-8">
          <div className="text-sm uppercase tracking-[0.28em] text-[#1f3d2b]/55">
            Pełna historia
          </div>

          <h2 className="mt-3 text-3xl font-semibold tracking-tight md:text-4xl">
            Zmiany cen lokali NovaDuo
          </h2>

          <p className="mt-3 max-w-3xl leading-7 text-black/60">
            Cena za 1 m² obliczana jest
            na podstawie powierzchni użytkowej lokalu.
          </p>
          <a className="mt-3 inline-block font-semibold text-[#1f3d2b] underline underline-offset-4" href="#historia-udzialow">Osobna historia cen udziałów w drogach</a>
        </div>

        {error && (
          <p role="alert">Nie udało się pobrać historii. <a className="underline" href="/historia-cen">Spróbuj ponownie</a></p>
        )}

        <div className="xl:overflow-hidden xl:rounded-[2rem] xl:bg-white xl:shadow-xl">
          <table className="price-history w-full border-collapse text-sm">
            <thead className="bg-[#e4e6d7] text-left text-xs uppercase tracking-[0.12em] text-black/55">
              <tr>
                <th className="px-3 py-5">
                  Data
                </th>

                <th className="px-3 py-5">
                  Lokal
                </th>

                <th className="px-3 py-5">
                  Rodzaj wpisu
                </th>

                <th className="px-3 py-5">
                  Poprzednia cena
                </th>

                <th className="px-3 py-5">
                  Cena lokalu
                </th>

                <th className="px-3 py-5">
                  Cena za 1 m²
                  <span className="mt-1 block normal-case tracking-normal text-black/55">
                    pow. użytkowej
                  </span>
                </th>

                <th className="px-3 py-5">
                  Obowiązkowe udziały w drogach
                </th>
              </tr>
            </thead>

            <tbody>
              {rows.map((row) => (
                <tr
                  key={row.key}
                  id={row.id}
                  className="scroll-mt-24 border-t border-black/10 transition hover:bg-[#f8f7f2] lg:scroll-mt-52"
                >
                  <td data-label="Data" className="whitespace-nowrap px-3 py-5">
                    {polishDate(row.date)}
                  </td>

                  <td data-label="Lokal" className="px-3 py-5">
                    <span className="rounded-full bg-[#f6f3ec] px-3 py-2 font-semibold">
                      {row.unitId}
                    </span>
                  </td>

                  <td data-label="Rodzaj wpisu" className="px-3 py-5">
                    <span
                      className={`inline-block rounded-full px-3 py-2 text-xs font-medium ${
                        row.kind === "Cena początkowa"
                          ? "bg-[#e4e6d7] text-[#1f3d2b]"
                          : "bg-[#fff1d6] text-[#805412]"
                      }`}
                    >
                      {row.kind}
                    </span>
                  </td>

                  <td data-label="Poprzednia cena" className="whitespace-nowrap px-3 py-5 text-black/70">
                    {row.oldPrice === null ? "—" : (
                      <HistoryValue outdated until={row.date}>{money(row.oldPrice)}</HistoryValue>
                    )}
                  </td>

                  <td data-label="Cena lokalu" className="whitespace-nowrap px-3 py-5 font-semibold">
                    <HistoryValue
                      outdated={row.outdated}
                      until={row.until}
                      label={row.status === "available" ? "Aktualna cena ofertowa" :
                        row.status === "reserved" ? "Cena lokalu objętego rezerwacją" : "Cena z rejestru"}
                    >
                      {money(row.newPrice)}
                    </HistoryValue>
                  </td>

                  <td data-label="1 m² pow. użytkowej" className="whitespace-nowrap px-3 py-5">
                    <HistoryValue outdated={row.outdated}>
                      {pricePerM2(row.newPrice, row.unitId)}
                    </HistoryValue>
                  </td>

                  <td data-label="Udziały drogowe" className="max-w-xs px-3 py-5 text-[#1f3d2b]">
                    {!row.outdated && row.status ? (
                      <RoadExtra id={row.unitId} day={day} />
                    ) : (
                      <a className="underline underline-offset-4" href="#historia-udzialow">Historia udziałów</a>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <RoadHistory day={day} />

      {/* CSV */}
      <section className="bg-[#e4e6d7] py-16">
        <div className="mx-auto max-w-7xl px-6">
          <div className="grid gap-8 rounded-[2rem] bg-white p-8 shadow-sm lg:grid-cols-[1fr_auto] lg:items-center md:p-10">
            <div>
              <FileSpreadsheet className="h-8 w-8 text-[#1f3d2b]" />

              <h2 className="mt-5 text-3xl font-semibold">
                Aktualne dane cenowe
              </h2>

              <p className="mt-3 max-w-3xl leading-7 text-black/60">
                Dane dotyczące cen lokali inwestycji
                udostępniamy również w formacie CSV.
              </p>
            </div>

            <a
              href="/dane/novaduo-ceny.csv"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-12 items-center justify-center rounded-full bg-[#1f3d2b] px-7 font-medium text-white transition hover:bg-[#152b1e]"
            >
              Otwórz aktualny CSV
              <ArrowRight className="ml-2 h-4 w-4" />
            </a>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="px-6 py-20">
        <div className="mx-auto max-w-7xl overflow-hidden rounded-[2.5rem] bg-[#10251b] px-7 py-12 text-white md:px-12 md:py-16">
          <div className="flex flex-col gap-8 lg:flex-row lg:items-center lg:justify-between">
            <div>
              <div className="text-sm uppercase tracking-[0.25em] text-[#e7c46a]">
                NovaDuo
              </div>

              <h2 className="mt-3 max-w-3xl text-3xl font-semibold md:text-4xl">
                Sprawdź aktualną ofertę lokali.
              </h2>

              <p className="mt-4 max-w-2xl text-white/65">
                Na interaktywnym planie znajdziesz aktualne
                ceny, statusy, powierzchnie oraz położenie
                wszystkich lokali.
              </p>
            </div>

            <div className="flex shrink-0 flex-col gap-3 sm:flex-row">
              <a
                href="/lokale"
                className="inline-flex h-12 items-center justify-center rounded-full bg-white px-7 font-medium text-[#1f3d2b] transition hover:bg-[#e4e6d7]"
              >
                Zobacz lokale
              </a>

              <a
                href="/#kontakt-deweloper"
                className="inline-flex h-12 items-center justify-center rounded-full border border-white/25 px-7 font-medium text-white transition hover:bg-white/10"
              >
                Kontakt z JPJ Concept
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* STOPKA */}
      <footer className="border-t border-black/10 bg-[#f6f3ec] py-10">
        <div className="mx-auto flex max-w-7xl flex-col gap-4 px-6 text-sm text-black/55 md:flex-row md:items-center md:justify-between">
          <div>
            © 2026 NovaDuo | JPJ Concept Sp. z o.o.
          </div>

          <div>
            ul. Nowowiejska 58A, Pogroszew,
            05-850 Ożarów Mazowiecki
          </div>
        </div>
      </footer>
    </main>
  );
}
