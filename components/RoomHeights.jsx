import { groundHeight, upperHeight } from "@/lib/novaduo-heights";

export default function RoomHeights({ featured = false }) {
  return (
    <div data-room-heights={featured ? "featured" : ""} className="mt-5 max-w-xl rounded-3xl border border-[#1f3d2b]/10 bg-white/75 px-4 py-4 text-[#1f3d2b] sm:px-6 sm:py-5">
      <p className="text-sm font-medium leading-5">Projektowana wysokość pomieszczeń mieszkalnych</p>
      <p className="mt-3 grid grid-cols-2 items-center text-sm font-medium">
        <span>
          <strong className="block text-3xl font-semibold tracking-tight sm:text-4xl">{groundHeight}</strong>{" "}
          na parterze.
        </span>{" "}
        <span className="border-l border-[#b39852]/70 pl-5 sm:pl-8">
          <strong className="block text-3xl font-semibold tracking-tight sm:text-4xl">{upperHeight}</strong>{" "}
          na piętrze.
        </span>
      </p>
      {featured && (
        <p className="mt-3 border-t border-[#1f3d2b]/10 pt-3 text-sm leading-5">
          Dwie pełne kondygnacje bez skosów. Wyjątkowa przestronność wnętrz.
        </p>
      )}
    </div>
  );
}
