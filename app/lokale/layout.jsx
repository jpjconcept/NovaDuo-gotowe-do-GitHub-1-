import { exteriors } from "@/lib/novaduo-images";
import { withSocialMetadata } from "../../lib/novaduo-metadata";
import NovaDuoStructuredData from "../../components/NovaDuoStructuredData";
export const metadata = withSocialMetadata({
  title: "Lokale w Pogroszewie – powierzchnie netto, ceny i plan",
  description: "Zobacz osiem lokali NovaDuo 154,02–154,57 m² netto, ich ceny, układy i wyposażenie w cenie: pompę ciepła, podłogówkę i rekuperację z centralą.",
  alternates: { canonical: "https://www.jpjconcept.pl/lokale" },
  openGraph: {
    title: "Lokale w Pogroszewie – powierzchnie netto, ceny i plan | NovaDuo",
    description: "Zobacz osiem lokali NovaDuo 154,02–154,57 m² netto, ich ceny, układy i wyposażenie w cenie: pompę ciepła, podłogówkę i rekuperację z centralą.",
    url: "https://www.jpjconcept.pl/lokale",
    siteName: "NovaDuo",
    locale: "pl_PL",
    type: "website",
    images: [exteriors.entrance.src],
  },
});

export default function Layout({ children }) {
  return (
    <>
      <NovaDuoStructuredData includeUnits />
      {children}
    </>
  );
}
