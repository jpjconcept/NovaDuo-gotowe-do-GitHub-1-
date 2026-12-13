"use client";

import { useEffect, useState } from "react";
import { SCENE_18 } from "@/lib/novaduo-images";
import { DESKTOP_IMAGE_MEDIA, HomeImage, preloadHomeImage, useActiveCarousel } from "./HomeImage";

const HERO_IMAGES = [
  "/images/1796220974400.png",
  "/images/1796221293374.jpg",
  "/images/postprodukcja_0000_Scene-1_upscale01.png",
  "/images/postprodukcja_0001_Scene-7_upscale01.png",
  "/images/postprodukcja_0002_Scene-2_upscale01.png",
  "/images/postprodukcja_0003_Scene-3_upscale01.png",
  "/images/postprodukcja_0004_Scene-4_upscale01.png",
  "/images/postprodukcja_0005_Scene-5_upscale01.png",
  "/images/postprodukcja_0006_Scene-6_upscale01.png",
  "/images/postprodukcja_0007_Scene-8_upscale01.png",
  "/images/postprodukcja_0008_Scene-9_upscale01.png",
  "/images/postprodukcja_0009_Scene-10_upscale01.png",
  "/images/postprodukcja_0010_Scene-11_upscale01.png",
  "/images/postprodukcja_0003_Scene-27_upscale01.webp",
  "/images/postprodukcja_0004_Scene-26_upscale01.webp",
  "/images/postprodukcja_0005_Scene-25_upscale01.webp",
  "/images/postprodukcja_0006_Scene-24_upscale01.webp",
  "/images/postprodukcja_0007_Scene-23_upscale01.webp",
  "/images/postprodukcja_0008_Scene-22_upscale01.webp",
  "/images/postprodukcja_0009_Scene-21_upscale01.webp",
  "/images/postprodukcja_0011_Scene-19_upscale01.webp",
  SCENE_18,
  "/images/postprodukcja_0013_Scene-17_upscale01.webp",
  "/images/postprodukcja_0014_Scene-16_upscale01.webp",
  "/images/postprodukcja_0015_Scene-15_upscale01.webp",
  "/images/postprodukcja_0016_Scene-14_upscale01.webp",
  "/images/postprodukcja_0017_Scene-13_upscale01.webp",
  "/images/postprodukcja_0018_Scene-12_upscale01.webp",
  "/images/postprodukcja_0019_Scene-11_upscale01.webp",
  "/images/postprodukcja_0020_Scene-10_upscale01.webp",
  "/images/01.jpg",
  "/images/02.jpg",
  "/images/03.jpg",
  "/images/04.jpg",
  "/images/05.png",
  "/images/06.jpg",
  "/images/07.png",
  "/images/08.jpg",
  "/images/09.jpg",
  "/images/10.png",
  "/images/11.jpg",
];

export default function HomeDesktopCarousel() {
  const active = useActiveCarousel(DESKTOP_IMAGE_MEDIA);
  const [index, setIndex] = useState(0);
  const [loadedImage, setLoadedImage] = useState(null);
  const started = loadedImage !== null;
  const image = HERO_IMAGES[index];
  const nextImage = HERO_IMAGES[(index + 1) % HERO_IMAGES.length];

  useEffect(() => {
    if (!active || !started) return;

    const timer = setInterval(() => {
      setIndex((current) => (current + 1) % HERO_IMAGES.length);
    }, 5000);
    return () => clearInterval(timer);
  }, [active, started]);

  useEffect(() => {
    if (active && loadedImage === image) {
      return preloadHomeImage(nextImage, "desktop");
    }
  }, [active, image, loadedImage, nextImage]);

  return (
    <HomeImage
      key={image}
      src={image}
      variant="desktop"
      priority={index === 0}
      alt={`NovaDuo – wizualizacja inwestycji ${index + 1}`}
      onLoad={() => setLoadedImage(image)}
      className="h-[430px] w-full object-cover md:h-[560px]"
    />
  );
}
