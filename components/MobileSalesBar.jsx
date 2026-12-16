import { House, Mail, Phone } from "lucide-react";

const actions = [
  { label: "Zadzwoń", href: "tel:+48600397399", icon: Phone },
  { label: "Napisz", href: "mailto:kontakt@jpjconcept.pl", icon: Mail },
  { label: "Lokale i ceny", href: "/lokale#lista-lokali", icon: House },
];

export default function MobileSalesBar() {
  return (
    <nav aria-label="Kontakt i oferta NovaDuo" className="mobile-sales-bar">
      <div className="mx-auto grid max-w-3xl grid-cols-[1fr_1fr_1.25fr] gap-1.5 sm:gap-3">
        {actions.map(({ label, href, icon: Icon }) => (
          <a
            key={href}
            href={href}
            data-location="mobile_bottom_bar"
            className="flex min-h-14 flex-col items-center justify-center gap-1 rounded-xl bg-[#1f3d2b] px-1 text-center text-[13px] font-semibold leading-tight text-white last:bg-[#e7c46a] last:text-[#192f22] active:brightness-90 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1f3d2b] sm:flex-row sm:gap-2 sm:text-base"
          >
            <Icon aria-hidden="true" className="h-5 w-5 shrink-0" />
            {label}
          </a>
        ))}
      </div>
    </nav>
  );
}
