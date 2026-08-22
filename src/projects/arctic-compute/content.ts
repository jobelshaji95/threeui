/**
 * Arctic Compute — site content.
 *
 * Every figure on this site carries a status stamp so the page reads as
 * instrumented rather than aspirational, per the brand system (AC-BG-0001).
 *
 *   SOURCED   — published third-party figure, source named on the stamp
 *   OPERATING — measured on capacity Arctic Compute runs today
 *   MODELLED  — output of the internal operating model
 *   TARGET    — a dated commitment that has not been met yet
 *
 * Counterparties still inside naming review are held here as generic
 * descriptors. Swap the descriptor for the trading name once permission
 * clears; nothing else on the site has to change.
 */

export const AC = {
  name: "Arctic Compute",
  wordmark: "ARCTICCOMPUTE",
  tagline: "Sovereign inference, built from the grid up.",
  documentId: "AC-WEB-0001",
  revision: "REV A",
  issued: "AUG 2026",
  coordinates: "64°08′N · 21°56′W",
  contact: "access@arctic.compute",
  console: "console.arcticcompute.eu",
} as const;

export type FigureStatus = "SOURCED" | "OPERATING" | "MODELLED" | "TARGET";

export type Figure = {
  value: string;
  unit?: string;
  label: string;
  status: FigureStatus;
  source: string;
};

export type SiteSection = {
  id: string;
  label: string;
  title: string;
  description: string;
};

export const SECTIONS: readonly SiteSection[] = [
  {
    id: "overview",
    label: "Overview",
    title: "Compute that answers to your jurisdiction",
    description:
      "Arctic Compute owns and operates sovereign inference capacity. Renewable power sets the cost floor, the entity chain sets the jurisdiction, and capacity is contracted before it is deployed.",
  },
  {
    id: "platform",
    label: "Platform",
    title: "Demand enters at the keyboard. It settles on our metal.",
    description:
      "A harness, a router, a control plane, and the pods underneath them — one perimeter, one bill, no key you have to hand to somebody else.",
  },
  {
    id: "infrastructure",
    label: "Infrastructure",
    title: "Power is the constraint. Not silicon.",
    description:
      "Current-generation accelerators on a renewable grid, inside a colocation envelope that was already built. The fleet, the power, and the ramp — with the arithmetic shown.",
  },
  {
    id: "sovereignty",
    label: "Sovereignty",
    title: "Jurisdiction is the product",
    description:
      "A European entity chain, an EEA facility, and a disclosure record for every megawatt-hour. Written to satisfy procurement rules that now select on qualification before price.",
  },
  {
    id: "glacier",
    label: "Glacier",
    title: "The control plane, in public",
    description:
      "Glacier is the open-source Kubernetes control plane for bare-metal accelerators. We harden it by operating our own capacity on it.",
  },
  {
    id: "company",
    label: "Company",
    title: "Two people ran the loop. The next ones run it at scale.",
    description:
      "Who is accountable for what, what is dated, and how to reach the people who sign.",
  },
] as const;

export type SectionId = (typeof SECTIONS)[number]["id"];

/* ------------------------------------------------------------------ */
/* Overview                                                            */
/* ------------------------------------------------------------------ */

export const HERO_FIGURES: readonly Figure[] = [
  { value: "100", unit: "%", label: "Renewable power", status: "OPERATING", source: "Hydro / geothermal grid mix · colocation contract" },
  { value: "<15", unit: "ms", label: "To the continent", status: "OPERATING", source: "Subsea path · Reykjavík → Amsterdam" },
  { value: "1.05–1.20", label: "Facility PUE", status: "SOURCED", source: "Facility disclosure · vs 1.57 global average" },
  { value: "130", unit: "kW", label: "Live capacity", status: "OPERATING", source: "Accelerator pod · first perimeter" },
];

export const THESIS = [
  {
    index: "01",
    heading: "Supply is the constraint",
    body:
      "Frontier accelerators are sold out worldwide and repricing upward. Current-generation availability on the open marketplaces is scarce enough that capacity sells before it physically exists. Powered, deployed, contracted capacity is the scarce asset — not the order form.",
    stamp: "SUPPLY · AUG 2026",
  },
  {
    index: "02",
    heading: "Sovereignty became procurement",
    body:
      "The EU Cloud and AI Development Act, adopted 3 June 2026, defines four assurance levels and makes Union added value a non-price criterion in public cloud and AI procurement. A regulated buyer class now has to buy compute it can point at on a map.",
    stamp: "CADA · 03 JUN 2026",
  },
  {
    index: "03",
    heading: "Inference is the wave, not training",
    body:
      "Agentic workloads consume compute in proportion to usage, not headcount. Multi-agent systems burn an order of magnitude more tokens than a single chat request. None of this business needs the training market to work.",
    stamp: "DEMAND · 2026 → 2030",
  },
] as const;

