import type { ReactNode } from "react";
import { ActionLink, Section } from "./PageLayout";
import { ScrollSequence } from "./ScrollSequence";

export function DirectoryItem({ title, description, href, label }: {
  title: string; description: string; href: string; label: string;
}) {
  return <article className="directory-item"><h3>{title}</h3><p>{description}</p><a className="directory-action action-arrow" href={href}>{label}<span className="sr-only">: {title}</span></a></article>;
}

type SectionTone = "plain" | "white" | "wash";

/** Shared section compositions: page content varies, layout stays central. */
export function EditorialSection({ eyebrow, title, children, tone = "plain", offset = false, className = "" }: {
  eyebrow: string; title: string; children: ReactNode; tone?: SectionTone; offset?: boolean; className?: string;
}) {
  return <Section tone={tone} className={className}><div className={`editorial-composition${offset ? " editorial-offset" : ""}`}>
    <header><p className="eyebrow">{eyebrow}</p><h2 className="section-title">{title}</h2></header>
    <div className="editorial-body">{children}</div>
  </div></Section>;
}

export function NumberedSection({ eyebrow, title, items, children, layout = "rows", tone = "white" }: {
  eyebrow: string; title: string; items: { id?: string; title: string; body: ReactNode }[];
  children?: ReactNode; layout?: "rows" | "steps"; tone?: SectionTone;
}) {
  const steps = items.map((item, index) => <li id={item.id} key={item.id ?? item.title}>
    <span className="section-index" aria-hidden="true">{String(index + 1).padStart(2, "0")}</span>
    <div><h3>{item.title}</h3><div className="numbered-copy">{item.body}</div></div>
  </li>);
  return <Section tone={tone}><div className={`numbered-composition numbered-${layout}`}>
    <header><p className="eyebrow">{eyebrow}</p><h2 className="section-title">{title}</h2></header>
    <div>{layout === 'steps' ? <ScrollSequence label={title} listClassName="numbered-list">{steps}</ScrollSequence> : <ol className="numbered-list">{steps}</ol>}{children && <div className="numbered-after">{children}</div>}</div>
  </div></Section>;
}

export function StatementSection({ eyebrow, title, children, action, dark = false, className = "" }: {
  eyebrow: string; title: string; children: ReactNode; action?: { label: string; href: string }; dark?: boolean; className?: string;
}) {
  return <Section navy={dark} tone="wash" className={className}><div className={`statement-composition${dark ? " statement-dark" : ""}`}>
    <header><p className="eyebrow">{eyebrow}</p><h2>{title}</h2></header>
    <div className="statement-body">{children}{action && <div className="mt-6"><ActionLink href={action.href} arrow>{action.label}</ActionLink></div>}</div>
  </div></Section>;
}

export function SituationList({ items }: { items: ReadonlyArray<readonly [string, string]> }) {
  return <div className="scenario-list">{items.map(([title, text], index) => <details key={title} open={index === 0}>
    <summary>{title}</summary><div><p>{text}</p></div>
  </details>)}</div>;
}

export function ServiceRoutes({ hiringHref = '/werving-selectie' }: { hiringHref?: string }) {
  return <nav className="service-routes" aria-label="Kies een manier van samenwerken">
    <a href={hiringHref}><strong>Werving & selectie</strong><span>Een vaste collega die bij jou in dienst komt.</span></a>
    <a href="/detachering"><strong>Detachering & detavast</strong><span>Een professional in dienst bij Wedeploy.</span></a>
    <a href="/interim-zzp"><strong>Interim & zzp</strong><span>Ervaring voor een tijdelijke opdracht.</span></a>
  </nav>;
}
