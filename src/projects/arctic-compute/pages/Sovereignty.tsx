import { LaserCollection } from "../../../shaders/laser/LaserCollection";
import { DisclosureMark } from "../DisclosureMark";
import { HypnoticLoops } from "../../../shaders/hypnotic-loops/HypnoticLoops";
import { PageHero } from "../ArcticComputeSite";
import {
  ASSURANCE_LEVELS,
  COMPETITIVE_COLUMNS,
  COMPETITIVE_ROWS,
  ENTITY_CHAIN,
  JURISDICTIONS,
  SOVEREIGN_CLAIMS,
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
} from "../primitives";

const MARKS: Record<string, string> = { full: "●", partial: "◐", none: "—" };

export function SovereigntyPage({ onNavigate }: { onNavigate: (section: SectionId) => void }) {
  return (
    <>
      <PageHero
        section="sovereignty"
        media={<LaserCollection variant="halftone-relay" speed={0.5} opacity={0.75} density={0.8} hue={-30} saturation={0.7} />}
      />

      {/* ---------------------------------------------------- Entity chain */}
      <Section id="chain">
        <div className="ac-split" data-ratio="wide-left">
          <div>
            <SectionHead
              index="01"
              eyebrow="The chain"
              title="Who signs, who owns, and which court hears it."
              lede="Sovereign procurement does not ask where a server rack is. It asks which legal person controls it, and under whose law that person can be compelled. Those are answered by the entity chain, not by a region code in a console."
            />
            <div className="ac-steps">
              {ENTITY_CHAIN.map((entity) => (
                <div className="ac-step" key={entity.tier} style={{ gridTemplateColumns: "minmax(0, 120px) minmax(0, 200px) minmax(0, 1fr)" }}>
                  <span className="ac-step-index">{entity.tier}</span>
                  <span className="ac-step-verb" style={{ fontSize: 20 }}>{entity.name}</span>
                  <p>{entity.body}</p>
                </div>
              ))}
            </div>
          </div>
          <CanvasFrame
            classification="D-03 · DIAGRAMMATIC"
            caption="Nested control · entity within entity"
            ratio="1 / 1"
            fill="#05070a"
          >
            <HypnoticLoops variant="lines" background="#05070a" />
          </CanvasFrame>
        </div>
        <Rule label="Fig. 04 · Jurisdictional note" />
        <p className="ac-body" style={{ maxWidth: "76ch" }}>
          Iceland is EEA and EFTA, not EU. EEA membership carries data adequacy and single-market
          access; sovereign frameworks reference European jurisdictional control, and a Netherlands
          B.V. TopCo places the contracting entity inside the Union. We state this plainly because a
          buyer's counsel will find it on the second page of diligence either way.
        </p>
      </Section>

      {/* ------------------------------------------------ Assurance levels */}
      <Section id="assurance" tone="inset">
        <SectionHead
          index="02"
          eyebrow="CADA assurance levels"
          title="Four tiers. We are built for the top of the ladder, not the bottom rung."
          lede="The EU Cloud and AI Development Act, adopted 3 June 2026, graduates sovereignty requirements into assurance levels and makes Union added value a non-price criterion in public procurement. Below is our posture against each tier."
        />
        <DataTable
          columns={["Level", "Requirement", "Our posture"]}
          caption="Assurance-level summary · CADA, adopted 03 June 2026 · not legal advice"
        >
          {ASSURANCE_LEVELS.map((level) => (
            <tr key={level.level}>
              <th scope="row" className="ac-num">Level {level.level}</th>
              <td>{level.requirement}</td>
              <td>{level.posture}</td>
            </tr>
          ))}
        </DataTable>
      </Section>

      {/* --------------------------------------------------------- Claims */}
      <Section id="claims">
        <div className="ac-split">
          <div>
            <SectionHead
              index="03"
              eyebrow="What a buyer gets in writing"
              title="Every megawatt-hour carries its provenance."
              lede="A certificate of compute states the jurisdiction, the facility, the power mix, and the hours consumed. It is issued from the same metering path that produces the invoice, so the two cannot disagree."
            />
            <DataTable columns={["Claim", "Position", "Basis"]}>
              {SOVEREIGN_CLAIMS.map((claim) => (
                <tr key={claim.claim}>
                  <th scope="row">{claim.claim}</th>
                  <td className="ac-num">{claim.value}</td>
                  <td>{claim.note}</td>
                </tr>
              ))}
            </DataTable>
          </div>
          <div>
            <DisclosureMark />
            <p className="ac-frame-caption">
              <span className="ac-frame-class">P-02 · DISCLOSURE MARK</span>
              <span className="ac-frame-note">Certificate of compute · specimen</span>
            </p>
          </div>
        </div>
      </Section>

      {/* ---------------------------------------------------- Playing field */}
      <Section id="field" tone="ink">
        <SectionHead
          index="04"
          eyebrow="The playing field"
          title="No peer holds all six edges at once."
          lede="Peers are described by category rather than by name: this is an assessment from public materials, and the categories are what a procurement officer is actually scoring."
        />
        <DataTable
          columns={["Capability", ...COMPETITIVE_COLUMNS.map((column) => column.label)]}
          caption="● offered · ◐ partial · — not offered or not stated · assessment from public materials, Aug 2026"
        >
          {COMPETITIVE_ROWS.map((row) => (
            <tr key={row.capability}>
              <th scope="row">{row.capability}</th>
              <td><span className="ac-mark" data-mark={row.ac}>{MARKS[row.ac]}</span></td>
              <td><span className="ac-mark" data-mark={row.peers.neocloudUk}>{MARKS[row.peers.neocloudUk]}</span></td>
              <td><span className="ac-mark" data-mark={row.peers.neocloudEu}>{MARKS[row.peers.neocloudEu]}</span></td>
              <td><span className="ac-mark" data-mark={row.peers.usRental}>{MARKS[row.peers.usRental]}</span></td>
              <td><span className="ac-mark" data-mark={row.peers.hyperscaler}>{MARKS[row.peers.hyperscaler]}</span></td>
            </tr>
          ))}
        </DataTable>
        <Editorial>
          They prove the layer is worth competing for. We are structured for the part of it they cannot qualify for.
        </Editorial>
      </Section>

      {/* --------------------------------------------------- Portable model */}
      <Section id="portable" tone="inset">
        <SectionHead
          index="05"
          eyebrow="Portability"
          title="The perimeter is a parameter."
          lede="Nothing in the design is specific to one country. An entity inside the border, hardware owned by that entity, power contracted locally, and a control plane that will not schedule across a boundary it was told not to cross — that pattern is reproducible anywhere the rules make it worth reproducing."
        />
        <div className="ac-register">
          {JURISDICTIONS.map((entry) => (
            <div className="ac-register-row" key={entry.code}>
              <span className="ac-register-code">{entry.code}</span>
              <span className="ac-register-region">{entry.region}</span>
              <span className="ac-register-status" data-status={entry.status}>{entry.status}</span>
              <span className="ac-register-note">{entry.note}</span>
            </div>
          ))}
        </div>
        <div style={{ marginTop: 40 }}>
          <button type="button" className="ac-btn" onClick={() => onNavigate("glacier")}>
            The control plane that enforces it <span className="ac-btn-arrow">→</span>
          </button>
        </div>
        <SheetFooter sheet="04" total="06" />
      </Section>
    </>
  );
}