export const LOOP = [
  {
    step: "01",
    verb: "Procure",
    body: "Current-generation accelerator nodes through an established hardware channel. Allocation, not capital, is the constraint — and the channel has transacted.",
    meta: "NDA + MSA IN PLACE",
  },
  {
    step: "02",
    verb: "Power",
    body: "Racked inside an existing colocation envelope on a 100% renewable grid. No incremental grid allocation required at proof scale.",
    meta: "EEA FACILITY · LIVE",
  },
  {
    step: "03",
    verb: "Contract",
    body: "Capacity is committed under contract before it is deployed. Revenue is contracted, not spot — which is what makes the next tranche financeable.",
    meta: "OFFTAKE FIRST",
  },
  {
    step: "04",
    verb: "Compound",
    body: "The software layers above the metal — control plane, router, harness — convert the same power draw into a larger share of the bill.",
    meta: "ROADMAP · SERIES A",
  },
] as const;

export const VALUE_SPLIT = {
  note: "Where €100 of token spend settles. Proportions preserved; sovereign figures approximate.",
  source: "Internal stack model · open-weight inference on owned metal",
  incumbent: [
    { label: "Model + platform", who: "Proprietary vendor", amount: 72 },
    { label: "Data centre", who: "Hyperscaler", amount: 26 },
    { label: "Power", who: "Grid", amount: 2 },
  ],
  sovereign: [
    { label: "Integrated platform", who: "Arctic Compute", amount: 83 },
    { label: "Facility only", who: "Colocation partner", amount: 10 },
    { label: "Network & IP transit", who: "Carriers", amount: 4 },
    { label: "Power", who: "Renewable grid", amount: 3 },
  ],
} as const;

export const DEMAND_ENGINES = [
  {
    figure: "10–100×",
    heading: "Reasoning and agents",
    body:
      "An agentic task does not cost what a chat turn costs. Inference scales with the number of steps a system takes, not the number of people signed in. The unit of demand changed; the meter did not.",
    variant: "data-pixel" as const,
  },
  {
    figure: "Pilot → Prod",
    heading: "Enterprise adoption",
    body:
      "Workloads are moving from experiment to production across regulated industries. Every workflow that ships becomes a recurring compute bill, and every regulated workflow becomes a jurisdictional question.",
    variant: "ribbon-field" as const,
  },
  {
    figure: "€30B",
    heading: "Sovereignty by law",
    body:
      "InvestAI commits €10B of public funding against a target of €20B private for AI gigafactories. The EuroHPC AI Gigafactories call closes 12 November 2026. This is a dated, budgeted buyer that must buy European.",
    variant: "dot-matrix" as const,
  },
] as const;

export const PROOF = [
  {
    marker: "SET OUT TO PROVE",
    body:
      "That a two-person team can complete the entire loop this business depends on — procure current-generation accelerators, find and power a facility, and sell the capacity — before raising outside capital.",
  },
  {
    marker: "DID",
    body:
      "~130 kW of current-generation capacity, live in an EEA facility. Five nodes, eight accelerators each. Equity-funded and owned outright; no hardware debt. Capacity committed through a brokered offtake channel.",
  },
  {
    marker: "DEMONSTRATED",
    body:
      "The three gating relationships — hardware channel, facility, demand channel — all exist and each has transacted. Selling before deploying is not theoretical here.",
  },
  {
    marker: "DELIBERATELY NOT ATTEMPTED",
    body:
      "Megawatt-scale operations, dedicated enterprise offtake, and the software layer. Those are the next stage's job, and they are the only things the plan has not already exercised.",
  },
] as const;

/* ------------------------------------------------------------------ */
/* Global posture — jurisdiction as a portable product                 */
/* ------------------------------------------------------------------ */

