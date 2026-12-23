import { BrandLogo } from "@/components/BrandLogo";
import { ArrowUpRight, ChevronDown } from "lucide-react";

const companyLinks = [
  { label: "Opdrachtgevers", href: "/opdrachtgevers" },
  { label: "Professionals", href: "/vacatures" },
  { label: "Ons netwerk", href: "/professionals" },
  { label: "Over ons", href: "/over-ons" },
  { label: "Kennisbank", href: "/kennisbank" },
  { label: "Werken bij Wedeploy", href: "/werken-via-wedeploy" },
];

const serviceLinks = [
  { label: "Werving & selectie", href: "/werving-selectie" },
  { label: "Detachering & detavast", href: "/detachering" },
  { label: "Interim & zzp", href: "/interim-zzp" },
  { label: "Expertise & diensten", href: "/expertise-diensten" },
];

const expertiseLinks = [
  { label: "Projectmanagement & PMO", href: "/projectmanagement" },
  { label: "Facility Management", href: "/facility-management" },
  { label: "Vastgoed & huisvesting", href: "/vastgoed" },
  { label: "Technisch beheer", href: "/technisch-beheer" },
  { label: "Functies uitgelegd", href: "/functies" },
  { label: "Zzp-opdrachten", href: "/zzp-opdrachten" },
  { label: "Werving & selectie Amsterdam", href: "/werving-selectie-amsterdam" },
  { label: "Kosten werving & selectie", href: "/kosten-werving-selectie" },
  { label: "Werving projectmanagement", href: "/werving-selectie-projectmanagement" },
  { label: "Werving Facility Management", href: "/werving-selectie-facility-management" },
  { label: "Werving vastgoed", href: "/werving-selectie-vastgoed" },
  { label: "Interim projectmanagement", href: "/interim-projectmanager" },
  { label: "Interim facilitair management", href: "/interim-facilitair-manager" },
];

function FooterLinks({ title, links }: { title: string; links: { label: string; href: string }[] }) {
  return <nav className="brand-footer-nav" aria-label={title}>
    <h2>{title}</h2>
    <ul>{links.map(link => <li key={link.href}><a href={link.href}>{link.label}</a></li>)}</ul>
  </nav>;
}

export function Footer() {
  return <footer className="brand-footer">
    <div className="container mx-auto">
      <div className="brand-footer-grid">
        <div className="brand-footer-about">
          <BrandLogo />
          <p>Wij helpen organisaties aan professionals voor vaste functies en tijdelijke opdrachten. Vanuit ons netwerk en onze ervaring in projectmanagement, facility management en vastgoed.</p>
          <a className="brand-footer-social" href="https://www.linkedin.com/company/wedeploy/" target="_blank" rel="noopener noreferrer" aria-label="Wedeploy op LinkedIn (opent in een nieuw tabblad)">
            LinkedIn <ArrowUpRight size={16} aria-hidden="true" />
          </a>
        </div>
        <FooterLinks title="Wedeploy" links={companyLinks} />
        <FooterLinks title="Diensten" links={serviceLinks} />
        <div className="brand-footer-contact">
          <h2>Contact</h2>
          <address>
            <a href="mailto:info@wedeploy.nl">info@wedeploy.nl</a>
            <a href="tel:+31852128668">085 212 8668</a>
            <p>Krijn Taconiskade 461<br />1087 HW Amsterdam</p>
          </address>
          <a className="brand-footer-cta" href="/contact">Neem contact op <ArrowUpRight size={17} aria-hidden="true" /></a>
        </div>
      </div>
      <details className="brand-footer-expertise">
        <summary>Alle vakgebieden & diensten <ChevronDown size={18} aria-hidden="true" /></summary>
        <nav aria-label="Alle vakgebieden en diensten">
          <ul>{expertiseLinks.map(link => <li key={link.href}><a href={link.href}>{link.label}</a></li>)}</ul>
        </nav>
      </details>
      <div className="brand-footer-bottom">
        <span>© {new Date().getFullYear()} Wedeploy · KvK 42072275</span>
        <nav aria-label="Juridisch en informatie">
          <a href="/privacy">Privacy & cookies</a>
          <a href="/veelgestelde-vragen">Veelgestelde vragen</a>
        </nav>
      </div>
    </div>
  </footer>;
}
