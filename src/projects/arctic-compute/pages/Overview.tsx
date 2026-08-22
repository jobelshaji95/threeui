import type { CSSProperties } from "react";

import { GlobeCollection } from "../../../shaders/globe/GlobeCollection";
import { PortalFieldCollection } from "../../../shaders/portal-field/PortalFieldCollection";
import { PredictiveArcCanvas } from "../../../shaders/predictive-arc/PredictiveArcCollection";
import { StructureFlowCollection } from "../../../shaders/structure-flow/StructureFlowCollection";
import { RecursiveErosionBackground } from "../../../shaders/neuform-isolated/NeuformIsolatedEffects";
import {
  AC,
  DEMAND_ENGINES,
  GLOBAL_THESIS,
  HERO_FIGURES,
  JURISDICTIONS,
  LOOP,
  PROOF,
  THESIS,
  VALUE_SPLIT,
  type SectionId,
} from "../content";
import {
  CanvasFrame,
  DecodeOnView,
  Editorial,
  FigureBlock,
  Marquee,
  Rule,
  Section,
  SectionHead,
  SheetFooter,
} from "../primitives";

const TICKER = [
  "100% RENEWABLE · HYDRO / GEOTHERMAL",
  "EEA JURISDICTION · GDPR DIRECT",
  "CADA ADOPTED 03 JUN 2026",
  "EUROHPC AI GIGAFACTORIES · CLOSES 12 NOV 2026",
  "OFFTAKE FIRST · SOLD BEFORE DEPLOYED",
  "PUE 1.05–1.20 · VS 1.57 GLOBAL",
  "<15 MS TO THE CONTINENT",
];

