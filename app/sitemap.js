import { NOVADUO_UNIT_IDS } from "../lib/novaduo-units";
import { unitPath } from "../lib/novaduo-catalog";

export default function sitemap() {
  const baseUrl = "https://www.jpjconcept.pl";

  return [
    { url: `${baseUrl}/faq` },
    {
      url: `${baseUrl}/`,
      changeFrequency: "weekly",
      priority: 1,
    },
    {
      url: `${baseUrl}/segmenty-pod-warszawa`,
      changeFrequency: "weekly",
      priority: 0.9,
    },
    {
      url: `${baseUrl}/segmenty-pogroszew`,
      changeFrequency: "weekly",
      priority: 0.9,
    },
    {
      url: `${baseUrl}/blizniaki-pod-warszawa`,
      changeFrequency: "weekly",
      priority: 0.9,
    },
    {
      url: `${baseUrl}/domy-ozarow-mazowiecki`,
      changeFrequency: "weekly",
      priority: 0.9,
    },
    {
      url: `${baseUrl}/domy-pod-warszawa`,
      changeFrequency: "weekly",
      priority: 0.9,
    },
    {
      url: `${baseUrl}/domy-z-ogrodem-pod-warszawa`,
      changeFrequency: "weekly",
      priority: 0.9,
    },
    {
      url: `${baseUrl}/domy-z-garazem-pod-warszawa`,
      changeFrequency: "weekly",
      priority: 0.9,
    },
    {
      url: `${baseUrl}/o-firmie`,
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: `${baseUrl}/galeria`,
      changeFrequency: "weekly",
      priority: 0.8,
    },
    {
      url: `${baseUrl}/historia-cen`,
      changeFrequency: "daily",
      priority: 0.7,
    },
    {
      url: `${baseUrl}/inwestycja`,
    },
    {
      url: `${baseUrl}/lokale`,
    },
    ...NOVADUO_UNIT_IDS.map(id => ({ url: baseUrl + unitPath(id) })),
    {
      url: `${baseUrl}/standard`,
    },
    {
      url: `${baseUrl}/lokalizacja`,
    },
    {
      url: `${baseUrl}/finansowanie`,
    },
    {
      url: `${baseUrl}/dokumenty`,
    },
  ];
}