export const JURISDICTIONS = [
  { code: "IS", region: "Iceland · EEA", status: "LIVE", note: "First perimeter. Renewable grid, EEA data adequacy, contracting entity inside the EU." },
  { code: "NL", region: "Netherlands · EU", status: "CONTRACTING", note: "TopCo domicile. The entity that signs sovereign paper." },
  { code: "EU", region: "Union-wide", status: "QUALIFIED", note: "CADA assurance levels 1–4. Union added value as a procurement criterion." },
  { code: "UK", region: "United Kingdom", status: "EVALUATING", note: "Separate adequacy regime; a distinct perimeter, not an extension of the EU one." },
  { code: "GCC", region: "Gulf states", status: "EVALUATING", note: "National AI programmes with in-country processing mandates and abundant power." },
  { code: "IN", region: "India", status: "EVALUATING", note: "Data localisation for regulated sectors; the largest single pool of new inference demand." },
  { code: "JP", region: "Japan", status: "EVALUATING", note: "Domestic compute policy plus an industrial base that buys on qualification." },
  { code: "CA", region: "Canada", status: "EVALUATING", note: "Hydro-heavy grid, federal procurement rules, adjacency without US control." },
  { code: "BR", region: "Brazil", status: "WATCHING", note: "LGPD, renewable generation surplus, and a domestic cloud policy taking shape." },
] as const;

export const GLOBAL_THESIS = {
  heading: "Sovereignty is not a European problem",
  body:
    "Europe legislated first, so Europe is where the demand is dated and budgeted. It is not where the demand ends. Every jurisdiction that regulates data eventually regulates the compute that reads it — and the answer is the same each time: capacity inside the border, owned by an entity the regulator can serve, running on power that entity can price for a decade.",
  closing:
    "Arctic Compute is built so that the perimeter is a parameter. The first one is Icelandic. The design does not care.",
} as const;

/* ------------------------------------------------------------------ */
/* Platform                                                            */
/* ------------------------------------------------------------------ */

export const STACK_LAYERS = [
  {
    arm: "ARM 02 · DEMAND",
    name: "Harness",
    body: "A coding and agent harness that is the entry point for the work. The model gets the credit; the harness decides the bill.",
    detail: "Sovereign IDE · agent runtime · evaluation loop",
    status: "SERIES A",
  },
  {
    arm: "ARM 02 · PLATFORM",
    name: "Router",
    body: "A hardened model router in the European aggregation position. Open weights in, one policy boundary, no key handed to a third party.",
    detail: "Routing · policy · metering · attestation",
    status: "SERIES A",
  },
  {
    arm: "ARM 02 · PLATFORM",
    name: "Glacier",
    body: "The open-source Kubernetes control plane for bare-metal accelerators. Scheduling, isolation, and telemetry for pods we own.",
    detail: "Scheduling · isolation · telemetry · billing events",
    status: "IN OPERATION",
  },
  {
    arm: "ARM 01 · COMPUTE",
    name: "Pods",
    body: "Multi-architecture bare metal scheduled for inference utilisation rather than one-off training peaks. The asset base.",
    detail: "Accelerator nodes · fabric · storage · power envelope",
    status: "LIVE",
  },
  {
    arm: "PARTNER",
    name: "Facility",
    body: "Colocation only: rack space, power, cooling, peering, physical security. We do not sell the building and the building does not sell compute.",
    detail: "Renewable grid · cooling · peering · security",
    status: "CONTRACTED",
  },
] as const;

export const PERIMETER_STEPS = [
  { label: "Prompt", detail: "Developer or agent issues work" },
  { label: "Router", detail: "Policy check · model selection" },
  { label: "Glacier", detail: "Scheduled onto an owned node" },
  { label: "Pod", detail: "Executed on metal we own" },
  { label: "Bill", detail: "One invoice, one jurisdiction" },
] as const;

export const PLATFORM_PRINCIPLES = [
  {
    heading: "No bring-your-own-key",
    body: "There is no step in the loop where your traffic is handed to a third-party API under someone else's law. If a request leaves the perimeter, it is because you routed it there deliberately.",
  },
  {
    heading: "Open weights as an input",
    body: "Models enter the stack as weights, not as a metered service with a per-token cut. That is what moves the value split from the model vendor to the platform running the metal.",
  },
  {
    heading: "Metered at the layer that bills",
    body: "Every request carries an attested record: which node, which jurisdiction, which power mix, which contract line. Metering is not an add-on; it is how the invoice is constructed.",
  },
  {
    heading: "Inference-first scheduling",
    body: "The fleet is scheduled for sustained utilisation, not for burst training peaks. Interruptible work fills the valleys so the contracted floor is never the whole story.",
  },
] as const;

