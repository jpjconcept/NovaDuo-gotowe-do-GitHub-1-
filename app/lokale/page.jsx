
"use client";

import React, { useEffect, useLayoutEffect, useRef, useState } from "react";
import SiteHeader from "../../components/SiteHeader";
import MobileCardViewer from "../../components/MobileCardViewer";
import { EquipmentLists } from "../../components/NovaDuoStandard";
import UnitCardCaption from "../../components/UnitCardCaption";
import NovaDuoSitePlan from "../../components/NovaDuoSitePlan";
import { getUnitAreas } from "../../lib/novaduo-standard";
import { PUBLIC_UNIT_STATUS } from "../../lib/novaduo-public-status";

import {
  ArrowLeft,
  ArrowRight,
  Building2,
  CheckCircle2,
  MapPin,
  Minus,
  Plus,
  RotateCcw,
  Ruler,
  Trees,
  X,
} from "lucide-react";

import { supabase } from "@/lib/supabase";
import { getStatusLabel, getStatusType, NOVADUO_UNIT_IDS } from "@/lib/novaduo-units";

// Pozycje lokali na nowej wizualizacji NovaDuo.
// Procenty zapewniają dopasowanie przy zmianie rozmiaru ekranu.

const HOTSPOTS = [
  {
    id: "58/2",
    left: "27.8%",
    top: "22%",
    width: "8.9%",
    height: "12%",
  },
  {
    id: "58/4",
    left: "36.8%",
    top: "22%",
    width: "8.9%",
    height: "12%",
  },
  {
    id: "58/6",
    left: "45.8%",
    top: "22%",
    width: "8.9%",
    height: "12%",
  },
  {
    id: "58/8",
    left: "54.3%",
    top: "22%",
    width: "8.9%",
    height: "12%",
  },
  {
    id: "58/1",
    left: "27.8%",
    top: "65.5%",
    width: "8.9%",
    height: "12%",
  },
  {
    id: "58/3",
    left: "36.8%",
    top: "65.5%",
    width: "8.9%",
    height: "12%",
  },
  {
    id: "58/5",
    left: "45.8%",
    top: "65.5%",
    width: "8.9%",
    height: "12%",
  },
  {
    id: "58/7",
    left: "54.3%",
    top: "65.5%",
    width: "8.9%",
    height: "12%",
  },
];


function formatCurrency(value) {
  const number = Number(value);

  if (!Number.isFinite(number) || number <= 0) {
    return "—";
  }

  return `${number.toLocaleString("pl-PL", {
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  })} zł`;
}

function formatArea(value) {
  const number = Number(value);

  if (!Number.isFinite(number) || number <= 0) {
    return "—";
  }

  return number.toLocaleString("pl-PL", {
    minimumFractionDigits: Number.isInteger(number) ? 0 : 2,
    maximumFractionDigits: 2,
  });
}

function formatPricePerSquareMeter(price, area) {
  const numericPrice = Number(price);
  const numericArea = Number(area);

  if (
    !Number.isFinite(numericPrice) ||
    numericPrice <= 0 ||
    !Number.isFinite(numericArea) ||
    numericArea <= 0
  ) {
    return "—";
  }

  return `${(numericPrice / numericArea).toLocaleString("pl-PL", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  })} zł/m²`;
}

function canOpenCard(home) {
  return home?.statusType === "available" || home?.statusType === "reserved";
}

function buildHome(unit) {
  const statusType = PUBLIC_UNIT_STATUS[unit.id] ?? getStatusType(unit.status);
  if (PUBLIC_UNIT_STATUS[unit.id] === "sold") {
    return { id: unit.id, statusType, status: getStatusLabel(statusType) };
  }
  const { netArea, usableArea } = getUnitAreas(unit.id);

  return {
    id: unit.id,
    netArea,
    usableArea,
    gardenArea: Number(unit.garden_area),
    plotNo: unit.plot_no || "—",
    statusType,
    status: getStatusLabel(statusType),

    price: formatCurrency(unit.total_price),

    pricePerNetSquareMeter: formatPricePerSquareMeter(
      unit.total_price,
      netArea
    ),

    pricePerUsableSquareMeter: formatPricePerSquareMeter(
      unit.total_price,
      usableArea
    ),
  };
}

function getCardPath(id) {
  return `/karty-lokali/lokal-${id.replace("/", "-")}.png`;
}

