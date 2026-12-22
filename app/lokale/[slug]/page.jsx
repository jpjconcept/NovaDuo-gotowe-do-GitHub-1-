import RoomHeights from "@/components/RoomHeights";
import { heightPhrase } from "@/lib/novaduo-heights";
import RoadNotice, { RoadExtra } from "@/components/RoadNotice";
import { roadExtra } from "@/lib/novaduo-roads";
import SchemaGraph from "@/components/SchemaGraph";
import { unitGraph } from "@/lib/novaduo-schema";
import { notFound } from "next/navigation";
import { ArrowRight, FileText } from "lucide-react";
import SiteHeader from "@/components/SiteHeader";
import { EquipmentLists } from "@/components/NovaDuoStandard";
import { ProjectPhoto } from "@/components/ProjectPhoto";
import { getOffer } from "@/lib/novaduo-offer";
import { getStatusLabel } from "@/lib/novaduo-units";
import { unitDocuments, unitIdForSlug, unitPath } from "@/lib/novaduo-catalog";
import { areaRange, priceText, unitDetails } from "@/lib/novaduo-details";
import { exteriors } from "@/lib/novaduo-images";
import { withSocialMetadata } from "@/lib/novaduo-metadata";
import { cardVisualizationNote } from "@/lib/novaduo-standard";

async function readUnit(params) {
  const { slug } = await params;
  const id = unitIdForSlug(slug);
  if (!id) notFound();
  const offer = await getOffer();
  const unit = unitDetails(offer.find(item => item.id === id) ?? { id, status: "unknown" });
  return { unit, offer, documents: unitDocuments(id) };
}

export async function generateMetadata({ params }) {
  const { unit } = await readUnit(params);
  const title = `Lokal ${unit.id} w Pogroszewie – ${areaRange([unit.netArea])} netto`;
  const price = priceText(unit);
  const terrain = unit.terrain ? ` Teren do wyłącznego użytkowania ${areaRange([unit.terrain])}.` : "";
  const description = `NovaDuo, Pogroszew. ${unit.position} lokal ${unit.id}, ${areaRange([unit.netArea])} netto.${terrain} ${getStatusLabel(unit.status)}${price ? " · " + price + ". " + roadExtra(unit.id, unit.roadDay) : "."} Projektowana wysokość pokoi – ${heightPhrase}.`;
  const url = "https://www.jpjconcept.pl" + unitPath(unit.id);
  return withSocialMetadata({
    title, description, alternates: { canonical: url },
    openGraph: {
      title: title + " | NovaDuo", description, url, type: "website", locale: "pl_PL", siteName: "NovaDuo",
      images: [{ url: exteriors.gardens.src, alt: exteriors.gardens.alt }],
    },
  });
}

const link = "font-semibold text-[#1f3d2b] underline underline-offset-4";
const heading = "text-3xl font-semibold tracking-tight text-[#1f3d2b] md:text-4xl";