/* ------------------------------------------------------------------ */
/* Infrastructure                                                      */
/* ------------------------------------------------------------------ */

export const FLEET_SPEC: readonly { name: string; value: string; note: string }[] = [
  { name: "Accelerator class", value: "Current-generation NVIDIA", note: "B300-class, owned outright" },
  { name: "Node configuration", value: "8 × accelerator", note: "Five nodes at proof scale" },
  { name: "Deployed capacity", value: "~130 kW", note: "Within an existing facility envelope" },
  { name: "Power mix", value: "100% renewable", note: "Hydro and geothermal, grid-supplied" },
  { name: "Facility PUE", value: "1.05–1.20", note: "Against a 1.57 global average" },
  { name: "Ownership", value: "Equity-funded", note: "No hardware debt at proof scale" },
  { name: "Fabric", value: "Non-blocking east-west", note: "Sized for multi-node inference" },
  { name: "Control plane", value: "Glacier", note: "Open source, operated in-house" },
];

export const POWER_NOTES = [
  {
    heading: "The grid is the moat",
    body:
      "Renewable industrial power on a long fixed contract is the only cost line in this business that a competitor cannot match by writing a larger cheque. Silicon prices converge. Power contracts do not.",
  },
  {
    heading: "Cooling is free eleven months a year",
    body:
      "Ambient conditions do most of the work a chiller plant does elsewhere. That is the difference between a 1.57 PUE and something close to 1.05 — and it compounds on every kilowatt-hour for the life of the fleet.",
  },
  {
    heading: "Headroom is finite and queued",
    body:
      "We say this plainly because the plan depends on it: grid headroom is limited and contested, and new utility-scale allocations run quarters to years. Proof scale sits inside an existing envelope. Scale-up is a contracting problem with a named queue, not an assumption.",
  },
] as const;

export const RAMP: readonly { stage: string; power: string; accelerators: string; status: FigureStatus }[] = [
  { stage: "Proof", power: "0.1 MW", accelerators: "40", status: "OPERATING" },
  { stage: "2027", power: "4 MW", accelerators: "~2,100", status: "TARGET" },
  { stage: "2028", power: "15 MW", accelerators: "~8,000", status: "TARGET" },
  { stage: "2029", power: "40 MW", accelerators: "~21,200", status: "TARGET" },
  { stage: "2030", power: "70 MW", accelerators: "~36,900", status: "TARGET" },
  { stage: "2031", power: "100 MW", accelerators: "~52,300", status: "TARGET" },
];

export const COMMERCIAL_MODES = [
  {
    tier: "01",
    name: "Marketplace",
    horizon: "M0 – M3",
    body: "Overflow listed on the open marketplaces. Proves utilisation quickly and defends the floor while the contracted book is built.",
  },
  {
    tier: "02",
    name: "Broker-managed",
    horizon: "M0 – M12",
    body: "Six- to twelve-month demand blocks placed through brokers. Smooths the launch curve with limited sales overhead, and it is the motion already demonstrated.",
  },
  {
    tier: "03",
    name: "Direct contract",
    horizon: "M3 +",
    body: "Twelve- to thirty-six-month reserved capacity for sovereignty-sensitive buyers. Take-or-pay terms are what make the next hardware tranche financeable.",
  },
] as const;

/* ------------------------------------------------------------------ */
/* Sovereignty                                                         */
/* ------------------------------------------------------------------ */

export const ENTITY_CHAIN = [
  { tier: "TOPCO", name: "Netherlands B.V.", body: "The contracting entity. Inside the EU, so sovereign frameworks that reference European jurisdictional control are satisfied by the signature, not by an argument." },
  { tier: "INFRACO", name: "Iceland ehf", body: "Owns and operates the hardware. EEA member: data adequacy and single-market access, on a grid that is renewable by default rather than by certificate." },
  { tier: "ADVISORS", name: "Structure & placement", body: "Corporate structure advised by a Big Four firm; a regulated placement partner engaged for the capital side." },
] as const;

export const ASSURANCE_LEVELS = [
  { level: "1", requirement: "Processed and stored on infrastructure located in the EU", posture: "Met by the entity chain and the EEA facility." },
  { level: "2", requirement: "Level 1 plus operational controls against non-EU legal access", posture: "Met: no US-controlled parent, no CLOUD Act exposure by ownership." },
  { level: "3", requirement: "Level 2 plus EU-controlled ownership and operational independence", posture: "Met: EU TopCo, EEA InfraCo, EU-resident operations." },
  { level: "4", requirement: "Highest tier — full sovereign control of the stack", posture: "Target. The open control plane and the router are the remaining work." },
] as const;