function trackLocalView(id, source = "card") {
  if (typeof window === "undefined") {
    return;
  }

  if (
    window.localStorage.getItem("novaduo-analytics-consent") !== "granted"
  ) {
    return;
  }

  if (typeof window.gtag !== "function") {
    return;
  }

  window.gtag("event", "view_lokal", {
    lokal_id: id,
    view_source: source,
    page_path: window.location.pathname,
  });
}

// Pełnoekranowa karta lokalu z możliwością powiększania.
function FullscreenCardViewer({
  home,
  onClose,
  onPrevious,
  onNext,
  showNavigation,
}) {
  const viewportRef = useRef(null);
  const dragRef = useRef(null);

  const [zoom, setZoom] = useState(1);
  const [dragging, setDragging] = useState(false);

  const [imageSize, setImageSize] = useState({
    width: 1448,
    height: 1086,
  });

  const [viewportSize, setViewportSize] = useState({
    width: 1,
    height: 1,
  });

  useLayoutEffect(() => {
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    return () => {
      document.body.style.overflow = previousOverflow;
    };
  }, []);

  useLayoutEffect(() => {
    const element = viewportRef.current;
    if (!element) return;

    const updateViewport = () => {
      const width = Math.max(1, element.clientWidth);
      const height = Math.max(1, element.clientHeight);
      setViewportSize((current) =>
        current.width === width && current.height === height
          ? current
          : { width, height }
      );
    };

    updateViewport();

    const observer = new ResizeObserver(updateViewport);
    observer.observe(element);

    return () => observer.disconnect();
  }, []);

  const fitScale = Math.min(
    viewportSize.width / imageSize.width,
    viewportSize.height / imageSize.height
  );

  const pictureWidth = Math.max(
    1,
    imageSize.width * fitScale * zoom
  );

  const pictureHeight = Math.max(
    1,
    imageSize.height * fitScale * zoom
  );

  useEffect(() => {
    const element = viewportRef.current;
    if (!element) return;

    const frame = requestAnimationFrame(() => {
      element.scrollLeft =
        (element.scrollWidth - element.clientWidth) / 2;

      element.scrollTop =
        (element.scrollHeight - element.clientHeight) / 2;
    });

    return () => cancelAnimationFrame(frame);
  }, [zoom, pictureWidth, pictureHeight]);

  function changeZoom(amount) {
    setZoom((current) =>
      Math.min(
        4,
        Math.max(
          1,
          Math.round((current + amount) * 100) / 100
        )
      )
    );
  }

  function startDrag(event) {
    if (
      zoom <= 1 ||
      event.pointerType !== "mouse" ||
      event.button !== 0
    ) {
      return;
    }

    const element = event.currentTarget;

    dragRef.current = {
      x: event.clientX,
      y: event.clientY,
      left: element.scrollLeft,
      top: element.scrollTop,
    };

    element.setPointerCapture(event.pointerId);
    setDragging(true);
  }

  function moveDrag(event) {
    if (!dragRef.current) return;

    const element = event.currentTarget;

    element.scrollLeft =
      dragRef.current.left -
      (event.clientX - dragRef.current.x);

    element.scrollTop =
      dragRef.current.top -
      (event.clientY - dragRef.current.y);
  }

  function stopDrag(event) {
    dragRef.current = null;
    setDragging(false);

    if (
      event.currentTarget.hasPointerCapture(
        event.pointerId
      )
    ) {
      event.currentTarget.releasePointerCapture(
        event.pointerId
      );
    }
  }

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={`Karta lokalu ${home.id}`}
      className="fixed inset-0 z-[100] flex h-[100dvh] w-full flex-col bg-white"
    >
      <div className="flex shrink-0 flex-wrap items-center justify-between gap-3 border-b border-black/10 bg-white px-3 py-3 sm:px-6">
        <div className="min-w-0">
          <div className="text-xs uppercase tracking-[0.18em] text-black/40">
            NovaDuo – karta lokalu
          </div>

          <div className="text-lg font-semibold text-[#1f3d2b] sm:text-2xl">
            Lokal {home.id}
          </div>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => changeZoom(-0.5)}
            disabled={zoom <= 1}
            aria-label="Pomniejsz kartę"
            title="Pomniejsz"
            className="flex h-10 w-10 items-center justify-center rounded-full bg-[#f6f3ec] text-[#1f3d2b] disabled:opacity-35"
          >
            <Minus className="h-5 w-5" />
          </button>

          <span className="w-12 text-center text-sm font-semibold text-[#1f3d2b]">
            {Math.round(zoom * 100)}%
          </span>

          <button
            type="button"
            onClick={() => changeZoom(0.5)}
            disabled={zoom >= 4}
            aria-label="Powiększ kartę"
            title="Powiększ"
            className="flex h-10 w-10 items-center justify-center rounded-full bg-[#f6f3ec] text-[#1f3d2b] disabled:opacity-35"
          >
            <Plus className="h-5 w-5" />
          </button>

          <button
            type="button"
            onClick={() => setZoom(1)}
            aria-label="Dopasuj kartę do ekranu"
            title="Dopasuj do ekranu"
            className="flex h-10 w-10 items-center justify-center rounded-full bg-[#f6f3ec] text-[#1f3d2b]"
          >
            <RotateCcw className="h-5 w-5" />
          </button>

          <button
            type="button"
            onClick={onClose}
            aria-label="Zamknij kartę lokalu"
            title="Zamknij"
            className="ml-1 flex h-10 w-10 items-center justify-center rounded-full bg-[#1f3d2b] text-white"
          >
            <X className="h-5 w-5" />
          </button>
        </div>
      </div>

      <UnitCardCaption home={home} />

      <div className="relative min-h-0 flex-1 bg-[#f3f2ed]">
        <div
          ref={viewportRef}
          className="absolute inset-0 overflow-auto overscroll-contain [scrollbar-width:none]"
          style={{
            cursor:
              zoom > 1
                ? dragging
                  ? "grabbing"
                  : "grab"
                : "default",
          }}
          onPointerDown={startDrag}
          onPointerMove={moveDrag}
          onPointerUp={stopDrag}
          onPointerCancel={stopDrag}
          onDoubleClick={() =>
            setZoom((current) =>
              current === 1 ? 2 : 1
            )
          }
        >
          <div
            className="flex items-center justify-center"
            style={{
              width: Math.max(
                viewportSize.width,
                pictureWidth
              ),
              height: Math.max(
                viewportSize.height,
                pictureHeight
              ),
            }}
          >
            <img
              src={getCardPath(home.id)}
              alt={`Karta lokalu ${home.id}`}
              draggable={false}
              onLoad={(event) => {
                const { naturalWidth: width, naturalHeight: height } = event.currentTarget;
                if (width && height) {
                  setImageSize((current) =>
                    current.width === width && current.height === height
                      ? current
                      : { width, height }
                  );
                }
              }}
              style={{
                display: "block",
                width: pictureWidth,
                height: pictureHeight,
                maxWidth: "none",
                userSelect: "none",
              }}
            />
          </div>
        </div>

        {showNavigation && (
          <>
            <button
              type="button"
              onClick={onPrevious}
              aria-label="Poprzedni lokal"
              className="absolute left-2 top-1/2 z-10 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full bg-white/95 text-[#1f3d2b] shadow-lg sm:left-6"
            >
              <ArrowLeft className="h-5 w-5" />
            </button>

            <button
              type="button"
              onClick={onNext}
              aria-label="Następny lokal"
              className="absolute right-2 top-1/2 z-10 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full bg-white/95 text-[#1f3d2b] shadow-lg sm:right-6"
            >
              <ArrowRight className="h-5 w-5" />
            </button>
          </>
        )}
      </div>

      <div className="shrink-0 bg-white px-3 py-2 text-center text-xs text-black/50">
        Powiększ przyciskami + i −. Przesuwaj powiększoną
        kartę palcem lub myszką.
      </div>
    </div>
  );
}

