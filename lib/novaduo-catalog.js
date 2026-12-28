import { NOVADUO_UNIT_IDS } from "./novaduo-units.js";

// Cechy z planu i kart lokali. Ceny i statusy pochodzą wyłącznie z getOffer().
const features = {
  "58/1": "Skrajny lokal po stronie działki 24/11. Na rzucie garaż znajduje się po lewej stronie wejścia, a do salonu przylega otwarta kuchnia.",
  "58/2": "Lokal na końcu budynku od strony drogi dojazdowej do osiedla (działka 24/3). Pokój przy wejściu może służyć jako gabinet, a na piętrze zaplanowano osobną pralnię.",
  "58/3": "Lokal środkowy obok 58/1. W tym układzie garaż jest po prawej stronie rzutu, a salon z jadalnią zajmuje 25,74 m² netto.",
  "58/4": "Lokal środkowy przy 58/2. Na parterze obok strefy dziennej znajduje się dodatkowy pokój o powierzchni 5,48 m² netto.",
  "58/5": "Lokal środkowy w parze z 58/7, w rzędzie po stronie działek 24/11 i 24/12. Wejście prowadzi od drogi wewnętrznej osiedla.",
  "58/6": "Lokal środkowy przy 58/8. Na rzucie parteru garaż jest po lewej stronie, a na piętrze obok sypialni zaplanowano garderobę.",
  "58/7": "Skrajny lokal przy końcu drogi wewnętrznej osiedla. Jego układ wyróżniają spiżarnia, sypialnia i łazienka na parterze oraz garaż o powierzchni 17,80 m² netto.",
  "58/8": "Lokal skrajny naprzeciwko 58/7, po drugiej stronie drogi wewnętrznej osiedla. Na piętrze mieszczą się cztery pokoje, dwie łazienki i pralnia.",
};

export const unitPath = id => "/lokale/" + id.replace("/", "-");
export const unitIdForSlug = slug => NOVADUO_UNIT_IDS.find(id => unitPath(id) === "/lokale/" + slug);

export function unitDocuments(id) {
  const task = ["58/1", "58/3", "58/5", "58/7"].includes(id) ? 1 : 2;
  return {
    id,
    task: "Zadanie nr " + task,
    href: "/karty-lokali/lokal-" + id.replace("/", "-") + ".png",
    prospect: `/prospekt-novaduo-zadanie-${task}-do-publikacji.pdf`,
    description: features[id],
  };
}
