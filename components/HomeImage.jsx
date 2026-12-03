"use client";

import { useEffect, useState } from "react";

export const MOBILE_IMAGE_MEDIA = "(width < 768px)";
export const DESKTOP_IMAGE_MEDIA = "(min-width: 768px)";

const imageOptions = {
  mobile: { media: MOBILE_IMAGE_MEDIA, widths: [480, 768, 1248], sizes: "107vw" },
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
  return widths.map((width) => `${imageSource(src, width)} ${width}w`).join(", ");
}

export function HomeImage({ src, variant = "content", priority, onLoad, ...props }) {
  const { media, widths, sizes } = imageOptions[variant];
  const srcSet = getSrcSet(src, widths);

  if (!media) {
    return (
      <img {...props} src={imageSource(src, 880)} srcSet={srcSet} sizes={sizes} loading="lazy" decoding="async" />
    );
  }

  return (
    <picture className="contents">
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
  const timer = setTimeout(() => {
    if (document.hidden || !window.matchMedia(media).matches) return;

    const image = new window.Image();
    image.fetchPriority = "low";
    image.sizes = sizes;
    image.srcset = getSrcSet(src, widths);
  }, 650);

  return () => clearTimeout(timer);
}
