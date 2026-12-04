export const netAreaRange = "154,02–154,57 m²";

export function getUnitAreas(id) {
  return id === "58/7"
    ? { netArea: 154.02, usableArea: 123.62 }
    : { netArea: 154.57, usableArea: 118.48 };
}

export const installedEquipment = [
  "Powietrzna pompa ciepła do ogrzewania i przygotowania ciepłej wody użytkowej",
  "Ogrzewanie podłogowe",
  "Kompletna wentylacja mechaniczna z odzyskiem ciepła i centralą rekuperacji",
  "Indywidualny wideofon przy bramie dla każdego lokalu",
  "Segmentowa brama garażowa z napędem sterowanym pilotem",
];

export const commonEquipment = [
  "Zamknięte, ogrodzone osiedle obejmujące tylko osiem lokali",
  "Automatyczna brama wjazdowa sterowana pilotem",
  "Oświetlenie części wspólnych osiedla",
];

export const installationPreparation = [
  "Instalacja pod trzy klimatyzatory",
  "Instalacja pod system alarmowy",
  "Okablowanie pod zewnętrzne kamery monitoringu",
  "Przygotowanie pod fotowoltaikę: przepust z dachu do kotłowni, ułożone przewody instalacyjne i przygotowana rozdzielnica elektryczna",
];

export const construction = [
  "Ściany nośne z bloczków Ytong 24 cm",
  "Ściany działowe z bloczków Ytong 12 cm",
  "Ściany międzylokalowe Silka E24S",
  "Monolityczne stropy żelbetowe 18 cm",
  "Izolacja elewacji 18 cm",
  "Izolacja stropodachu 30 cm",
  "Trzyszybowa stolarka okienna",
  "Dwie pełne kondygnacje bez skosów",
];

export const equipmentExclusions =
  "Poza zakresem standardu są panele fotowoltaiczne, falownik, klimatyzatory, centrala alarmowa, czujniki, kamery i rejestrator monitoringu.";

export const cardVisualizationNote =
  "Klimatyzatory na rzucie to przykładowa wizualizacja. Cena obejmuje przygotowanie instalacji pod trzy klimatyzatory.";