export const SOVEREIGN_CLAIMS = [
  { claim: "CLOUD Act exposure", value: "None by ownership", note: "No US-controlled entity in the chain" },
  { claim: "Data adequacy", value: "EEA", note: "GDPR applies directly" },
  { claim: "Power provenance", value: "Disclosed per contract", note: "Hydro / geothermal mix stamped at issue" },
  { claim: "Physical location", value: "Named facility", note: "Auditable, not a region code" },
  { claim: "Control plane", value: "Open source", note: "Inspectable by the buyer" },
  { claim: "Model weights", value: "Open weights", note: "No per-token cut to a foreign vendor" },
] as const;

export const COMPETITIVE_ROWS = [
  { capability: "Inference-first design", ac: "full", peers: { neocloudUk: "partial", neocloudEu: "partial", usRental: "partial", hyperscaler: "partial" } },
  { capability: "EU sovereign entity chain", ac: "full", peers: { neocloudUk: "partial", neocloudEu: "none", usRental: "none", hyperscaler: "none" } },
  { capability: "Multi-architecture silicon", ac: "full", peers: { neocloudUk: "none", neocloudEu: "partial", usRental: "none", hyperscaler: "full" } },
  { capability: "100% renewable power", ac: "full", peers: { neocloudUk: "partial", neocloudEu: "partial", usRental: "partial", hyperscaler: "partial" } },
  { capability: "Agentic software layer", ac: "full", peers: { neocloudUk: "partial", neocloudEu: "partial", usRental: "none", hyperscaler: "full" } },
  { capability: "Open-source control plane", ac: "full", peers: { neocloudUk: "none", neocloudEu: "none", usRental: "none", hyperscaler: "none" } },
] as const;

export const COMPETITIVE_COLUMNS = [
  { key: "ac" as const, label: "Arctic Compute" },
  { key: "neocloudUk" as const, label: "UK neocloud" },
  { key: "neocloudEu" as const, label: "EU-listed neocloud" },
  { key: "usRental" as const, label: "US GPU rental" },
  { key: "hyperscaler" as const, label: "Hyperscaler" },
];

/* ------------------------------------------------------------------ */
/* Glacier                                                             */
/* ------------------------------------------------------------------ */

export const GLACIER_PILLARS = [
  {
    heading: "Bare metal, not a hypervisor tax",
    body: "Glacier schedules accelerators as first-class resources on physical nodes. No nested virtualisation between the workload and the silicon it is paying for.",
  },
  {
    heading: "Isolation a regulator can read",
    body: "Tenancy boundaries, attestation, and audit events are part of the scheduler, not a bolt-on. What ran, where, on whose power, is a query — not an incident response exercise.",
  },
  {
    heading: "Metering that produces the invoice",
    body: "Billing events come out of the same path that schedules the work, so the number on the invoice and the number in the telemetry are the same number.",
  },
  {
    heading: "Open because trust is the product",
    body: "A buyer choosing us for jurisdictional control should not have to take the control plane on faith. It is published, and we run our own capacity on the published version.",
  },
] as const;

export const GLACIER_SNIPPET = `apiVersion: glacier.arctic.compute/v1
kind: CapacityReservation
metadata:
  name: eu-inference-anchor
spec:
  jurisdiction: EEA-IS            # perimeter the workload may not leave
  assuranceLevel: 3               # CADA tier asserted on every request
  accelerators:
    class: b300
    count: 40
  scheduling:
    profile: inference-sustained  # not burst-training
    preemptible: false
  disclosure:
    powerMix: hydro-geothermal    # stamped onto each billing event
    attestation: required
`;

export const GLACIER_ROADMAP = [
  { phase: "NOW", item: "Scheduler, isolation, telemetry", body: "Operating the first perimeter's capacity." },
  { phase: "NEXT", item: "Multi-site placement", body: "One control plane, several jurisdictions, no cross-border scheduling by accident." },
  { phase: "THEN", item: "Router integration", body: "Model routing becomes a scheduling decision with a policy attached." },
  { phase: "OPEN", item: "Public repository", body: "Published under a permissive licence with the operator manifests we run ourselves." },
] as const;

