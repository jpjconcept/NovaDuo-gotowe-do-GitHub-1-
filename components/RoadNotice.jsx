import { roadLabels, roadText, roadMoney, roadsAt } from "@/lib/novaduo-roads";

export function RoadExtra({ id, day }) {
  return (
    <span className="mt-1 block text-xs font-medium leading-5">
      Obowiązkowe udziały w drogach osobno · {roadMoney(roadsAt(id, day).total)}
    </span>
  );
}

export default function RoadNotice({ id, day, compact = false }) {
  if (compact) {
    const { rights, total } = roadsAt(id, day);
    return (
      <span className="mt-1 block text-xs leading-5">
        Obowiązkowe udziały w drogach, płatne dodatkowo · {rights.map(right =>
          `${right.plot} (${roadLabels[right.plot]}) ${roadMoney(right.price)}`
        ).join(" · ")}. <strong>Razem za udziały {roadMoney(total)}.</strong>
      </span>
    );
  }
  const [intro, ...lines] = roadText(id, day).split("\n");
  return (
    <span className="mt-3 block max-w-2xl border-t border-current/20 pt-3 text-sm font-normal leading-5">
      {intro}
      {lines.map(line => (
        <span key={line} className="mt-1 block last:mt-2 last:font-semibold">{line}</span>
      ))}
    </span>
  );
}
