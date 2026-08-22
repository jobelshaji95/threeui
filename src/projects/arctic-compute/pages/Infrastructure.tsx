import { LaserCollection } from "../../../shaders/laser/LaserCollection";
import { HypnoticLoops } from "../../../shaders/hypnotic-loops/HypnoticLoops";
import { WarpFieldBackground } from "../../../shaders/warp-field/WarpFieldBackground";
import { PageHero } from "../ArcticComputeSite";
import {
  COMMERCIAL_MODES,
  FLEET_SPEC,
  POWER_NOTES,
  RAMP,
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

export function InfrastructurePage({ onNavigate }: { onNavigate: (section: SectionId) => void }) {
  return (
    <>
      <PageHero
        section="infrastructure"
        media={<LaserCollection variant="atmospheric-blade" speed={0.55} opacity={0.8} density={0.8} hue={-30} saturation={0.75} />}
      />

      {/* ---------------------------------------------------------- Fleet */}
      <Section id="fleet">
        <div className="ac-split" data-ratio="wide-left">
          <div>
            <SectionHead
              index="01"
              eyebrow="The fleet"
              title="Owned outright, at proof scale, with no hardware debt underneath it."
              lede="Small on purpose. The point of the first deployment was not capacity — it was to prove that a two-person team could close the loop from purchase order to billed hour."
            />
            <DataTable columns={["Specification", "Value", "Note"]}>
              {FLEET_SPEC.map((row) => (
                <tr key={row.name}>
                  <th scope="row">{row.name}</th>
                  <td className="ac-num">{row.value}</td>
                  <td>{row.note}</td>
                </tr>
              ))}
            </DataTable>
          </div>
          <CanvasFrame
            classification="P-01 · INSTRUMENT"
            caption="Power draw · illustrative dial"
            ratio="1 / 1"
            fill="#05070a"
          >
            <HypnoticLoops variant="rays" background="#05070a" />
          </CanvasFrame>
        </div>
      </Section>

      {/* ---------------------------------------------------------- Power */}
      <Section id="power" tone="inset">
        <SectionHead
          index="02"
          eyebrow="Power"
          title="Power is the constraint. Not silicon."
          lede="Every competitor can buy the same accelerators eventually. None of them can retroactively buy a decade of renewable industrial power at a fixed price."
        />
        <div className="ac-cards">
          {POWER_NOTES.map((note, index) => (
            <article className="ac-card" key={note.heading}>
              <span className="ac-card-index">{String(index + 1).padStart(2, "0")}</span>
              <h3 className="ac-h3">{note.heading}</h3>
              <p>{note.body}</p>
            </article>
          ))}
        </div>
        <Rule label="Fig. 03 · Cost floor" />
        <Editorial>
          Silicon prices converge. Power contracts do not.
        </Editorial>
      </Section>

      {/* ----------------------------------------------------------- Ramp */}
      <Section id="ramp" tone="ink">
        <SectionHead
          index="03"
          eyebrow="The ramp"
          title="Gated, not guessed."
          lede="Each stage is a contracting problem with a named dependency: facility power allocation, the grid connection queue, and the capital structure behind the hardware. Everything past proof scale is a target until it is signed."
        />
        <DataTable
          columns={["Stage", "Power", "Accelerators", "Status"]}
          caption="Grid headroom is finite and contested; utility-scale allocations run quarters to years"
        >
          {RAMP.map((row) => (
            <tr key={row.stage}>
              <th scope="row">{row.stage}</th>
              <td className="ac-num">{row.power}</td>
              <td className="ac-num">{row.accelerators}</td>
              <td><Stamp status={row.status} /></td>
            </tr>
          ))}
        </DataTable>
        <div style={{ marginTop: 48 }}>
          <CanvasFrame
            classification="A-06 · ABSTRACT"
            caption="Scale-up field · illustrative, not to scale"
            ratio="21 / 9"
            fill="#05070a"
          >
            <WarpFieldBackground speed={9} streakOpacity={0.45} tileOpacity={0.6} hue={190} saturation={0.4} brightness={0.9} />
          </CanvasFrame>
        </div>
      </Section>

      {/* ------------------------------------------------------ Commercial */}
      <Section id="commercial">
        <SectionHead
          index="04"
          eyebrow="How capacity is sold"
          title="Start broad. Contract what works."
          lede="Marketplace demand proves utilisation quickly. Broker-managed blocks smooth the curve. Direct contracts are what a lender underwrites — and take-or-pay terms are what make the next hardware tranche financeable."
        />
        <div className="ac-steps">
          {COMMERCIAL_MODES.map((mode) => (
            <div className="ac-step" key={mode.tier}>
              <span className="ac-step-index">{mode.tier}</span>
              <span className="ac-step-verb">{mode.name}</span>
              <p>{mode.body}</p>
              <span className="ac-step-meta">{mode.horizon}</span>
            </div>
          ))}
        </div>
        <p className="ac-figure-source" style={{ marginTop: 28 }}>
          <Stamp status="OPERATING" />
          <span>Utilisation proof → contract history → take-or-pay offtake → asset-backed debt</span>
        </p>
        <div style={{ marginTop: 32 }}>
          <button type="button" className="ac-btn" onClick={() => onNavigate("sovereignty")}>
            How capacity qualifies <span className="ac-btn-arrow">→</span>
          </button>
        </div>
        <SheetFooter sheet="03" total="06" />
      </Section>
    </>
  );
}
