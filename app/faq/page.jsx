import NeighborhoodMap from "@/components/NeighborhoodMap";
import FaqList from "@/components/FaqList";
import SiteHeader from "@/components/SiteHeader";
import SchemaGraph from "@/components/SchemaGraph";
import { faqGroups, faqSchema } from "@/lib/novaduo-faq";
import { breadcrumbs, origin, websiteId } from "@/lib/novaduo-schema";
import { withSocialMetadata } from "@/lib/novaduo-metadata";
import { exteriors } from "@/lib/novaduo-images";

const title = "Najczęściej zadawane pytania o domy w Pogroszewie";
const description = "Poznaj technologię budowy domów NovaDuo w Pogroszewie, materiały, standard wykończenia, instalacje, koszty utrzymania osiedla i terminy realizacji.";
const url = origin + "/faq";
export const metadata = withSocialMetadata({
  title, description, alternates: { canonical: url },
  openGraph: {
    title: title + " | NovaDuo", description, url, type: "website", siteName: "NovaDuo", locale: "pl_PL",
    images: [{ url: exteriors.courtyard.src, alt: exteriors.courtyard.alt }],
  },
});

const relatedLinks = [
  ["ceny", "/lokale#porownanie", "Porównaj lokale"],
  ["uklad", "/lokale", "Plan osiedla"],
  ["ogrod", "/domy-z-ogrodem-pod-warszawa", "Domy z ogrodem"],
  ["budowa", "/standard", "Technologia budowy"],
  ["instalacje", "/standard#wyposazenie", "Wyposażenie"],
  ["terminy", "/galeria#budowa", "Postęp budowy"],
  ["finansowanie", "/finansowanie", "Finansowanie"],
];

export default function QuestionsPage() {
  const faq = {
    ...faqSchema(faqGroups.flatMap(group => group.questions)),
    "@id": url + "#faq", name: title, url,
    isPartOf: { "@id": websiteId },
  };
  return (
    <main className="min-h-screen bg-[#f6f3ec] text-[#1f3d2b]">
      <SiteHeader />
      <SchemaGraph nodes={[breadcrumbs(["Najczęściej zadawane pytania", "/faq"]), faq]} />
      <div className="mx-auto max-w-7xl px-4 py-7 md:px-8 md:py-14">
        <p className="text-sm font-medium">NovaDuo · Pogroszew</p>
        <h1 className="mt-3 text-4xl font-semibold leading-tight tracking-tight md:text-6xl">Najczęściej zadawane pytania</h1>
        <p className="mt-4 max-w-3xl leading-7 text-black/70 md:text-lg">
          Poznaj szczegóły inwestycji NovaDuo. Przygotowaliśmy odpowiedzi na najczęściej zadawane pytania dotyczące technologii budowy, zastosowanych materiałów, wyposażenia, energooszczędności oraz codziennego użytkowania domów.
        </p>
        <div className="mt-7 grid items-start gap-8 lg:grid-cols-[18rem_minmax(0,1fr)]">
          <nav aria-label="Tematy pytań" className="flex flex-wrap gap-1 lg:sticky lg:top-40 lg:grid lg:gap-0 lg:rounded-3xl lg:bg-[#e4e6d7] lg:p-4">
            {faqGroups.map(group => (
              <a href={"#" + group.id} key={group.id} className="rounded-2xl bg-white px-3 py-3 text-sm font-medium hover:bg-white lg:bg-transparent lg:text-base">
                <span className="lg:hidden">{group.label}</span>
                <span className="hidden lg:inline">{group.title}</span>
              </a>
            ))}
            <a href="#okolica" className="rounded-2xl bg-white px-3 py-3 text-sm font-medium hover:bg-white lg:bg-transparent lg:text-base">Poznaj okolicę</a>
          </nav>
          <div className="min-w-0 space-y-10">
            {faqGroups.map(({ id, title, questions }) => (
              <section key={id} id={id} className="scroll-mt-20 lg:scroll-mt-40">
                <h2 className="mb-4 text-2xl font-semibold tracking-tight md:text-3xl">{title}</h2>
                <FaqList items={questions} />
              </section>
            ))}
            <nav aria-label="Więcej o inwestycji" className="flex flex-wrap gap-x-6 text-sm font-medium">
              {relatedLinks.map(([id, href, label]) => (
                <a key={id} id={id} href={href} className="scroll-mt-20 py-3 underline underline-offset-4 lg:scroll-mt-40">{label}</a>
              ))}
            </nav>
            <div className="flex flex-wrap gap-4">
              <a className="rounded-full bg-[#1f3d2b] px-6 py-3 font-medium text-white" href="/dokumenty">Prospekty i karty lokali</a>
              <a className="rounded-full border border-[#1f3d2b]/30 px-6 py-3 font-medium" href="/#kontakt-deweloper">Kontakt z deweloperem</a>
            </div>
          </div>
        </div>
        <section id="okolica" className="mt-14 scroll-mt-20 lg:scroll-mt-40">
          <NeighborhoodMap>
            <div>
              <h3 className="text-2xl font-semibold">Dojazd do Pogroszewa</h3>
              <p className="my-4 leading-7 text-black/70">
                Osiedle znajduje się w gminie Ożarów Mazowiecki, w powiecie warszawskim zachodnim.
                W nawigacji wybierz numer 58. Pod numerem 58A mieści się siedziba JPJ Concept.
                Połączenia ze stacji Ożarów Mazowiecki i Płochocin sprawdzisz w rozkładzie Kolei Mazowieckich.
              </p>
              <a className="font-semibold underline underline-offset-4" href="/lokalizacja">Poznaj okolicę</a>
            </div>
          </NeighborhoodMap>
        </section>
      </div>
    </main>
  );
}
