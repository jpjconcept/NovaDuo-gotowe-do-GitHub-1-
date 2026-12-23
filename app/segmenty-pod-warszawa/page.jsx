import Link from "next/link";
import { getImageProps } from "next/image";
import { ArrowRight, MapPin, Phone } from "lucide-react";
import AvailableHomes from "@/components/AvailableHomes";
import ConstructionProgress from "@/components/ConstructionProgress";
import ContactForm from "@/components/ContactForm";
import NovaDuoSitePlan from "@/components/NovaDuoSitePlan";
import { EquipmentLists } from "@/components/NovaDuoStandard";
import { ProjectPhoto, ProjectGallery } from "@/components/ProjectPhoto";
import SiteHeader from "@/components/SiteHeader";
import { unitPath } from "@/lib/novaduo-catalog";
import { groundHeight, upperHeight } from "@/lib/novaduo-heights";
import { exteriors, interiors } from "@/lib/novaduo-images";
import { withSocialMetadata } from "@/lib/novaduo-metadata";
import { getOffer } from "@/lib/novaduo-offer";
import { roadMoney, roadsAt } from "@/lib/novaduo-roads";
import { estateWithHeights, organizationId, origin, websiteId } from "@/lib/novaduo-schema";
import { netAreaRange } from "@/lib/novaduo-standard";
import { getOfferSummary, NOVADUO_UNIT_IDS } from "@/lib/novaduo-units";

const canonical = origin + "/segmenty-pod-warszawa";
const title = "Segmenty pod Warszawą – 6 pokoi, garaż i ogród | NovaDuo";
const description = "Nowe segmenty pod Warszawą od dewelopera. Ponad 154 m² netto, 6 pokoi, garaż i ogród. Pompa ciepła i rekuperacja w cenie. Okolice Ożarowa i Starych Babic.";

const { props: icon } = getImageProps({ src: "/icon.png", width: 48, height: 48, alt: "" });

export const metadata = withSocialMetadata({
  title: { absolute: title },
  description,
  keywords: [
    "segmenty pod Warszawą",
    "segmenty pod Warszawą na sprzedaż",
    "nowe segmenty pod Warszawą",
    "segment z ogrodem pod Warszawą",
    "segment z garażem pod Warszawą",
    "segmenty Pogroszew",
    "domy Ożarów Mazowiecki",
    "NovaDuo",
  ],
  alternates: { canonical },
  icons: { icon: icon.src, shortcut: icon.src, apple: "/icon.png" },
  openGraph: {
    title,
    description,
    url: canonical,
    siteName: "NovaDuo | JPJ Concept",
    locale: "pl_PL",
    type: "website",
    images: [{ url: exteriors.facade.src, alt: exteriors.facade.alt }],
  },
});

const facadeFile = exteriors.facade.src.slice("/images/".length);
// Przy 16 px marginesu po obu stronach do szerokości 416 px wystarczy wariant 384 px.
const { props: smallPhoto } = getImageProps({
  src: `/images/home/${facadeFile}-480.webp`,
  alt: exteriors.facade.alt,
  width: 192,
  height: 128,
});
const mobilePhotos = [
  { media: "(max-width: 416px) and (resolution < 2dppx)", src: smallPhoto.src },
  { media: "(416px < width <= 480px) and (resolution < 2dppx)", src: `/images/home/${facadeFile}-480.webp` },
  { media: "(max-width: 480px) and (min-resolution: 2dppx)", src: `/images/home/${facadeFile}-880.webp` },
];

const faq = [
  {
    question: "Jak porównywać powierzchnię netto i użytkową?",
    answer:
      "W NovaDuo powierzchnia netto obejmuje m.in. garaż i kotłownię. Siedem segmentów ma 154,57 m² netto i 118,48 m² powierzchni użytkowej. Lokal 58/7 ma nieco mniej metrów netto (154,02 m²), ale więcej użytkowych (123,62 m²). Porównując ceny za metr, w obu ofertach użyj powierzchni użytkowej.",
  },
  {
    question: "Czym różni się segment środkowy od skrajnego?",
    answer:
      "W NovaDuo skrajne segmenty (58/1, 58/2, 58/7 i 58/8) leżą na końcach dwóch rzędów. Środkowe (58/3, 58/4, 58/5 i 58/6) są między nimi. Na planie sprawdź, z której strony jest ogród i jak daleko od wejścia przebiega droga dojazdowa.",
  },
  {
    question: "Jak porównać standard wyposażenia u różnych deweloperów?",
    answer:
      "Sprawdź w prospekcie, które urządzenia deweloper zamontuje, a które trzeba będzie dokupić. Przy rekuperacji zapytaj o centralę, a przy klimatyzacji o liczbę przygotowanych punktów. Do kosztu wykończenia dolicz zakup i montaż brakujących urządzeń.",
  },
];

