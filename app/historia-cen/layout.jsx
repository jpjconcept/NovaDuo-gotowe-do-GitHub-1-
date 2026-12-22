import { exteriors } from "@/lib/novaduo-images";
import { withSocialMetadata } from "@/lib/novaduo-metadata";

const description = "Historia cen lokali NovaDuo w Pogroszewie od 23 lipca 2026 r. Ceny historyczne nie stanowią aktualnej oferty sprzedaży.";

export const metadata = withSocialMetadata({
  title: "Historia cen lokali",
  description,
  alternates: { canonical: "https://www.jpjconcept.pl/historia-cen" },
  openGraph: {
    title: "Historia cen lokali | NovaDuo",
    description,
    url: "https://www.jpjconcept.pl/historia-cen",
    siteName: "NovaDuo",
    locale: "pl_PL",
    type: "website",
    images: [{ url: exteriors.entrance.src, alt: exteriors.entrance.alt }],
  },
});

export default function Layout({ children }) {
  return children;
}
