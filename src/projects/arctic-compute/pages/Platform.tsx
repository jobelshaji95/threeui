import { LaserCollection } from "../../../shaders/laser/LaserCollection";
import { StructureFlowCollection } from "../../../shaders/structure-flow/StructureFlowCollection";
import { PageHero } from "../ArcticComputeSite";
import {
  AC,
  PERIMETER_STEPS,
  PLATFORM_PRINCIPLES,
  STACK_LAYERS,
  VALUE_SPLIT,
  type SectionId,
} from "../content";
import {
  CanvasFrame,
  DataTable,
  Editorial,
  Rule,
  Section,
  SectionHead,
  SheetFooter,
  Stamp,
} from "../primitives";

export function PlatformPage({ onNavigate }: { onNavigate: (section: SectionId) => void }) {
  return (
    <>
      <PageHero
        section="platform"
        media={<LaserCollection variant="vanishing-array" speed={0.5} opacity={0.75} density={0.7} hue={-40} saturation={0.7} />}
      />

      {/* --------------------------------------------------------- Wedge */}
      <Section id="wedge">
        <div className="ac-split" data-ratio="wide-left">
          <div>
            <SectionHead
              index="01"
              eyebrow="The wedge"
              title="Narrower, and deeper."
              lede="A horizontal GPU cloud sells the metal and stops. We own the path from the developer's keyboard down to a node we bought — and we capture margin at every layer on the way down."
            />
            <p className="ac-body" style={{ maxWidth: "62ch", marginTop: 24 }}>
              That is not a bigger surface area. It is a narrower one, taken further. The layers above
              the metal are the reason the same power draw produces a larger share of the bill next
              year than it does this year — and they are the reason a buyer has one counterparty
              instead of four.
            </p>
            <Editorial>Own demand-to-metal, deeper than a landlord will profitably go.</Editorial>
          </div>
          <CanvasFrame
            classification="D-02 · DIAGRAMMATIC"
            caption="Layered planes · abstraction increases upward"
            ratio="4 / 5"
            fill="#05070a"
          >
            <StructureFlowCollection variant="dot-matrix" opacity={0.7} gridScale={52} radius={0.18} hue={-30} />
          </CanvasFrame>
        </div>
      </Section>

      {/* ---------------------------------------------------------- Stack */}
      <Section id="stack" tone="inset">
        <SectionHead
          index="02"
          eyebrow="The stack"
          title="Five layers. We own four of them."
          lede="The facility is a partner, deliberately: rack space, power, cooling, peering. Everything above it is ours, and everything above it is where the margin lives."
        />
        <DataTable
          columns={["Layer", "Arm", "What it does", "Surface", "Status"]}
          caption="Illustrative, not to scale · abstraction increases upward"
        >
          {STACK_LAYERS.map((layer) => (
            <tr key={layer.name}>
              <th scope="row">{layer.name}</th>
              <td className="ac-num">{layer.arm}</td>
              <td>{layer.body}</td>
              <td className="ac-num">{layer.detail}</td>
              <td className="ac-num">{layer.status}</td>
            </tr>
          ))}
        </DataTable>
      </Section>

      {/* ------------------------------------------------------ Perimeter */}
      <Section id="perimeter" tone="ink">
        <SectionHead
          index="03"
          eyebrow="The loop"
          title="Nothing leaves the perimeter."
          lede="There is no step where your traffic is handed to a third-party endpoint under somebody else's law. Weights come in as an input. Requests stay inside."
        />
        <div className="ac-flow">
          {PERIMETER_STEPS.map((step, index) => (
            <div key={step.label} style={{ display: "contents" }}>
              <div className="ac-flow-node">
                <strong>{step.label}</strong>
                <span>{step.detail}</span>
              </div>
              {index < PERIMETER_STEPS.length - 1 ? <span className="ac-flow-arrow" aria-hidden="true">→</span> : null}
            </div>
          ))}
        </div>
        <p className="ac-flow-seal">
          No bring-your-own-key · attested at every hop · one invoice, one jurisdiction
        </p>

        <Rule label="Fig. 02 · Request path" />

        <div className="ac-console">
          <div className="ac-console-bar">
            <span>{AC.console}</span>
            <span>INFERENCE ROUTER · LIVE REQUEST</span>
          </div>
          <div className="ac-console-body">
            <ConsoleLine label="MODEL" value="open-weights / sovereign" badge="RESOLVED" />
            <ConsoleLine label="ROUTE" value="Iceland · EEA-IS · 14 ms" badge="IN PERIMETER" />
            <ConsoleLine label="POLICY" value="verify_customer_policy()" badge="PASS" />
            <ConsoleLine label="NODE" value="pod-01 / node-04 · b300 ×8" badge="OWNED" />
            <ConsoleLine label="POWER" value="hydro / geothermal · 100%" badge="DISCLOSED" />
            <ConsoleLine label="LATENCY" value="742 ms end to end" badge="ATTESTED" />
          </div>
        </div>
      </Section>

      {/* ----------------------------------------------------- Principles */}
      <Section id="principles">
        <SectionHead
          index="04"
          eyebrow="How it is built"
          title="Four commitments that are easier to make early than to retrofit."
        />
        <div className="ac-cards">
          {PLATFORM_PRINCIPLES.map((principle, index) => (
            <article className="ac-card" key={principle.heading}>
              <span className="ac-card-index">{String(index + 1).padStart(2, "0")}</span>
              <h3 className="ac-h3">{principle.heading}</h3>
              <p>{principle.body}</p>
            </article>
          ))}
        </div>
      </Section>

      {/* --------------------------------------------------------- Margin */}
      <Section id="margin" tone="inset">
        <div className="ac-split">
          <div>
            <SectionHead
              index="05"
              eyebrow="Why the stack matters"
              title="Roughly €83 of every €100 stays at the platform layer."
              lede="Selling raw capacity means selling the colocation fee with a markup. Selling inference on owned metal, with open weights as an input, moves the largest share of a token bill to the party running the fleet."
            />
            <p className="ac-figure-source" style={{ marginTop: 20 }}>
              <Stamp status="MODELLED" />
              <span>{VALUE_SPLIT.source}</span>
            </p>
            <div style={{ marginTop: 28 }}>
              <button type="button" className="ac-btn" onClick={() => onNavigate("glacier")}>
                See the control plane <span className="ac-btn-arrow">→</span>
              </button>
            </div>
          </div>
          <CanvasFrame
            classification="A-05 · ABSTRACT"
            caption="Orbital scheduling field · illustrative"
            ratio="1 / 1"
            fill="#05070a"
          >
            <StructureFlowCollection variant="orbital-sphere" />
          </CanvasFrame>
        </div>
        <SheetFooter sheet="02" total="06" />
      </Section>
    </>
  );
}

function ConsoleLine({ label, value, badge }: { label: string; value: string; badge: string }) {
  return (
    <div className="ac-console-line">
      <span className="ac-console-key">{label}</span>
      <span className="ac-console-value">{value}</span>
      <span className="ac-console-badge">{badge}</span>
    </div>
  );
}
