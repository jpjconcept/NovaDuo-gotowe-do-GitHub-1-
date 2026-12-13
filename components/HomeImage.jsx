"use client";

import { useEffect, useState } from "react";
import { SCENE_18 } from "@/lib/novaduo-images";

export const MOBILE_IMAGE_MEDIA = "(width < 768px)";
export const DESKTOP_IMAGE_MEDIA = "(min-width: 768px)";
const COMPACT_MOBILE_MEDIA = "(max-width: 480px)";
const compactWidths = [480, 768];
const mobileContentWidths = [480, 880];

const imageOptions = {
  mobile: { media: MOBILE_IMAGE_MEDIA, widths: [480, 768, 1248], sizes: "100vw" },
  desktop: {
    media: DESKTOP_IMAGE_MEDIA,
    widths: [880, 1248],
    sizes: "(min-width: 1024px) 840px, (min-width: 888px) calc(100vw - 48px), 840px",
  },
  content: {
    widths: [480, 880, 1248],
    sizes: "(min-width: 1024px) 880px, 100vw",
  },
};

function imageSource(src, width) {
  const filename = src.slice("/images/".length);
  return `/images/home/${filename}-${width}.webp`;
}

function getSrcSet(src, widths) {
  // Scena 18 ma jeden plik dla wszystkich rozmiarów ekranu.
  if (src === SCENE_18) return src;
  return widths.map((width) => `${imageSource(src, width)} ${width}w`).join(", ");
}

export function HomeImage({ src, variant = "content", priority, onLoad, sizes: imageSizes, ...props }) {
  const { media, widths, sizes } = imageOptions[variant];
  const srcSet = getSrcSet(src, widths);

  if (!media) {
    return (
      <picture className="contents">
        <source
          media={MOBILE_IMAGE_MEDIA}
          srcSet={getSrcSet(src, mobileContentWidths)}
          sizes={imageSizes ?? sizes}
        />
        <img {...props} src={src === SCENE_18 ? src : imageSource(src, 880)} srcSet={srcSet} sizes={imageSizes ?? sizes} loading="lazy" decoding="async" />
      </picture>
    );
  }

  return (
    <picture className="contents">
      {variant === "mobile" && (
        <source media={COMPACT_MOBILE_MEDIA} srcSet={getSrcSet(src, compactWidths)} sizes={sizes} />
      )}
      <source media={media} srcSet={srcSet} sizes={sizes} />
      <img
        {...props}
        fetchPriority={priority ? "high" : "auto"}
        onLoad={onLoad}
        ref={onLoad && ((image) => {
          if (image?.complete && image.naturalWidth > 0) onLoad();
        })}
      />
    </picture>
  );
}

export function useActiveCarousel(media) {
  const [active, setActive] = useState(false);

  useEffect(() => {
    const query = window.matchMedia(media);
    const update = () => setActive(query.matches && !document.hidden);
    update();
    query.addEventListener("change", update);
    document.addEventListener("visibilitychange", update);

    return () => {
      query.removeEventListener("change", update);
      document.removeEventListener("visibilitychange", update);
    };
  }, [media]);

  return active;
}

export function preloadHomeImage(src, variant) {
  const { media, widths, sizes } = imageOptions[variant];
  let paintFrame;
  let timer;
  const frame = window.requestAnimationFrame(() => {
    paintFrame = window.requestAnimationFrame(() => {
      timer = setTimeout(() => {
        if (document.hidden || !window.matchMedia(media).matches) return;

        const selectedWidths = variant === "mobile" && window.matchMedia(COMPACT_MOBILE_MEDIA).matches
          ? compactWidths
          : widths;
        const image = new window.Image();
        image.fetchPriority = "low";
        image.sizes = sizes;
        image.srcset = getSrcSet(src, selectedWidths);
      }, 650);
    });
  });

  return () => {
    window.cancelAnimationFrame(frame);
    if (paintFrame !== undefined) window.cancelAnimationFrame(paintFrame);
    clearTimeout(timer);
  };
}
