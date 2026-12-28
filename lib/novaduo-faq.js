import { roadLabels } from "./novaduo-roads.js";
import { groundHeight, upperHeight } from "./novaduo-heights.js";

const questions = {
  1: {
    question: "Z jakich materiałów wykonane są ściany budynków?",
    answer: [
      "Ściany konstrukcyjne budynków NovaDuo wykonujemy z bloczków betonu komórkowego renomowanego producenta **Xella**, w technologii **Ytong Acura Light PP3/0,5**.",
      {
        caption: "Parametry techniczne ścian konstrukcyjnych",
        rows: [
          ["Producent", "Xella"],
          ["Produkt", "Ytong Acura Light PP3/0,5"],
          ["Grubość ściany", "24 cm"],
          ["Klasa gęstości", "500 kg/m³"],
          ["Wytrzymałość na ściskanie", "3 MPa"],
          ["Współczynnik przewodzenia ciepła λ w stanie suchym", "0,12 W/(m·K)"],
          ["Współczynnik przenikania ciepła U bez ocieplenia", "0,48 W/(m²·K)"],
        ],
      },
      "Ściany działowe wykonujemy z bloczków **Ytong** o grubości **12 cm**.",
      "Zastosowany beton komórkowy charakteryzuje się dobrą izolacyjnością termiczną, dokładnością wymiarową oraz łatwością wykonywania instalacji i późniejszych zmian aranżacyjnych.",
    ],
  },
  2: {
    question: "Jak zapewniona jest izolacja akustyczna pomiędzy lokalami?",
    answer: [
      "We wszystkich budynkach NovaDuo ściany oddzielające sąsiednie lokale wykonujemy z pełnych bloczków wapienno-piaskowych **Silka E24S** firmy **Xella**.",
      "Materiał ten charakteryzuje się dużą masą i wysoką wytrzymałością, dzięki czemu sprzyja ograniczeniu przenoszenia dźwięków pomiędzy sąsiednimi lokalami.",
      {
        caption: "Parametry techniczne",
        rows: [
          ["Producent", "Xella"],
          ["Produkt", "Silka E24S"],
          ["Grubość ściany", "24 cm"],
          ["Górna granica gęstości materiału", "1800 kg/m³"],
          ["Katalogowa izolacyjność akustyczna RA1", "57 dB"],
        ],
      },
      "Wartość izolacyjności akustycznej dotyczy parametrów laboratoryjnych ściany obustronnie otynkowanej tynkiem gipsowym o grubości **10 mm**.",
    ],
  },
  3: {
    question: "Jak wykonane są stropy i schody?",
    answer: [
      "W budynkach NovaDuo zastosowano monolityczne stropy żelbetowe o grubości **18 cm** oraz wewnętrzne schody betonowe.",
      "Technologia żelbetowa zapewnia wysoką sztywność i trwałość konstrukcji oraz umożliwia różnorodne sposoby wykończenia schodów według indywidualnych preferencji przyszłych mieszkańców.",
    ],
  },
  4: {
    question: "Jaka jest wysokość pomieszczeń?",
    answer: [
      "Jednym z wyróżników inwestycji NovaDuo jest ponadstandardowa wysokość pomieszczeń mieszkalnych.",
      {
        caption: "Projektowana wysokość pomieszczeń",
        rows: [
          ["Parter", groundHeight],
          ["Piętro", upperHeight],
        ],
      },
      "Pełnowymiarowe piętro bez skosów pozwala na swobodne zagospodarowanie przestrzeni, ustawienie wysokich mebli i wykonanie zabudowy na wymiar.",
      "Większa wysokość pomieszczeń zapewnia również poczucie przestronności oraz daje dodatkowe możliwości aranżacyjne.",
      "Podane wysokości dotyczą pomieszczeń mieszkalnych i nie obejmują miejscowych obniżeń sufitów, garaży oraz pomieszczeń technicznych.",
    ],
  },
  5: {
    question: "Jakie tynki i posadzki zostaną wykonane w lokalach?",
    answer: [
      "W ramach standardu deweloperskiego przewidziano wykonanie:",
      { list: [
        "tynków gipsowych na ścianach,",
        "tynków gipsowych na sufitach,",
        "posadzek cementowych na parterze,",
        "posadzek cementowych na piętrze,",
        "posadzek cementowych w garażu,",
        "betonowych schodów wewnętrznych.",
      ] },
    ],
  },
  6: {
    question: "Jakie ocieplenie elewacji przewidziano w projekcie?",
    answer: [
      "Projektowana grubość izolacji termicznej elewacji wynosi **18 cm**.",
      {
        caption: "Do wykonania izolacji termicznej elewacji rozważamy zastosowanie styropianu grafitowego firmy Termo Organika o podwyższonych parametrach termoizolacyjnych:",
        rows: [
          ["TERMONIUM fasada", "λ = 0,032 W/(m·K)"],
          ["TERMONIUM PLUS fasada", "λ = 0,031 W/(m·K)"],
        ],
      },
      {
        caption: "Parametry przegrody",
        rows: [
          ["Grubość ściany konstrukcyjnej", "24 cm"],
          ["Grubość izolacji termicznej", "18 cm"],
          ["Łączna grubość konstrukcji i izolacji", "42 cm"],
        ],
      },
      "Elewacja zostanie wykończona cienkowarstwowym tynkiem silikonowym w kolorystyce bieli, szarości i grafitu. Cokoły budynków zostaną zabezpieczone tynkiem mozaikowym.",
    ],
  },
  7: {
    question: "Jak wykonane jest ocieplenie fundamentów i podłogi na gruncie?",
    answer: [
      "Do ocieplenia ścian fundamentowych przewidziano zastosowanie styropianu fundamentowego EPS o obniżonej nasiąkliwości, przeznaczonego do stosowania w kontakcie z gruntem.",
      {
        caption: "Izolacja ścian fundamentowych",
        rows: [
          ["Grubość izolacji ścian fundamentowych", "15 cm"],
        ],
      },
      {
        caption: "W przypadku podłogi na gruncie zastosowano izolację termiczną o następujących parametrach",
        rows: [
          ["Rodzaj izolacji", "EPS 100"],
          ["Grubość izolacji", "15 cm"],
          ["Współczynnik przewodzenia ciepła λ", "0,036 W/(m·K)"],
        ],
      },
    ],
  },
  8: {
    question: "Jak wykonany jest dach i jego izolacja termiczna?",
    answer: [
      "Budynki NovaDuo posiadają dachy płaskie wykonane w technologii stropodachu ocieplonego, z wielowarstwowym zabezpieczeniem przeciwwodnym.",
      "Podstawowa warstwa termoizolacyjna wynosi **30 cm**. Dodatkowo zastosowane zostaną styropianowe elementy spadkowe umożliwiające odprowadzenie wód opadowych.",
      "Układ warstw stropodachu:",
      { steps: [
        "Strop żelbetowy.",
        "Preparat gruntujący.",
        "Papa paroizolacyjna z wkładką aluminiową.",
        "Pierwsza warstwa styropianu **EPS 100** – **15 cm**.",
        "Druga warstwa styropianu **EPS 100** – **15 cm**.",
        "Styropianowe elementy spadkowe.",
        "Samoprzylepna papa podkładowa.",
        "Papa nawierzchniowa modyfikowana SBS.",
      ] },
      {
        caption: "Parametry termoizolacji",
        rows: [
          ["Rodzaj styropianu", "EPS 100"],
          ["Grubość podstawowej izolacji", "30 cm"],
          ["Współczynnik przewodzenia ciepła λ", "0,035 W/(m·K)"],
        ],
      },
      "Zastosowanie dachu płaskiego pozwala na uzyskanie pełnowymiarowych pomieszczeń na piętrze, bez skosów ograniczających powierzchnię użytkową.",
    ],
  },
  9: {
    question: "Jakie materiały zastosowano do hydroizolacji dachu?",
    answer: [
      "W inwestycji NovaDuo przewidziano zastosowanie systemu hydroizolacji dachowej austriackiego producenta **Büsscher & Hoffmann**.",
      {
        caption: "Papa paroizolacyjna",
        rows: [
          ["Produkt", "ALUPLAN RADON ALGV E 40 K"],
          ["Grubość", "3,8 mm"],
          ["Charakterystyka", "Wkładka aluminiowa i włóknina szklana."],
        ],
      },
      {
        caption: "Papa podkładowa",
        rows: [
          ["Produkt", "BARUPLAN GG E 40 KSK CLASSIC"],
          ["Grubość", "4,0 mm"],
          ["Charakterystyka", "Papa samoprzylepna modyfikowana SBS."],
        ],
      },
      {
        caption: "Papa nawierzchniowa",
        rows: [
          ["Produkt", "BARUPLAN SUPER KVD E 55 K"],
          ["Grubość", "5,2 mm"],
          ["Gramatura", "6 kg/m²"],
          ["Giętkość w niskiej temperaturze", "do −20°C"],
          ["Osnowa", "włóknina poliestrowa"],
        ],
      },
      "Łączna grubość papy podkładowej i nawierzchniowej wynosi **9,2 mm**.",
      "Wielowarstwowy system hydroizolacji zapewnia ochronę konstrukcji dachu przed działaniem wody i czynników atmosferycznych.",
    ],
  },
  10: {
    question: "Jakie okna zostaną zamontowane w lokalach?",
    answer: [
      "W inwestycji NovaDuo przewidziano zastosowanie energooszczędnej stolarki okiennej PCV lub aluminiowej, wyposażonej w **trzyszybowe pakiety zespolone**.",
      "Pod uwagę brani są następujący producenci oraz systemy profili:",
      { list: [
        "**EUROKOLOR** – systemy **REHAU** lub **Schüco**,",
        "**WIKĘD** – system **VEKA**.",
      ] },
      "Planowane rozwiązania obejmują:",
      { list: [
        "**trzyszybowe pakiety zespolone**,",
        "ciepły montaż stolarki okiennej,",
        "kolor zewnętrzny antracytowy,",
        "duże przeszklenia od strony ogrodów,",
        "podnoszono-przesuwne **drzwi tarasowe typu HS**.",
      ] },
      "W projektowanej charakterystyce energetycznej budynku nr 1 przyjęto współczynnik przenikania ciepła dla okien **Uw = 0,80 W/(m²·K)**.",
    ],
  },
  11: {
    question: "Czy w salonie będą zamontowane przesuwne drzwi tarasowe?",
    answer: [
      "Tak. W salonach przewidziano duże, dwudzielne przeszklenia tarasowe w **systemie podnoszono-przesuwnym HS**.",
      "Przeszklenie składa się z dwóch części – skrzydła stałego oraz skrzydła przesuwnego.",
      "System HS umożliwia wygodne otwieranie dużych przeszkleń bez zajmowania dodatkowej przestrzeni wewnątrz salonu.",
      "Rozwiązanie to pozwala na komfortowe połączenie strefy dziennej z tarasem i prywatnym ogrodem.",
    ],
  },
  12: {
    question: "Jaki system ogrzewania zastosowano w lokalach?",
    answer: [
      "Każdy lokal NovaDuo wyposażony będzie w indywidualną **powietrzną pompę ciepła typu powietrze–woda**, współpracującą z **wodnym ogrzewaniem podłogowym** na obu kondygnacjach.",
      "Planowane jest zastosowanie pompy ciepła **Rotenso Aquami Split 8 kW** lub urządzenia o równoważnych bądź wyższych parametrach technicznych.",
      {
        caption: "Podstawowe parametry techniczne",
        rows: [
          ["Producent", "Rotenso"],
          ["Model", "Aquami Split"],
          ["Typ pompy", "powietrze–woda"],
          ["Moc nominalna", "8 kW"],
          ["COP przy temperaturze +7°C i zasilaniu 35°C według tabeli wydajności producenta", "5,15"],
          ["Moc grzewcza przy −7°C i zasilaniu 35°C", "7,27 kW"],
          ["Moc grzewcza przy −15°C i zasilaniu 35°C", "6,11 kW"],
          ["Moc grzewcza przy −20°C i zasilaniu 35°C", "4,74 kW"],
        ],
      },
      "Ogrzewanie podłogowe umożliwia pracę instalacji przy niskiej temperaturze zasilania, co sprzyja wysokiej efektywności pompy ciepła.",
      "Indywidualny system ogrzewania pozwala mieszkańcom samodzielnie zarządzać temperaturą oraz kontrolować koszty eksploatacyjne.",
    ],
  },
  13: {
    question: "Czy kompletna kotłownia wraz z urządzeniami jest zawarta w cenie lokalu?",
    answer: [
      "Tak. W ramach standardu deweloperskiego każdy lokal wyposażony będzie w kompletną instalację ogrzewania oraz przygotowania ciepłej wody użytkowej.",
      "Cena lokalu obejmuje:",
      { list: [
        "**powietrzną pompę ciepła typu powietrze–woda**,",
        "**zasobnik ciepłej wody użytkowej** o pojemności **200 litrów**,",
        "**zbiornik buforowy** centralnego ogrzewania o pojemności **200 litrów**,",
        "niezbędną armaturę hydrauliczną,",
        "automatykę sterującą,",
        "**wodne ogrzewanie podłogowe** na obu kondygnacjach,",
        "montaż, regulację i uruchomienie instalacji.",
      ] },
      "Nabywca otrzymuje kompletny system grzewczy bez konieczności dodatkowego zakupu pompy ciepła, zasobników oraz wyposażenia kotłowni.",
    ],
  },
  14: {
    question: "Czy rekuperacja wraz z rekuperatorem jest zawarta w cenie lokalu?",
    answer: [
      "Tak. Każdy lokal wyposażony będzie w kompletną instalację wentylacji mechanicznej z odzyskiem ciepła i wilgoci.",
      "Planowane jest zastosowanie rekuperatora **WANAS 400 V XF E** lub urządzenia o równoważnych bądź wyższych parametrach technicznych.",
      {
        caption: "Parametry techniczne rekuperatora",
        rows: [
          ["Producent", "WANAS"],
          ["Model", "400 V XF E"],
          ["Wydajność przy 100 Pa", "400 m³/h"],
          ["Sprawność odzysku ciepła", "do 91,2%"],
          ["Rodzaj wymiennika", "entalpiczny"],
          ["Odzysk wilgoci", "tak"],
          ["Automatyczne bilansowanie przepływów", "system XF"],
          ["Automatyczny bypass letni", "tak"],
          ["Moc nagrzewnicy wstępnej", "500 W"],
          ["Pobór mocy centrali według karty technicznej", "28–180 W"],
          ["Sterownik ścienny", "dotykowy V2"],
          ["Średnica przyłączy", "160 mm"],
        ],
      },
      "**Wymiennik entalpiczny** umożliwia odzyskiwanie zarówno ciepła, jak i części wilgoci z powietrza usuwanego z pomieszczeń, ograniczając przesuszanie powietrza w okresie grzewczym.",
      "**System XF** automatycznie równoważy ilość powietrza nawiewanego i wywiewanego.",
      "Cena lokalu obejmuje kompletną instalację wraz z rekuperatorem, systemem sterowania, montażem, regulacją oraz uruchomieniem.",
    ],
  },
  15: {
    question: "Czy lokale są przygotowane do montażu fotowoltaiki?",
    answer: [
      "Tak. W każdym lokalu przewidziano wykonanie **przepustów instalacyjnych** umożliwiających przyszłe poprowadzenie przewodów instalacji fotowoltaicznej.",
      "Rozwiązanie to ułatwi montaż instalacji w przyszłości i ograniczy konieczność ingerencji w wykończone wnętrza.",
      "Standard nie obejmuje paneli fotowoltaicznych, falownika, okablowania ani przygotowania rozdzielnicy pod instalację fotowoltaiczną.",
    ],
  },
  16: {
    question: "Czy NovaDuo będzie osiedlem zamkniętym?",
    answer: [
      "Tak. NovaDuo to kameralne, ogrodzone osiedle składające się z czterech budynków w zabudowie bliźniaczej, obejmujących łącznie **osiem lokali** mieszkalnych.",
      "Wjazd na teren osiedla odbywać się będzie przez **automatyczną bramę sterowaną pilotem**.",
      "Każdy lokal wyposażony będzie w **indywidualny wideofon**, a droga wewnętrzna osiedla zostanie oświetlona.",
    ],
  },
  17: {
    question: "Czy brama garażowa będzie wyposażona w napęd elektryczny?",
    answer: [
      "Tak. Każdy lokal posiada indywidualny garaż w bryle budynku, wyposażony w **segmentową bramę garażową** z **napędem elektrycznym** sterowanym pilotem.",
      "Brama garażowa wraz z automatyką jest zawarta w cenie lokalu.",
    ],
  },
  18: {
    question: "Czy lokale będą przygotowane do montażu alarmu i monitoringu?",
    answer: [
      "Tak. W każdym lokalu przewidziano **instalację pod system alarmowy** oraz okablowanie umożliwiające montaż zewnętrznych kamer monitoringu.",
      "Dodatkowo każdy lokal wyposażony będzie w **indywidualny wideofon** umożliwiający kontrolę dostępu na teren osiedla.",
    ],
  },
  19: {
    question: "Czy każdy lokal będzie posiadał indywidualne liczniki mediów?",
    answer: [
      "Tak. Każdy lokal będzie **indywidualnie opomiarowany**, co umożliwi niezależne rozliczanie zużycia mediów.",
      "Każdy lokal posiada również własne źródło ogrzewania i przygotowania ciepłej wody użytkowej.",
    ],
  },
  20: {
    question: "W jaki sposób odprowadzane będą ścieki?",
    answer: [
      "Każdy lokal wyposażony będzie w indywidualny, **szczelny zbiornik bezodpływowy** o pojemności **10 m³**.",
      "Każdy właściciel będzie mógł niezależnie organizować opróżnianie zbiornika, stosownie do własnego zużycia wody.",
    ],
  },
  21: {
    question: "Co obejmuje zakup lokalu w inwestycji NovaDuo?",
    answer: [
      "W ramach zakupu nabywca otrzymuje lokal mieszkalny z indywidualnym garażem, ogrodem do wyłącznego korzystania oraz wyposażeniem określonym w standardzie wykończenia.",
      "Zakup lokalu wiąże się również z **obowiązkowym nabyciem udziałów w dwóch drogach**. Ich ceny prezentowane są oddzielnie przy poszczególnych lokalach.",
      { list: Object.entries(roadLabels).map(([plot, name]) => `działka **${plot}** – ${name}`) },
    ],
  },
  22: {
    question: "Czy istnieje możliwość wprowadzenia zmian lokatorskich?",
    answer: [
      "Istnieje możliwość indywidualnego uzgodnienia zmian lokatorskich, w zależności od stopnia zaawansowania prac budowlanych oraz możliwości technicznych.",
      "Każda proponowana zmiana wymaga wcześniejszej **akceptacji dewelopera** oraz indywidualnego ustalenia zakresu, kosztów i terminu realizacji.",
    ],
  },
  23: {
    question: "Kiedy planowane jest zakończenie budowy?",
    answer: [
      "Planowany termin zakończenia prac budowlanych przewidziano na **30 września 2027 roku**.",
      "Zawarcie umów przenoszących własność zaplanowano do **30 grudnia 2027 roku**.",
      "Szczegółowe terminy i warunki realizacji określone są w prospekcie informacyjnym oraz umowie deweloperskiej.",
    ],
  },
  24: {
    question: "W jaki sposób zabezpieczone są wpłaty nabywców?",
    answer: [
      "Zakup lokalu odbywa się na podstawie umowy deweloperskiej zawieranej w formie **aktu notarialnego**.",
      "Wpłaty nabywców dokonywane są na **mieszkaniowy rachunek powierniczy** zgodnie z harmonogramem określonym w umowie deweloperskiej.",
      "Szczegółowe informacje dotyczące zabezpieczenia środków nabywców znajdują się w prospekcie informacyjnym inwestycji.",
    ],
  },
  25: {
    question: "Czy lokale są przygotowane do montażu klimatyzacji?",
    answer: [
      "Tak. W każdym lokalu przewidziano wykonanie instalacji pod montaż **trzech klimatyzatorów typu split**.",
      "Przygotowanie instalacji na etapie budowy pozwala ograniczyć konieczność późniejszej ingerencji w wykończone ściany i pomieszczenia.",
      "Cena lokalu obejmuje przygotowanie instalacji. **Zakup i montaż urządzeń klimatyzacyjnych** pozostają po stronie nabywcy.",
    ],
  },
  26: {
    question: "Czy w lokalach dostępny jest internet światłowodowy?",
    answer: [
      "Tak. Do każdego lokalu NovaDuo doprowadzono przyłącze światłowodowe operatora **STANSAT**.",
      "Dodatkowo lokale wyposażone są w wewnętrzną instalację **sieci komputerowej LAN**, umożliwiającą przewodowe podłączenie urządzeń.",
      "Uruchomienie usługi internetowej oraz wybór pakietu następują na podstawie indywidualnej umowy z operatorem.",
    ],
  },
  27: {
    question: "Jaką szerokość ma droga wewnętrzna osiedla?",
    answer: [
      "Droga wewnętrzna osiedla NovaDuo (działka **24/10**) ma szerokość **8 metrów**.",
      "Wjazd na teren osiedla odbywać się będzie przez **automatyczną bramę sterowaną pilotem**. Droga będzie oświetlona.",
    ],
  },
  28: {
    question: "Czy na osiedlu będzie obowiązywał czynsz?",
    answer: [
      "Każdy lokal NovaDuo posiada indywidualne opomiarowanie mediów, własną pompę ciepła oraz niezależny system przygotowania ciepłej wody użytkowej.",
      "Wysokość ewentualnych opłat związanych z utrzymaniem części wspólnych osiedla zostanie ustalona przez **przyszłą wspólnotę osiedla**.",
      "Kameralny charakter inwestycji, obejmującej jedynie **osiem lokali**, pozwoli mieszkańcom wspólnie decydować o zakresie i sposobie utrzymania wspólnej infrastruktury.",
    ],
  },
  29: {
    question: "Kto będzie ponosił koszty oświetlenia osiedla i utrzymania infrastruktury wspólnej?",
    answer: [
      "Koszty eksploatacji i utrzymania infrastruktury wspólnej będą ponoszone przez **właścicieli lokali**.",
      "Obejmą one w szczególności:",
      { list: [
        "oświetlenie drogi wewnętrznej osiedla,",
        "energię elektryczną zasilającą automatyczną bramę wjazdową,",
        "utrzymanie wspólnej części systemu wideofonowego,",
        "konserwację i serwis urządzeń wspólnych,",
        "utrzymanie drogi wewnętrznej osiedla oraz jej odśnieżanie.",
      ] },
      "Wysokość opłat oraz szczegółowe zasady rozliczeń zostaną ustalone przez **przyszłą wspólnotę osiedla**.",
    ],
  },
};

