import { organizationId, websiteId } from "@/lib/novaduo-schema";
import { exteriors } from "@/lib/novaduo-images";
import "./globals.css";
import AnalyticsConsent from "./AnalyticsConsent";

const projectDescription =
  "NovaDuo w Pogroszewie: 154,02–154,57 m² netto, sześć pokoi, ściany Ytong, powietrzna pompa ciepła i kompletna rekuperacja z centralą w cenie.";

export const metadata = {
  metadataBase: new URL("https://www.jpjconcept.pl"),

  title: {
    default:
      "NovaDuo – domy 154,02–154,57 m² netto w Pogroszewie",
    template: "%s | NovaDuo",
  },

  description: projectDescription,

  keywords: [
    "segmenty Ożarów Mazowiecki",
    "segmenty Stare Babice",
    "domy Ożarów Mazowiecki",
    "domy Stare Babice",
    "nowe domy Ożarów Mazowiecki",
    "nowe domy Stare Babice",
    "segmenty Pogroszew",
    "segmenty pod Warszawą",
    "bliźniaki Pogroszew",
    "bliźniaki pod Warszawą",
    "domy Pogroszew",
    "domy pod Warszawą",
    "nowe domy Pogroszew",
    "NovaDuo",
    "JPJ Concept",
    "dom z garażem",
    "dom z ogrodem",
    "dom z pompą ciepła",
    "dom z rekuperacją",
  ],

  applicationName: "NovaDuo",
  authors: [{ name: "JPJ Concept Sp. z o.o." }],
  creator: "JPJ Concept Sp. z o.o.",
  publisher: "JPJ Concept Sp. z o.o.",

  alternates: {
    canonical: "/",
  },

  openGraph: {
    title:
      "NovaDuo – sześć pokoi i bogaty standard w Pogroszewie",
    description: projectDescription,
    url: "/",
    siteName: "NovaDuo",
    locale: "pl_PL",
    type: "website",
    images: [
      {
        url: exteriors.entrance.src,
        alt: "NovaDuo – nowe domy i segmenty w Pogroszewie koło Ożarowa Mazowieckiego i Starych Babic",
      },
    ],
  },

  twitter: {
    card: "summary_large_image",
    title:
      "NovaDuo – domy 154,02–154,57 m² netto w Pogroszewie",
    description: projectDescription,
    images: [exteriors.entrance.src],
  },

  robots: {
    index: true,
    follow: true,
    nocache: false,
    googleBot: {
      index: true,
      follow: true,
      noimageindex: false,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },

  icons: {
    icon: "/icon.png",
    shortcut: "/icon.png",
    apple: "/icon.png",
  },
};

export default function RootLayout({ children }) {
  const websiteStructuredData = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": websiteId,
    name: "NovaDuo",
    alternateName: "NovaDuo | JPJ Concept",
    url: "https://www.jpjconcept.pl",
    inLanguage: "pl-PL",
    publisher: {
      "@type": "Organization",
      "@id": organizationId,
      email: "kontakt@jpjconcept.pl",
      telephone: "+48600397399",
      name: "JPJ Concept Sp. z o.o.",
      url: "https://www.jpjconcept.pl",
      logo: {
        "@type": "ImageObject",
        url: "https://www.jpjconcept.pl/images/logo-novaduo.png",
      },
    },
    image:
      `https://www.jpjconcept.pl${exteriors.entrance.src}`,
  };

  return (
    <html lang="pl">
      <body>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(websiteStructuredData),
          }}
        />

        {children}
        <AnalyticsConsent />
      </body>
    </html>
  );
}
