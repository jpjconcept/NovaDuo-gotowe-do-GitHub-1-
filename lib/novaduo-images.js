export const exteriors = {
  entrance: { src: "/images/1796220974400.png", alt: "Wizualizacja – wejście do domu NovaDuo od strony podjazdu" },
  terrace: { src: "/images/1797168841261.png", alt: "Wizualizacja – taras z parasolem i prywatny ogród z huśtawką przy domu NovaDuo" },
  street: { src: "/images/1796221293374.jpg", alt: "Wizualizacja – domy NovaDuo widziane od strony ulicy" },
  garages: { src: "/images/1796404555183.png", alt: "Wizualizacja – garaże i podjazdy przed domami NovaDuo" },
  driveway: { src: "/images/Nowoczesne%20osiedle%20z%20brukowanym%20podjazdem.png", alt: "Wizualizacja – brukowany podjazd i elewacja frontowa NovaDuo" },
  gardens: { src: "/images/postprodukcja_0001_Scene-7_upscale01.png", alt: "Wizualizacja – prywatne ogrody i tarasy przy domach NovaDuo" },
  facade: { src: "/images/postprodukcja_0002_Scene-2_upscale01.png", alt: "Wizualizacja – elewacja domu NovaDuo w wieczornym świetle" },
  aerial: { src: "/images/postprodukcja_0006_Scene-24_upscale01.webp", alt: "Wizualizacja – układ budynków NovaDuo z lotu ptaka" },
  road: { src: "/images/postprodukcja_0008_Scene-22_upscale01.webp", alt: "Wizualizacja – droga wewnętrzna osiedla NovaDuo między budynkami" },
  courtyard: { src: "/images/postprodukcja_0012_Scene18_upscale01.jpg", alt: "Wizualizacja – widok na domy z dziedzińca NovaDuo" },
};

export const interiors = {
  kitchen: { src: "/images/01.jpg", alt: "Wizualizacja przykładowego wnętrza – kuchnia z wyspą i widokiem na ogród" },
  livingRoom: { src: "/images/02.jpg", alt: "Wizualizacja przykładowego wnętrza – salon z narożnikiem i stolikiem kawowym" },
  lounge: { src: "/images/03.jpg", alt: "Wizualizacja przykładowego wnętrza – strefa wypoczynkowa w salonie" },
  diningRoom: { src: "/images/04.jpg", alt: "Wizualizacja przykładowego wnętrza – jadalnia przy wyjściu na taras" },
  openPlan: { src: "/images/05.png", alt: "Wizualizacja przykładowego wnętrza – otwarta kuchnia połączona z jadalnią i salonem" },
  island: { src: "/images/06.jpg", alt: "Wizualizacja przykładowego wnętrza – zabudowa kuchenna i wyspa" },
  bedroom: { src: "/images/07.png", alt: "Wizualizacja przykładowego wnętrza – sypialnia z dużym oknem" },
  wardrobe: { src: "/images/08.jpg", alt: "Wizualizacja przykładowego wnętrza – garderoba z szufladami i drążkami", portrait: true },
  bathroom: { src: "/images/09.jpg", alt: "Wizualizacja przykładowego wnętrza – jasna łazienka z oknem" },
  bathtub: { src: "/images/10.png", alt: "Wizualizacja przykładowego wnętrza – łazienka z wanną wolnostojącą" },
  shelves: { src: "/images/11.jpg", alt: "Wizualizacja przykładowego wnętrza – podświetlane półki w garderobie", portrait: true },
};

export const exteriorImages = Object.values(exteriors);
export const interiorImages = Object.values(interiors);
export const carouselImages = [...exteriorImages, ...interiorImages];

export function photoSrcSet(src) {
  const filename = src.slice("/images/".length);
  return [480, 768, 880, 1248]
    .map((width) => `/images/home/${filename}-${width}.webp ${width}w`)
    .join(", ");
}

export function constructionPhoto(photo) {
  return { ...photo, alt: "Zdjęcie z budowy NovaDuo – " + photo.alt };
}
