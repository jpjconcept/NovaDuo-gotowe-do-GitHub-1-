import { constructionPhoto } from "@/lib/novaduo-images";
import { ArrowRight } from "lucide-react";
import GalleryGrid from "@/app/galeria/GalleryGrid";
import latestConstruction from "@/lib/generated-construction/latest.json";

export default function ConstructionProgress() {
  if (!latestConstruction.length) return null;

  return (
    <section aria-labelledby="postep-budowy" className="border-b border-black/5 bg-white/55">
      <div className="mx-auto max-w-7xl px-6 py-14 text-center md:py-20">
        <div className="text-sm uppercase tracking-[0.28em] text-[#1f3d2b]/70">
          NovaDuo w Pogroszewie
        </div>
        <h2 id="postep-budowy" className="mb-8 mt-4 text-4xl font-semibold tracking-tight md:mb-10 md:text-5xl">
          Postęp budowy
        </h2>
        <GalleryGrid images={latestConstruction.map(constructionPhoto)} altPrefix="Postęp budowy NovaDuo" featured />
        <a
          href="/galeria#budowa"
          className="mt-8 inline-flex min-h-12 items-center justify-center rounded-full bg-[#1f3d2b] px-5 py-3 text-sm font-medium text-white transition hover:bg-[#152b1e] sm:px-7 sm:text-base"
        >
          Zobacz wszystkie zdjęcia z budowy
          <ArrowRight className="ml-2 h-4 w-4 shrink-0" aria-hidden="true" />
        </a>
      </div>
    </section>
  );
}
