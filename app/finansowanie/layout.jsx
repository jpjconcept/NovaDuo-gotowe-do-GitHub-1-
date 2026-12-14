import { exteriors } from "@/lib/novaduo-images";
export const metadata = {
  title: "Finansowanie zakupu lokalu",
  description:
    "Sprawdź, jak skonsultować finansowanie zakupu lokalu w NovaDuo. Skontaktuj się z doradcą kredytowym.",
  alternates: { canonical: "https://www.jpjconcept.pl/finansowanie" },
  openGraph: {
    title: "Finansowanie zakupu lokalu | NovaDuo",
    description: "Sprawdź, jak skonsultować finansowanie zakupu lokalu w NovaDuo. Skontaktuj się z doradcą kredytowym.",
    url: "https://www.jpjconcept.pl/finansowanie",
    siteName: "NovaDuo",
    locale: "pl_PL",
    type: "website",
    images: [exteriors.entrance.src],
  },
};

export default function Layout({ children }) {
  return children;
}
