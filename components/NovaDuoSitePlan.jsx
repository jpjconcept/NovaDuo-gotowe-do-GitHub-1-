import { getStatusLabel } from "../lib/novaduo-units";

// Coordinates in the 900 × 675 reference view of the shared plan.
const roofs = [
  {
    id: "58/2",
    x: 254,
    y: 151,
    width: 77,
    height: 77,
    shape: "polygon(0 0, 46% 0, 46% 10%, 100% 10%, 100% 89%, 46% 89%, 46% 100%, 0 100%)",
  },
  {
    id: "58/5",
    x: 413,
    y: 445,
    width: 75,
    height: 77,
    shape: "polygon(0 0, 100% 0, 100% 89%, 46% 89%, 46% 100%, 0 100%)",
  },
  {
    id: "58/6",
    x: 413,
    y: 151,
    width: 75,
    height: 77,
    shape: "polygon(0 0, 45% 0, 45% 10%, 100% 10%, 100% 89%, 46% 89%, 46% 100%, 0 100%)",
  },
  {
    id: "58/7",
    x: 490,
    y: 445,
    width: 77,
    height: 77,
    shape: "polygon(0 11%, 53% 11%, 53% 0, 100% 0, 100% 100%, 53% 100%, 53% 89%, 0 89%)",
  },
];

// Na zdjęciu bazowym część dachów ma nadrukowany dawny status.
// Nadpisujemy również lokale dostępne, np. po zwolnieniu rezerwacji.
roofs.push(
  { id: "58/4", x: 334, y: 151, width: 76, height: 77, shape: "polygon(0 10%, 53% 10%, 53% 0, 100% 0, 100% 100%, 53% 100%, 53% 89%, 0 89%)" },
  { id: "58/8", x: 490, y: 151, width: 77, height: 77, shape: "polygon(0 10%, 53% 10%, 53% 0, 100% 0, 100% 100%, 53% 100%, 53% 89%, 0 89%)" },
  { id: "58/1", x: 254, y: 445, width: 77, height: 77, shape: roofs[1].shape },
  { id: "58/3", x: 334, y: 445, width: 76, height: 77, shape: roofs[3].shape },
);

export default function NovaDuoSitePlan({ alt, children, offer }) {
  return (
    <div className="relative [container-type:inline-size]">
      <img
        src="/images/novaduo-usytuowanie-2026.webp"
        alt={alt}
        width={1448}
        height={1086}
        className="block h-auto w-full"
      />
      {roofs.map(({ id, x, y, width, height, shape }) => {
        const status = offer.find(unit => unit.id === id)?.status;
        const background = status === "sold" ? "bg-[#d81515] text-white"
          : status === "reserved" ? "bg-[#fdd474] text-[#18271b]"
          : status === "available" ? "bg-[#fffdf8] text-[#18271b]"
          : "bg-stone-200 text-stone-800";
        return (
          <div
            key={id}
            className={`pointer-events-none absolute flex flex-col items-center justify-center font-bold leading-none ${background}`}
            style={{
              left: `${(x / 900) * 100}%`,
              top: `${(y / 675) * 100}%`,
              width: `${(width / 900) * 100}%`,
              height: `${(height / 675) * 100}%`,
              clipPath: shape,
            }}
          >
            <span className="text-[2.25cqw]">{id}</span>
            {status !== "available" && (
              <span className={`mt-[0.4cqw] text-[1.14cqw] uppercase ${status === "reserved" ? "text-[#912500]" : ""}`}>
                {status ? getStatusLabel(status) : "Brak danych"}
              </span>
            )}
          </div>
        );
      })}
      {children}
    </div>
  );
}
