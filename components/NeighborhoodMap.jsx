import { ArrowUpRight, Bus, MapPin, Navigation } from "lucide-react";

const mapId = "1lRo0ho_O2_NXWAcQRcJ3pgEf7AeuE_g";
const directions = "https://www.google.com/maps/dir/?api=1&destination=Nowowiejska+58%2C+Pogroszew";

export default function NeighborhoodMap({ children, heading: Heading = "h2" }) {
  return (
    <div className="min-w-0">
      <div className={children ? "grid items-center gap-8 lg:grid-cols-2 lg:gap-14" : ""}>
        {children}
        <div className="rounded-3xl bg-[#1f3d2b] p-6 text-white md:p-8">
          <Heading className="flex items-center gap-3 text-xl font-semibold tracking-tight md:text-2xl">
            <Bus aria-hidden="true" className="h-6 w-6 shrink-0" />
            Komunikacja publiczna
          </Heading>
          <div className="mt-4 space-y-3 leading-7 text-white/90">
            <p>
              <strong>Autobusem 743</strong> dojedziesz z Pogroszewa przez Ożarów Mazowiecki
              do przystanku Metro Bemowo. Na czynnej stacji <strong>Bemowo</strong> możesz
              przesiąść się do metra linii M2.
            </p>
            <p>
              W Ożarowie Mazowieckim możesz przesiąść się na pociąg do Warszawy.
              Zaplanuj czas na dojście z przystanku do stacji kolejowej.
              Jeśli część trasy pokonujesz samochodem, sprawdź parkingi Parkuj i Jedź (P+R).
            </p>
            <p className="border-t border-white/20 pt-3">
              Na linii M2 planowane jest otwarcie stacji <strong>Lazurowa, Chrzanów
              i Karolin</strong>. Te stacje nie obsługują jeszcze pasażerów.
            </p>
          </div>
          <a className="mt-4 inline-block font-medium underline underline-offset-4" href="https://www.wtp.waw.pl/rozklady-jazdy/">
            Sprawdź aktualny rozkład WTP
          </a>
        </div>
      </div>

      <Heading className="mt-10 text-balance text-3xl font-semibold tracking-tight text-[#1f3d2b] md:mt-14 md:text-4xl">
        Wszystko, czego potrzebujesz, w pobliżu NovaDuo
      </Heading>
      <div className="mt-5 grid gap-3 leading-7 text-black/70 lg:grid-cols-2 lg:gap-14">
        <p>
          NovaDuo to kameralne osiedle segmentów pod Warszawą, na pograniczu gmin
          Ożarów Mazowiecki i Stare Babice. Spokojna okolica łączy bliskość natury
          z wygodnym dostępem do infrastruktury zachodniej części aglomeracji warszawskiej.
        </p>
        <p>
          Sprawdź na interaktywnej mapie pobliskie szkoły, żłobki, sklepy,
          centra handlowe, obiekty sportowe, miejsca rekreacji oraz możliwości
          dojazdu do Warszawy.
        </p>
      </div>

      <div
        id="mapa-okolicy"
        className="mb-3 mt-6 flex scroll-mt-20 flex-wrap items-center justify-between gap-x-6 gap-y-2 text-sm leading-6 text-[#1f3d2b] lg:scroll-mt-40"
      >
        <p className="flex items-center gap-2 font-semibold">
          <MapPin aria-hidden="true" className="h-5 w-5 shrink-0" />
          NovaDuo · ul. Nowowiejska 58, Pogroszew
        </p>
        <p>Otwórz menu mapy w lewym górnym rogu i wybierz, które miejsca chcesz zobaczyć.</p>
      </div>
      <iframe
        title="Interaktywna mapa okolicy NovaDuo w Pogroszewie – szkoły, sklepy, rekreacja i dojazd"
        src={`https://www.google.com/maps/d/embed?mid=${mapId}&ehbc=2E312F`}
        width="640"
        height="480"
        loading="lazy"
        allowFullScreen
        referrerPolicy="strict-origin-when-cross-origin"
        className="block h-[390px] w-full rounded-2xl border border-[#1f3d2b]/20 bg-white md:h-[520px]"
      />
      <div className="mt-5 flex flex-col items-center justify-center gap-2 sm:flex-row sm:gap-5">
        <a
          href={`https://www.google.com/maps/d/viewer?mid=${mapId}`}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-[#1f3d2b] px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#30563e] md:text-base"
        >
          Otwórz pełną mapę okolicy
          <ArrowUpRight aria-hidden="true" className="h-5 w-5" />
        </a>
        <a
          href={directions}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex min-h-12 items-center gap-2 px-2 text-sm font-semibold text-[#1f3d2b] hover:underline md:text-base"
        >
          <Navigation aria-hidden="true" className="h-4 w-4" />
          Wyznacz trasę do NovaDuo
        </a>
      </div>
    </div>
  );
}
