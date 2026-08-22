import { StructureFlowCollection } from "../../../shaders/structure-flow/StructureFlowCollection";
import { PredictiveArcCanvas } from "../../../shaders/predictive-arc/PredictiveArcCollection";
import { PageHero } from "../ArcticComputeSite";
import { AC, BEAR_CASE, CONTACT_LANES, MILESTONES, TEAM, type SectionId } from "../content";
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

export function CompanyPage({ onNavigate }: { onNavigate: (section: SectionId) => void }) {
  return (
    <>
      <PageHero
        section="company"
        media={<StructureFlowCollection variant="emerald-horizon" hue={150} speed={0.6} glow={0.9} />}
      />

      {/* ----------------------------------------------------------- Team */}
      <Section id="team">
        <SectionHead
          index="01"
          eyebrow="Accountability"
          title="Four seats. Deploy, sell, operate, qualify."
          lede="Each seat owns one part of running the loop at scale. Nothing in the plan requires a capability the team has not exercised — only a scale it has not yet run."
        />
        <div>
          {TEAM.map((person) => (
            <article className="ac-person" key={person.name}>
              <div>
                <h3 className="ac-person-name">{person.name}</h3>
                <p className="ac-person-role">{person.role}</p>
                <span className="ac-person-mandate">{person.mandate}</span>
              </div>
              <p className="ac-body">{person.body}</p>
            </article>
          ))}
        </div>
        <p className="ac-figure-source" style={{ marginTop: 24 }}>
          <Stamp status="OPERATING" />
          <span>Structure advised by a Big Four firm · placement partner engaged · founding engineering in seat</span>
        </p>
      </Section>

      {/* ----------------------------------------------------- Milestones */}
      <Section id="milestones" tone="inset">
        <div className="ac-split" data-ratio="wide-left">
          <div>
            <SectionHead
              index="02"
              eyebrow="What happens next"
              title="Dated, with an owner against each line."
              lede="Dates are commitments unless the status stamp says target. We publish them because a plan nobody can check is not a plan."
            />
            <DataTable columns={["Milestone", "Date", "Owner", "Status"]}>
              {MILESTONES.map((row) => (
                <tr key={row.milestone}>
                  <th scope="row">{row.milestone}</th>
                  <td className="ac-num">{row.date}</td>
                  <td className="ac-num">{row.owner}</td>
                  <td><Stamp status={row.status} /></td>
                </tr>
              ))}
            </DataTable>
          </div>
          <CanvasFrame
            classification="D-05 · DIAGRAMMATIC"
            caption="Milestone nodes · illustrative"
            ratio="3 / 4"
            fill="#05070a"
          >
            <PredictiveArcCanvas variant="predictive" />
          </CanvasFrame>
        </div>
      </Section>

      {/* ------------------------------------------------------ Bear case */}
      <Section id="bear" tone="ink">
        <SectionHead
          index="03"
          eyebrow="The bear case"
          title="The three objections we get, answered in the order we get them."
          lede="One of them is conceded. A plan that answers every objection with a rebuttal is not a plan; it is a brochure."
        />
        <DataTable columns={["Objection", "Answer", "Takeaway"]}>
          {BEAR_CASE.map((row) => (
            <tr key={row.objection}>
              <th scope="row">{row.objection}</th>
              <td>{row.answer}</td>
              <td className="ac-num">{row.takeaway}</td>
            </tr>
          ))}
        </DataTable>
        <Editorial>Conceded is a position. It is also the one that gets underwritten.</Editorial>
      </Section>

      {/* -------------------------------------------------------- Contact */}
      <Section id="contact">
        <SectionHead
          index="04"
          eyebrow="Talk to us"
          title="Three lanes, three inboxes, no forms."
          lede="Whichever lane you are in, the first reply comes from someone who can sign."
        />
        <div className="ac-cards">
          {CONTACT_LANES.map((lane) => (
            <article className="ac-contact-card" key={lane.lane}>
              <span className="ac-card-index">{lane.lane}</span>
              <h3 className="ac-h3">{lane.heading}</h3>
              <p style={{ margin: 0, color: "var(--ac-muted)", fontSize: 14, lineHeight: 1.62 }}>{lane.body}</p>
              <a href={`mailto:${lane.action}`}>{lane.action}</a>
            </article>
          ))}
        </div>

        <Rule label="Colophon" />
        <p className="ac-body" style={{ maxWidth: "72ch" }}>
          {AC.name} · {AC.documentId} · {AC.revision} · issued {AC.issued}. Counterparties inside
          naming review are described by category rather than trading name. Forward-looking figures
          carry a <Stamp status="TARGET" /> stamp and are not commitments. Nothing on this site is an
          offer of securities.
        </p>
        <div style={{ marginTop: 28 }}>
          <button type="button" className="ac-btn" onClick={() => onNavigate("overview")}>
            Back to the overview <span className="ac-btn-arrow">→</span>
          </button>
        </div>
        <SheetFooter sheet="06" total="06" />
      </Section>
    </>
  );
}
