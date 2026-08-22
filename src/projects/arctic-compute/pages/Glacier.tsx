import { Fragment } from "react";

import { LiquidFormBackground } from "../../../shaders/liquid-form/LiquidFormBackground";
import { SemanticBloom } from "../../../shaders/semantic-bloom/SemanticBloom";
import { PortalFieldCollection } from "../../../shaders/portal-field/PortalFieldCollection";
import { PageHero } from "../ArcticComputeSite";
import { AC, GLACIER_PILLARS, GLACIER_ROADMAP, GLACIER_SNIPPET, type SectionId } from "../content";
import {
  CanvasFrame,
  DataTable,
  Editorial,
  Rule,
  Section,
  SectionHead,
  SheetFooter,
} from "../primitives";

export function GlacierPage({ onNavigate }: { onNavigate: (section: SectionId) => void }) {
  return (
    <>
      <PageHero
        section="glacier"
        media={<LiquidFormBackground speed={0.45} morph={0.8} metal={1.2} tintHue={205} tintAmount={0.55} />}
      />

      {/* ------------------------------------------------------ Why open */}
      <Section id="why">
        <div className="ac-split" data-ratio="wide-left">
          <div>
            <SectionHead
              index="01"
              eyebrow="Why it is open"
              title="A buyer choosing us for control should not have to take the control plane on faith."
              lede="Glacier is the layer that decides which node runs your work, which tenant can see it, and what the invoice says afterwards. If that layer is closed, every sovereignty claim above it is a promise rather than a property."
            />
            <p className="ac-body" style={{ maxWidth: "62ch", marginTop: 24 }}>
              So it is published, and we run our own capacity on the published version. The
              open-source front door is also how developers arrive before a salesperson calls —
              which is the cheapest demand channel this business has.
            </p>
            <Editorial>The metal is the business. The control plane is how you audit it.</Editorial>
          </div>
          <CanvasFrame
            classification="A-07 · ABSTRACT"
            caption="Scheduler word field · specimen"
            ratio="4 / 5"
            fill="#05070a"
          >
            <SemanticBloom text="Glacier" mode="dark" size={0.95} opacity={0.95} />
          </CanvasFrame>
        </div>
      </Section>

      {/* -------------------------------------------------------- Pillars */}
      <Section id="pillars" tone="inset">
        <SectionHead
          index="02"
          eyebrow="What it does"
          title="Kubernetes for bare-metal accelerators, with jurisdiction as a first-class constraint."
        />
        <div className="ac-cards">
          {GLACIER_PILLARS.map((pillar, index) => (
            <article className="ac-card" key={pillar.heading}>
              <span className="ac-card-index">{String(index + 1).padStart(2, "0")}</span>
              <h3 className="ac-h3">{pillar.heading}</h3>
              <p>{pillar.body}</p>
            </article>
          ))}
        </div>
      </Section>

      {/* --------------------------------------------------------- Manifest */}
      <Section id="manifest" tone="ink">
        <div className="ac-split">
          <div>
            <SectionHead
              index="03"
              eyebrow="The interface"
              title="A reservation says where it may not go."
              lede="The perimeter is not a deployment note or a support ticket. It is a field on the object the scheduler reads, and the scheduler refuses to place work outside it."
            />
            <p className="ac-body" style={{ maxWidth: "56ch", marginTop: 20, color: "rgba(244,246,248,0.62)" }}>
              The same object carries the assurance level asserted on every request and the power mix
              stamped onto every billing event — so the compliance record is a by-product of running
              the workload, not a quarterly reporting exercise.
            </p>
          </div>
          <div className="ac-code">
            <pre><code>{renderYaml(GLACIER_SNIPPET)}</code></pre>
          </div>
        </div>

        <Rule label="Fig. 05 · Roadmap" />

        <DataTable columns={["Phase", "Work", "Detail"]}>
          {GLACIER_ROADMAP.map((entry) => (
            <tr key={entry.phase}>
              <th scope="row" className="ac-num">{entry.phase}</th>
              <td>{entry.item}</td>
              <td>{entry.body}</td>
            </tr>
          ))}
        </DataTable>
      </Section>

      {/* ------------------------------------------------------------ CTA */}
      <Section id="gravity">
        <div className="ac-split" data-ratio="wide-right">
          <div>
            <SectionHead
              index="04"
              eyebrow="Gravity"
              title="Open front door, contracted back end."
              lede="Compute fellowships put free sovereign capacity in the hands of research and robotics teams. Fellows become design partners; design partners become reserved capacity. That is the whole funnel, and it starts with code somebody can read."
            />
            <div style={{ display: "flex", gap: 12, flexWrap: "wrap", marginTop: 28 }}>
              <a className="ac-btn" href={`mailto:${AC.contact}?subject=Glacier`}>
                Ask for early access <span className="ac-btn-arrow">→</span>
              </a>
              <button type="button" className="ac-btn" data-variant="ghost" onClick={() => onNavigate("company")}>
                Who builds it
              </button>
            </div>
          </div>
          <CanvasFrame
            classification="D-04 · DIAGRAMMATIC"
            caption="Node graph · scheduling topology"
            ratio="16 / 10"
            fill="#05070a"
          >
            <PortalFieldCollection variant="stream-convergence" speed={0.6} opacity={0.85} />
          </CanvasFrame>
        </div>
        <SheetFooter sheet="05" total="06" />
      </Section>
    </>
  );
}

/** Minimal YAML colouriser — keys, values, and trailing comments. */
function renderYaml(source: string) {
  return source.split("\n").map((line, index) => {
    const commentAt = line.indexOf("#");
    const code = commentAt === -1 ? line : line.slice(0, commentAt);
    const comment = commentAt === -1 ? "" : line.slice(commentAt);
    const match = code.match(/^(\s*-?\s*)([\w.\-/]+)(:)(.*)$/);

    return (
      <Fragment key={index}>
        {match ? (
          <>
            {match[1]}
            <span className="ac-code-key">{match[2]}</span>
            {match[3]}
            <span className="ac-code-value">{match[4]}</span>
          </>
        ) : code}
        {comment ? <span className="ac-code-comment">{comment}</span> : null}
        {"\n"}
      </Fragment>
    );
  });
}
