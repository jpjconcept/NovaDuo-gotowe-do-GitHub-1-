"use client";

import { useEffect, useState } from "react";
import { carouselImages } from "@/lib/novaduo-images";
import { DESKTOP_IMAGE_MEDIA, HomeImage, preloadHomeImage, useActiveCarousel } from "./HomeImage";

export default function HomeDesktopCarousel() {
  const active = useActiveCarousel(DESKTOP_IMAGE_MEDIA);
  const [index, setIndex] = useState(0);
  const [loadedImage, setLoadedImage] = useState(null);
  const started = loadedImage !== null;
  const image = carouselImages[index];
  const nextImage = carouselImages[(index + 1) % carouselImages.length];

  useEffect(() => {
    if (!active || !started) return;

    const timer = setInterval(() => {
      setIndex((current) => (current + 1) % carouselImages.length);
    }, 5000);
    return () => clearInterval(timer);
  }, [active, started]);

  useEffect(() => {
    if (active && loadedImage === image) {
      return preloadHomeImage(nextImage.src, "desktop");
    }
  }, [active, image, loadedImage, nextImage]);

  return (
    <HomeImage
      key={image.src}
      photo={image}
      variant="desktop"
      priority={index === 0}
      onLoad={() => setLoadedImage(image)}
      className="relative aspect-[4/3] w-full overflow-hidden"
    />
  );
}
