"use client";

import { useEffect, useState } from "react";
import { photoSrcSet } from "@/lib/novaduo-images";

export const MOBILE_IMAGE_MEDIA = "(max-width: 767.98px)";
export const DESKTOP_IMAGE_MEDIA = "(min-width: 768px)";

const imageOptions = {
  mobile: { media: MOBILE_IMAGE_MEDIA, sizes: "100vw" },
  desktop: {
    media: DESKTOP_IMAGE_MEDIA,
    sizes: "(min-width: 1280px) 700px, (min-width: 1024px) 55vw, calc(100vw - 48px)",
  },
};

export function HomeImage({ photo, variant, priority, onLoad, className, ...props }) {
  const { media, sizes } = imageOptions[variant];
  const srcSet = photoSrcSet(photo.src);

  return (
    <div className={className} {...props}>
      {photo.portrait && (
        <picture className="contents">
          <source media={media} srcSet={srcSet} sizes={sizes} />
          <img alt="" className="absolute inset-0 h-full w-full scale-110 object-cover blur-xl brightness-75" />
        </picture>
      )}
      <picture className="contents">
        <source media={media} srcSet={srcSet} sizes={sizes} />
        <img
          alt={photo.alt}
          className={photo.portrait ? "relative h-full w-full object-contain" : "h-full w-full object-cover"}
          fetchPriority={priority ? "high" : "auto"}
          onLoad={onLoad}
          ref={onLoad && ((image) => {
            if (image?.complete && image.naturalWidth > 0) onLoad();
          })}
        />
      </picture>
    </div>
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
  const { media, sizes } = imageOptions[variant];
  let paintFrame;
  let timer;
  const frame = window.requestAnimationFrame(() => {
    paintFrame = window.requestAnimationFrame(() => {
      timer = setTimeout(() => {
        if (document.hidden || !window.matchMedia(media).matches) return;

        const image = new window.Image();
        image.fetchPriority = "low";
        image.sizes = sizes;
        image.srcset = photoSrcSet(src);
      }, 650);
    });
  });

  return () => {
    window.cancelAnimationFrame(frame);
    if (paintFrame !== undefined) window.cancelAnimationFrame(paintFrame);
    clearTimeout(timer);
  };
}