export default async function UnitPage({ params }) {
  const { unit, offer, documents } = await readUnit(params);
  const { id, status } = unit;
  const price = priceText(unit);
  const alternatives = offer.filter(other => other.id !== id && other.status === "available");
  const subject = status === "sold" ? "Dostępne alternatywy dla lokalu " : "Pytanie o lokal ";
  const anchor = "#lokal-" + id.replace("/", "-");
  const net = areaRange([unit.netArea]);

  return (
    <main className="min-h-screen bg-[#f6f3ec] text-[#1f241f]">
      <SiteHeader />
      <SchemaGraph nodes={unitGraph(unit)} />
      <div className="mx-auto max-w-7xl px-5 pb-16 pt-6 md:px-8">
        <nav aria-label="Ścieżka strony" className="mb-7 flex flex-wrap gap-2 text-sm text-[#465e4f]">
          <a href="/">NovaDuo</a> / <a href="/lokale">Lokale</a> / <span aria-current="page">Lokal {id}</span>
        </nav>
        <section className="grid items-center gap-8 lg:grid-cols-2 lg:gap-12">
          <div>
            <div className="flex flex-wrap items-center gap-3 text-sm font-medium">
              <span className={`rounded-full px-4 py-2 ${status === "available" ? "bg-[#dfe8d5]" : status === "reserved" ? "bg-[#ffedc5]" : "bg-stone-200"}`}>
                {getStatusLabel(status)}
              </span>
              <span>{unit.position} · 6 pokoi · garaż</span>
            </div>
            <h1 className="mt-5 text-4xl font-semibold tracking-tight text-[#1f3d2b] md:text-6xl">Lokal {id}</h1>
            <p className="mt-2 text-2xl font-medium text-[#1f3d2b]">{net} netto</p>
            <p className="mt-4 leading-7 text-black/70">{documents.description}</p>
            {price ? (
              <div className="mt-5 rounded-3xl bg-[#1f3d2b] p-6 text-white">
                <p className="text-sm text-[#f1d88a]">{status === "reserved" ? "Cena lokalu objętego rezerwacją" : "Aktualna cena ofertowa"}</p>
                <p className="mt-1 text-3xl font-semibold tracking-tight">{price}</p>
                {unit.price_valid_from && <p className="mt-2 text-sm">Cena obowiązuje od <time dateTime={unit.price_valid_from}>{unit.price_valid_from.slice(0, 10).split("-").reverse().join(".")}</time></p>}
                <RoadNotice id={id} day={unit.roadDay} />
              </div>
            ) : (
              <p className="mt-5 rounded-2xl bg-white p-5">{status === "sold" ? "Ten lokal został sprzedany." : "Nie udało się potwierdzić ceny i statusu. Odśwież stronę, aby sprawdzić ofertę."}</p>
            )}
            <dl className="mt-6 grid grid-cols-2 gap-3">
              {[["Powierzchnia użytkowa", areaRange([unit.usableArea])], ["Teren do wyłącznego użytkowania", areaRange([unit.terrain])]].map(([label, value]) => (
                <div key={label} className="flex flex-col justify-between rounded-2xl bg-white p-4">
                  <dt className="text-sm text-black/65">{label}</dt>
                  <dd className="mt-2 text-lg font-semibold text-[#1f3d2b] md:text-xl">{value}</dd>
                </div>
              ))}
            </dl>
            <RoomHeights />
          </div>
          <div>
            {price ? (
              <figure>
                <a className="block overflow-hidden rounded-3xl shadow-lg" href={documents.href} target="_blank" rel="noopener noreferrer">
                  <img width="1448" height="1086" className="w-full" src={documents.href} alt={`Karta lokalu ${id} w NovaDuo. Rzut parteru i piętra, układ i powierzchnie pomieszczeń`} />
                </a>
                <figcaption className="mt-4 text-sm leading-6 text-black/65">
                  <a className={link} href={documents.href}>Powiększ kartę i rzuty lokalu {id}</a>
                  <p className="mt-2">{cardVisualizationNote} Pole „Działka” na karcie oznacza teren do wyłącznego użytkowania.</p>
                </figcaption>
              </figure>
            ) : <ProjectPhoto photo={exteriors.gardens} className="w-full rounded-3xl" loading="eager" />}
          </div>
        </section>

        <section className="my-10 rounded-3xl bg-[#e4e6d7] p-6 md:p-8">
          <h2 className="text-2xl font-semibold text-[#1f3d2b]">Położenie na osiedlu</h2>
          <p className="mt-3 leading-7">Pogroszew, ul. Nowowiejska 58, gmina Ożarów Mazowiecki, powiat warszawski zachodni.</p>
          <p>{documents.task}{unit.plot_no && ` · działka ewidencyjna ${unit.plot_no}`}</p>
          <div className="mt-5 flex flex-wrap items-center gap-5">
            <a className={link} href={"/lokale" + anchor}>Lokal {id} na planie</a>
            <a className={link} href="/faq">Pytania o zakup i finansowanie</a>
            <a className={link} href="/lokalizacja">Dojazd i okolica</a>
            <a className={link} href={"/historia-cen" + anchor}>Historia ceny</a>
            <a className={link} href={documents.prospect}><FileText className="mr-1 inline h-4 w-4" />Prospekt informacyjny (PDF)</a>
          </div>
        </section>
        <section>
          <h2 className={heading}>Standard lokalu {id}</h2>
          <div className="my-6 rounded-3xl bg-white p-6 md:p-8"><EquipmentLists /></div>
          <a href="/standard" className={link}>Technologia budowy i standard wykończenia</a>
        </section>
        <section className="mt-12">
          <h2 className={heading}>{status === "available" ? "Pozostałe dostępne lokale" : "Dostępne lokale"}</h2>
          <div className="my-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {alternatives.map(other => (
              <a key={other.id} href={unitPath(other.id)} className="rounded-3xl border border-[#1f3d2b]/10 bg-white p-5 text-[#1f3d2b] transition hover:bg-[#e4e6d7]">
                <span className="flex items-center justify-between text-xl font-semibold">Lokal {other.id}<ArrowRight size={18} /></span>
                <span className="my-2 block text-sm">Teren {areaRange([unitDetails(other).terrain])}</span>
                <strong>{priceText(other)}</strong>
                <RoadExtra id={other.id} day={other.roadDay} />
              </a>
            ))}
            {!alternatives.length && offer.length > 0 && <p className="col-span-full">Obecnie nie ma innych dostępnych lokali.</p>}
          </div>
          <div className="flex flex-wrap items-center gap-5">
            <a href={"mailto:kontakt@jpjconcept.pl?subject=" + encodeURIComponent("NovaDuo – " + subject + id)} className="rounded-full bg-[#1f3d2b] px-6 py-3 text-center font-medium text-white">
              {status === "sold" ? "Zapytaj o inne lokale" : "Zapytaj o lokal " + id}
            </a>
            <a className={link} href="/lokale#porownanie">Porównanie lokali</a>
          </div>
        </section>
      </div>
    </main>
  );
}
