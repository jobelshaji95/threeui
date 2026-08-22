import { lazy, Suspense, useEffect, type ReactNode } from "react";

import { AC, FOOTER_NOTE, SECTIONS, type SectionId } from "./content";
import { DecodeOnView } from "./primitives";
import "../projects.css";

const OverviewPage = lazy(() => import("./pages/Overview").then((module) => ({ default: module.OverviewPage })));
const PlatformPage = lazy(() => import("./pages/Platform").then((module) => ({ default: module.PlatformPage })));
const InfrastructurePage = lazy(() => import("./pages/Infrastructure").then((module) => ({ default: module.InfrastructurePage })));
const SovereigntyPage = lazy(() => import("./pages/Sovereignty").then((module) => ({ default: module.SovereigntyPage })));
const GlacierPage = lazy(() => import("./pages/Glacier").then((module) => ({ default: module.GlacierPage })));
const CompanyPage = lazy(() => import("./pages/Company").then((module) => ({ default: module.CompanyPage })));

export type ArcticComputeSiteProps = {
  section: SectionId;
  onNavigate: (section: SectionId) => void;
};

const PAGES: Record<SectionId, typeof OverviewPage> = {
  overview: OverviewPage,
  platform: PlatformPage,
  infrastructure: InfrastructurePage,
  sovereignty: SovereigntyPage,
  glacier: GlacierPage,
  company: CompanyPage,
};

/** The wordmark: Space Grotesk medium, all caps, with the accent rule under the A. */
export function Wordmark({ onClick, label = "Arctic Compute — overview" }: { onClick?: () => void; label?: string }) {
  return (
    <button type="button" className="ac-wordmark" onClick={onClick} aria-label={label}>
      {AC.wordmark}
    </button>
  );
}

export function ArcticComputeSite({ section, onNavigate }: ArcticComputeSiteProps) {
  const Page = PAGES[section] ?? OverviewPage;

  useEffect(() => {
    document.querySelector<HTMLElement>(".pane-scroll")?.scrollTo({ top: 0 });
  }, [section]);

  return (
    <div className="ac-site" data-section={section}>
      <header className="ac-chrome">
        <div className="ac-chrome-inner">
          <Wordmark onClick={() => onNavigate("overview")} />
          <nav className="ac-nav" aria-label="Arctic Compute">
            {SECTIONS.map((entry) => (
              <button
                key={entry.id}
                type="button"
                aria-current={entry.id === section ? "page" : undefined}
                onClick={() => onNavigate(entry.id)}
              >
                {entry.label}
              </button>
            ))}
          </nav>
          <span className="ac-chrome-meta">{AC.coordinates}</span>
        </div>
      </header>

      <Suspense fallback={<div className="ac-frame-loading" style={{ minHeight: "60vh" }} role="status">LOADING SHEET</div>}>
        <Page onNavigate={onNavigate} />
      </Suspense>

      <SiteFooter onNavigate={onNavigate} />
    </div>
  );
}

function SiteFooter({ onNavigate }: { onNavigate: (section: SectionId) => void }) {
  return (
    <footer className="ac-footer">
      <div className="ac-footer-inner">
        <div className="ac-footer-brand">
          <Wordmark onClick={() => onNavigate("overview")} />
          <p className="ac-footer-note">{AC.tagline}</p>
          <p className="ac-footer-note">{FOOTER_NOTE}</p>
        </div>
        <div>
          <h4>Site</h4>
          <ul>
            {SECTIONS.map((entry) => (
              <li key={entry.id}>
                <button type="button" onClick={() => onNavigate(entry.id)}>{entry.label}</button>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <h4>Contact</h4>
          <ul>
            <li><a href={`mailto:${AC.contact}`}>{AC.contact}</a></li>
            <li><a href="mailto:partners@arctic.compute">partners@arctic.compute</a></li>
            <li><a href="mailto:investors@arctic.compute">investors@arctic.compute</a></li>
          </ul>
        </div>
        <div>
          <h4>Entities</h4>
          <ul>
            <li><span>Netherlands B.V. · TopCo</span></li>
            <li><span>Iceland ehf · InfraCo</span></li>
            <li><span>{AC.coordinates}</span></li>
          </ul>
        </div>
      </div>
      <div className="ac-colophon">
        <span>{AC.documentId} · {AC.revision} · {AC.issued}</span>
        <span>100% renewable · hydro / geothermal</span>
        <span>© 2026 {AC.name}</span>
      </div>
    </footer>
  );
}

/** Shared page hero. Media is a catalog renderer; copy comes from SECTIONS. */
export function PageHero({
  section,
  media,
  children,
  compact = true,
}: {
  section: SectionId;
  media: ReactNode;
  children?: ReactNode;
  compact?: boolean;
}) {
  const entry = SECTIONS.find((item) => item.id === section) ?? SECTIONS[0];
  const index = String(SECTIONS.findIndex((item) => item.id === section) + 1).padStart(2, "0");

  return (
    <section className={`ac-hero${compact ? " ac-page-hero" : ""}`}>
      <div className="ac-hero-media" aria-hidden="true">{media}</div>
      <div className="ac-hero-inner">
        <DecodeOnView>
          <p className="ac-eyebrow ac-hero-eyebrow">
            <span className="ac-eyebrow-index">{index}</span>
            <span data-article-heading>{entry.label.toUpperCase()} · {AC.documentId}</span>
          </p>
          <h1 className="ac-h1" style={{ marginTop: 20 }}>{entry.title}</h1>
        </DecodeOnView>
        <p className="ac-hero-sub">{entry.description}</p>
        {children}
      </div>
    </section>
  );
}