export function OverviewPage({ onNavigate }: { onNavigate: (section: SectionId) => void }) {
  return (
    <>
      {/* ---------------------------------------------------------- Hero */}
      <section className="ac-hero">
        <div className="ac-hero-media" aria-hidden="true">
          <GlobeCollection
            variant="energy-orb"
            hue={-45}
            saturation={0.6}
            brightness={0.95}
            glow={1.2}
            scale={1.08}
            speed={0.55}
            starDensity={1.2}
            starSpeed={0.5}
            opacity={0.95}
          />
        </div>
        <div className="ac-hero-inner">
          <DecodeOnView>
            <p className="ac-eyebrow ac-hero-eyebrow">
              <span className="ac-eyebrow-index">01</span>
              <span data-article-heading>SOVEREIGN INFERENCE · {AC.documentId}</span>
            </p>
            <h1 className="ac-h1" style={{ marginTop: 24 }}>
              Compute that answers to your jurisdiction.
            </h1>
          </DecodeOnView>
          <p className="ac-hero-sub">
            {AC.name} owns and operates inference capacity inside a European entity chain, on a grid
            that is renewable by default rather than by certificate. Capacity is contracted before it
            is deployed. The first perimeter is live.
          </p>
          <div className="ac-hero-actions">
            <div className="ac-shader-cta">
              <RecursiveErosionBackground mode="dark" hue={190} saturation={0.35} brightness={0.75} />
              <button type="button" onClick={() => onNavigate("infrastructure")}>
                Reserve capacity
              </button>
            </div>
            <button type="button" className="ac-btn" data-variant="ghost" onClick={() => onNavigate("platform")}>
              Read the thesis <span className="ac-btn-arrow">→</span>
            </button>
          </div>
        </div>
      </section>

      <div className="ac-hero-foot">
        <div className="ac-hero-strip">
          {HERO_FIGURES.map((figure) => <FigureBlock key={figure.label} figure={figure} size="sm" />)}
        </div>
      </div>

      <Marquee items={TICKER} />

      {/* -------------------------------------------------------- Thesis */}
      <Section id="thesis">
        <SectionHead
          index="02"
          eyebrow="The position"
          title="Three things are true at once, and they only rhyme for a few years."
          lede="This is not a bet on a technology curve. It is a bet on the intersection of a supply shortage, a procurement rule, and a change in what a unit of demand costs."
        />
        <div className="ac-cards">
          {THESIS.map((item) => (
            <article className="ac-card" key={item.index}>
              <span className="ac-card-index">{item.index}</span>
              <h3 className="ac-h3">{item.heading}</h3>
              <p>{item.body}</p>
              <span className="ac-card-stamp">{item.stamp}</span>
            </article>
          ))}
        </div>
        <Rule label="Fig. 01 · Position" />
        <Editorial>
          Sovereignty stopped being a preference and became a line in a tender.
        </Editorial>
      </Section>

      {/* ---------------------------------------------------------- Loop */}
      <Section id="loop" tone="inset">
        <div className="ac-split" data-ratio="wide-left">
          <div>
            <SectionHead
              index="03"
              eyebrow="The business, in one breath"
              title="Buy the accelerators. Plug them into a renewable grid. Contract the hours before they exist."
              lede="Four moves. We have run the first three end to end at proof scale, with our own capital, before asking anyone for theirs."
            />
            <div className="ac-steps">
              {LOOP.map((step) => (
                <div className="ac-step" key={step.step}>
                  <span className="ac-step-index">{step.step}</span>
                  <span className="ac-step-verb">{step.verb}</span>
                  <p>{step.body}</p>
                  <span className="ac-step-meta">{step.meta}</span>
                </div>
              ))}
            </div>
          </div>
          <CanvasFrame
            classification="D-01 · DIAGRAMMATIC"
            caption="Control-plane flow · illustrative"
            ratio="3 / 4"
            fill="#05070a"
          >
            <PredictiveArcCanvas variant="ribbon-field" speed={0.7} opacity={0.9} hue={-20} saturation={0.7} />
          </CanvasFrame>
        </div>
      </Section>

      {/* --------------------------------------------------- Value split */}
      <Section id="value">
        <SectionHead
          index="04"
          eyebrow="Where the money settles"
          title="€100 of token spend, and who ends up holding it."
          lede="The incumbent path routes most of a token bill to a model vendor and a hyperscaler. The sovereign path collapses the data-centre share to a facility fee and keeps the platform margin inside the perimeter."
        />
        <div className="ac-split-chart">
          <ValueStack
            title="Business as usual"
            meta="PROPRIETARY MODEL · HYPERSCALER"
            rows={VALUE_SPLIT.incumbent}
            highlightIndex={-1}
          />
          <ValueStack
            title="Sovereign path"
            meta="OPEN WEIGHTS · OWNED METAL"
            rows={VALUE_SPLIT.sovereign}
            highlightIndex={0}
          />
        </div>
        <p className="ac-figure-source" style={{ marginTop: 24 }}>
          <span className="ac-stamp" data-status="MODELLED">MODELLED</span>
          <span>{VALUE_SPLIT.source} · {VALUE_SPLIT.note}</span>
        </p>
      </Section>

      {/* -------------------------------------------------------- Demand */}
      <Section id="demand" tone="ink">
        <SectionHead
          index="05"
          eyebrow="Where the demand comes from"
          title="Three engines. Each one larger than the last."
          lede="None of them require us to win the model race. All of them are inference."
        />
        <div className="ac-cards">
          {DEMAND_ENGINES.map((engine) => (
            <article className="ac-card" key={engine.heading}>
              <div style={{ marginBottom: 4 }}>
                <CanvasFrame
                  classification={`A-0${DEMAND_ENGINES.indexOf(engine) + 1} · ABSTRACT`}
                  ratio="16 / 9"
                  fill="#05070a"
                >
                  <DemandMedia variant={engine.variant} />
                </CanvasFrame>
              </div>
              <span className="ac-card-index">{engine.figure}</span>
              <h3 className="ac-h3">{engine.heading}</h3>
              <p>{engine.body}</p>
            </article>
          ))}
        </div>
      </Section>

      {/* --------------------------------------------------------- Proof */}
      <Section id="proof">
        <div className="ac-split">
          <div>
            <SectionHead
              index="06"
              eyebrow="Proof of motion"
              title="We ran the full loop once, deliberately minimal, before raising."
              lede="A designed experiment rather than a pilot: the smallest deployment that could falsify the plan."
            />
          </div>
          <div className="ac-steps" style={{ marginTop: 8 }}>
            {PROOF.map((item) => (
              <div className="ac-step" key={item.marker} style={{ gridTemplateColumns: "minmax(0, 220px) minmax(0, 1fr)" } as CSSProperties}>
                <span className="ac-step-index">{item.marker}</span>
                <p>{item.body}</p>
              </div>
            ))}
          </div>
        </div>
      </Section>

      {/* ------------------------------------------------- Global posture */}
      <Section id="world" tone="inset">
        <div className="ac-split" data-ratio="wide-right">
          <div>
            <SectionHead
              index="07"
              eyebrow="Not a regional business"
              title={GLOBAL_THESIS.heading}
              lede={GLOBAL_THESIS.body}
            />
            <Editorial>{GLOBAL_THESIS.closing}</Editorial>
          </div>
          <CanvasFrame
            classification="A-04 · CARTOGRAPHIC"
            caption="Jurisdiction register · status at issue"
            ratio="16 / 10"
            fill="#05070a"
          >
            <StructureFlowCollection variant="structure-flow" speed={0.7} opacity={0.5} maskStart={0.02} maskSolid={0.12} />
          </CanvasFrame>
        </div>
        <div className="ac-register" style={{ marginTop: 56 }}>
          {JURISDICTIONS.map((entry) => (
            <div className="ac-register-row" key={entry.code}>
              <span className="ac-register-code">{entry.code}</span>
              <span className="ac-register-region">{entry.region}</span>
              <span className="ac-register-status" data-status={entry.status}>{entry.status}</span>
              <span className="ac-register-note">{entry.note}</span>
            </div>
          ))}
        </div>
      </Section>

      {/* ----------------------------------------------------------- CTA */}
      <Section id="next">
        <SectionHead
          index="08"
          eyebrow="Next"
          title="Tell us the jurisdiction, the assurance level, and the shape of the load."
          lede="Capacity is allocated against contracts, not against a waitlist. The earlier a requirement is in front of us, the earlier it is in the deployment plan."
          align="center"
        />
        <div style={{ display: "flex", gap: 12, justifyContent: "center", flexWrap: "wrap" }}>
          <a className="ac-btn" href={`mailto:${AC.contact}`}>
            Request capacity <span className="ac-btn-arrow">→</span>
          </a>
          <button type="button" className="ac-btn" data-variant="ghost" onClick={() => onNavigate("sovereignty")}>
            How we qualify
          </button>
        </div>
        <SheetFooter sheet="01" total="06" />
      </Section>
    </>
  );
}