// Numery odpowiadają pytaniom w materiale źródłowym, niezależnie od kolejności w serwisie.
export function selectQuestions(...ids) {
  return ids.map(id => questions[id]);
}

export const faqGroups = [
  { id: "technologia", label: "Budowa", title: "Konstrukcja i technologia budowy", questions: selectQuestions(1, 2, 3, 4, 5) },
  { id: "wykonczenie", label: "Izolacja i okna", title: "Ocieplenie, dach i stolarka okienna", questions: selectQuestions(6, 7, 8, 9, 10, 11) },
  { id: "ogrzewanie", label: "Ogrzewanie", title: "Ogrzewanie, wentylacja i energooszczędność", questions: selectQuestions(12, 13, 14, 15, 25) },
  { id: "wyposazenie", label: "Wyposażenie", title: "Bezpieczeństwo i wyposażenie osiedla", questions: selectQuestions(16, 17, 18, 19, 20, 26, 27) },
  { id: "zakup", label: "Zakup", title: "Zakup i realizacja inwestycji", questions: selectQuestions(21, 22, 23, 24) },
  { id: "utrzymanie", label: "Opłaty", title: "Koszty utrzymania osiedla", questions: selectQuestions(28, 29) },
];

function answerText(block) {
  if (typeof block === "string") return block;
  if (block.rows) return [block.caption, ...block.rows.map(row => row.join(" – "))].join("\n");
  return (block.steps ?? block.list).join("\n");
}

export function faqSchema(items) {
  return {
    "@type": "FAQPage",
    mainEntity: items.map(({ question, answer }) => ({
      "@type": "Question",
      name: question,
      acceptedAnswer: {
        "@type": "Answer",
        text: answer.map(answerText).join("\n").replaceAll("**", ""),
      },
    })),
  };
}
