"use client";

import React, { useId, useRef, useState } from "react";
import { ArrowRight, Menu, X } from "lucide-react";
import { usePathname } from "next/navigation";

const menuItems = [
  { label: "Inwestycja", href: "/inwestycja" },
  { label: "Lokale", href: "/lokale" },
  { label: "Standard", href: "/standard" },
  { label: "Lokalizacja", href: "/lokalizacja" },
  { label: "Galeria", href: "/galeria" },
  { label: "Finansowanie", href: "/finansowanie" },
  { label: "Dokumenty", href: "/dokumenty" },
  { label: "Ceny i historia cen", href: "/historia-cen" },
];

export default function SiteHeader() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);
  const mobileMenuId = useId();
  const menuButtonRef = useRef(null);

  const contactHref =
    pathname === "/"
      ? "#kontakt-deweloper"
      : "/#kontakt-deweloper";

  const trackEvent = (name, params = {}) => {
    if (
      typeof window !== "undefined" &&
      typeof window.gtag === "function"
    ) {
      window.gtag("event", name, params);
    }
  };

  const handleNavigation = (label, href, location) => {
    trackEvent("click_navigation", {
      navigation_item: label,
      destination: href,
      location,
    });
  };

  const handleContact = (location) => {
    trackEvent("click_developer_contact", {
      location,
    });
    setMobileOpen(false);
  };

  const isActive = (href) => pathname === href;

  return (
    <header
      className="site-header sticky top-0 z-50 border-b border-black/10 bg-[#f6f3ec]/95 backdrop-blur-xl"
      onKeyDown={(event) => {
        if (event.key !== "Escape" || !mobileOpen || !menuButtonRef.current?.offsetWidth) return;
        event.preventDefault();
        setMobileOpen(false);
        menuButtonRef.current.focus();
      }}
    >

      <div className="mx-auto max-w-7xl px-4 md:px-6">

        {/* GÓRNY PASEK Z LOGO */}

        <div className="flex items-center justify-between gap-3 py-1.5 md:gap-6 md:py-4">

          <a
            href="/"
            aria-label="NovaDuo – strona główna"
            onClick={() =>
              handleNavigation(
                "Logo NovaDuo",
                "/",
                "header_logo"
              )
            }
            className="shrink-0"
          >
            <img
              src="/images/logo-novaduo-96.webp"
              srcSet="/images/logo-novaduo-40.webp 40w, /images/logo-novaduo-80.webp 80w, /images/logo-novaduo-96.webp 96w, /images/logo-novaduo-120.webp 120w, /images/logo-novaduo-192.webp 192w, /images/logo-novaduo-288.webp 288w"
              sizes="(min-width: 768px) 96px, 40px"
              width={96}
              height={96}
              alt="NovaDuo"
              className="h-10 w-auto md:h-24"
            />
          </a>

          {/* KONTAKT – WERSJA KOMPUTEROWA */}

          <a
            href={contactHref}
            onClick={() =>
              handleContact("header_desktop")
            }
            className="hidden shrink-0 items-center justify-center rounded-full bg-[#1f3d2b] px-6 py-3 text-sm font-medium text-white transition hover:bg-[#152b1e] md:inline-flex"
          >
            Kontakt
            <ArrowRight className="ml-2 h-4 w-4" />
          </a>

          {/* PRZYCISK MENU – TELEFON */}

          <button
            ref={menuButtonRef}
            type="button"
            aria-label={
              mobileOpen
                ? "Zamknij menu"
                : "Otwórz menu"
            }
            aria-expanded={mobileOpen}
            aria-controls={mobileOpen ? mobileMenuId : undefined}
            onClick={() => {
              const nextState = !mobileOpen;
              setMobileOpen(nextState);

              if (nextState) {
                trackEvent("open_mobile_menu", {
                  location: "header",
                });
              }
            }}
            className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-black/10 bg-white/70 text-[#1f3d2b] md:hidden"
          >
            {mobileOpen ? (
              <X aria-hidden="true" className="h-5 w-5" />
            ) : (
              <Menu aria-hidden="true" className="h-5 w-5" />
            )}
          </button>

        </div>

        {/* MENU KOMPUTEROWE – BEZ ZMIAN */}

        <nav className="hidden items-center justify-center gap-7 border-t border-black/8 py-4 text-sm text-black/65 md:flex">

          {menuItems.map((item) => (
            <a
              key={item.href}
              href={item.href}
              aria-current={isActive(item.href) ? "page" : undefined}
              onClick={() =>
                handleNavigation(
                  item.label,
                  item.href,
                  "header_desktop"
                )
              }
              className={`transition hover:text-[#1f3d2b] ${
                isActive(item.href)
                  ? "font-semibold text-[#1f3d2b]"
                  : ""
              }`}
            >
              {item.label}
            </a>
          ))}

        </nav>

      </div>

      {/* ROZWIJANE MENU MOBILNE */}

      {mobileOpen && (
        <div id={mobileMenuId} className="max-h-[calc(100dvh-57px)] overflow-y-auto overscroll-contain border-t border-black/10 bg-[#f6f3ec] md:hidden">

          <nav className="mx-auto flex max-w-7xl flex-col px-5 py-3">

            {menuItems.map((item) => (
              <a
                key={item.href}
                href={item.href}
                aria-current={isActive(item.href) ? "page" : undefined}
                onClick={() => {
                  handleNavigation(
                    item.label,
                    item.href,
                    "header_mobile"
                  );

                  setMobileOpen(false);
                }}
                className={`border-b border-black/8 py-3 text-base transition hover:text-[#1f3d2b] ${
                  isActive(item.href)
                    ? "font-semibold text-[#1f3d2b]"
                    : "text-black/70"
                }`}
              >
                {item.label}
              </a>
            ))}

            <a
              href={contactHref}
              onClick={() =>
                handleContact("header_mobile")
              }
              className="mt-4 mb-2 inline-flex h-12 items-center justify-center rounded-full bg-[#1f3d2b] px-6 font-medium text-white transition hover:bg-[#152b1e]"
            >
              Kontakt
              <ArrowRight className="ml-2 h-4 w-4" />
            </a>

          </nav>

        </div>
      )}

    </header>
  );
}