function DemandMedia({ variant }: { variant: (typeof DEMAND_ENGINES)[number]["variant"] }) {
  if (variant === "dot-matrix") return <StructureFlowCollection variant="dot-matrix" opacity={0.75} gridScale={44} radius={0.2} hue={-30} />;
  if (variant === "ribbon-field") return <PortalFieldCollection variant="bell-field" speed={0.6} opacity={0.9} />;
  return <PredictiveArcCanvas variant="data-pixel" mode="dark" hue={150} saturation={0.85} />;
}

function ValueStack({
  title,
  meta,
  rows,
  highlightIndex,
}: {
  title: string;
  meta: string;
  rows: readonly { label: string; who: string; amount: number }[];
  highlightIndex: number;
}) {
  const total = rows.reduce((sum, row) => sum + row.amount, 0);
  return (
    <div className="ac-stack">
      <div className="ac-stack-head">
        <strong>{title}</strong>
        <span>{meta}</span>
      </div>
      {rows.map((row, index) => (
        <div className="ac-stack-row" key={row.label} data-highlight={index === highlightIndex ? "true" : undefined}>
          <div
            className="ac-stack-bar"
            style={{
              "--ac-share": `${(row.amount / total) * 100}%`,
              "--ac-bar": index === highlightIndex ? "var(--ac-accent)" : "var(--ac-paper-04)",
            } as CSSProperties}
          >
            <span>{row.label} · <em style={{ fontStyle: "normal", opacity: 0.65 }}>{row.who}</em></span>
          </div>
          <span className="ac-stack-amount">€{row.amount}</span>
        </div>
      ))}
    </div>
  );
}
