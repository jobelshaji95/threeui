/**
 * The Power Disclosure Mark (AC-BG-0001 §13).
 *
 * A circular stamp applied to facility signage, certificates of compute, and
 * customer-facing receipts. It declares the renewable mix powering the work in
 * question at the moment of issue. Drawn here rather than pulled from the
 * catalog because it is a brand artifact, not decoration.
 */
export function DisclosureMark({
  serial = "AC-CC-2026-Q4-00142",
  hours = "1,000 GPU-hr",
}: {
  serial?: string;
  hours?: string;
}) {
  return (
    <div className="ac-disclosure">
      <div className="ac-disclosure-head">
        <span>Certificate of compute</span>
        <span>{serial}</span>
      </div>

      <div className="ac-disclosure-stamp">
        <svg viewBox="0 0 220 220" role="img" aria-label="100% renewable power disclosure mark">
          <defs>
            <path
              id="ac-disclosure-ring"
              d="M110,110 m-86,0 a86,86 0 1,1 172,0 a86,86 0 1,1 -172,0"
              fill="none"
            />
          </defs>
          <circle cx="110" cy="110" r="104" className="ac-disclosure-rule" />
          <circle cx="110" cy="110" r="97" className="ac-disclosure-rule" />
          <circle cx="110" cy="110" r="62" className="ac-disclosure-rule" />
          <g className="ac-disclosure-ring">
            <text className="ac-disclosure-arc">
              <textPath href="#ac-disclosure-ring" startOffset="0%">
                COMPUTE · POWER DISCLOSURE · ARCTIC COMPUTE · EEA PERIMETER ·&nbsp;
              </textPath>
            </text>
          </g>
          <text x="110" y="106" className="ac-disclosure-figure" textAnchor="middle">100</text>
          <text x="110" y="128" className="ac-disclosure-caption" textAnchor="middle">% RENEWABLE</text>
          <text x="110" y="148" className="ac-disclosure-caption" textAnchor="middle">FROM DAY ONE</text>
        </svg>
      </div>

      <dl className="ac-disclosure-rows">
        <div><dt>Mix</dt><dd>70 / 30 hydro · geothermal</dd></div>
        <div><dt>Facility PUE</dt><dd>1.05–1.20</dd></div>
        <div><dt>Jurisdiction</dt><dd>EEA-IS · contracting entity EU</dd></div>
        <div><dt>Issued for</dt><dd>{hours}</dd></div>
      </dl>
    </div>
  );
}
