import { getStatusLabel } from "../lib/novaduo-units";
import { PUBLIC_UNIT_STATUS } from "../lib/novaduo-public-status";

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

export default function NovaDuoSitePlan({ alt, children }) {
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
        const status = id === "58/7" ? "reserved" : PUBLIC_UNIT_STATUS[id];
        const sold = status === "sold";
        const background = sold ? "bg-[#d81515] text-white" : "bg-[#fdd474] text-[#18271b]";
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
            <span className={`mt-[0.4cqw] text-[1.14cqw] uppercase ${sold ? "" : "text-[#b5220d]"}`}>
              {getStatusLabel(status)}
            </span>
          </div>
        );
      })}
      {children}
    </div>
  );
}
