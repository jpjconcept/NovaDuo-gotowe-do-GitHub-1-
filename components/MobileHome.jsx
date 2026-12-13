"use client";

import { useEffect, useRef, useState } from "react";
import { SCENE_18 } from "@/lib/novaduo-images";
import { HomeImage, MOBILE_IMAGE_MEDIA, preloadHomeImage, useActiveCarousel } from "./HomeImage";

import {
  ArrowRight,
  CalendarDays,
  Car,
  Home,
  Mail,
  MapPin,
  Pause,
  Phone,
  Play,
  Trees,
} from "lucide-react";


const MOBILE_IMAGES = [
  "/images/1796220974400.png",
  "/images/1796221293374.jpg",
  "/images/postprodukcja_0000_Scene-1_upscale01.png",
  "/images/postprodukcja_0001_Scene-7_upscale01.png",
  "/images/postprodukcja_0002_Scene-2_upscale01.png",
  "/images/postprodukcja_0003_Scene-3_upscale01.png",
  "/images/postprodukcja_0004_Scene-4_upscale01.png",
  "/images/postprodukcja_0005_Scene-5_upscale01.png",
  SCENE_18,
];


const PHONE = "+48600397399";
const EMAIL = "kontakt@jpjconcept.pl";

const PARAMETERS = [
  {
    icon: Home,
    title: "154,02–154,57 m²",
    description: "Powierzchnia netto",
  },
  {
    icon: Trees,
    title: "255–424 m²",
    description: "Działki",
  },
  {
    icon: Car,
    title: "Garaż w bryle",
    description: "W cenie lokalu",
  },
  {
    icon: CalendarDays,
    title: "2027",
    description: "Zakończenie budowy",
  },
];

