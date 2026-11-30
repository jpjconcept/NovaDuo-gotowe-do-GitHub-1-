"use client";

import { useEffect, useRef, useState } from "react";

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
  "/images/postprodukcja_0000_Scene-1_upscale01.png",
  "/images/postprodukcja_0001_Scene-7_upscale01.png",
  "/images/postprodukcja_0002_Scene-2_upscale01.png",
  "/images/postprodukcja_0003_Scene-3_upscale01.png",
  "/images/postprodukcja_0004_Scene-4_upscale01.png",
  "/images/postprodukcja_0005_Scene-5_upscale01.png",
];

const PHONE = "+48600397399";
const EMAIL = "kontakt@jpjconcept.pl";

const PARAMETERS = [
  {
    icon: Home,
    title: "ok. 154 m²",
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
  const [isMobile, setIsMobile] = useState(false);

  const [slide, setSlide] = useState({
    current: 0,
    previous: 0,
  });

  const [loadedImage, setLoadedImage] = useState(null);
  const [paused, setPaused] = useState(false);

  const touchStart = useRef(null);

  useEffect(() => {
    const mobileQuery = window.matchMedia(
      "(max-width: 767px)"
    );

    const motionQuery = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    );

    const updateMobile = () => {
      setIsMobile(mobileQuery.matches);
    };

    updateMobile();

    if (motionQuery.matches) {
      setPaused(true);
    }

    mobileQuery.addEventListener("change", updateMobile);

    return () => {
      mobileQuery.removeEventListener(
        "change",
        updateMobile
      );
    };
  }, []);

  useEffect(() => {
    if (!isMobile || paused) return;

    const timer = setTimeout(() => {
      setSlide((old) => ({
        previous: old.current,
        current: (old.current + 1) % MOBILE_IMAGES.length,
      }));
    }, 3000);

    return () => clearTimeout(timer);
  }, [slide.current, paused, isMobile]);

  useEffect(() => {
    if (!isMobile) return;

    const nextIndex =
      (slide.current + 1) % MOBILE_IMAGES.length;

    const image = new window.Image();

    image.src = MOBILE_IMAGES[nextIndex];
  }, [slide.current, isMobile]);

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
      typeof window.gtag === "function"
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

  return (
    <section className="bg-[#f6f3ec] md:hidden">

      {/* ROTUJĄCE WIZUALIZACJE */}

      <div
        className="relative aspect-[4/3] w-full overflow-hidden bg-[#e4e6d7]"
        onTouchStart={handleTouchStart}
        onTouchEnd={handleTouchEnd}
        style={{ touchAction: "pan-y" }}
      >
        {isMobile && (
          <>
            <img
              src={MOBILE_IMAGES[slide.previous]}
              alt=""
              aria-hidden="true"
              className="absolute inset-0 h-full w-full object-cover"
            />

            <img
              key={currentImage}
              src={currentImage}
              alt={`NovaDuo – wizualizacja inwestycji ${
                slide.current + 1
              }`}
              onLoad={() => setLoadedImage(currentImage)}
              className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-700 motion-reduce:transition-none ${
                loadedImage === currentImage
                  ? "opacity-100"
                  : "opacity-0"
              }`}
            />
          </>
        )}

        <div className="absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-black/50 to-transparent" />

        <div className="absolute left-4 top-4 rounded-full bg-white/95 px-4 py-2 text-xs font-semibold text-[#1f3d2b] shadow-md">
          Kameralne osiedle • 8 lokali
        </div>

        {/* WSKAŹNIKI ZDJĘĆ */}

        <div className="absolute inset-x-12 bottom-2 flex items-center justify-center">
          {MOBILE_IMAGES.map((image, index) => (
            <button
              key={image}
              type="button"
              onClick={() => selectSlide(index)}
              aria-label={`Pokaż zdjęcie ${index + 1}`}
              aria-pressed={slide.current === index}
              className="flex h-9 w-7 items-center justify-center"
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
          className="absolute bottom-3 right-3 flex h-9 w-9 items-center justify-center rounded-full bg-black/40 text-white"
        >
          {paused ? (
            <Play className="h-4 w-4" />
          ) : (
            <Pause className="h-4 w-4" />
          )}
        </button>
      </div>

      {/* GŁÓWNA TREŚĆ */}

      <div className="px-5 pb-8 pt-6">

        <div className="flex items-center gap-2 text-xs font-medium text-[#1f3d2b]/75">
          <MapPin className="h-4 w-4 shrink-0" />
          Pogroszew • Ożarów Mazowiecki
        </div>

        <h1 className="mt-4 text-[38px] font-semibold leading-[1.08] tracking-tight text-[#1f3d2b]">
          Twój dom.
          <br />
          Twoja przestrzeń.
        </h1>

        <p className="mt-4 text-[15px] leading-7 text-black/65">
          Kameralne osiedle nowoczesnych domów
          z własnymi działkami i garażami pod Warszawą.
        </p>

        {/* CENA */}

        <div className="mt-6 border-y border-[#1f3d2b]/10 py-5">
          {price ? (
            <>
              <div className="text-sm text-black/50">
                Ceny lokali od
              </div>

              <div className="mt-1 text-[30px] font-semibold tracking-tight text-[#1f3d2b]">
                {price} zł
              </div>
            </>
          ) : (
            <a
              href="/lokale"
              className="text-xl font-semibold text-[#1f3d2b]"
            >
              Sprawdź aktualne ceny lokali
            </a>
          )}
        </div>

        {/* PARAMETRY INWESTYCJI */}

        <div className="mt-5 grid grid-cols-2 gap-3">
          {PARAMETERS.map((item) => {
            const Icon = item.icon;

            return (
              <div
                key={item.title}
                className="rounded-2xl border border-[#1f3d2b]/5 bg-[#e9ede3] p-4"
              >
                <Icon className="h-6 w-6 text-[#1f3d2b]" />

                <div className="mt-3 text-base font-semibold leading-tight text-[#1f3d2b]">
                  {item.title}
                </div>

                <div className="mt-1 text-xs leading-5 text-black/55">
                  {item.description}
                </div>
              </div>
            );
          })}
        </div>

        {/* NAJWAŻNIEJSZE ZALETY */}

        <div className="mt-5 rounded-2xl bg-white/70 px-4 py-4">
          <div className="text-center text-sm font-semibold text-[#1f3d2b]">
            Pełne piętro bez skosów
          </div>

          <div className="mt-2 text-center text-xs leading-6 text-black/60">
            Pompa ciepła i rekuperator w cenie.
            <br />
            Wygodna przestrzeń dla całej rodziny.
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
          className="mt-5 flex min-h-[56px] w-full items-center justify-center gap-3 rounded-xl bg-[#1f3d2b] px-4 text-center text-base font-semibold text-white shadow-lg"
        >
          Sprawdź dostępne lokale
          <ArrowRight className="h-5 w-5 shrink-0" />
        </a>

        <a
          href="/standard"
          onClick={() =>
            track("click_standard", {
              location: "mobile_hero",
            })
          }
          className="mt-3 flex min-h-[48px] w-full items-center justify-center rounded-xl border border-[#1f3d2b]/20 text-sm font-medium text-[#1f3d2b]"
        >
          Poznaj standard NovaDuo
        </a>
      </div>

      {/* STAŁY DOLNY PASEK KONTAKTOWY */}

      <div className="fixed inset-x-0 bottom-0 z-40 border-t border-[#1f3d2b]/10 bg-white/95 shadow-[0_-5px_25px_rgba(0,0,0,0.08)] backdrop-blur-lg md:hidden">

        <div className="grid grid-cols-2 gap-3 px-3 pt-3 pb-[calc(12px+env(safe-area-inset-bottom))]">

          {/* TELEFON */}

          <a
            href={`tel:${PHONE}`}
            onClick={() =>
              track("click_phone", {
                contact_type: "developer",
                location: "mobile_bottom_bar",
              })
            }
            className="flex min-h-[54px] items-center justify-center gap-3 rounded-xl bg-[#1f3d2b] text-white"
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
            className="flex min-h-[54px] items-center justify-center gap-3 rounded-xl bg-[#1f3d2b] text-white"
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