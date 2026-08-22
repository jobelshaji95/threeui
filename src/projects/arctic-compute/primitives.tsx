import { Suspense, useEffect, useRef, type CSSProperties, type ReactNode } from "react";

import { startArticleHeadingDecode } from "../../shaders/article-headings/articleHeadingDecode";
import type { Figure, FigureStatus } from "./content";

/**
 * Shared instrument-panel primitives for the Arctic Compute site.
 *
 * The brand system asks for surfaces that read as instrumented rather than
 * decorative: every claim carries a unit, every figure carries a status, and
 * every visual carries a classification stamp. These are the pieces that
 * enforce that on every page.
 */

const DECODE_OPTIONS = {
  duration: 600,
  stagger: 90,
  scrambleLength: 8,
  preserveChance: 0.34,
  tailChance: 0.16,
};

/** Runs the catalog's decode pass over any `[data-article-heading]` inside. */
export function DecodeOnView({ children, className }: { children: ReactNode; className?: string }) {
  const hostRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const host = hostRef.current;
    if (!host) return undefined;
    let stop: (() => void) | undefined;
    const observer = new IntersectionObserver((entries) => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        observer.disconnect();
        stop = startArticleHeadingDecode(host, DECODE_OPTIONS);
      }
    }, { rootMargin: "0px 0px -20% 0px" });
    observer.observe(host);
    return () => {
      observer.disconnect();
      stop?.();
    };
  }, []);

  return <div ref={hostRef} className={className}>{children}</div>;
}

export function Eyebrow({ children }: { children: ReactNode }) {
  return <p className="ac-eyebrow">{children}</p>;
}

export function Stamp({ status }: { status: FigureStatus }) {
  return <span className="ac-stamp" data-status={status}>{status}</span>;
}

export function SectionHead({
  index,
  eyebrow,
  title,
  lede,
  align = "start",
}: {
  index?: string;
  eyebrow: string;
  title: string;
  lede?: string;
  align?: "start" | "center";
}) {
  return (
    <DecodeOnView className="ac-section-head" >
      <div className="ac-section-head-inner" data-align={align}>
        <p className="ac-eyebrow">
          {index ? <span className="ac-eyebrow-index">{index}</span> : null}
          <span data-article-heading>{eyebrow}</span>
        </p>
        <h2 className="ac-h2">{title}</h2>
        {lede ? <p className="ac-lede">{lede}</p> : null}
      </div>
    </DecodeOnView>
  );
}

export function Section({
  id,
  children,
  tone = "paper",
  bleed = false,
}: {
  id?: string;
  children: ReactNode;
  tone?: "paper" | "inset" | "ink";
  bleed?: boolean;
}) {
  return (
    <section id={id} className="ac-section" data-tone={tone} data-bleed={bleed ? "true" : undefined}>
      <div className="ac-grid">{children}</div>
    </section>
  );
}

/**
 * A framed renderer slot. Every visual on the site is rationed and carries a
 * classification stamp plus a coordinate block, per the imagery rules.
 */
export function CanvasFrame({
  children,
  classification,
  caption,
  ratio = "16 / 9",
  fill,
  className,
}: {
  children: ReactNode;
  classification: string;
  caption?: string;
  ratio?: string;
  fill?: string;
  className?: string;
}) {
  return (
    <figure
      className={`ac-frame${className ? ` ${className}` : ""}`}
      style={{ "--ac-frame-ratio": ratio, "--ac-frame-fill": fill ?? "transparent" } as CSSProperties}
    >
      <div className="ac-frame-media">
        <Suspense fallback={<div className="ac-frame-loading" role="status">INITIALISING RENDERER</div>}>
          {children}
        </Suspense>
        <span className="ac-frame-corner" data-corner="tl" aria-hidden="true" />
        <span className="ac-frame-corner" data-corner="tr" aria-hidden="true" />
        <span className="ac-frame-corner" data-corner="bl" aria-hidden="true" />
        <span className="ac-frame-corner" data-corner="br" aria-hidden="true" />
      </div>
      <figcaption className="ac-frame-caption">
        <span className="ac-frame-class">{classification}</span>
        {caption ? <span className="ac-frame-note">{caption}</span> : null}
      </figcaption>
    </figure>
  );
}

export function FigureBlock({ figure, size = "md" }: { figure: Figure; size?: "sm" | "md" | "lg" }) {
  return (
    <div className="ac-figure" data-size={size}>
      <p className="ac-figure-value">
        <span>{figure.value}</span>
        {figure.unit ? <em className="ac-figure-unit">{figure.unit}</em> : null}
      </p>
      <p className="ac-figure-label">{figure.label}</p>
      <p className="ac-figure-source">
        <Stamp status={figure.status} />
        <span>{figure.source}</span>
      </p>
    </div>
  );
}

export function Rule({ label }: { label?: string }) {
  return (
    <div className="ac-rule" role="separator">
      {label ? <span>{label}</span> : null}
    </div>
  );
}

export function Marquee({ items }: { items: readonly string[] }) {
  const doubled = [...items, ...items];
  return (
    <div className="ac-marquee" aria-hidden="true">
      <div className="ac-marquee-track">
        {doubled.map((item, index) => (
          <span key={`${item}-${index}`}>{item}</span>
        ))}
      </div>
    </div>
  );
}

export function DataTable({
  columns,
  children,
  caption,
}: {
  columns: readonly string[];
  children: ReactNode;
  caption?: string;
}) {
  return (
    <div className="ac-table-wrap">
      <table className="ac-table">
        {caption ? <caption>{caption}</caption> : null}
        <thead>
          <tr>{columns.map((column) => <th key={column} scope="col">{column}</th>)}</tr>
        </thead>
        <tbody>{children}</tbody>
      </table>
    </div>
  );
}

export function SheetFooter({ sheet, total }: { sheet: string; total: string }) {
  return (
    <div className="ac-sheet-footer">
      <span>ARCTIC COMPUTE · AC-WEB-0001</span>
      <span>SHEET {sheet}/{total}</span>
      <span>REV A · AUG 2026</span>
    </div>
  );
}

export function Editorial({ children }: { children: ReactNode }) {
  return <p className="ac-editorial">{children}</p>;
}