export default function MobileHome({ minPrice, trackEvent }) {
  const active = useActiveCarousel(MOBILE_IMAGE_MEDIA);

  const [slide, setSlide] = useState({
    current: 0,
    previous: 0,
  });

  const [loadedImage, setLoadedImage] = useState(null);
  const [paused, setPaused] = useState(false);
  const started = loadedImage !== null;

  const touchStart = useRef(null);

  useEffect(() => {
    const motionQuery = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    );

    if (motionQuery.matches) {
      setPaused(true);
    }
  }, []);

  useEffect(() => {
    if (!active || paused || !started) return;

    const timer = setTimeout(() => {
      setSlide((old) => ({
        previous: old.current,
        current: (old.current + 1) % MOBILE_IMAGES.length,
      }));
    }, 3000);

    return () => clearTimeout(timer);
  }, [slide.current, paused, active, started]);

  useEffect(() => {
    if (active && !paused && loadedImage === MOBILE_IMAGES[slide.current]) {
      const nextIndex = (slide.current + 1) % MOBILE_IMAGES.length;
      return preloadHomeImage(MOBILE_IMAGES[nextIndex], "mobile");
    }
  }, [active, paused, loadedImage, slide.current]);

  const changeSlide = (direction) => {
    setSlide((old) => ({
      previous: old.current,
      current:
        (old.current + direction + MOBILE_IMAGES.length) %
        MOBILE_IMAGES.length,
    }));
  };

  const selectSlide = (index) => {
    setSlide((old) => ({
      previous: old.current,
      current: index,
    }));
  };

  const handleTouchStart = (event) => {
    touchStart.current = {
      x: event.touches[0].clientX,
      y: event.touches[0].clientY,
    };
  };

  const handleTouchEnd = (event) => {
    if (!touchStart.current) return;

    const differenceX =
      touchStart.current.x -
      event.changedTouches[0].clientX;

    const differenceY =
      touchStart.current.y -
      event.changedTouches[0].clientY;

    if (
      Math.abs(differenceX) > 45 &&
      Math.abs(differenceX) > Math.abs(differenceY)
    ) {
      changeSlide(differenceX > 0 ? 1 : -1);
    }

    touchStart.current = null;
  };

  const track = (name, params = {}) => {
    if (typeof trackEvent === "function") {
      trackEvent(name, params);
      return;
    }

    if (
      typeof window !== "undefined" &&
      typeof window.gtag === "function" &&
      window.localStorage.getItem(
        "novaduo-analytics-consent"
      ) === "granted"
    ) {
      window.gtag("event", name, params);
    }
  };

  const price =
    typeof minPrice === "number" &&
    Number.isFinite(minPrice) &&
    minPrice > 0
      ? new Intl.NumberFormat("pl-PL").format(minPrice)
      : null;

  const currentImage = MOBILE_IMAGES[slide.current];
  const isTransitioning = slide.previous !== slide.current;

  return (
    <section className="bg-[#f6f3ec] md:hidden">

      {/* ROTUJĄCE WIZUALIZACJE */}

      <div
        className="relative aspect-[16/10] w-full overflow-hidden bg-[#e4e6d7]"
        onTouchStart={handleTouchStart}
        onTouchEnd={handleTouchEnd}
        style={{ touchAction: "pan-y" }}
      >
        {isTransitioning && (
          <HomeImage
            src={MOBILE_IMAGES[slide.previous]}
            variant="mobile"
            alt=""
            aria-hidden="true"
            className="absolute inset-0 h-full w-full object-cover"
          />
        )}

        <HomeImage
          key={currentImage}
          src={currentImage}
          variant="mobile"
          priority={slide.current === 0}
          alt={`NovaDuo – wizualizacja inwestycji ${slide.current + 1}`}
          onLoad={() => setLoadedImage(currentImage)}
          className={`absolute inset-0 h-full w-full object-cover ${
            isTransitioning
              ? `transition-opacity duration-700 motion-reduce:transition-none ${
                  loadedImage === currentImage ? "opacity-100" : "opacity-0"
                }`
              : ""
          }`}
        />

        <div className="pointer-events-none absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-black/50 to-transparent" />

        <div className="absolute left-3 top-3 rounded-full bg-white/95 px-3 py-1.5 text-[11px] font-semibold text-[#1f3d2b] shadow-md">
          154,02–154,57 m² netto
        </div>

        {/* WSKAŹNIKI ZDJĘĆ */}

        <div className="absolute inset-x-12 bottom-1 flex items-center justify-center">
          {MOBILE_IMAGES.map((image, index) => (
            <button
              key={image}
              type="button"
              onClick={() => selectSlide(index)}
              aria-label={`Pokaż zdjęcie ${index + 1}`}
              aria-pressed={slide.current === index}
              className="flex h-9 w-7 items-center justify-center focus-visible:outline focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-white"
            >
              <span
                className={`h-2 rounded-full transition-all ${
                  slide.current === index
                    ? "w-5 bg-white"
                    : "w-2 bg-white/50"
                }`}
              />
            </button>
          ))}
        </div>

        <button
          type="button"
          onClick={() => setPaused(!paused)}
          aria-label={
            paused
              ? "Wznów pokaz zdjęć"
              : "Zatrzymaj pokaz zdjęć"
          }
          className="absolute bottom-2 right-3 flex h-9 w-9 items-center justify-center rounded-full bg-black/60 text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
        >
          {paused ? (
            <Play className="h-4 w-4" />
          ) : (
            <Pause className="h-4 w-4" />
          )}
        </button>
      </div>

      {/* CENA BEZPOŚREDNIO POD ZDJĘCIEM */}

      <a
        href="/lokale"
        onClick={() =>
          track("click_units", {
            location: "mobile_price",
          })
        }
        className="flex min-h-[62px] items-center justify-between gap-3 bg-[#1f3d2b] px-5 py-3 text-white"
      >
        <div>
          {price ? (
            <>
              <div className="text-[11px] text-white/75">
                Ceny lokali od
              </div>

              <div className="text-[25px] font-semibold leading-tight tracking-tight">
                {price} zł
              </div>
            </>
          ) : (
            <div className="text-lg font-semibold">
              Sprawdź aktualne ceny lokali
            </div>
          )}
        </div>

        <ArrowRight className="h-5 w-5 shrink-0" />
      </a>

      {/* GŁÓWNA TREŚĆ */}

      <div className="px-5 pb-6 pt-4">

        <div className="flex items-center gap-2 text-xs font-medium text-[#1f3d2b]/75">
          <MapPin className="h-4 w-4 shrink-0" />
          Pogroszew • Ożarów Mazowiecki
        </div>

        <h1 className="mt-3 text-[34px] font-semibold leading-[1.08] tracking-tight text-[#1f3d2b]">
          Twój dom.
          <br />
          Twoja przestrzeń.
        </h1>

        <p className="mt-3 text-sm leading-6 text-black/65">
          Kameralne osiedle nowoczesnych domów
          z własnymi działkami i garażami pod Warszawą.
        </p>

        {/* PARAMETRY INWESTYCJI */}

        <div className="mt-4 grid grid-cols-2 gap-2">
          {PARAMETERS.map((item) => {
            const Icon = item.icon;

            return (
              <div
                key={item.title}
                className="rounded-xl border border-[#1f3d2b]/5 bg-[#e9ede3] p-3"
              >
                <Icon className="h-5 w-5 text-[#1f3d2b]" />

                <div className="mt-2 text-sm font-semibold leading-tight text-[#1f3d2b]">
                  {item.title}
                </div>

                <div className="mt-1 text-[11px] leading-4 text-black/55">
                  {item.description}
                </div>
              </div>
            );
          })}
        </div>

        {/* NAJWAŻNIEJSZE ZALETY */}

        <div className="mt-4 rounded-xl bg-white/70 px-3 py-3">
          <div className="text-center text-sm font-semibold text-[#1f3d2b]">
            Sześć pokoi na dwóch kondygnacjach bez skosów
          </div>

          <div className="mt-1 text-center text-xs leading-5 text-black/60">
            Powietrzna pompa ciepła i kompletna rekuperacja w cenie.
            <br />
            Ściany nośne Ytong 24 cm i stropy żelbetowe 18 cm.
          </div>
        </div>

        {/* PRZYCISK LOKALE */}

        <a
          href="/lokale"
          onClick={() =>
            track("click_units", {
              location: "mobile_hero",
            })
          }
          className="mt-4 flex min-h-[48px] w-full items-center justify-center gap-2 rounded-xl bg-[#1f3d2b] px-3 text-center text-sm font-semibold text-white shadow-lg"
        >
          Sprawdź dostępne lokale
          <ArrowRight className="h-4 w-4 shrink-0" />
        </a>

        <a
          href="/standard"
          onClick={() =>
            track("click_standard", {
              location: "mobile_hero",
            })
          }
          className="mt-2 flex min-h-[44px] w-full items-center justify-center rounded-xl border border-[#1f3d2b]/20 text-sm font-medium text-[#1f3d2b]"
        >
          Poznaj standard NovaDuo
        </a>
      </div>

      {/* POWIĘKSZONY DOLNY PASEK KONTAKTOWY */}

      <div className="fixed inset-x-0 bottom-0 z-40 border-t border-[#1f3d2b]/10 bg-white/95 shadow-[0_-3px_15px_rgba(0,0,0,0.08)] backdrop-blur-lg md:hidden">

        <div className="grid grid-cols-2 gap-2 px-2 pt-1.5 pb-[calc(6px+env(safe-area-inset-bottom))]">

          {/* TELEFON */}

          <a
            href={`tel:${PHONE}`}
            onClick={() =>
              track("click_phone", {
                contact_type: "developer",
                location: "mobile_bottom_bar",
              })
            }
            className="flex min-h-[52px] items-center justify-center gap-2 rounded-lg bg-[#1f3d2b] text-white"
          >
            <Phone className="h-5 w-5" />

            <span className="text-sm font-semibold">
              Zadzwoń
            </span>
          </a>

          {/* E-MAIL */}

          <a
            href={`mailto:${EMAIL}`}
            onClick={() =>
              track("click_email", {
                contact_type: "developer",
                location: "mobile_bottom_bar",
              })
            }
            className="flex min-h-[52px] items-center justify-center gap-2 rounded-lg bg-[#1f3d2b] text-white"
          >
            <Mail className="h-5 w-5" />

            <span className="text-sm font-semibold">
              Napisz
            </span>
          </a>

        </div>
      </div>
    </section>
  );
}