function PriceSummary({ summary }) {
  if (!summary) return <p>Nie udało się potwierdzić aktualnych cen i dostępności.</p>;
  if (!summary.available.length) return <p>Obecnie brak dostępnych lokali.</p>;

  const roads = roadsAt(summary.available[0].id, summary.roadDay);
  return (
    <div>
      <p className="text-sm font-medium md:text-base">
        Dostępne lokale · {summary.available.length} z {NOVADUO_UNIT_IDS.length}
      </p>
      <strong className="block text-2xl font-semibold tracking-tight lg:text-3xl">
        {summary.range}
      </strong>
      <p className="mt-1 text-[13px] leading-5 md:text-sm">
        Obowiązkowe udziały drogowe <strong className="whitespace-nowrap">+ {roadMoney(roads.total)}</strong>
      </p>
    </div>
  );
}

export default async function SegmentyPodWarszawaPage() {
  const offer = await getOffer();
  const summary = getOfferSummary(offer);
  const structuredData = {
    "@context": "https://schema.org",
    "@type": "WebPage",
    name: title,
    description,
    url: canonical,
    image: origin + exteriors.facade.src,
    about: estateWithHeights(summary),
    isPartOf: { "@id": websiteId },
    publisher: { "@id": organizationId },
  };

  const faqStructuredData = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faq.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.answer,
      },
    })),
  };

  return (
    <main className="min-h-screen bg-[#f6f3ec] text-[#1f241f]">
      {mobilePhotos.map(({ media, src }) => (
        <link key={src} rel="preload" as="image" href={src} media={media} fetchPriority="high" />
      ))}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(structuredData),
        }}
      />

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(faqStructuredData),
        }}
      />

      <SiteHeader />

      <section className="bg-[radial-gradient(circle_at_70%_20%,rgba(78,113,76,0.22),transparent_38%),linear-gradient(120deg,#f6f3ec,#e8eadb)] text-[#1f3d2b]">
        <div className="mx-auto grid max-w-7xl gap-y-2 px-4 pb-6 pt-2 min-[384px]:gap-y-3 min-[384px]:pt-3 md:grid-cols-2 md:gap-x-7 md:gap-y-5 md:px-6 md:py-10 lg:gap-x-10 lg:py-12">
          <div className="md:self-end">
            <a href="/lokalizacja" className="inline-flex items-center gap-1.5 text-sm font-medium hover:underline md:rounded-full md:border md:border-[#1f3d2b]/20 md:bg-white/60 md:px-4 md:py-2">
              <MapPin aria-hidden="true" className="h-4 w-4" />
              Pogroszew · ul. Nowowiejska 58
            </a>
            <h1 className="mt-1 text-balance text-[clamp(1.5rem,7.6vw,2.25rem)] font-semibold leading-[1.07] tracking-tight md:mt-4 md:text-[clamp(1.875rem,3.85vw,3.25rem)]">
              Segmenty pod Warszawą z garażem i ogrodem
            </h1>
            <p className="mt-1.5 text-balance text-[13px] leading-5 text-black/70 min-[384px]:text-sm md:mt-3 md:text-lg lg:text-xl">
              Na pograniczu gmin <span className="whitespace-nowrap">Ożarów Mazowiecki</span> i Stare Babice
            </p>
          </div>

          <div className="md:col-start-2 md:row-span-2 md:row-start-1 md:self-center">
            <picture>
              {mobilePhotos.map(({ media, src }) => (
                <source key={src} media={media} srcSet={src} />
              ))}
              <ProjectPhoto
                photo={exteriors.facade}
                fetchPriority="high"
                loading="eager"
                sizes="(min-width: 1280px) 596px, (min-width: 768px) calc(50vw - 38px), calc(100vw - 32px)"
                className="block aspect-[2/1] w-full rounded-2xl object-cover shadow-md min-[384px]:aspect-[1.9] md:aspect-[3/2] md:rounded-[2rem] md:shadow-xl"
              />
            </picture>
            <div className="mt-4 hidden grid-cols-2 gap-4 md:grid">
              {[interiors.kitchen, interiors.livingRoom].map((photo) => (
                <ProjectPhoto
                  key={photo.src}
                  photo={photo}
                  sizes="(min-width: 1280px) 290px, calc(25vw - 28px)"
                  className="aspect-[4/3] w-full rounded-3xl object-cover lg:h-40"
                />
              ))}
            </div>
          </div>

          <div className="md:self-start">
            <p className="mb-2 text-base font-semibold tracking-tight md:mb-4 md:text-xl lg:text-2xl">
              6 pokoi <span className="mx-1 text-[#65805c]">·</span> {netAreaRange} netto
            </p>
            <div className="border-t border-[#1f3d2b]/20 pt-2 md:pt-4">
              <PriceSummary summary={summary} />
            </div>
            <div className="mt-3 flex gap-2 text-sm font-semibold md:mt-5 md:gap-3 lg:text-base">
              <a
                href="#oferta"
                className="inline-flex min-h-11 flex-1 items-center justify-center gap-2 rounded-full bg-[#1f3d2b] px-2 text-white transition hover:bg-[#152b1e] lg:min-h-12 lg:flex-none lg:px-7"
              >
                Zobacz lokale <ArrowRight aria-hidden="true" className="h-4 w-4" />
              </a>
              <a
                href="#formularz"
                className="inline-flex min-h-11 flex-1 items-center justify-center rounded-full border border-[#1f3d2b]/40 bg-white/60 px-2 text-center transition hover:bg-white lg:flex-none lg:px-7"
              >
                Zapytaj o segment
              </a>
            </div>
            <div className="mt-4 border-l-2 border-[#b39852] pl-3 text-sm leading-5 md:mt-6 md:pl-4 md:text-base md:leading-6">
              <p className="font-semibold">Dwie pełne kondygnacje bez skosów</p>
              <p>Projektowana wysokość pokoi</p>
              <p className="mt-1 flex flex-wrap gap-x-4">
                <span>Parter <strong className="text-lg md:text-xl">{groundHeight}</strong></span>
                <span>Piętro <strong className="text-lg md:text-xl">{upperHeight}</strong></span>
              </p>
            </div>
            <a href="#standard" className="mt-3 inline-block text-sm font-medium underline underline-offset-4 md:text-base">
              Pompa ciepła i rekuperacja w cenie
            </a>
          </div>
        </div>
      </section>

      <section id="oferta" className="mx-auto max-w-7xl scroll-mt-16 px-4 py-9 md:px-6 md:py-16 lg:scroll-mt-36">
        <div className="grid gap-6 lg:grid-cols-2 lg:items-center lg:gap-12">
          <div>
            <h2 className="text-balance text-3xl font-semibold tracking-tight md:text-5xl">
              Ile kosztują segmenty pod Warszawą w NovaDuo?
            </h2>
            <AvailableHomes offer={offer} />
            <div className="mt-4 flex flex-wrap items-center gap-x-6 gap-y-2 text-sm font-semibold text-[#1f3d2b] md:text-base">
              <a href="/lokale#porownanie" className="inline-flex min-h-11 items-center gap-2 rounded-full bg-[#1f3d2b] px-5 text-white hover:bg-[#152b1e]">
                Porównaj wszystkie lokale <ArrowRight aria-hidden="true" className="h-4 w-4" />
              </a>
              <a href="#kontakt" className="py-2 underline underline-offset-4">Umów spotkanie</a>
            </div>
          </div>

          <div>
            <h3 className="mb-3 text-xl font-semibold md:text-2xl">Plan zamkniętego osiedla</h3>
            <div className="overflow-hidden rounded-2xl bg-white shadow-md md:rounded-[2rem]">
              <NovaDuoSitePlan offer={offer} alt="Plan usytuowania segmentów NovaDuo w Pogroszewie" />
            </div>
            <p className="mt-4 text-sm leading-6 text-black/70 md:text-base">
              Tylko 8 lokali w czterech budynkach dwulokalowych. Każdy segment ma osobne wejście, garaż w bryle budynku i prywatny ogród.
              Podany przy lokalu metraż terenu obejmuje całą część do wyłącznego użytkowania, w tym ogród.
            </p>
          </div>
        </div>
      </section>

      <section id="inwestycja" className="scroll-mt-16 bg-[#1f3d2b] py-9 text-white md:py-16 lg:scroll-mt-36">
        <div className="mx-auto grid max-w-7xl gap-4 px-4 md:px-6 lg:grid-cols-2 lg:gap-12">
          <h2 className="text-3xl font-semibold tracking-tight md:text-5xl">
            Co dają dwie kondygnacje bez skosów?
          </h2>
          <div className="space-y-3 leading-7 text-white/85 md:text-lg">
            <p>
              Na piętrze są cztery pokoje. Przy pionowych ścianach możesz postawić wysoką szafę lub regał, a biurko dosunąć do okna bez obawy o niski sufit.
            </p>
            <p>
              Na parterze oprócz salonu z jadalnią jest osobny pokój. Jeśli planujesz tam gabinet, sprawdź na rzucie jego położenie względem wejścia. Jeśli zależy Ci na sypialni na dole, zobacz układ lokalu 58/7.
            </p>
            <a href={unitPath("58/7")} className="inline-block font-semibold text-white underline underline-offset-4">
              Sprawdź układ i status lokalu 58/7
            </a>
          </div>
        </div>
      </section>

      <section id="standard" className="mx-auto max-w-7xl scroll-mt-16 px-4 py-9 md:px-6 md:py-16 lg:scroll-mt-36">
        <h2 className="mb-6 text-3xl font-semibold tracking-tight md:mb-10 md:text-5xl">
          Co zawiera cena segmentu od dewelopera?
        </h2>
        <EquipmentLists />
        <p className="mt-5 max-w-3xl leading-7 text-black/70">
          W cenie są też okna trzyszybowe, sieć LAN, betonowe schody wewnętrzne, tynki gipsowe i szlichty cementowe.
        </p>
        <a href="/standard" className="mt-4 inline-block font-semibold text-[#1f3d2b] underline underline-offset-4">
          Zobacz pełny standard deweloperski
        </a>
      </section>

      <section id="galeria" className="scroll-mt-16 lg:scroll-mt-36 bg-white/60 py-9 md:py-16">
        <div className="mx-auto max-w-7xl px-6">
          <div className="mb-6 text-center md:mb-12">
            <div className="mb-3 text-sm uppercase tracking-[0.28em] text-[#1f3d2b]/60">
              Galeria NovaDuo
            </div>

            <h2 className="text-3xl font-semibold tracking-tight md:text-5xl">
              Zobacz inwestycję i przykładowe wnętrza
            </h2>

            <p className="mx-auto mt-3 max-w-3xl leading-7 text-black/70 md:text-lg">
              Wizualizacje przedstawiają budynki i przykładowe aranżacje wnętrz.
            </p>
          </div>

          <ProjectGallery />
        </div>
      </section>

      <section id="lokalizacja" className="scroll-mt-16 bg-white/60 py-9 md:py-16 lg:scroll-mt-36">
        <div className="mx-auto grid max-w-7xl items-center gap-6 px-4 md:px-6 lg:grid-cols-[0.85fr_1.15fr] lg:gap-10">
          <div>
            <h2 className="text-3xl font-semibold tracking-tight md:text-5xl">
              Pogroszew na zachód od Warszawy
            </h2>
            <p className="mt-4 leading-7 text-black/70 md:text-lg">
              NovaDuo powstaje przy ul. Nowowiejskiej 58 w Pogroszewie, w gminie Ożarów Mazowiecki, w pobliżu Starych Babic.
              Jeśli szukasz segmentu w zachodnich okolicach Warszawy, sprawdź na mapie trasę z osiedla do pracy lub szkoły.
            </p>
            <a href="/lokalizacja" className="mt-4 inline-block font-semibold text-[#1f3d2b] underline underline-offset-4">
              Sprawdź dojazd i okolicę osiedla
            </a>
          </div>

          <div className="overflow-hidden rounded-[2rem] bg-white shadow-2xl">
            <iframe
              title="Lokalizacja inwestycji NovaDuo w Pogroszewie"
              src="https://www.google.com/maps?q=Nowowiejska+58,+Pogroszew&output=embed"
              width="100%"
              height="400"
              className="h-64 md:h-[400px]"
              style={{ border: 0 }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        </div>
      </section>

      <section
        id="pytania"
        className="scroll-mt-16 lg:scroll-mt-36 bg-[#e4e6d7] py-9 md:py-16"
      >
        <div className="mx-auto max-w-5xl px-6">
          <div className="mb-6 text-center md:mb-12">
            <div className="mb-3 text-sm uppercase tracking-[0.28em] text-[#1f3d2b]/60">
              Najczęściej zadawane pytania
            </div>

            <h2 className="text-3xl font-semibold tracking-tight md:text-5xl">
              Segmenty NovaDuo pod Warszawą
            </h2>
          </div>

          <div className="space-y-4">
            {faq.map((item) => (
              <article
                key={item.question}
                className="rounded-3xl bg-white/85 p-5 shadow-sm md:p-7"
              >
                <h3 className="text-lg font-semibold md:text-xl">{item.question}</h3>
                <p className="mt-2 leading-6 text-black/70 md:leading-7">{item.answer}</p>
              </article>
            ))}
          </div>
          <a className="mt-6 inline-block font-semibold text-[#1f3d2b] underline underline-offset-4" href="/faq">
            Wszystkie pytania o ceny, standard i zakup
          </a>
        </div>
      </section>

      <ConstructionProgress />

      <section
        id="kontakt"
        className="scroll-mt-16 lg:scroll-mt-36 bg-[#1f3d2b] py-9 md:py-16 text-white"
      >
        <div className="mx-auto grid max-w-7xl gap-6 px-4 md:px-6 lg:grid-cols-2 lg:gap-10">
          <div>
            <div className="mb-3 text-sm uppercase tracking-[0.28em] text-white/65">
              Kontakt
            </div>

            <h2 className="text-3xl font-semibold tracking-tight md:text-5xl">
              Zapytaj o segment pod Warszawą
            </h2>

            <p className="mt-4 max-w-xl leading-7 md:text-lg text-white/70">
              Skontaktuj się z nami, aby poznać dostępność lokali, otrzymać
              dokumenty inwestycji lub umówić spotkanie w Pogroszewie.
            </p>

            <div className="mt-8 space-y-4 text-white/80">
              <p className="font-semibold text-white">
                JPJ Concept Sp. z o.o.
              </p>

              <a
                href="tel:+48600397399"
                className="flex items-center gap-3 hover:text-white"
              >
                <Phone className="h-5 w-5" />
                600 397 399
              </a>

              <a
                href="mailto:kontakt@jpjconcept.pl"
                className="block hover:text-white"
              >
                kontakt@jpjconcept.pl
              </a>

              <p>Siedziba firmy · ul. Nowowiejska 58A, Pogroszew</p>
            </div>
          </div>

          <div id="formularz" className="scroll-mt-20 lg:scroll-mt-40">
            <ContactForm source="Podstrona: segmenty pod Warszawą" />
          </div>
        </div>
      </section>

      <footer className="border-t border-black/10 bg-[#f6f3ec] py-10">
        <div className="mx-auto flex max-w-7xl flex-col gap-5 px-6 text-sm text-black/55 md:flex-row md:items-center md:justify-between">
          <div>
            <div>© 2026 NovaDuo | JPJ Concept Sp. z o.o.</div>

            <div className="mt-3 flex flex-wrap gap-4">
              <Link href="/" className="hover:text-[#1f3d2b]">
                Strona główna NovaDuo
              </Link>

              <Link href="/lokale" className="hover:text-[#1f3d2b]">
                Lokale i ceny
              </Link>

              <Link href="/historia-cen" className="hover:text-[#1f3d2b]">
                Historia cen
              </Link>
            </div>
          </div>

          <div className="md:text-right">
            <div>JPJ Concept Sp. z o.o.</div>
            <div>ul. Nowowiejska 58A, Pogroszew</div>
            <div>05-850 Ożarów Mazowiecki</div>
          </div>
        </div>
      </footer>
    </main>
  );
}
