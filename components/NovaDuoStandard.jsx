import {
  CarFront,
  Droplets,
  Zap,
  Network,
  Cctv,
  Fence,
  KeyRound,
  Lightbulb,
  ShieldCheck,
  Snowflake,
  Sun,
  Thermometer,
  Video,
  Waves,
  Wind,
} from "lucide-react";
import {
  commonEquipment,
  construction,
  equipmentExclusions,
  installedEquipment,
  installationPreparation,
  netAreaRange,
  maintenance,
} from "../lib/novaduo-standard";

const installedIcons = [Thermometer, Waves, Wind, Video, CarFront, Network];
const commonIcons = [Fence, KeyRound, Lightbulb];
const preparationIcons = [Snowflake, ShieldCheck, Cctv, Sun];

function EquipmentList({ items, icons }) {
  return (
    <ul role="list" className="space-y-2 text-sm leading-6 text-black/75">
      {items.map((item, index) => {
        const Icon = icons[index];

        return (
          <li key={item} className="flex items-start gap-3">
            <Icon
              aria-hidden="true"
              size={28}
              strokeWidth={1.75}
              className="box-content shrink-0 rounded-lg bg-[#1f3d2b] p-1 text-[#e7c46a]"
            />
            <span className="self-center">{item}</span>
          </li>
        );
      })}
    </ul>
  );
}

function StandardList({ items }) {
  return (
    <ul className="list-disc space-y-2 pl-5 text-sm leading-6 text-black/75">
      {items.map((item) => <li key={item}>{item}</li>)}
    </ul>
  );
}

export function EquipmentLists({ compact = false }) {
  return (
    <div className={compact ? "space-y-5" : "grid gap-5 md:grid-cols-2"}>
      <div>
        <h3 className="mb-3 text-lg font-semibold">Gotowe wyposażenie w cenie</h3>
        <EquipmentList items={installedEquipment} icons={installedIcons} />
        <h4 className="mb-2 mt-4 font-semibold">Części wspólne osiedla</h4>
        <EquipmentList items={commonEquipment} icons={commonIcons} />
        <p className="mt-4 text-sm leading-6 text-black/70">{maintenance}</p>
      </div>
      <div>
        <h3 className="mb-3 text-lg font-semibold">Przygotowane instalacje w cenie</h3>
        <EquipmentList items={installationPreparation} icons={preparationIcons} />
        <p className="mt-4 text-sm leading-6 text-black/70">{equipmentExclusions}</p>
      </div>
    </div>
  );
}

function IncludedFeatures() {
  const [pump, heating, ventilation, intercom, door, internet] = installedEquipment;
  const sections = [
    ["Urządzenia i wyposażenie", [pump, intercom, "Garaż w bryle budynku", door], [Thermometer, Video, CarFront, KeyRound]],
    ["Kompletne instalacje", [heating, ventilation, "Instalacja wodno-kanalizacyjna", "Instalacja elektryczna", internet], [Waves, Wind, Droplets, Zap, Network]],
    ["Przygotowanie pod przyszłe urządzenia", installationPreparation, preparationIcons],
    ["Zagospodarowanie osiedla", commonEquipment, commonIcons, maintenance],
  ];
  return (
    <>
      <div className="grid gap-4 md:grid-cols-2">
        {sections.map(([title, items, icons, note]) => (
          <div className="rounded-3xl border border-[#1f3d2b]/10 bg-white p-6 md:p-8" key={title}>
            <h3 className="mb-5 text-xl font-semibold text-[#1f3d2b]">{title}</h3>
            <EquipmentList items={items} icons={icons} />
            {note && <p className="mt-4 text-sm leading-6 text-black/70">{note}</p>}
          </div>
        ))}
      </div>
      <div className="mt-4 rounded-3xl bg-[#1f3d2b] p-6 text-white md:p-8">
        <h3 className="text-xl font-semibold text-[#f3d88e]">Co pozostaje poza standardem?</h3>
        <p className="mt-2 leading-7">{equipmentExclusions}</p>
      </div>
    </>
  );
}

export default function NovaDuoStandard({ showConstruction = false, children }) {
  return (
    <section id="wyposazenie" className="scroll-mt-32 border-y border-black/5 bg-[#e4e6d7] px-6 py-12 md:py-20">
      <div className="mx-auto max-w-7xl text-[#1f3d2b]">
        <h2 className="mb-3 text-3xl font-semibold md:text-4xl">{showConstruction ? "Co zawiera cena domu w NovaDuo?" : "Standard techniczny NovaDuo"}</h2>
        <p className="mb-6 text-sm leading-6 text-black/75">
          Osiedle obejmuje osiem lokali o powierzchni netto {netAreaRange}.
          Każdy ma sześć pokoi na dwóch pełnych kondygnacjach bez skosów i ten sam zakres wyposażenia.
        </p>
        {showConstruction ? <IncludedFeatures /> : (
          <div className="rounded-[2rem] bg-white p-5 md:p-8">
            <EquipmentLists />
          </div>
        )}
        {showConstruction && (
          <div className="mt-5 rounded-[2rem] bg-white p-5 md:p-8">
            <h3 className="mb-3 text-lg font-semibold">Technologia budowy</h3>
            <StandardList items={construction} />
          </div>
        )}
        {children}
      </div>
    </section>
  );
}
