export const CONSENT_KEY = "novaduo-analytics-consent";

export function hasConsent() {
  try {
    return window.localStorage.getItem(CONSENT_KEY) === "granted";
  } catch {
    return false;
  }
}

export function trackEvent(name, params = {}) {
  if (!hasConsent() || typeof window.gtag !== "function") return;
  window.gtag("event", name, { page_path: window.location.pathname, ...params });
}

export function trackLink(event) {
  const link = event.target.closest?.("a[href]");
  if (!link) return;
  const url = new URL(link.href, location.href);
  const position = link.dataset.location || (link.closest("footer") ? "footer" : "content");
  if (["tel:", "mailto:"].includes(url.protocol)) {
    const phone = url.protocol === "tel:";
    trackEvent(phone ? "click_phone" : "click_email", {
      contact_method: phone ? "phone" : "email",
      contact_type: link.dataset.contactType || "developer",
      location: position,
    });
    return;
  }
  if (url.origin !== location.origin) return;
  if (url.pathname === "/lokale" || url.pathname === "/lokale/") {
    trackEvent("click_lokale", { destination: "lokale", location: position });
    return;
  }
  const category = link.dataset.documentCategory || (
    url.pathname.endsWith(".csv") ? "dane_csv" :
    url.pathname.startsWith("/karty-lokali/") ? "karta_lokalu" :
    url.pathname.endsWith(".pdf") ? "prospekt" : null
  );
  if (category) {
    trackEvent("open_document", {
      document_name: link.dataset.documentName || url.pathname.split("/").pop(),
      document_type: url.pathname.split(".").pop(),
      document_category: category,
      document_path: url.pathname,
    });
  }
}
