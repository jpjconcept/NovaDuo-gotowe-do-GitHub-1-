"use client";

import { useEffect, useState } from "react";
import Script from "next/script";
import { usePathname } from "next/navigation";
import { CONSENT_KEY, trackLink } from "@/lib/analytics";

const GA_ID = "G-124M70T3LJ";

function updateConsent(granted) {
  window.dataLayer ||= [];
  window.gtag ||= function () { window.dataLayer.push(arguments); };
  window.gtag("consent", "update", {
    analytics_storage: granted ? "granted" : "denied",
    ad_storage: "denied", ad_user_data: "denied", ad_personalization: "denied",
  });
  window["ga-disable-" + GA_ID] = !granted;
}

export default function AnalyticsConsent() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [enabled, setEnabled] = useState(false);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    let saved;
    try { saved = localStorage.getItem(CONSENT_KEY); } catch {}
    setOpen(saved !== "granted" && saved !== "denied");
    setEnabled(saved === "granted");
    setReady(true);
  }, []);

  useEffect(() => {
    if (!enabled) return;
    updateConsent(true);
    document.addEventListener("click", trackLink, true);
    return () => document.removeEventListener("click", trackLink, true);
  }, [enabled]);

  function choose(granted) {
    try { localStorage.setItem(CONSENT_KEY, granted ? "granted" : "denied"); }
    catch { granted = false; }
    updateConsent(granted);
    setEnabled(granted);
    setOpen(false);
  }

  if (!ready || pathname === "/admin") return null;
  const production = location.hostname === "www.jpjconcept.pl";
  return (
    <>
      {enabled && production && (
        <>
          <Script id="google-analytics" strategy="afterInteractive">
            {`
              window.dataLayer = window.dataLayer || [];
              window.gtag = window.gtag || function(){window.dataLayer.push(arguments)};
              window.gtag("js", new Date());
              window.gtag("config", "${GA_ID}", {
                allow_google_signals: false,
                allow_ad_personalization_signals: false
              });
            `}
          </Script>
          <Script src={`https://www.googletagmanager.com/gtag/js?id=${GA_ID}`} strategy="afterInteractive" />
        </>
      )}
      <div className={open
        ? `privacy-controls fixed left-3 z-[60] text-[#1f3d2b] ${pathname === "/" ? "bottom-[calc(76px+env(safe-area-inset-bottom))] md:bottom-3" : "bottom-3"}`
        : `bg-[#f6f3ec] px-5 pb-6 text-center text-[#1f3d2b] ${pathname === "/" ? "max-md:pb-24" : ""}`
      }>
        {open ? (
          <section aria-label="Prywatność i analityka" className="max-h-[55dvh] w-[min(22rem,calc(100vw-24px))] overflow-auto rounded-2xl border border-black/10 bg-white p-4 shadow-xl">
            <h2 className="text-sm font-bold">Prywatność i analityka</h2>
            <p className="mt-1 text-[13px] leading-5">Za Twoją zgodą używamy Google Analytics do pomiaru odwiedzin i kliknięć. Możesz zmienić decyzję w każdej chwili.</p>
            <div className="mt-3 flex flex-wrap gap-2 text-sm font-medium">
              <button type="button" onClick={() => choose(true)} className="min-h-11 grow rounded-xl bg-[#1f3d2b] px-3 text-white">Akceptuję</button>
              <button type="button" onClick={() => choose(false)} className="min-h-11 grow rounded-xl border border-[#1f3d2b] px-3">Tylko niezbędne</button>
            </div>
          </section>
        ) : (
          <button type="button" onClick={() => setOpen(true)} aria-label="Ustawienia prywatności" className="min-h-11 px-3 text-sm underline underline-offset-4">Ustawienia prywatności</button>
        )}
      </div>
    </>
  );
}
