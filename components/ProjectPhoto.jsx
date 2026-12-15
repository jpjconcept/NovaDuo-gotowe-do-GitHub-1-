import { exteriors, interiors, photoSrcSet } from "@/lib/novaduo-images";

export function ProjectPhoto({ photo, sizes = "(min-width: 1024px) 620px, calc(100vw - 48px)", ...props }) {
  return (
    <img
      src={photo.thumbnail ?? photo.src}
      srcSet={photo.srcSet ?? photoSrcSet(photo.src)}
      sizes={sizes}
      alt={photo.alt}
      loading="lazy"
      decoding="async"
      {...props}
    />
  );
}

const highlights = [
  exteriors.entrance, exteriors.terrace, exteriors.gardens, exteriors.facade,
  exteriors.aerial, exteriors.road, exteriors.courtyard,
  interiors.kitchen, interiors.livingRoom, interiors.diningRoom,
  interiors.openPlan, interiors.bedroom, interiors.bathtub,
];

export function ProjectGallery() {
  return (
    <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
      {highlights.map((photo) => (
        <div key={photo.src} className="overflow-hidden rounded-3xl bg-white shadow-md">
          <ProjectPhoto
            photo={photo}
            sizes="(min-width: 1280px) 398px, (min-width: 1024px) 33vw, (min-width: 640px) 50vw, calc(100vw - 48px)"
            className="aspect-[3/2] w-full object-cover transition duration-500 hover:scale-[1.03] sm:aspect-[4/3]"
          />
        </div>
      ))}
    </div>
  );
}
