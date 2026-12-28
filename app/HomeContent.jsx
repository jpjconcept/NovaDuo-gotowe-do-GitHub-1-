"use client";

import NeighborhoodMap from "@/components/NeighborhoodMap";
import RoomHeights from "@/components/RoomHeights";
import { heightPhrase } from "@/lib/novaduo-heights";
import { exteriors, interiors } from "@/lib/novaduo-images";
import ConstructionProgress from "@/components/ConstructionProgress";
import { ProjectPhoto } from "@/components/ProjectPhoto";
import React, { useState } from "react";
import NovaDuoStandard from "../components/NovaDuoStandard";
import SiteHeader from "../components/SiteHeader";
import MobileHome, { MobileDetails } from "../components/MobileHome";
import { trackEvent } from "@/lib/analytics";
import HomeDesktopCarousel from "../components/HomeDesktopCarousel";

import {
  ArrowRight,
  Building2,
  Car,
  CheckCircle2,
  Home,
  LayoutGrid,
  Mail,
  MapPin,
  Maximize2,
  Phone,
  Ruler,
  Trees,
} from "lucide-react";

export default function HomeContent({ prices }) {
  const [showDeveloperContact, setShowDeveloperContact] = useState(false);
  const handleDeveloperContactClick = (location) => {
    trackEvent("click_developer_contact", {
      location,
    });
  };

  const advantages = [
    {
      icon: Ruler,
      title: "154,02–154,57 m² powierzchni netto",
      text: "Duża i funkcjonalna przestrzeń domu, pokazana w sposób czytelny i przejrzysty.",
    },
    {
      icon: Home,
      title: "Bez ograniczających skosów",
      text: "Piętro jest pełnowartościową kondygnacją. Możesz swobodnie ustawić meble i wykorzystać przestrzeń przy każdej ścianie.",
    },
    {
      icon: CheckCircle2,
      title: "Całość w standardzie deweloperskim",
      text: "Nie kupujesz powierzchni, którą po odbiorze trzeba dopiero adaptować i wykańczać na własny koszt.",
    },
    {
      icon: LayoutGrid,
      title: "Praktyczny układ pomieszczeń",
      text: "Układ zaprojektowany pod codzienne życie rodziny, z czytelnym podziałem stref i wygodną komunikacją.",
    },
    {
      icon: Building2,
      title: "Nowoczesna architektura",
      text: "Prosta bryła, płaski dach i współczesna elewacja nadają NovaDuo nowoczesny charakter.",
    },
    {
      icon: Maximize2,
      title: "Przestrzeń między budynkami ma znaczenie",
      text: "NovaDuo zostało zaprojektowane tak, aby ograniczyć typowe dla zwartej zabudowy wrażenie mieszkania „okno w okno”. Odpowiednie odsunięcie budynków i 8-metrowa droga wewnętrzna osiedla zwiększają prywatność oraz poczucie otwartej przestrzeni.",
    },
    {
      icon: Car,
      title: "Garaż w bryle każdego lokalu",
      text: "Pełnoprawny garaż z segmentową bramą, napędem i sterowaniem pilotem.",
    },
  ];

  return (
    <main className="min-h-screen bg-[#f6f3ec] text-[#1f241f] pb-0">
      {/* WSPÓLNE MENU */}
      <SiteHeader />
      <MobileHome />

      {/* HERO */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 hidden md:block bg-[radial-gradient(circle_at_75%_25%,rgba(78,113,76,0.20),transparent_38%),linear-gradient(120deg,#f6f3ec,#e7eadc)]" />

        <div className="relative mx-auto grid max-w-7xl gap-8 px-5 py-5 md:px-6 md:py-10 lg:grid-cols-[0.95fr_1.05fr] lg:items-center lg:py-16">
          <div>
            <div className="mb-2 flex items-center justify-between gap-2 text-xs font-medium leading-5 text-[#1f3d2b] md:mb-3 md:text-sm">
              <p className="max-[389px]:text-[11px]">
                <span className="max-[359px]:sr-only">NovaDuo · </span>Warszawa Zachód
              </p>
              <a
                href="#mapa-okolicy"
                className="group -my-3 inline-flex min-h-11 items-center rounded-3xl focus-visible:outline focus-visible:outline-2"
              >
                <span className="inline-flex min-h-8 items-center gap-1 rounded-full border border-[#1f3d2b]/20 bg-white/65 px-2.5 font-semibold transition-colors group-hover:bg-white md:gap-2 md:px-4">
                  <MapPin aria-hidden="true" className="hidden h-3.5 w-3.5 shrink-0 min-[390px]:block md:h-4 md:w-4" />
                  Zobacz, co jest w okolicy
                </span>
              </a>
            </div>
            <h1 className="max-w-3xl text-balance text-[clamp(2rem,7vw,3.5rem)] font-semibold leading-[1.06] tracking-tight text-[#1f3d2b] xl:text-6xl">
              Segmenty pod Warszawą
            </h1>
            <p className="mt-2 text-balance font-medium leading-5 text-[#1f3d2b] md:mt-4 md:text-xl">
              Na pograniczu gmin <span className="whitespace-nowrap">Ożarów Mazowiecki</span> i Stare Babice
            </p>
            <p className="mt-2 max-w-2xl text-balance text-sm leading-5 text-black/70 md:mt-3 md:text-lg">
              Kameralne osiedle 8 nowoczesnych lokali w zabudowie bliźniaczej z prywatnymi ogrodami i garażami w Pogroszewie.
            </p>
            <RoomHeights featured />
            <div className="hidden md:block">
              {prices && <div className="mt-5 text-[#1f3d2b]">{prices}</div>}
              <p className="mt-5 max-w-2xl text-lg leading-7 text-black/70">
                <strong>154,02–154,57 m² netto</strong>, sześć pokoi, garaż w bryle i teren
                do wyłącznego użytkowania od 255 do 424 m². Pompa ciepła i rekuperator w cenie lokalu.
              </p>

              <p className="mt-5 font-medium text-[#1f3d2b]">Planowane zakończenie budowy w 2027 r.</p>
              <div className="mt-6 flex flex-wrap gap-3">
                <a
                  href="/lokale"
                  data-location="main_hero"
                  className="inline-flex h-12 items-center justify-center rounded-full bg-[#1f3d2b] px-7 font-medium text-white transition hover:bg-[#152b1e]"
                >
                  Sprawdź dostępne lokale
                  <ArrowRight className="ml-2 h-4 w-4" />
                </a>

                <a
                  href="/standard"
                  onClick={() =>
                    trackEvent("click_standard", {
                      location: "main_hero",
                    })
                  }
                  className="inline-flex h-12 items-center justify-center rounded-full border border-[#1f3d2b]/20 bg-white/65 px-7 font-medium text-[#1f3d2b] transition hover:bg-white"
                >
                  Zobacz pełny standard
                </a>
              </div>
            </div>
          </div>

          {/* SLIDER */}
          <div className="relative hidden md:order-first md:mb-6 md:block lg:order-none lg:mb-0 lg:mt-12 lg:self-start">
            <div className="overflow-hidden rounded-[2rem] bg-black/5 shadow-2xl">
              <HomeDesktopCarousel />
            </div>

            <div className="absolute -bottom-6 left-6 right-6 rounded-[1.5rem] bg-[#1f3d2b]/95 p-5 text-white shadow-xl backdrop-blur md:left-10 md:right-auto md:max-w-sm">
              <div className="text-xs uppercase tracking-[0.2em] text-white/65">
                154,02–154,57 m² netto
              </div>

              <div className="mt-2 text-2xl font-semibold">
                Pełne piętro bez skosów
              </div>

              <div className="mt-2 text-sm leading-6 text-white/70">
                Sześć pokoi na dwóch pełnych kondygnacjach.
              </div>
            </div>
          </div>
        </div>
      </section>

      <MobileDetails prices={prices} />

      {/* 4 NAJWAŻNIEJSZE PRZEWAGI */}
      <section className="hidden md:block mx-auto max-w-7xl px-6 py-20">
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          <div className="rounded-[2rem] bg-white p-7 shadow-sm">
            <Ruler className="h-7 w-7 text-[#1f3d2b]" />

            <div className="mt-5 text-3xl font-semibold">
              154,02–154,57 m²
            </div>

            <div className="mt-2 text-sm leading-6 text-black/55">
              Powierzchni netto lokalu.
            </div>
          </div>

          <div className="rounded-[2rem] bg-[#1f3d2b] p-7 text-white shadow-lg">
            <Home className="h-7 w-7 text-[#e7c46a]" />

            <div className="mt-5 text-3xl font-semibold">
              BEZ SKOSÓW
            </div>

            <div className="mt-2 text-sm leading-6 text-white/70">
              Pełnowartościowa przestrzeń na całym piętrze.
            </div>
          </div>

          <div className="rounded-[2rem] bg-white p-7 shadow-sm">
            <Trees className="h-7 w-7 text-[#1f3d2b]" />

            <div className="mt-5 text-3xl font-semibold">
              255–424 m²
            </div>

            <div className="mt-2 text-sm leading-6 text-black/55">
              Teren do wyłącznego użytkowania.
            </div>
          </div>

          <div className="rounded-[2rem] bg-white p-7 shadow-sm">
            <Car className="h-7 w-7 text-[#1f3d2b]" />

            <div className="mt-5 text-3xl font-semibold">
              Garaż
            </div>

            <div className="mt-2 text-sm leading-6 text-black/55">
              W bryle każdego lokalu, z bramą i napędem.
            </div>
          </div>
        </div>
      </section>

      {/* BEZ SKOSÓW */}
      <section className="bg-[#10251b] py-20 text-white">
        <div className="mx-auto grid max-w-7xl gap-12 px-6 lg:grid-cols-[0.95fr_1.05fr] lg:items-center">
          <div>
            <div className="inline-flex rounded-full border border-[#e7c46a]/30 bg-[#e7c46a]/10 px-4 py-2 text-sm font-semibold text-[#e7c46a]">
              WYSOKOŚĆ POMIESZCZEŃ MIESZKALNYCH
            </div>

            <h2 className="mt-6 text-4xl font-semibold leading-tight tracking-tight md:text-6xl">
              Wysoki salon i pełne piętro <span className="text-[#e7c46a]">bez skosów</span>
            </h2>

            <p className="mt-6 max-w-2xl text-lg leading-8 text-white/85">
              Ponadstandardowa wysokość pomieszczeń – {heightPhrase} – nadaje wnętrzom NovaDuo
              wyjątkową przestronność. Wysoki salon z otwartą strefą dzienną oraz pełnowartościowe
              piętro bez skosów zapewniają swobodę aranżacji i komfort codziennego życia.
            </p>

            <div className="mt-8 rounded-[1.5rem] border border-white/10 bg-white/[0.06] p-6">
              <div className="text-xl font-semibold text-[#e7c46a]">
                Bez dodatkowej adaptacji
              </div>

              <p className="mt-3 leading-7 text-white/70">
                Cała oferowana przestrzeń jest wykonana w standardzie
                deweloperskim. Nie kupujesz niewykończonego poddasza,
                które po odbiorze trzeba dopiero adaptować
                i wykańczać na własny koszt.
              </p>
            </div>

            <a
              href="/lokale"
              data-location="no_slopes_section"
              className="mt-8 inline-flex h-12 items-center justify-center rounded-full bg-[#e7c46a] px-7 font-semibold text-[#10251b] transition hover:bg-[#f0d681]"
            >
              Zobacz układy lokali
              <ArrowRight className="ml-2 h-4 w-4" />
            </a>
          </div>

          <div className="overflow-hidden rounded-[2rem] bg-white/5 p-3 shadow-2xl">
            <ProjectPhoto
              photo={interiors.bedroom}
              className="aspect-[3/2] w-full rounded-[1.5rem] object-cover"
            />
          </div>
        </div>
      </section>

      {/* DLACZEGO NOVADUO */}
      <section className="py-20">
        <div className="mx-auto max-w-7xl px-6">
          <div className="mx-auto max-w-4xl text-center">
            <div className="text-sm uppercase tracking-[0.28em] text-[#1f3d2b]/55">
              Dlaczego NovaDuo?
            </div>

            <h2 className="mt-4 text-4xl font-semibold tracking-tight md:text-5xl">
              Nie porównuj tylko ceny.
              <br />
              <span className="text-[#1f3d2b]">
                Porównaj, co naprawdę dostajesz.
              </span>
            </h2>

            <p className="mx-auto mt-6 max-w-3xl text-lg leading-8 text-black/65">
              Sam metraż nie mówi wszystkiego. Znaczenie ma to,
              czy przestrzeń jest naprawdę funkcjonalna,
              wykończona w standardzie deweloperskim
              i jakie wyposażenie otrzymujesz w cenie.
            </p>
          </div>

          <div className="mt-14 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {advantages.map((item) => {
              const Icon = item.icon;

              return (
                <div
                  key={item.title}
                  className="rounded-[2rem] border border-black/5 bg-white p-7 shadow-sm"
                >
                  <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#e4e6d7] text-[#1f3d2b]">
                    <Icon className="h-6 w-6" />
                  </div>

                  <h3 className="mt-6 text-xl font-semibold">
                    {item.title}
                  </h3>

                  <p className="mt-3 text-sm leading-7 text-black/60">
                    {item.text}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <NovaDuoStandard showConstruction>
        <a
          href="/standard"
          onClick={() =>
            trackEvent("click_standard", {
              location: "standard_section",
            })
          }
          className="mt-6 inline-flex min-h-12 items-center justify-center rounded-full border border-[#1f3d2b]/20 px-5 py-2 font-medium text-[#1f3d2b] transition hover:bg-[#1f3d2b] hover:text-white"
        >
          Zobacz pełny standard techniczny
          <ArrowRight className="ml-2 h-4 w-4 shrink-0" />
        </a>
      </NovaDuoStandard>

      {/* DZIAŁKI */}
      <section className="mx-auto max-w-7xl px-6 py-20">
        <div className="rounded-[2.5rem] bg-[#e4e6d7] p-8 md:p-12">
          <div className="grid gap-8 lg:grid-cols-[1fr_auto] lg:items-center">
            <div>
              <div className="text-sm uppercase tracking-[0.28em] text-[#1f3d2b]/55">
                Więcej własnej przestrzeni
              </div>

              <h2 className="mt-4 text-4xl font-semibold tracking-tight md:text-5xl">
                Teren od 255 do 424 m².
              </h2>

              <p className="mt-6 max-w-3xl text-lg leading-8 text-black/65">
                Do każdego lokalu przypisany jest teren
                do wyłącznego użytkowania. Jego powierzchnia zależy
                od wybranego lokalu.
              </p>

              <p className="mt-3 max-w-3xl leading-7 text-black/60">
                Na interaktywnym planie możesz sprawdzić dokładne
                położenie, powierzchnię terenu, cenę
                i aktualny status każdego lokalu.
              </p>
            </div>

            <a
              href="/lokale"
              data-location="plots_section"
              className="inline-flex h-12 shrink-0 items-center justify-center rounded-full bg-[#1f3d2b] px-7 font-medium text-white transition hover:bg-[#152b1e]"
            >
              Zobacz plan i lokale
              <ArrowRight className="ml-2 h-4 w-4" />
            </a>
          </div>
        </div>
      </section>

      {/* LOKALIZACJA */}
      <section className="bg-[#e4e6d7] py-20">
        <div className="mx-auto max-w-7xl px-6">
          <NeighborhoodMap>
            <div>
              <MapPin className="h-8 w-8 text-[#1f3d2b]" />

              <div className="mt-5 text-sm uppercase tracking-[0.28em] text-[#1f3d2b]/55">
                Pogroszew
              </div>

              <h3 className="mt-3 text-4xl font-semibold tracking-tight">
                Blisko Warszawy.
                <br />
                Z dala od dużego osiedla.
              </h3>

              <p className="mt-5 leading-8 text-black/65">
                NovaDuo powstaje przy ul. Nowowiejskiej 58
                w Pogroszewie, na granicy gmin Ożarów Mazowiecki
                i Stare Babice.
              </p>

              <a
                href="/lokalizacja"
                onClick={() =>
                  trackEvent("click_location", {
                    location: "location_section",
                  })
                }
                className="mt-7 inline-flex items-center font-semibold text-[#1f3d2b]"
              >
                Poznaj okolicę
                <ArrowRight className="ml-2 h-4 w-4" />
              </a>
            </div>
          </NeighborhoodMap>
        </div>
      </section>

      <ConstructionProgress />

      {/* SEO */}
      <section className="mx-auto max-w-5xl px-6 py-16">
        <div className="rounded-[2rem] border border-black/5 bg-white p-8 shadow-sm md:p-10">
          <h2 className="text-2xl font-semibold">
            NovaDuo – nowoczesne domy i segmenty pod Warszawą
          </h2>

          <p className="mt-4 leading-7 text-black/60">
            NovaDuo to kameralna inwestycja mieszkaniowa
            w Pogroszewie, w gminie Ożarów Mazowiecki,
            w bezpośrednim sąsiedztwie gminy Stare Babice.
            Inwestycja obejmuje 8 lokali z garażami,
            terenami do wyłącznego użytkowania i nowoczesnym
            standardem technicznym.
          </p>

          <nav aria-label="Poznaj ofertę NovaDuo" className="mt-6 grid gap-2 sm:grid-cols-2">
            {[
              ["/segmenty-pod-warszawa", "Segmenty pod Warszawą"],
              ["/segmenty-pogroszew", "Segmenty w Pogroszewie"],
              ["/domy-ozarow-mazowiecki", "Domy w gminie Ożarów Mazowiecki"],
              ["/blizniaki-pod-warszawa", "Bliźniaki pod Warszawą"],
              ["/domy-z-ogrodem-pod-warszawa", "Domy z ogrodem"],
              ["/domy-z-garazem-pod-warszawa", "Domy z garażem"],
              ["/domy-pod-warszawa", "Domy pod Warszawą"],
              ["/o-firmie", "O deweloperze"],
            ].map(([href, label]) => (
              <a key={href} href={href} className="flex min-h-12 items-center justify-between gap-2 rounded-xl bg-[#f6f3ec] px-4 py-3 text-sm font-semibold text-[#1f3d2b] transition first:bg-[#1f3d2b] first:text-white hover:underline">
                {label}<ArrowRight aria-hidden="true" className="h-4 w-4 shrink-0" />
              </a>
            ))}
          </nav>
        </div>
      </section>

      {/* CTA */}
      <section className="px-6 pb-20">
        <div className="mx-auto max-w-7xl overflow-hidden rounded-[2.5rem] bg-[#1f3d2b] px-7 py-12 text-white md:px-12 md:py-16">
          <div className="flex flex-col gap-8 lg:flex-row lg:items-center lg:justify-between">
            <div>
              <div className="text-sm uppercase tracking-[0.25em] text-white/65">
                NovaDuo
              </div>

              <h2 className="mt-3 max-w-3xl text-3xl font-semibold md:text-4xl">
                Zanim porównasz cenę za metr, sprawdź jakie metry
                naprawdę kupujesz.
              </h2>

              <p className="mt-4 max-w-2xl text-white/65">
                Bez skosów. Bez niewykończonego poddasza.
                Z garażem, ogrodem oraz pompą ciepła
                i rekuperatorem w cenie.
              </p>
            </div>

            <div className="flex shrink-0 flex-col gap-3 sm:flex-row">
              <a
                href="/lokale"
                data-location="bottom_cta"
                className="inline-flex h-12 items-center justify-center rounded-full bg-white px-7 font-medium text-[#1f3d2b] transition hover:bg-[#e4e6d7]"
              >
                Dostępne lokale
              </a>

              <a
                href="#kontakt-deweloper"
                onClick={() =>
                  handleDeveloperContactClick("bottom_cta")
                }
                className="inline-flex h-12 items-center justify-center rounded-full border border-white/25 px-7 font-medium text-white transition hover:bg-white/10"
              >
                Kontakt z deweloperem
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="border-t border-black/10 bg-[#f6f3ec] py-12">
        <div className="mx-auto grid max-w-7xl gap-10 px-6 md:grid-cols-[1.1fr_0.9fr]">
          <div
            id="kontakt-deweloper"
            className="scroll-mt-20 lg:scroll-mt-52"
          >
            <div className="text-sm uppercase tracking-[0.22em] text-[#1f3d2b]/50">
              Deweloper
            </div>

            <div className="mt-2 text-xl font-semibold text-[#1f241f]">
              JPJ Concept Sp. z o.o.
            </div>

            <p className="mt-3 max-w-md text-sm leading-6 text-black/55">
              Bezpośredni kontakt z deweloperem inwestycji NovaDuo.
            </p>

            {!showDeveloperContact ? (
              <button
                type="button"
                onClick={() => {
                  setShowDeveloperContact(true);

                  trackEvent("reveal_contact", {
                    contact_type: "developer",
                    location: "footer",
                  });
                }}
                className="mt-6 inline-flex h-12 items-center justify-center rounded-full bg-[#1f3d2b] px-7 font-medium text-white transition hover:bg-[#152b1e]"
              >
                Pokaż dane kontaktowe
              </button>
            ) : (
              <div className="mt-6 max-w-md rounded-[1.5rem] border border-[#1f3d2b]/10 bg-white p-6 shadow-sm">
                <div className="text-xs uppercase tracking-[0.18em] text-black/55">
                  Telefon
                </div>

                <a
                  href="tel:+48600397399"
                  data-location="footer" data-contact-type="developer"
                  className="mt-2 flex w-fit items-center gap-3 text-xl font-semibold text-[#1f3d2b] transition hover:opacity-65"
                >
                  <Phone className="h-5 w-5" />
                  600 397 399
                </a>

                <div className="mt-5 text-xs uppercase tracking-[0.18em] text-black/55">
                  E-mail
                </div>

                <a
                  href="mailto:kontakt@jpjconcept.pl"
                  data-location="footer" data-contact-type="developer"
                  className="mt-2 flex w-fit items-center gap-3 text-[#1f3d2b] transition hover:opacity-65"
                >
                  <Mail className="h-5 w-5" />
                  kontakt@jpjconcept.pl
                </a>
              </div>
            )}

            <div className="mt-6 text-sm leading-6 text-black/55">
              ul. Nowowiejska 58A, Pogroszew
              <br />
              05-850 Ożarów Mazowiecki
            </div>

            <div className="mt-4 text-xs leading-5 text-black/55">
              NIP: 1182300374
              <br />
              KRS: 0001156346
              <br />
              REGON: 540927078
            </div>

            <div className="mt-6 max-w-md rounded-[1.5rem] border border-[#1f3d2b]/10 bg-white p-6 shadow-sm">
              <div className="flex items-start gap-4">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-[#e4e6d7] text-[#1f3d2b]">
                  <MapPin className="h-5 w-5" />
                </div>

                <div>
                  <div className="text-xs uppercase tracking-[0.18em] text-black/55">
                    NovaDuo w Google
                  </div>

                  <div className="mt-1 font-semibold text-[#1f241f]">
                    Profil inwestycji w Mapach Google
                  </div>

                  <p className="mt-2 text-sm leading-6 text-black/55">
                    Sprawdź lokalizację NovaDuo, dane kontaktowe i wyznacz trasę
                    do inwestycji w Pogroszewie.
                  </p>
                </div>
              </div>

              <div className="mt-5 grid gap-3 sm:grid-cols-2">
                <a
                  href="https://www.google.com/maps/search/?api=1&query=NovaDuo%20Pogroszew"
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() =>
                    trackEvent("click_google_profile", {
                      location: "footer",
                    })
                  }
                  className="inline-flex h-11 items-center justify-center rounded-full bg-[#1f3d2b] px-5 text-center text-sm font-medium text-white transition hover:bg-[#152b1e]"
                >
                  Zobacz profil w Google
                </a>

                <a
                  href="https://www.google.com/maps/dir/?api=1&destination=Nowowiejska+58%2C+Pogroszew"
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() =>
                    trackEvent("click_google_directions", {
                      location: "footer",
                    })
                  }
                  className="inline-flex h-11 items-center justify-center rounded-full border border-[#1f3d2b]/20 bg-white px-5 text-center text-sm font-medium text-[#1f3d2b] transition hover:bg-[#f6f3ec]"
                >
                  Wyznacz trasę
                </a>
              </div>
            </div>
          </div>

          <div className="md:text-right">
            <div className="text-sm uppercase tracking-[0.22em] text-[#1f3d2b]/50">
              NovaDuo
            </div>

            <div className="mt-4 flex flex-wrap gap-x-5 gap-y-3 md:justify-end">
              <a href="/o-firmie" className="hover:text-[#1f3d2b]">O deweloperze</a>
              <a
                href="/inwestycja"
                className="hover:text-[#1f3d2b]"
              >
                Inwestycja
              </a>

              <a
                href="/lokale"
                className="hover:text-[#1f3d2b]"
              >
                Lokale
              </a>

              <a
                href="/standard"
                className="hover:text-[#1f3d2b]"
              >
                Standard
              </a>

              <a
                href="/lokalizacja"
                className="hover:text-[#1f3d2b]"
              >
                Poznaj okolicę
              </a>

              <a
                href="/galeria"
                className="hover:text-[#1f3d2b]"
              >
                Galeria
              </a>

              <a
                href="/finansowanie"
                className="hover:text-[#1f3d2b]"
              >
                Finansowanie
              </a>

              <a
                href="/dokumenty"
                className="hover:text-[#1f3d2b]"
              >
                Dokumenty
              </a>

              <a
                href="/historia-cen"
                className="hover:text-[#1f3d2b]"
              >
                Historia cen
              </a>
            </div>

            <div className="mt-8 text-sm text-black/55">
              © 2026 NovaDuo | JPJ Concept Sp. z o.o.
            </div>
          </div>
        </div>
      </footer>
    </main>
  );
}
