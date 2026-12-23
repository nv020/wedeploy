import { useEffect, useRef, useState } from "react";
import { Menu, X } from "lucide-react";
import { useLocation } from "wouter";
import { BrandLogo } from "@/components/BrandLogo";

const navItems = [
  { label: "Voor opdrachtgevers", href: "/opdrachtgevers" },
  { label: "Voor professionals", href: "/vacatures" },
  { label: "Ons netwerk", href: "/professionals" },
  { label: "Expertise & diensten", href: "/expertise-diensten" },
  { label: "Over ons", href: "/over-ons" },
];

export function Header() {
  const [isOpen, setIsOpen] = useState(false);
  const [location] = useLocation();
  const menuRef = useRef<HTMLDivElement>(null);
  const toggleRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!isOpen) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    // Keep focus on the menu trigger when opened by touch. The links remain
    // in normal tab order, avoiding a misleading focus ring on the first item.
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setIsOpen(false);
      if (event.key !== "Tab") return;
      const elements = [toggleRef.current, ...Array.from(menuRef.current?.querySelectorAll<HTMLAnchorElement>("a[href]") ?? [])].filter((element): element is HTMLButtonElement | HTMLAnchorElement => element !== null);
      const first = elements[0];
      const last = elements.at(-1);
      if (event.shiftKey && document.activeElement === first) { event.preventDefault(); last?.focus(); }
      if (!event.shiftKey && document.activeElement === last) { event.preventDefault(); first?.focus(); }
    };
    const onResize = () => { if (window.innerWidth >= 1280) setIsOpen(false); };
    document.addEventListener("keydown", onKeyDown);
    window.addEventListener("resize", onResize);
    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener("keydown", onKeyDown);
      window.removeEventListener("resize", onResize);
      toggleRef.current?.focus();
    };
  }, [isOpen]);

  return (
    <><a href="#main-content" className="skip-link">Naar de inhoud</a><header className="sticky top-0 z-50 w-full bg-primary">
      <div className="container mx-auto px-4 md:px-6 h-[68px] flex items-center justify-between">
        <BrandLogo showSubtitle={false} />

        <nav aria-label="Hoofdnavigatie" className="hidden xl:flex items-center gap-5 text-[13px] font-medium">
          {navItems.map((item) => (
            <a
              key={item.label}
              href={item.href}
              aria-current={location === item.href ? "page" : undefined}
              className="text-white/80 hover:text-white transition-colors duration-150"
            >
              {item.label}
            </a>
          ))}
          <a href="/kennisbank" className="text-white/80 hover:text-white transition-colors duration-150">Kennisbank</a>
        </nav>

        <div className="hidden xl:block">
          <a
            href="/contact"
            className="action-arrow inline-flex items-center rounded-full bg-[#83caff] text-primary px-6 py-2.5 text-[13px] font-bold hover:bg-white transition-colors duration-200"
          >
            Plan een gesprek
          </a>
        </div>

        <button
          ref={toggleRef}
          className="xl:hidden flex items-center gap-2 py-3 pl-3 text-white"
          onClick={() => setIsOpen(!isOpen)}
          aria-label={isOpen ? "Menu sluiten" : "Menu openen"}
          aria-expanded={isOpen}
          aria-controls="mobile-menu"
        >
          <span className="text-xs font-semibold">{isOpen ? "Sluiten" : "Menu"}</span>
          {isOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {isOpen && (
        <div ref={menuRef} id="mobile-menu" className="mobile-menu xl:hidden fixed top-[68px] inset-x-0 bg-background text-primary overflow-y-auto overscroll-contain">
          <div className="mobile-menu-inner flex flex-col px-5 sm:px-8 pt-5 mx-auto max-w-3xl">
          <nav aria-label="Mobiele navigatie"><ul className="mobile-nav-list">
          {navItems.map((item) => (
            <li key={item.href}>
            <a
              href={item.href}
              aria-current={location === item.href ? "page" : undefined}
              className={`mobile-nav-link block py-3 text-[clamp(21px,5.8vw,26px)] leading-tight font-semibold tracking-tight transition-colors ${location === item.href ? "text-accent" : "text-primary hover:text-accent"}`}
              onClick={() => setIsOpen(false)}
            >
              {item.label}
            </a>
            </li>
          ))}
          </ul></nav>
          <div className="mobile-menu-contact mt-8 pb-2">
            <div className="flex items-center gap-4">
              <img src="/nicky-verkooij.webp" alt="Nicky, consultant bij Wedeploy" width="64" height="64" className="w-16 h-16 shrink-0 rounded-full object-cover" style={{ objectPosition: "50% 12%" }} />
              <div>
                <p className="text-[19px] leading-tight font-semibold tracking-tight">Even kennismaken?</p>
                <a href="tel:+31852128668" onClick={() => setIsOpen(false)} className="inline-flex items-center min-h-11 text-sm font-medium text-primary hover:text-accent">Bel 085 212 8668</a>
              </div>
            </div>
            <a href="/contact" onClick={() => setIsOpen(false)} className="action-arrow mobile-contact-button mt-4 inline-flex items-center justify-center rounded-full bg-[#83caff] text-primary px-6 min-h-12 text-sm font-bold hover:bg-white">Neem contact op</a>
          </div>
          <nav aria-label="Snel regelen" className="flex flex-wrap items-center gap-x-6 gap-y-1 mt-6 pb-2">
            <a href="/werken-via-wedeploy" onClick={() => setIsOpen(false)} aria-current={location === "/werken-via-wedeploy" ? "page" : undefined} className="inline-flex items-center min-h-11 text-[13px] font-medium text-muted-foreground hover:text-primary">Werken bij Wedeploy</a>
            <a href="/vacatures?type=kandidaat#inschrijven" onClick={() => setIsOpen(false)} className="inline-flex items-center min-h-11 text-[13px] font-medium text-muted-foreground hover:text-primary">Laat je cv achter</a>
            <a href="/kennisbank" onClick={() => setIsOpen(false)} className="inline-flex items-center min-h-11 text-[13px] font-medium text-muted-foreground hover:text-primary">Kennisbank</a>
            <a href="/veelgestelde-vragen" onClick={() => setIsOpen(false)} aria-current={location === "/veelgestelde-vragen" ? "page" : undefined} className={`inline-flex items-center min-h-11 text-[13px] font-medium hover:text-primary ${location === "/veelgestelde-vragen" ? "text-accent" : "text-muted-foreground"}`}>Veelgestelde vragen</a>
          </nav>
          </div>
        </div>
      )}
    </header></>
  );
}
