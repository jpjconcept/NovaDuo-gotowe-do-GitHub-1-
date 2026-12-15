"use client";

import { useRef, useState } from "react";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import { ProjectPhoto } from "@/components/ProjectPhoto";

const buttonClass =
  "absolute z-10 inline-flex h-11 w-11 items-center justify-center rounded-full bg-black/55 text-white hover:bg-black/75 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white";

const initialView = { scale: 1, x: 0, y: 0 };
const maxScale = 8;

function getPinch(first, second, viewport) {
  return {
    x: (first.clientX + second.clientX) / 2 - viewport.left - viewport.width / 2,
    y: (first.clientY + second.clientY) / 2 - viewport.top - viewport.height / 2,
    distance: Math.hypot(first.clientX - second.clientX, first.clientY - second.clientY),
  };
}

export default function GalleryGrid({ images, altPrefix, featured = false }) {
  const [selectedIndex, setSelectedIndex] = useState(null);
  const [view, setView] = useState(initialView);
  const dialogRef = useRef(null);
  const openerRef = useRef(null);
  const imageRef = useRef(null);
  const viewRef = useRef(initialView);
  const gestureRef = useRef(null);
  const hasNavigation = images.length > 1;

  function resetView() {
    gestureRef.current = null;
    viewRef.current = initialView;
    setView(initialView);
  }

  function move(direction) {
    resetView();
    setSelectedIndex((index) =>
      index === null ? null : (index + direction + images.length) % images.length
    );
  }

  function open(event, index) {
    if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;

    event.preventDefault();
    openerRef.current = event.currentTarget;
    resetView();
    setSelectedIndex(index);
    dialogRef.current.showModal();
  }

  function close() {
    setSelectedIndex(null);
    resetView();
    openerRef.current?.focus({ preventScroll: true });
  }

  function handleKeyDown(event) {
    if (!hasNavigation || (event.key !== "ArrowLeft" && event.key !== "ArrowRight")) return;

    event.preventDefault();
    move(event.key === "ArrowLeft" ? -1 : 1);
  }

  function updateView(scale, x, y) {
    const image = imageRef.current;
    if (!image?.naturalWidth || !image.naturalHeight) return;

    const { clientWidth, clientHeight, naturalWidth, naturalHeight } = image;
    const fit = Math.min(clientWidth / naturalWidth, clientHeight / naturalHeight);
    const limitX = Math.max(0, (naturalWidth * fit * scale - clientWidth) / 2);
    const limitY = Math.max(0, (naturalHeight * fit * scale - clientHeight) / 2);
    const nextView = {
      scale,
      x: Math.max(-limitX, Math.min(limitX, x)),
      y: Math.max(-limitY, Math.min(limitY, y)),
    };
    viewRef.current = nextView;
    setView(nextView);
  }

  function startGesture(event, allowSwipe) {
    const first = event.touches[0];
    const second = event.touches[1];
    if (!first) return;

    const startView = viewRef.current;
    if (second) {
      const viewport = event.currentTarget.getBoundingClientRect();
      gestureRef.current = { startView, viewport, pinch: getPinch(first, second, viewport) };
      return;
    }

    gestureRef.current = {
      startView,
      x: first.clientX,
      y: first.clientY,
      allowSwipe: allowSwipe && startView.scale === 1,
    };
  }

  function handleTouchMove(event) {
    const gesture = gestureRef.current;
    const first = event.touches[0];
    const second = event.touches[1];
    if (!gesture || !first) return;

    const { startView, pinch, viewport } = gesture;
    if (pinch && second) {
      const current = getPinch(first, second, viewport);
      if (pinch.distance === 0) return;

      const scale = Math.max(1, Math.min(maxScale, startView.scale * current.distance / pinch.distance));
      const ratio = scale / startView.scale;
      updateView(
        scale,
        current.x - (pinch.x - startView.x) * ratio,
        current.y - (pinch.y - startView.y) * ratio
      );
    } else if (!pinch && !second && startView.scale > 1) {
      updateView(startView.scale, startView.x + first.clientX - gesture.x, startView.y + first.clientY - gesture.y);
    }
  }

  function handleTouchEnd(event) {
    const start = gestureRef.current;
    gestureRef.current = null;
    if (event.touches.length > 0) {
      startGesture(event, false);
      return;
    }
    if (!hasNavigation || !start?.allowSwipe || viewRef.current.scale !== 1) return;

    const end = event.changedTouches[0];
    const deltaX = end.clientX - start.x;
    const deltaY = end.clientY - start.y;
    if (Math.abs(deltaX) > 45 && Math.abs(deltaX) > Math.abs(deltaY)) {
      move(deltaX < 0 ? 1 : -1);
    }
  }

  return (
    <>
      <div className={featured
        ? "grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-5"
        : "grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-3"
      }>
        {images.map((photo, index) => (
          <a
            key={photo.src}
            href={photo.src}
            target="_blank"
            rel="noopener noreferrer"
            onClick={(event) => open(event, index)}
            className={`group overflow-hidden rounded-2xl bg-white shadow-sm transition hover:shadow-lg ${
              featured && index === 0 ? "col-span-2 sm:col-span-1" : ""
            }`}
            aria-label={`Otwórz zdjęcie ${index + 1} – ${photo.alt}`}
            aria-haspopup="dialog"
          >
            <ProjectPhoto
              photo={photo}
              sizes={featured
                ? `(min-width: 1280px) 398px, (min-width: 640px) 33vw, ${index === 0 ? "calc(100vw - 48px)" : "calc(50vw - 30px)"}`
                : "(min-width: 1280px) 400px, (min-width: 1024px) 33vw, calc(50vw - 30px)"}
              className="aspect-[4/3] w-full object-cover transition duration-500 group-hover:scale-[1.03]"
            />
          </a>
        ))}
      </div>

      <dialog
        ref={dialogRef}
        aria-label={`Podgląd zdjęć – ${altPrefix}`}
        onClose={close}
        onKeyDown={handleKeyDown}
        className="fixed inset-0 m-0 h-dvh max-h-none w-full max-w-none overflow-hidden bg-black/90 p-0 text-white backdrop:bg-black"
      >
        <div className="relative h-full w-full">
          <button type="button" className={`${buttonClass} right-2 top-2`} onClick={() => dialogRef.current.close()} aria-label="Zamknij podgląd">
            <X aria-hidden="true" />
          </button>

          <div
            className="absolute inset-0 touch-none overflow-hidden"
            onTouchStart={(event) => startGesture(event, true)}
            onTouchMove={handleTouchMove}
            onTouchEnd={handleTouchEnd}
            onTouchCancel={() => { gestureRef.current = null; }}
          >
            {selectedIndex !== null && (
              <img
                ref={imageRef}
                src={images[selectedIndex].src}
                alt={images[selectedIndex].alt}
                className="h-full w-full object-contain"
                style={{ transform: `translate(${view.x}px, ${view.y}px) scale(${view.scale})` }}
                draggable={false}
              />
            )}
          </div>

          {hasNavigation && (
            <>
              <button type="button" className={`${buttonClass} left-2 top-1/2 -translate-y-1/2`} onClick={() => move(-1)} aria-label="Poprzednie zdjęcie">
                <ChevronLeft aria-hidden="true" />
              </button>
              <button type="button" className={`${buttonClass} right-2 top-1/2 -translate-y-1/2`} onClick={() => move(1)} aria-label="Następne zdjęcie">
                <ChevronRight aria-hidden="true" />
              </button>
            </>
          )}
          <p className="pointer-events-none absolute inset-x-0 bottom-2 z-10 text-center text-sm text-white" aria-live="polite">
            <span className="rounded-full bg-black/55 px-3 py-1">
              {selectedIndex !== null && `Zdjęcie ${selectedIndex + 1} z ${images.length}`}
            </span>
          </p>
        </div>
      </dialog>
    </>
  );
}
