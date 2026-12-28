export const netAreaRange = "154,02–154,57 m²";

export function getUnitAreas(id) {
  return id === "58/7"
    ? { netArea: 154.02, usableArea: 123.62 }
    : { netArea: 154.57, usableArea: 118.48 };
}

const pump = "Pompa ciepła typu powietrze–woda do ogrzewania i przygotowania ciepłej wody użytkowej";
const heating = "Wodne ogrzewanie podłogowe na obu kondygnacjach";
const ventilation = "Kompletna wentylacja mechaniczna z rekuperatorem odzyskującym ciepło i wilgoć";
const garage = "Segmentowa brama garażowa z napędem elektrycznym sterowanym pilotem";
const internet = "Światłowód operatora STANSAT doprowadzony do każdego lokalu i wewnętrzna sieć LAN";
const cooling = "Przygotowanie instalacji pod trzy klimatyzatory typu split. Zakup i montaż urządzeń nie są w cenie";
const road = "Oświetlona droga wewnętrzna osiedla o szerokości 8 metrów";
export const maintenance = "Koszty utrzymania części wspólnych ponoszą właściciele lokali. Wysokość opłat i zasady rozliczeń ustali przyszła wspólnota osiedla.";

export const installedEquipment = [
  pump,
  heating,
  ventilation,
  "Indywidualny wideofon przy bramie dla każdego lokalu",
  garage,
  internet,
];

export const standardHighlights = [
  pump, ventilation, heating, "Trzyszybowa stolarka okienna", garage, internet,
  "Betonowe schody wewnętrzne", "Tynki gipsowe", "Posadzki cementowe",
  "Drzwi wejściowe klasy C", cooling, road,
];

export const commonEquipment = [
  "Zamknięte, ogrodzone osiedle obejmujące tylko osiem lokali",
  "Automatyczna brama wjazdowa sterowana pilotem",
  road,
];

export const installationPreparation = [
  cooling,
  "Instalacja pod system alarmowy",
  "Okablowanie pod zewnętrzne kamery monitoringu",
  "Przepusty pod przyszłą instalację fotowoltaiczną",
];

export const construction = [
  "Ściany nośne z bloczków Xella Ytong Acura Light PP3/0,5 o grubości 24 cm",
  "Ściany działowe z bloczków Ytong 12 cm",
  "Ściany międzylokalowe Silka E24S 24 cm",
  "Monolityczne stropy żelbetowe 18 cm",
  "Izolacja termiczna elewacji o grubości 18 cm",
  "Podstawowa izolacja stropodachu EPS 100 o grubości 30 cm",
  "Trzyszybowa stolarka okienna i podnoszono-przesuwne drzwi tarasowe HS",
  "Dwie pełne kondygnacje bez skosów",
];

export const equipmentExclusions =
  "Poza zakresem standardu są panele fotowoltaiczne, falownik, okablowanie i przygotowanie rozdzielnicy pod fotowoltaikę, centrala alarmowa, czujniki, kamery i rejestrator monitoringu.";

export const cardVisualizationNote =
  "Klimatyzatory na rzucie to przykładowa wizualizacja. " + cooling + ".";