export default function LokalePage() {
  const [homes, setHomes] = useState([]);
  const [loadState, setLoadState] = useState("loading");
  const [loadAttempt, setLoadAttempt] = useState(0);
  const [selectedId, setSelectedId] = useState(null);
  const [emptyPanelHeight, setEmptyPanelHeight] = useState(0);
  const panelRef = useRef(null);
  const [openCardId, setOpenCardId] = useState(null);
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const mediaQuery = window.matchMedia(
      "(max-width: 767px)"
    );

    const updateMobile = () => {
      setIsMobile(mediaQuery.matches);
    };

    updateMobile();

    mediaQuery.addEventListener("change", updateMobile);

    return () => {
      mediaQuery.removeEventListener(
        "change",
        updateMobile
      );
    };
  }, []);

  const selectedHome =
    homes.find((home) => home.id === selectedId) || null;
  const selectedPublicStatus = PUBLIC_UNIT_STATUS[selectedId];
  const panelIsEmpty = selectedPublicStatus === "sold";
  const isPublicReservation = selectedPublicStatus === "reserved";

  const openCardHome =
    homes.find((home) => home.id === openCardId) || null;

  useEffect(() => {
    let active = true;

    async function loadHomes() {
      try {
        const { data, error } = await supabase
          .from("units")
          .select(
            "id, usable_area, net_area, garden_area, plot_no, total_price, status"
          )
          .in("id", NOVADUO_UNIT_IDS);

        if (!active) return;
        if (error || !Array.isArray(data)) {
          setLoadState("error");
          return;
        }

        const unitsById = new Map(data.map((unit) => [unit.id, unit]));
        setHomes(
          NOVADUO_UNIT_IDS.filter((id) => unitsById.has(id)).map((id) =>
            buildHome(unitsById.get(id))
          )
        );
        setLoadState("ready");
      } catch {
        if (active) setLoadState("error");
      }
    }

    loadHomes();

    return () => {
      active = false;
    };
  }, [loadAttempt]);

  const availableForModal = homes.filter(canOpenCard);

  function retryLoadHomes() {
    setLoadState("loading");
    setLoadAttempt((attempt) => attempt + 1);
  }

  function selectHome(id) {
    if (PUBLIC_UNIT_STATUS[id] === "sold" && !panelIsEmpty) {
      setEmptyPanelHeight(panelRef.current?.getBoundingClientRect().height ?? 0);
    }
    setSelectedId(id);
  }

  function openHomeCard(id) {
    const home = homes.find((item) => item.id === id);

    if (!canOpenCard(home)) {
      return;
    }

    setSelectedId(id);
    setOpenCardId(id);
    trackLocalView(id, "open_card");
  }

  function closeCard() {
    setOpenCardId(null);
  }

  function moveCard(direction) {
    if (!openCardId || availableForModal.length === 0) {
      return;
    }

    const currentIndex = availableForModal.findIndex(
      (home) => home.id === openCardId
    );

    if (currentIndex < 0) {
      return;
    }

    const nextIndex =
      (currentIndex + direction + availableForModal.length) %
      availableForModal.length;

    const nextHome = availableForModal[nextIndex];

    setOpenCardId(nextHome.id);
    setSelectedId(nextHome.id);
    trackLocalView(nextHome.id, "modal_navigation");
  }

  useEffect(() => {
    if (!openCardId) {
      return;
    }

    function handleKeyDown(event) {
      if (event.key === "Escape") {
        closeCard();
      }

      if (window.matchMedia("(max-width: 767px)").matches) {
        return;
      }

      if (event.key === "ArrowLeft") {
        moveCard(-1);
      }

      if (event.key === "ArrowRight") {
        moveCard(1);
      }
    }

    window.addEventListener("keydown", handleKeyDown);

    return () => {
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [openCardId, homes]);

  // Kolorowa ramka pojawia się po wskazaniu lokalu.
  // Pozostałe obszary są przezroczyste.
  function getHotspotStyle(type, isSelected) {

    const color =
      type === "sold"
        ? "#b92d2d"
        : type === "reserved"
          ? "#e1841c"
          : type === "available"
            ? "#2e7d32"
            : "#57534e";

    const background =
      type === "sold"
        ? "rgba(185,45,45,0.25)"
        : type === "reserved"
          ? "rgba(225,132,28,0.22)"
          : type === "available"
            ? "rgba(46,125,50,0.19)"
            : "rgba(87,83,78,0.19)";

    return {
      backgroundColor: isSelected ? background : "transparent",
      borderColor: isSelected ? color : "transparent",
      boxShadow: isSelected
        ? `inset 0 0 0 1px ${color}`
        : "none",
    };
  }

  return (
    <main className="min-h-screen bg-[#f6f3ec] text-[#1f241f]">
      {/* WSPÓLNE MENU */}
      <SiteHeader />

      {/* HERO */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_75%_20%,rgba(78,113,76,0.18),transparent_36%),linear-gradient(120deg,#f6f3ec,#e8eadb)]" />

        <div className="relative mx-auto max-w-7xl px-6 py-16 md:py-20">
          <div className="max-w-4xl">
            <div className="mb-5 inline-flex rounded-full border border-[#1f3d2b]/20 bg-white/60 px-4 py-2 text-sm font-medium text-[#1f3d2b]">
              Dostępne lokale NovaDuo
            </div>

            <h1 className="text-4xl font-semibold leading-tight tracking-tight md:text-6xl">
              Wybierz lokal
              <br />
              <span className="text-[#1f3d2b]">
                na planie inwestycji.
              </span>
            </h1>

            <p className="mt-6 max-w-3xl text-lg leading-8 text-black/65">
              Najedź kursorem na wybrany lokal. Zostanie on
              podświetlony, a obok pojawią się jego najważniejsze
              informacje. Na telefonie wystarczy dotknąć
              wybranego lokalu.
            </p>
          </div>

          {/* LEGENDA */}
          <div className="mt-8 flex flex-wrap gap-4 text-sm">
            <div className="flex items-center gap-2 rounded-full bg-white px-4 py-2 shadow-sm">
              <span className="h-3 w-3 rounded-full bg-[#2e7d32]" />
              Dostępny
            </div>

            <div className="flex items-center gap-2 rounded-full bg-white px-4 py-2 shadow-sm">
              <span className="h-3 w-3 rounded-full bg-[#e1841c]" />
              Rezerwacja
            </div>

            <div className="flex items-center gap-2 rounded-full bg-white px-4 py-2 shadow-sm">
              <span className="h-3 w-3 rounded-full bg-[#b92d2d]" />
              Sprzedany
            </div>
          </div>
        </div>
      </section>

      {/* PLAN + PANEL */}
      <section className="mx-auto max-w-7xl px-6 pb-20">
        <div className="grid gap-8 lg:grid-cols-[1.35fr_0.65fr] lg:items-start">
          {/* PLAN */}
          <div className="overflow-hidden rounded-[2rem] border border-black/5 bg-white p-4 shadow-xl md:p-6">
            <div className="relative mx-auto w-full overflow-hidden rounded-[1.5rem]">
              <NovaDuoSitePlan alt="Plan usytuowania lokali NovaDuo">
                {HOTSPOTS.map((hotspot) => {
                  const home = homes.find(
                    (item) => item.id === hotspot.id
                  );

                  const type = home?.statusType ?? PUBLIC_UNIT_STATUS[hotspot.id] ?? "unknown";
                  const sold = type === "sold";
                  const clearsPanel = PUBLIC_UNIT_STATUS[hotspot.id] === "sold";
                  const orangeRoof = hotspot.id === "58/7" || PUBLIC_UNIT_STATUS[hotspot.id] === "reserved";
                  const selected = selectedId === hotspot.id;
                  const areaLabel = `${formatArea(getUnitAreas(hotspot.id).netArea)} m² netto`;

                  return (
                    <button
                      key={hotspot.id}
                      type="button"
                      aria-label={clearsPanel
                        ? `${hotspot.id} – ${getStatusLabel(type)}`
                        : `Lokal ${hotspot.id}, ${areaLabel} – ${getStatusLabel(type)}`}
                      title={clearsPanel ? undefined : `Lokal ${hotspot.id} · ${areaLabel}`}
                      aria-disabled={sold && !clearsPanel}
                      onMouseEnter={() =>
                        selectHome(hotspot.id)
                      }
                      onFocus={() =>
                        selectHome(hotspot.id)
                      }
                      onClick={() => {
                        selectHome(hotspot.id);
                        if (!clearsPanel) openHomeCard(hotspot.id);
                      }}
                      style={{
                        position: "absolute",
                        left: hotspot.left,
                        top: hotspot.top,
                        width: hotspot.width,
                        height: hotspot.height,
                        borderWidth: "2px",
                        borderStyle: "solid",
                        borderRadius: "6px",
                        transition:
                          "background-color 180ms ease, border-color 180ms ease, opacity 180ms ease",
                        cursor: sold && !clearsPanel
                          ? "not-allowed"
                          : "pointer",
                        ...getHotspotStyle(orangeRoof ? "reserved" : type, selected && !clearsPanel),
                        ...(orangeRoof && { backgroundColor: "transparent" }),
                      }}
                      className={`focus:outline-none focus:ring-2 focus:ring-offset-2 ${orangeRoof ? "focus:ring-[#e1841c]" : clearsPanel ? "focus:ring-[#b92d2d]" : "focus:ring-[#1f3d2b]"}`}
                    />
                  );
                })}
              </NovaDuoSitePlan>
            </div>

            <p className="mt-5 text-center text-sm leading-6 text-black/55">
              Kliknij dostępny lub zarezerwowany lokal,
              aby zobaczyć jego kartę i układ pomieszczeń.
            </p>
            <ul className="mt-4 grid grid-cols-2 gap-2 sm:grid-cols-4">
              {NOVADUO_UNIT_IDS.map((id) => {
                // 58/7 is marked as reserved on the plan image.
                const status = id === "58/7" ? "reserved" : PUBLIC_UNIT_STATUS[id];
                const sold = status === "sold";
                const reserved = status === "reserved";
                return (
                  <li key={id} id={`lokal-${id.replace("/", "-")}`} className="scroll-mt-32">
                    <button
                      type="button"
                      onMouseEnter={() => selectHome(id)}
                      onFocus={() => selectHome(id)}
                      onClick={() => selectHome(id)}
                      className={`h-full w-full rounded-xl p-2 text-center text-sm ${sold ? "bg-red-100 text-red-800" : reserved ? "bg-orange-100 text-orange-900" : "bg-[#f6f3ec]"}`}
                    >
                      <span className="block font-semibold">{sold ? id : `Lokal ${id}`}</span>
                      {status && (
                        <span className={`block font-semibold ${reserved ? "text-black" : ""}`}>
                          {getStatusLabel(status)}
                        </span>
                      )}
                      {!sold && <span className="block">{formatArea(getUnitAreas(id).netArea)} m² netto</span>}
                    </button>
                  </li>
                );
              })}
            </ul>
          </div>

          {/* PANEL */}
          <div
            id="panel-lokalu"
            ref={panelRef}
            className="lg:sticky lg:top-40"
            style={panelIsEmpty ? { minHeight: emptyPanelHeight } : undefined}
          >
            {panelIsEmpty ? null : loadState !== "ready" || !selectedHome ? (
              <div className={`rounded-[2rem] p-8 shadow-xl ${isPublicReservation ? "bg-white" : "bg-[#1f3d2b] text-white"}`}>
                <MapPin className={`h-8 w-8 ${isPublicReservation ? "text-orange-700" : "text-[#e7c46a]"}`} />

                <h2 className="mt-6 text-3xl font-semibold">
                  {selectedId ? `Lokal ${selectedId}` : "Wybierz lokal"}
                </h2>
                {isPublicReservation && (
                  <span className="mt-3 inline-block rounded-full bg-orange-100 px-4 py-2 text-sm font-semibold text-orange-900">
                    {getStatusLabel(selectedPublicStatus)}
                  </span>
                )}

                <p className={`mt-4 leading-7 ${isPublicReservation ? "text-black/65" : "text-white/70"}`} role="status">
                  {loadState === "error"
                    ? "Trwa aktualizacja danych. Spróbuj ponownie za chwilę"
                    : loadState === "loading"
                      ? "Pobieranie aktualnych cen i statusów lokali…"
                      : selectedId
                        ? "Status i cena tego lokalu nie zostały potwierdzone."
                        : "Najedź kursorem na lokal na planie lub dotknij go na telefonie, aby zobaczyć jego powierzchnię, cenę, działkę i aktualny status."}
                </p>

                {loadState === "error" && (
                  <button
                    type="button"
                    onClick={retryLoadHomes}
                    className="mt-5 inline-flex rounded-full bg-white px-5 py-2 font-semibold text-[#1f3d2b]"
                  >
                    Ponów odczyt
                  </button>
                )}
              </div>
            ) : selectedHome.statusType === "sold" ? (
              <div className="rounded-[2rem] border border-red-200 bg-white p-8 shadow-xl">
                <div className="inline-flex rounded-full bg-red-100 px-4 py-2 text-sm font-semibold text-red-800">
                  SPRZEDANY
                </div>

                <h2 className="mt-6 text-3xl font-semibold">
                  Lokal {selectedHome.id}
                </h2>

                <p className="mt-4 leading-7 text-black/60">
                  Ten lokal został sprzedany. Szczegółowe dane,
                  cena oraz karta lokalu nie są już dostępne.
                </p>

                <a
                  href="/#kontakt-deweloper"
                  className="mt-7 inline-flex h-12 w-full items-center justify-center rounded-full bg-[#1f3d2b] px-6 font-medium text-white transition hover:bg-[#152b1e]"
                >
                  Zapytaj o inne lokale
                </a>
              </div>
            ) : (
              <div className="rounded-[2rem] bg-white p-8 shadow-xl">
                <div className="flex flex-wrap items-start justify-between gap-4">
                  <div>
                    <div className="text-sm uppercase tracking-[0.22em] text-black/55">
                      NovaDuo
                    </div>

                    <h2 className="mt-2 text-4xl font-semibold">
                      Lokal {selectedHome.id}
                    </h2>
                  </div>

                  <span
                    className={`rounded-full px-4 py-2 text-sm font-semibold ${
                      selectedHome.statusType === "reserved"
                        ? "bg-orange-100 text-orange-900"
                        : selectedHome.statusType === "available"
                          ? "bg-[#dfead8] text-[#1f3d2b]"
                          : "bg-stone-100 text-stone-700"
                    }`}
                  >
                    {selectedHome.status}
                  </span>
                </div>

                <div className="mt-8 space-y-5">
                  <div>
                    <div className="text-sm text-black/55">
                      Powierzchnia netto
                    </div>

                    <div className="mt-1 text-3xl font-semibold text-[#1f3d2b]">
                      {formatArea(selectedHome.netArea)} m²
                    </div>
                  </div>

                  <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2">
                    <div className="rounded-[1.25rem] bg-[#f6f3ec] p-5">
                      <Trees className="h-5 w-5 text-[#1f3d2b]" />

                      <div className="mt-3 text-xs uppercase tracking-[0.15em] text-black/55">
                        Powierzchnia działki
                      </div>

                      <div className="mt-2 text-xl font-semibold">
                        {formatArea(selectedHome.gardenArea)} m²
                      </div>
                    </div>

                    <div className="rounded-[1.25rem] bg-[#f6f3ec] p-5">
                      <MapPin className="h-5 w-5 text-[#1f3d2b]" />

                      <div className="mt-3 text-xs uppercase tracking-[0.15em] text-black/55">
                        Działka ewidencyjna
                      </div>

                      <div className="mt-2 text-xl font-semibold">
                        {selectedHome.plotNo}
                      </div>
                    </div>
                  </div>

                  <div className="border-t border-black/10 pt-5">
                    <div className="text-sm text-black/55">
                      Cena lokalu
                    </div>

                    <div className="mt-1 text-3xl font-semibold text-[#1f3d2b]">
                      {selectedHome.price}
                    </div>
                  </div>

                  <div className="grid gap-3">
                    <div className="flex items-start justify-between gap-4 border-b border-black/5 pb-3">
                      <span className="text-sm text-black/50">
                        Cena za 1 m² netto
                      </span>

                      <span className="text-right font-semibold">
                        {selectedHome.pricePerNetSquareMeter}
                      </span>
                    </div>

                    <div className="flex items-start justify-between gap-4 border-b border-black/5 pb-3">
                      <span className="text-sm text-black/50">
                        Powierzchnia użytkowa
                      </span>

                      <span className="text-right font-semibold">
                        {formatArea(selectedHome.usableArea)} m²
                      </span>
                    </div>

                    <div className="flex items-start justify-between gap-4">
                      <span className="text-sm text-black/50">
                        Cena za 1 m² powierzchni użytkowej
                      </span>

                      <span className="text-right font-semibold">
                        {selectedHome.pricePerUsableSquareMeter}
                      </span>
                    </div>
                  </div>
                </div>

                <div className="mt-8 grid gap-3">
                  {canOpenCard(selectedHome) && (
                    <button
                      type="button"
                      onClick={() => openHomeCard(selectedHome.id)}
                      className="inline-flex h-12 w-full items-center justify-center rounded-full bg-[#1f3d2b] px-6 font-medium text-white transition hover:bg-[#152b1e]"
                    >
                      Zobacz układ i pomieszczenia
                      <ArrowRight className="ml-2 h-4 w-4" />
                    </button>
                  )}

                  <a
                    href={`/historia-cen#lokal-${selectedHome.id.replace(
                      "/",
                      "-"
                    )}`}
                    className="inline-flex h-12 w-full items-center justify-center rounded-full border border-[#1f3d2b]/20 px-6 font-medium text-[#1f3d2b] transition hover:bg-[#e4e6d7]"
                  >
                    Historia ceny
                  </a>
                </div>
                <details className="mt-5 rounded-xl bg-[#f6f3ec] p-4">
                  <summary className="cursor-pointer font-semibold text-[#1f3d2b]">
                    Wyposażenie i instalacje w cenie lokalu {selectedHome.id}
                  </summary>
                  <div className="mt-4">
                    <EquipmentLists compact />
                    <a href="/standard" className="mt-4 inline-block font-semibold text-[#1f3d2b] underline">
                      Pełny standard i technologia budowy
                    </a>
                  </div>
                </details>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* DODATKOWA INFORMACJA */}
      <section className="bg-[#e4e6d7] py-16">
        <div className="mx-auto max-w-7xl px-6">
          <div className="grid gap-5 md:grid-cols-3">
            <div className="rounded-[2rem] bg-white/75 p-7">
              <Ruler className="h-7 w-7 text-[#1f3d2b]" />

              <h3 className="mt-5 text-xl font-semibold">
                154,02–154,57 m² netto
              </h3>

              <p className="mt-3 text-sm leading-7 text-black/60">
                Duża, funkcjonalna powierzchnia lokalu
                z pełnowartościowym piętrem bez skosów.
              </p>
            </div>

            <div className="rounded-[2rem] bg-white/75 p-7">
              <Building2 className="h-7 w-7 text-[#1f3d2b]" />

              <h3 className="mt-5 text-xl font-semibold">
                Garaż w bryle
              </h3>

              <p className="mt-3 text-sm leading-7 text-black/60">
                Każdy lokal posiada własny garaż
                z segmentową bramą i napędem sterowanym pilotem.
              </p>
            </div>

            <div className="rounded-[2rem] bg-white/75 p-7">
              <CheckCircle2 className="h-7 w-7 text-[#1f3d2b]" />

              <h3 className="mt-5 text-xl font-semibold">
                Aktualne dane
              </h3>

              <p className="mt-3 text-sm leading-7 text-black/60">
                Ceny i statusy lokali pobierane są
                z aktualnej bazy danych inwestycji NovaDuo.
              </p>
            </div>
          </div>
          <details className="mt-5 rounded-[2rem] bg-white/75 p-5 md:p-7">
            <summary className="cursor-pointer font-semibold text-[#1f3d2b]">
              Standard wyposażenia wszystkich lokali
            </summary>
            <div className="mt-4">
              <EquipmentLists />
              <a href="/standard" className="mt-4 inline-block font-semibold text-[#1f3d2b] underline">
                Zobacz także technologię budowy
              </a>
            </div>
          </details>
        </div>
      </section>

      {/* CTA */}
      <section className="px-6 py-20">
        <div className="mx-auto max-w-7xl overflow-hidden rounded-[2.5rem] bg-[#1f3d2b] px-7 py-12 text-white md:px-12 md:py-16">
          <div className="flex flex-col gap-8 lg:flex-row lg:items-center lg:justify-between">
            <div>
              <div className="text-sm uppercase tracking-[0.25em] text-white/65">
                NovaDuo
              </div>

              <h2 className="mt-3 max-w-3xl text-3xl font-semibold md:text-4xl">
                Masz pytanie o konkretny lokal?
              </h2>

              <p className="mt-4 max-w-2xl text-white/65">
                Skontaktuj się bezpośrednio z JPJ Concept
                i umów prezentację inwestycji w Pogroszewie.
              </p>
            </div>

            <a
              href="/#kontakt-deweloper"
              className="inline-flex h-12 shrink-0 items-center justify-center rounded-full bg-white px-7 font-medium text-[#1f3d2b] transition hover:bg-[#e4e6d7]"
            >
              Kontakt z deweloperem
            </a>
          </div>
        </div>
      </section>

      {/* PEŁNOEKRANOWY PODGLĄD KARTY LOKALU */}
      {openCardHome && (
        isMobile ? (
          <MobileCardViewer
            key={openCardHome.id}
            home={openCardHome}
            onClose={closeCard}
          />
        ) : (
          <FullscreenCardViewer
            key={openCardHome.id}
            home={openCardHome}
            onClose={closeCard}
            onPrevious={() => moveCard(-1)}
            onNext={() => moveCard(1)}
            showNavigation={availableForModal.length > 1}
          />
        )
      )}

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
