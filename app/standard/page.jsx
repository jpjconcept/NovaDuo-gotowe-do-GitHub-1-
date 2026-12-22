import RoomHeights from "@/components/RoomHeights";
import { heightPhrase, heightScope, roomHeightCm } from "@/lib/novaduo-heights";
import { exteriors } from "@/lib/novaduo-images";
import { ProjectPhoto } from "@/components/ProjectPhoto";
import { withSocialMetadata } from "../../lib/novaduo-metadata";
import NovaDuoStandard from "../../components/NovaDuoStandard";
import NovaDuoStructuredData from "../../components/NovaDuoStructuredData";
import SiteHeader from "../../components/SiteHeader";

import {
  ArrowRight,
  Car,
  CheckCircle2,
  Droplets,
  Zap,
} from "lucide-react";

const description = `Standard NovaDuo. Projektowana wysokość pokoi – ${heightPhrase}. Pompa ciepła, ogrzewanie podłogowe i rekuperacja w cenie.`;

export const metadata = withSocialMetadata({
  title: "Standard techniczny i wyposażenie w cenie",
  description,
  alternates: { canonical: "https://www.jpjconcept.pl/standard" },
  openGraph: {
    title: "Standard techniczny i wyposażenie w cenie | NovaDuo",
    description,
    url: "https://www.jpjconcept.pl/standard",
    siteName: "NovaDuo",
    locale: "pl_PL",
    type: "website",
    images: [{ url: exteriors.entrance.src, alt: exteriors.entrance.alt }],
  },
});

