import { heightQuestion, heightAnswer } from "./novaduo-heights.js";
import { roadText, roadExtra } from "./novaduo-roads.js";
import { compareUnits, priceText } from "./novaduo-details.js";
import { getOfferSummary } from "./novaduo-units.js";

export function buyerQuestions(offer) {
  const summary = getOfferSummary(offer);
  const { available, reserved, sold, net, usable, terrain } = compareUnits(offer);
  const id = available[0]?.id;
  const day = offer[0]?.roadDay;
  const cheapest = available.filter(unit => Number(unit.total_price) === summary?.min);
  const unavailable = summary ? "Obecnie nie ma dostępnych lokali." : "Nie udało się potwierdzić aktualnej oferty. Sprawdź ponownie stronę lokali.";
  const list = units => units.map(unit => unit.id).join(", ");
  return [
    ["ceny", "Ceny i dostępność", "/lokale#porownanie", "Porównaj lokale", [
      ["Ile kosztują dostępne lokale NovaDuo?", summary?.range
        ? `Aktualne ceny ofertowe wynoszą ${summary.range}. Najniższa cena to ${priceText(cheapest[0])} (lokale o tej cenie — ${list(cheapest)}). ${roadExtra(id, day)}`
        : unavailable],
      ["Które lokale są teraz dostępne?", summary
        ? `${available.length ? "W sprzedaży są lokale " + list(available) + "." : unavailable} Liczba dostępnych lokali wynosi ${available.length}, zarezerwowanych ${reserved}, a sprzedanych ${sold}.`
        : unavailable],
      ["Czy rezerwacje wpływają na zakres cen?", "Zakres obejmuje tylko lokale ze statusem „Dostępny”. Przy lokalu z rezerwacją nadal można sprawdzić jego cenę i rzut."],
      ["Jakie opłaty za udziały w drogach trzeba doliczyć?", roadText(id, day).replaceAll("\n", " ")],
      ["Jak odróżnić aktualną cenę od historycznej?", "Bieżącą cenę sprawdzisz na stronie dostępnego lokalu. Historia cen pokazuje także ceny początkowe i poprzednie, wraz z datami zmian."],
    ]],
    ["uklad", "Powierzchnie i układ pomieszczeń", "/lokale", "Zobacz plan osiedla", [
      ["Jakie powierzchnie mają lokale dostępne teraz?", summary?.range
        ? `Powierzchnia netto dostępnych lokali wynosi ${net}, a użytkowa ${usable}.` : unavailable],
      ["Dlaczego na karcie widzę dwa metraże?", "Powierzchnia netto obejmuje m.in. garaż i kotłownię. Powierzchnia użytkowa to osobna wartość, na podstawie której obliczana jest cena za metr w historii cen."],
      [heightQuestion, heightAnswer],
      ["Jak rozłożono sześć pokoi?", "Na parterze znajdują się salon z jadalnią oraz dodatkowy pokój. Na piętrze są cztery pokoje, w tym sypialnia. Obie kondygnacje mają pełną wysokość, bez skosów."],
      ["Czym wyróżnia się układ 58/7?", "Obie kondygnacje mają po 77,01 m² netto. Na parterze przewidziano m.in. sypialnię, spiżarnię i łazienkę."],
    ]],
    ["ogrod", "Ogród i garaż", "/domy-z-ogrodem-pod-warszawa", "Zobacz tereny przy domach", [
      ["Jak duży teren przypada na dostępne lokale?", summary?.range && terrain !== "—"
        ? `Teren do wyłącznego użytkowania przy dostępnych lokalach ma ${terrain}. Wielkość dla każdego numeru znajdziesz w tabeli porównawczej.` : "Sprawdź aktualne dane o terenach w zestawieniu lokali."],
      ["Czy metraż terenu oznacza powierzchnię samego ogrodu?", "Podany metraż dotyczy całego terenu do wyłącznego użytkowania. Zakres terenu i położenie ogrodu sprawdź na planie oraz w dokumentacji wybranego lokalu."],
      ["Ile miejsca zajmuje garaż?", "Karty lokali podają 23,36 m² netto dla garażu w typowym układzie i 17,80 m² w lokalu 58/7."],
      ["Czy trzeba dokupić napęd do bramy garażowej?", "Segmentowa brama garażowa z napędem i sterowaniem pilotem jest w cenie każdego lokalu."],
    ]],
    ["technologia", "Technologie budowlane", "/standard", "Sprawdź technologię budowy", [
      ["Z czego wykonano ściany?", "W projekcie przewidziano bloczki Ytong o grubości 24 cm w ścianach nośnych i 12 cm w działowych. Lokale rozdziela ściana Silka E24S."],
      ["Jak zaprojektowano stropy?", "Nad parterem i piętrem przewidziano monolityczne stropy żelbetowe o grubości 18 cm."],
      ["Co wpływa na ograniczenie strat ciepła?", "Projekt przewiduje 18 cm izolacji elewacji, 30 cm izolacji stropodachu i okna trzyszybowe. Parametry energetyczne konkretnego lokalu sprawdź w jego dokumentacji."],
    ]],
    ["ogrzewanie", "Ogrzewanie i wentylacja", "/standard#wyposazenie", "Zobacz wyposażenie", [
      ["Co ogrzewa dom i wodę użytkową?", "Powietrzna pompa ciepła typu powietrze–woda zasila ogrzewanie podłogowe i przygotowuje ciepłą wodę użytkową."],
      ["Czy w cenie jest centrala rekuperacji?", "Tak. Cena obejmuje kompletną wentylację mechaniczną z odzyskiem ciepła, w tym rekuperator."],
      ["Czy klimatyzatory pokazane na rzucie są w cenie?", "W cenie jest przygotowanie instalacji pod trzy klimatyzatory. Same urządzenia i ich montaż nie wchodzą w zakres standardu."],
    ]],
    ["wykonczenie", "Standard wykończenia", "/standard", "Poznaj cały standard", [
      ["Jakie wykończenie wnętrza przewiduje prospekt?", "W zakresie prac są tynki gipsowe, szlichty cementowe oraz wewnętrzne schody betonowe. Umeblowanie na wizualizacjach jest przykładowe."],
      ["Co jest przygotowane pod fotowoltaikę?", "Standard obejmuje wyłącznie przepusty pod przyszłą instalację. Panele, falownik, okablowanie i przygotowanie rozdzielnicy pod fotowoltaikę nie są w cenie."],
      ["Czy alarm i monitoring będą gotowe do pracy?", "Przewidziano instalację pod alarm oraz okablowanie pod kamery zewnętrzne. Centrala alarmowa, czujniki, kamery i rejestrator pozostają poza standardem."],
      ["Jak wyposażono wjazd na osiedle?", "Osiedle jest zaprojektowane jako ogrodzone, z automatyczną bramą wjazdową, indywidualnymi wideofonami i oświetleniem części wspólnych."],
    ]],
    ["okolica", "Lokalizacja i komunikacja", "/lokalizacja", "Sprawdź dojazd i okolicę", [
      ["Jaki adres wpisać w nawigacji?", "Pogroszew, ul. Nowowiejska 58, gmina Ożarów Mazowiecki, powiat warszawski zachodni. Pod numerem 58A mieści się siedziba JPJ Concept."],
      ["Jak dojechać z Pogroszewa w kierunku Warszawy?", "Przez Pogroszew kursuje autobus 743. Planując przejazd, sprawdź aktualną trasę i rozkład Warszawskiego Transportu Publicznego."],
      ["Gdzie można sprawdzić połączenia kolejowe?", "W rozkładzie Kolei Mazowieckich sprawdź połączenia ze stacji Ożarów Mazowiecki i Płochocin do wybranego celu podróży."],
    ]],
    ["terminy", "Harmonogram inwestycji", "/galeria#budowa", "Zobacz postęp budowy", [
      ["Kiedy planowane jest zakończenie robót?", "Według prospektów z 9 grudnia 2026 r. zakończenie robót budowlanych obu zadań zaplanowano na 30 września 2027 r."],
      ["Kiedy planowane jest przeniesienie własności?", "Oba prospekty z 9 grudnia 2026 r. wskazują termin do 30 grudnia 2027 r. Termin odbioru lokalu potwierdź odrębnie z deweloperem."],
    ]],
    ["zakup", "Zakup i finansowanie", "/finansowanie", "Poznaj proces finansowania", [
      ["Który prospekt dotyczy mojego lokalu?", "Zadanie nr 1 obejmuje lokale 58/1, 58/3, 58/5 i 58/7. Do zadania nr 2 należą lokale 58/2, 58/4, 58/6 i 58/8. Prospekt znajdziesz na stronie lokalu."],
      ["Czy mogę kupić lokal na kredyt?", "Tak. Na stronie finansowania znajdziesz kontakt do niezależnego pośrednika kredytowego. O przyznaniu kredytu i jego warunkach decyduje bank."],
      ["Co przygotować przed rozmową o finansowaniu?", "Przygotuj cenę wybranego lokalu, planowany wkład własny oraz informacje o dochodach i zobowiązaniach. Listę potrzebnych dokumentów ustal z bankiem lub pośrednikiem."],
      ["Jak umówić prezentację konkretnego lokalu?", "Otwórz stronę wybranego dostępnego lokalu i skorzystaj z przycisku kontaktu. Numer lokalu pojawi się w temacie wiadomości do JPJ Concept."],
    ]],
  ].map(([id, title, href, label, questions]) => ({ id, title, href, label, questions }));
}