/* ------------------------------------------------------------------ */
/* Company                                                             */
/* ------------------------------------------------------------------ */

export const TEAM = [
  {
    name: "Jobel Shaji",
    role: "Chief Executive Officer",
    mandate: "DEPLOY",
    body:
      "Owns the hardware relationships and the technical infrastructure; drove the first deployment end to end, procurement through to billing capacity. Previously led a six-system omnichannel platform consolidation at JPMorgan; prior founder in B2B SaaS, with enterprise product background.",
  },
  {
    name: "Guðmundur",
    role: "Chairman & Chief Operating Officer",
    mandate: "SELL",
    body:
      "Owns go-to-market and the counterparty relationships across the colocation, energy, and financing ecosystem. Executed the first deployment on the ground and left a prior role to commit fully.",
  },
  {
    name: "Srijan",
    role: "Founding Infrastructure Engineer",
    mandate: "OPERATE",
    body:
      "Owns the control plane and the operational surface of the fleet — scheduling, isolation, telemetry, and the parts of Glacier that have to be right before anyone else runs on them.",
  },
  {
    name: "Head of Strategic Access",
    role: "Open — hiring now",
    mandate: "QUALIFY",
    body:
      "Owns the public procurement pipeline: assurance-level qualification, tender submissions, and the anchor conversations that convert a regulated buyer into a reserved-capacity contract.",
  },
] as const;

export const MILESTONES: readonly { milestone: string; date: string; owner: string; status: FigureStatus }[] = [
  { milestone: "Brokered offtake contract executed", date: "AUG 2026", owner: "CEO", status: "OPERATING" },
  { milestone: "Facility round: all three operators, plus financing and hardware counterparties", date: "SEP 2026", owner: "BOTH", status: "TARGET" },
  { milestone: "Head of Strategic Access hired", date: "SEP–OCT 2026", owner: "CEO", status: "TARGET" },
  { milestone: "EuroHPC AI Gigafactories submission", date: "12 NOV 2026", owner: "STRATEGIC ACCESS", status: "TARGET" },
  { milestone: "Megawatt-scale deployment begins", date: "Q4 2026", owner: "BOTH", status: "TARGET" },
  { milestone: "Forward offtake book complete", date: "2027", owner: "COO", status: "TARGET" },
];

export const BEAR_CASE = [
  {
    objection: "A hyperscaler starts selling raw compute.",
    answer:
      "Announced capacity with no pricing, no date, and no customers is potential supply, not competition — and US-controlled capacity sits structurally outside European sovereign procurement regardless of price. It grows the pool and sharpens the segmentation.",
    takeaway: "Validates the demand. Does not qualify for the buyer.",
  },
  {
    objection: "Specialised silicon replaces general-purpose accelerators.",
    answer:
      "Specialised inference silicon validates the demand thesis — served, today, from data centres under another jurisdiction. Sovereign buyers need control of the whole path plus general-purpose capacity for fine-tuning, evaluation, and agentic work.",
    takeaway: "A demand validator, not a substitute.",
  },
  {
    objection: "New capacity compresses pricing and utilisation.",
    answer:
      "Conceded — this is the real risk. The answer is the commercial model rather than a forecast: contract before deploying, so the plan carries contracted revenue instead of spot exposure; hold a structural power-cost floor; and sell into a segment that selects on qualification before price.",
    takeaway: "Sold before deployed.",
  },
] as const;

export const CONTACT_LANES = [
  {
    lane: "Capacity",
    heading: "Reserve compute",
    body: "Twelve- to thirty-six-month reserved capacity for sovereignty-sensitive workloads. Tell us the jurisdiction, the assurance level, and the shape of the load.",
    action: "access@arctic.compute",
  },
  {
    lane: "Partners",
    heading: "Facilities and power",
    body: "Colocation operators and generators with contracted headroom in a jurisdiction that writes sovereignty into procurement.",
    action: "partners@arctic.compute",
  },
  {
    lane: "Capital",
    heading: "Investor materials",
    body: "The seed dossier — plan, model, sensitivity, and the counterparty detail held under NDA — is available on request through our placement partner.",
    action: "investors@arctic.compute",
  },
] as const;

export const FOOTER_NOTE =
  "Figures carry a status stamp: OPERATING is measured on capacity we run, SOURCED is a published third-party figure, MODELLED is the internal operating model, TARGET is a dated commitment not yet met. Counterparties inside naming review are described generically. Nothing on this page is an offer of securities.";
