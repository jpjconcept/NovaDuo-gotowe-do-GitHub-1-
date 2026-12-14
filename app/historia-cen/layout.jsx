import { exteriors } from "@/lib/novaduo-images";
export const metadata = {
  title: "Historia cen lokali",
  description:
    "Sprawdź ceny początkowe i historię zmian cen poszczególnych lokali NovaDuo w Pogroszewie.",
  alternates: { canonical: "https://www.jpjconcept.pl/historia-cen" },
  openGraph: {
    title: "Historia cen lokali | NovaDuo",
    description: "Sprawdź ceny początkowe i historię zmian cen poszczególnych lokali NovaDuo w Pogroszewie.",
    url: "https://www.jpjconcept.pl/historia-cen",
    siteName: "NovaDuo",
    locale: "pl_PL",
    type: "website",
    images: [exteriors.entrance.src],
  },
};

export default function Layout({ children }) {
  return children;
}
