"use client";

import UnitCardCaption from "./UnitCardCaption";

import { useLayoutEffect, useRef, useState } from "react";
import { Minus, Plus, RotateCcw, X } from "lucide-react";

const MIN_ZOOM = 1;
const MAX_ZOOM = 6;

function clamp(value, min, max) {
  return Math.min(max, Math.max(min, value));
}

function distance(a, b) {
  return Math.hypot(a.x - b.x, a.y - b.y);
}

function midpoint(a, b) {
  return {
    x: (a.x + b.x) / 2,
    y: (a.y + b.y) / 2,
  };
}

export default function MobileCardViewer({ home, onClose }) {
  const viewportRef = useRef(null);
  const pointers = useRef(new Map());
  const tapCandidate = useRef(null);
  const lastTap = useRef(null);

  const imageSize = useRef({
    width: 1448,
    height: 1086,
  });

  const fittedSize = useRef({
    width: 1,
    height: 1,
  });

  const viewRef = useRef({
    zoom: 1,
    x: 0,
    y: 0,
  });

  const [size, setSize] = useState({
    width: 1,
    height: 1,
  });

  const [view, setView] = useState(viewRef.current);
  const [imageError, setImageError] = useState(false);

  const imagePath =
    `/karty-lokali/lokal-${home.id.replace("/", "-")}.png`;

  function updateView(next) {
    const element = viewportRef.current;

    if (!element) return;

    const zoom = clamp(next.zoom, MIN_ZOOM, MAX_ZOOM);

    const maxX = Math.max(
      0,
      (fittedSize.current.width * zoom -
        element.clientWidth) / 2
    );

    const maxY = Math.max(
      0,
      (fittedSize.current.height * zoom -
        element.clientHeight) / 2
    );

    const result = {
      zoom,
      x: clamp(next.x, -maxX, maxX),
      y: clamp(next.y, -maxY, maxY),
    };

    viewRef.current = result;
    setView(result);
  }

  function fitImage() {
    const element = viewportRef.current;

    if (!element) return;

    const scale = Math.min(
      element.clientWidth / imageSize.current.width,
      element.clientHeight / imageSize.current.height
    );

    const nextSize = {
      width: imageSize.current.width * scale,
      height: imageSize.current.height * scale,
    };

    if (
      fittedSize.current.width === nextSize.width &&
      fittedSize.current.height === nextSize.height
    ) return;

    fittedSize.current = nextSize;
    setSize(nextSize);

    updateView(viewRef.current);
  }

  function resetZoom() {
    updateView({
      zoom: 1,
      x: 0,
      y: 0,
    });
  }

  function zoomAt(nextZoom, from, to = from) {
    const element = viewportRef.current;

    if (!element) return;

    const rect = element.getBoundingClientRect();
    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;

    const current = viewRef.current;
    const zoom = clamp(nextZoom, MIN_ZOOM, MAX_ZOOM);
    const ratio = zoom / current.zoom;

    updateView({
      zoom,
      x:
        to.x - centerX -
        (from.x - centerX - current.x) * ratio,
      y:
        to.y - centerY -
        (from.y - centerY - current.y) * ratio,
    });
  }

  function changeZoom(amount) {
    const element = viewportRef.current;

    if (!element) return;

    const rect = element.getBoundingClientRect();

    zoomAt(viewRef.current.zoom + amount, {
      x: rect.left + rect.width / 2,
      y: rect.top + rect.height / 2,
    });
  }

  useLayoutEffect(() => {
    const previousOverflow = document.body.style.overflow;

    document.body.style.overflow = "hidden";

    const element = viewportRef.current;
    const observer = new ResizeObserver(fitImage);

    if (element) {
      observer.observe(element);
    }

    fitImage();

    return () => {
      observer.disconnect();
      document.body.style.overflow = previousOverflow;
    };
  }, []);

  function handlePointerDown(event) {
    if (
      event.pointerType === "mouse" &&
      event.button !== 0
    ) {
      return;
    }

    const point = {
      x: event.clientX,
      y: event.clientY,
    };

    pointers.current.set(event.pointerId, point);

    event.currentTarget.setPointerCapture(
      event.pointerId
    );

    if (pointers.current.size === 1) {
      tapCandidate.current = {
        ...point,
        time: Date.now(),
      };
    } else {
      tapCandidate.current = null;
      lastTap.current = null;
    }
  }

  function handlePointerMove(event) {
    const oldPoint = pointers.current.get(
      event.pointerId
    );

    if (!oldPoint) return;

    const before = Array.from(
      pointers.current.values()
    );

    const newPoint = {
      x: event.clientX,
      y: event.clientY,
    };

    pointers.current.set(event.pointerId, newPoint);

    const after = Array.from(
      pointers.current.values()
    );

    if (after.length === 2) {
      const oldDistance = distance(
        before[0],
        before[1]
      );

      const newDistance = distance(
        after[0],
        after[1]
      );

      if (oldDistance > 0) {
        zoomAt(
          viewRef.current.zoom *
            (newDistance / oldDistance),
          midpoint(before[0], before[1]),
          midpoint(after[0], after[1])
        );
      }

      tapCandidate.current = null;
      return;
    }

    if (after.length !== 1) return;

    if (
      tapCandidate.current &&
      distance(tapCandidate.current, newPoint) > 10
    ) {
      tapCandidate.current = null;
      lastTap.current = null;
    }

    const current = viewRef.current;

    if (current.zoom > 1) {
      updateView({
        zoom: current.zoom,
        x: current.x + newPoint.x - oldPoint.x,
        y: current.y + newPoint.y - oldPoint.y,
      });
    }
  }

  function handlePointerUp(event) {
    const candidate = tapCandidate.current;

    const point = {
      x: event.clientX,
      y: event.clientY,
    };

    const wasSinglePointer =
      pointers.current.size === 1;

    pointers.current.delete(event.pointerId);
    tapCandidate.current = null;

    if (
      event.currentTarget.hasPointerCapture(
        event.pointerId
      )
    ) {
      event.currentTarget.releasePointerCapture(
        event.pointerId
      );
    }

    if (
      !wasSinglePointer ||
      !candidate ||
      Date.now() - candidate.time > 350 ||
      distance(candidate, point) > 10
    ) {
      return;
    }

    const now = Date.now();

    if (
      lastTap.current &&
      now - lastTap.current.time < 320 &&
      distance(lastTap.current, point) < 35
    ) {
      if (viewRef.current.zoom > 1) {
        resetZoom();
      } else {
        zoomAt(2.5, point);
      }

      lastTap.current = null;
    } else {
      lastTap.current = {
        ...point,
        time: now,
      };
    }
  }

  function handlePointerCancel(event) {
    pointers.current.delete(event.pointerId);
    tapCandidate.current = null;
    lastTap.current = null;
  }

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={`Karta lokalu ${home.id}`}
      className="fixed inset-0 z-[100] flex h-[100dvh] w-full flex-col overflow-hidden bg-white"
    >

      {/* GÓRNY PASEK */}

      <div className="shrink-0 border-b border-black/10 bg-white px-3 py-2">

        <div className="flex items-center justify-between">

          <div>
            <div className="text-[10px] uppercase tracking-wider text-black/45">
              NovaDuo – karta lokalu
            </div>

            <div className="text-lg font-semibold text-[#1f3d2b]">
              Lokal {home.id}
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Zamknij kartę lokalu"
            className="flex h-11 w-11 items-center justify-center rounded-full bg-[#1f3d2b] text-white"
          >
            <X className="h-6 w-6" />
          </button>

        </div>

        {/* PRZYCISKI POWIĘKSZANIA */}

        <div className="mt-2 flex items-center justify-center gap-3">

          <button
            type="button"
            onClick={() => changeZoom(-0.5)}
            disabled={view.zoom <= MIN_ZOOM}
            aria-label="Pomniejsz kartę"
            className="flex h-11 w-11 items-center justify-center rounded-full bg-[#f6f3ec] text-[#1f3d2b] disabled:opacity-30"
          >
            <Minus className="h-5 w-5" />
          </button>

          <span className="w-16 text-center text-sm font-semibold text-[#1f3d2b]">
            {Math.round(view.zoom * 100)}%
          </span>

          <button
            type="button"
            onClick={() => changeZoom(0.5)}
            disabled={view.zoom >= MAX_ZOOM}
            aria-label="Powiększ kartę"
            className="flex h-11 w-11 items-center justify-center rounded-full bg-[#f6f3ec] text-[#1f3d2b] disabled:opacity-30"
          >
            <Plus className="h-5 w-5" />
          </button>

          <button
            type="button"
            onClick={resetZoom}
            aria-label="Dopasuj kartę do ekranu"
            className="flex h-11 w-11 items-center justify-center rounded-full bg-[#f6f3ec] text-[#1f3d2b]"
          >
            <RotateCcw className="h-5 w-5" />
          </button>

        </div>

      </div>

      <UnitCardCaption home={home} />

      {/* OBRAZ BEZ BOCZNYCH STRZAŁEK */}

      <div
        ref={viewportRef}
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUp}
        onPointerCancel={handlePointerCancel}
        className="relative min-h-0 flex-1 select-none overflow-hidden bg-[#f3f2ed]"
        style={{
          touchAction: "none",
          overscrollBehavior: "contain",
          WebkitUserSelect: "none",
        }}
      >

        {!imageError ? (
          <img
            src={imagePath}
            alt={`Układ pomieszczeń lokalu ${home.id}`}
            draggable={false}
            onError={() => setImageError(true)}
            onLoad={(event) => {
              imageSize.current = {
                width: event.currentTarget.naturalWidth,
                height: event.currentTarget.naturalHeight,
              };

              fitImage();
            }}
            className="pointer-events-none absolute left-1/2 top-1/2 select-none"
            style={{
              width: size.width,
              height: size.height,
              maxWidth: "none",
              transform: `translate(-50%, -50%) translate(${view.x}px, ${view.y}px) scale(${view.zoom})`,
              transformOrigin: "center center",
              WebkitTouchCallout: "none",
            }}
          />
        ) : (
          <div className="flex h-full items-center justify-center px-6 text-center text-sm text-black/60">
            Nie udało się wczytać karty lokalu.
            Zamknij kartę i spróbuj ponownie.
          </div>
        )}

      </div>

      {/* INSTRUKCJA OBSŁUGI */}

      <div
        className="shrink-0 border-t border-black/5 bg-white px-3 pt-2 text-center text-xs leading-5 text-black/55"
        style={{
          paddingBottom:
            "calc(8px + env(safe-area-inset-bottom))",
        }}
      >
        Powiększ dwoma palcami lub dotknij dwukrotnie.
        <br />
        Przesuwaj powiększony obraz palcem.
      </div>

    </div>
  );
}