export default function StandardPage() {
  const additionalStandard = [
    {
      icon: Car,
      title: "Garaż w bryle budynku",
      text: "Każdy lokal posiada własny garaż z segmentową bramą garażową, napędem elektrycznym i sterowaniem pilotem.",
    },
    {
      icon: Zap,
      title: "Indywidualne opomiarowanie",
      text: "Każdy lokal jest indywidualnie opomiarowany i posiada własne liczniki mediów.",
    },
    {
      icon: Droplets,
      title: "Odprowadzanie ścieków",
      text: "Instalacja kanalizacji sanitarnej odprowadza ścieki do szczelnego zbiornika bezodpływowego.",
    },
  ];

  return (
    <main className="min-h-screen bg-[#f6f3ec] text-[#1f241f]">
      <SiteHeader />

      {/* HERO */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_75%_20%,rgba(78,113,76,0.18),transparent_36%),linear-gradient(120deg,#f6f3ec,#e8eadb)]" />

        <div className="relative mx-auto grid max-w-7xl gap-12 px-6 py-16 lg:grid-cols-[0.95fr_1.05fr] lg:items-center lg:py-24">
          <div>
            <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-[#1f3d2b]/20 bg-white/60 px-4 py-2 text-sm font-medium text-[#1f3d2b]">
              <CheckCircle2 className="h-4 w-4" />
              Standard NovaDuo
            </div>

            <h1 className="text-4xl font-semibold leading-tight tracking-tight md:text-6xl">
              Standard wykończenia domów NovaDuo
            </h1>
            <RoomHeights />
            <p className="mt-6 text-lg leading-8 text-black/65">
              W Pogroszewie powstają cztery budynki dwulokalowe. W każdym lokalu do dyspozycji masz sześć pokoi, garaż i dwie pełne kondygnacje bez skosów.
            </p>
            <p className="mt-4 max-w-2xl text-xl font-semibold leading-8 text-[#1f3d2b]">
              Powietrzna pompa ciepła, ogrzewanie podłogowe i kompletna wentylacja mechaniczna z rekuperatorem są w cenie każdego lokalu.
            </p>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <a
                href="/lokale"
                className="inline-flex h-12 items-center justify-center rounded-full bg-[#1f3d2b] px-7 font-medium text-white transition hover:bg-[#152b1e]"
              >
                Sprawdź dostępne lokale
                <ArrowRight className="ml-2 h-4 w-4" />
              </a>

              <a
                href="/dokumenty"
                className="inline-flex h-12 items-center justify-center rounded-full border border-[#1f3d2b]/20 bg-white/65 px-7 font-medium text-[#1f3d2b] transition hover:bg-white"
              >
                Dokumenty inwestycji
              </a>
            </div>
          </div>

          <div className="overflow-hidden rounded-[2rem] shadow-2xl">
            <ProjectPhoto
              photo={exteriors.facade}
              loading="eager"
              className="aspect-[3/2] w-full object-cover"
            />
          </div>
        </div>
      </section>

      <NovaDuoStructuredData />
      <NovaDuoStandard showConstruction>
        <div className="mt-5 rounded-3xl bg-white p-6 md:p-8">
          <h3 className="text-xl font-semibold">Projektowana wysokość pomieszczeń mieszkalnych</h3>
          <p className="mt-2 leading-7">
            We wszystkich ośmiu lokalach przewidziano {roomHeightCm.ground} cm na parterze
            i {roomHeightCm.upper} cm na piętrze. {heightScope}
          </p>
        </div>
      </NovaDuoStandard>

      {/* CODZIENNA WYGODA */}
      <section className="py-20">
        <div className="mx-auto max-w-7xl px-6">
          <div className="max-w-4xl">
            <div className="text-sm uppercase tracking-[0.28em] text-[#1f3d2b]/55">
              Codzienna wygoda
            </div>

            <h2 className="mt-4 text-4xl font-semibold tracking-tight md:text-5xl">
              Standard, który zauważysz każdego dnia.
            </h2>
          </div>

          <div className="mt-12 grid gap-5 md:grid-cols-3">
            {additionalStandard.map((item) => {
              const Icon = item.icon;

              return (
                <div
                  key={item.title}
                  className="rounded-[2rem] border border-black/5 bg-white p-7 shadow-sm"
                >
                  <Icon className="h-7 w-7 text-[#1f3d2b]" />

                  <h3 className="mt-5 text-xl font-semibold">
                    {item.title}
                  </h3>

                  <p className="mt-3 text-sm leading-7 text-black/60">
                    {item.text}
                  </p>
                </div>
              );
            })}
          </div>
          <nav aria-label="Więcej o standardzie" className="mt-8 flex flex-wrap gap-5 font-semibold text-[#1f3d2b] underline underline-offset-4">
            <a href="/domy-z-garazem-pod-warszawa">Wymiary garaży</a>
            <a href="/domy-z-ogrodem-pod-warszawa">Ogrody i powierzchnia terenu</a>
            <a href="/faq">Pytania o wyposażenie i instalacje</a>
          </nav>
        </div>
      </section>

      {/* CTA */}
      <section className="px-6 py-20">
        <div className="mx-auto max-w-7xl overflow-hidden rounded-[2.5rem] bg-[#1f3d2b] px-7 py-12 text-white md:px-12 md:py-16">
          <div className="flex flex-col gap-8 lg:flex-row lg:items-center lg:justify-between">
            <div>
              <div className="text-sm uppercase tracking-[0.25em] text-white/45">
                NovaDuo
              </div>

              <h2 className="mt-3 max-w-3xl text-3xl font-semibold md:text-4xl">
                Porównując oferty, porównuj również standard.
              </h2>

              <p className="mt-4 max-w-2xl text-white/65">
                W środku przewidziano tynki gipsowe, szlichty cementowe i betonowe schody. Zakres prac dla wybranego lokalu znajdziesz w prospekcie właściwego zadania.
              </p>
            </div>

            <div className="flex shrink-0 flex-col gap-3 sm:flex-row">
              <a
                href="/lokale"
                className="inline-flex h-12 items-center justify-center rounded-full bg-white px-7 font-medium text-[#1f3d2b] transition hover:bg-[#e4e6d7]"
              >
                Sprawdź lokale
              </a>

              <a
                href="/#kontakt-deweloper"
                className="inline-flex h-12 items-center justify-center rounded-full border border-white/25 px-7 font-medium text-white transition hover:bg-white/10"
              >
                Zapytaj dewelopera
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
