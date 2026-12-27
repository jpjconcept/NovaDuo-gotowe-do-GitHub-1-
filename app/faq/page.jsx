import NeighborhoodMap from "@/components/NeighborhoodMap";
import { heightQuestion } from "@/lib/novaduo-heights";
import SiteHeader from "@/components/SiteHeader";
import SchemaGraph from "@/components/SchemaGraph";
import { buyerQuestions } from "@/lib/novaduo-faq";
import { getOffer } from "@/lib/novaduo-offer";
import { breadcrumbs, origin, websiteId } from "@/lib/novaduo-schema";
import { withSocialMetadata } from "@/lib/novaduo-metadata";
import { exteriors } from "@/lib/novaduo-images";

const title = "Pytania o ceny, standard i zakup domu w Pogroszewie";
const description = "Sprawdź dostępność i ceny lokali NovaDuo, porównaj powierzchnie i poznaj wyposażenie, terminy budowy oraz dokumenty potrzebne do zakupu.";
const url = origin + "/faq";
export const metadata = withSocialMetadata({
  title, description, alternates: { canonical: url },
  openGraph: {
    title: title + " | NovaDuo", description, url, type: "website", siteName: "NovaDuo", locale: "pl_PL",
    images: [{ url: exteriors.courtyard.src, alt: exteriors.courtyard.alt }],
  },
});

export default async function QuestionsPage() {
  const groups = buyerQuestions(await getOffer());
  const faq = {
    "@type": "FAQPage", "@id": url + "#faq", name: title, url,
    isPartOf: { "@id": websiteId },
    mainEntity: groups.flatMap(group => group.questions.map(([name, text]) => ({
      "@type": "Question", name, acceptedAnswer: { "@type": "Answer", text },
    }))),
  };
  return (
    <main className="min-h-screen bg-[#f6f3ec] text-[#1f3d2b]">
      <SiteHeader />
      <SchemaGraph nodes={[breadcrumbs(["Pytania i odpowiedzi", "/faq"]), faq]} />
      <div className="mx-auto max-w-7xl px-5 py-10 md:px-8 md:py-16">
        <p className="text-sm font-medium">NovaDuo · Pogroszew</p>
        <h1 className="mt-4 max-w-3xl text-4xl font-semibold leading-tight tracking-tight md:text-6xl">Pytania i odpowiedzi</h1>
        <p className="mt-4 max-w-2xl text-lg leading-8 text-black/65">Wybierz temat, aby sprawdzić szczegóły oferty, wyposażenia i zakupu domu przy ul. Nowowiejskiej 58.</p>
        <div className="mt-9 grid items-start gap-8 lg:grid-cols-[17rem_1fr]">
          <nav aria-label="Tematy pytań" className="flex flex-wrap gap-2 lg:sticky lg:top-40 lg:flex-col lg:rounded-3xl lg:bg-[#e4e6d7] lg:p-5">
            {groups.map(group => <a href={"#" + group.id} key={group.id} className="rounded-2xl bg-white px-3 py-2.5 text-sm font-medium hover:underline lg:bg-transparent lg:hover:bg-white">{group.title}</a>)}
          </nav>
          <div className="space-y-12">
            {groups.map(({ id, title, questions, href, label }) => (
              <section key={id} id={id} className="scroll-mt-20 lg:scroll-mt-40">
                <h2 className="text-2xl font-semibold tracking-tight md:text-3xl">{title}</h2>
                <div className="my-4 divide-y divide-black/10 rounded-3xl bg-white px-5 shadow-sm md:px-7">
                  {questions.map(([question, answer]) => (
                    <details key={question} open={id === "ceny" || question === heightQuestion} className="group py-5">
                      <summary className="flex cursor-pointer list-none items-center justify-between gap-5 font-semibold">
                        {question}<span aria-hidden="true" className="text-2xl font-normal leading-none group-open:rotate-45">+</span>
                      </summary>
                      <p className="mt-3 max-w-2xl leading-7 text-black/70">{answer}</p>
                    </details>
                  ))}
                </div>
                <a className="inline-block py-1 font-semibold underline underline-offset-4" href={href}>{label}</a>
                {id === "okolica" && (
                  <div className="mt-6">
                    <NeighborhoodMap heading="h3" />
                  </div>
                )}
              </section>
            ))}
            <div className="flex flex-wrap gap-4">
              <a className="rounded-full bg-[#1f3d2b] px-6 py-3 font-medium text-white" href="/dokumenty">Prospekty i karty lokali</a>
              <a className="rounded-full border border-[#1f3d2b]/30 px-6 py-3 font-medium" href="/#kontakt-deweloper">Kontakt z deweloperem</a>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
