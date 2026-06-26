import Link from "next/link";
import PageHero from "@/components/PageHero";

const alignmentMatrix = [
  { focus: "Operational Excellence", short: "Rapid turnaround tank inspections, baseline NDT wall-thickness testing, and immediate manifold rehabilitation.", medium: "Deploying automated asset tracking sensors and predictive maintenance algorithms across all regional depots to minimise unplanned downtime." },
  { focus: "ESG Implementation", short: "Gap analysis of current environmental datasets against GRI and IFC Performance Standards.", medium: "Designing and managing a comprehensive carbon accounting system to facilitate international green financing for BOST infrastructure." },
  { focus: "Energy Transition", short: "Feasibility reviews on depot solarisation and alternative fuel storage modifications.", medium: "Engineering and maintaining dedicated CNG/LNG distribution hubs and implementing smart hydrogen infrastructure trials." },
];

const opportunities = [
  { num: "01", title: "Nationwide Strategic Tank Rehabilitation Program", color: "#FF5A1F", relevance: "Keeping bulk product tanks clear of internal structural corrosion preserves strategic national fuel reserves and stops fuel degradation.", value: "Prevents catastrophic fuel contamination incidents and extends product tank lifespans by up to 15 additional years.", approach: "Phased maintenance cycles across Accra Plains, Tema, Kumasi, Buipe, and Bolgatanga depots, minimizing regional supply line disruption." },
  { num: "02", title: "Depot Solarisation and Clean Energy Integration", color: "#4CAF50", relevance: "Lowers the carbon footprint of terminal pumping mechanisms, aligning with Ghana's National Energy Transition Framework.", value: "Cuts depot grid power bills by an estimated 30–45% while guaranteeing backup power during primary grid outages.", approach: "Developing custom roof-mounted and ground-mount utility-scale solar arrays integrated with micro-grid battery storage systems at interior terminals." },
  { num: "03", title: "Institutional ESG Monitoring and International Carbon Accounting", color: "#4FA3E0", relevance: "Positions BOST to access international green capital and multilateral development loans by presenting verifiable sustainability metrics.", value: "Lowers borrowing costs for multi-million dollar infrastructure upgrades through clean compliance.", approach: "Deploying digital reporting portals that compile Scope 1, 2, and 3 emissions across all transit assets, mapped directly to GRI and TCFD standards." },
  { num: "04", title: "CNG and LNG Bulk Storage Logistics Readiness", color: "#F5A623", relevance: "Drives industrial transition by building bulk natural gas logistics systems across Ghanaian production corridors.", value: "Establishes BOST as the dominant market mover in alternative transport fuel storage and supply networks.", approach: "Engineering assessments of specialised high-pressure and cryogenic gas storage infrastructure to safely modify existing storage properties." },
  { num: "05", title: "Advanced NDT & Digital Asset Integrity Mapping", color: "#CE93D8", relevance: "Replaces historical manual inspection routines with real-time digital structural tracking.", value: "Lowers direct pipeline leak risk profiles to near-zero metrics, protecting coastal aquifers.", approach: "Long-range ultrasonic testing (LRUT) and phased-array NDT inspections mapping pipeline infrastructure to detect wall loss instantly." },
];

export default function VisionPage() {
  return (
    <div style={{ background: "#080A0F" }}>

      <PageHero
        label="Sections 6–7 · BOST Strategic Alignment"
        title={<>A ten-year development matrix<br />aligned to <span style={{ color: "#FF5A1F" }}>Vision 2036.</span></>}
        subtitle="Blackridge has meticulously aligned its technical service offerings to BOST's strategic priorities over the 2026–2036 horizon — not as a transactional contractor, but as a long-term partner in secure national energy logistics."
        bgImage="https://images.unsplash.com/photo-1473341304170-971dccb5ac1e?auto=format&fit=crop&w=1920&q=80"
        accentSide="right"
      />

      {/* BOST objectives */}
      <section style={{ position: "relative", background: "#0C0E14", borderTop: "1px solid rgba(255,255,255,0.06)" }}>
        <div className="dot-grid" style={{ position: "absolute", inset: 0, opacity: 0.4, pointerEvents: "none" }} />
        <div style={{ position: "relative", zIndex: 1, padding: "64px 32px", maxWidth: 1280, margin: "0 auto" }}>
          <div className="label" style={{ marginBottom: 20 }}>BOST Strategic Objectives</div>
          <div style={{ display: "flex", flexWrap: "wrap", gap: 12 }}>
            {[
              { label: "Operational Excellence", icon: "⚙" },
              { label: "Infrastructure Reliability", icon: "🏗" },
              { label: "Safety Leadership", icon: "🛡" },
              { label: "ESG & Compliance", icon: "🌿" },
              { label: "Energy Transition", icon: "⚡" },
              { label: "Value Creation", icon: "📈" },
            ].map((obj) => (
              <div key={obj.label} className="card" style={{ display: "flex", alignItems: "center", gap: 10, padding: "12px 20px", borderRadius: 100 }}>
                <span style={{ fontSize: 16 }}>{obj.icon}</span>
                <span style={{ fontSize: 13, fontWeight: 600, color: "#ECECE8" }}>{obj.label}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Alignment matrix */}
      <section style={{ position: "relative", background: "#080A0F" }}>
        <div className="grid-bg" style={{ position: "absolute", inset: 0, opacity: 0.4, pointerEvents: "none" }} />
        <div style={{ position: "relative", zIndex: 1, padding: "80px 32px", maxWidth: 1280, margin: "0 auto" }}>
          <div className="label" style={{ marginBottom: 16 }}>Strategic Alignment Matrix</div>
          <h2 style={{ fontFamily: "var(--font-archivo)", fontWeight: 800, fontSize: "clamp(24px, 3.5vw, 40px)", color: "#ECECE8", lineHeight: 1.1, marginBottom: 48 }}>
            Short-term support. Long-term integration.
          </h2>

          <div style={{ overflowX: "auto" }}>
            <table style={{ width: "100%", borderCollapse: "separate", borderSpacing: "2px 2px", minWidth: 640 }}>
              <thead>
                <tr>
                  {["BOST Strategic Focus", "Short-Term (2026–2028)", "Medium-to-Long-Term (2028–2036)"].map((h) => (
                    <th key={h} style={{ padding: "14px 20px", background: "rgba(255,90,31,0.12)", border: "1px solid rgba(255,90,31,0.22)", borderRadius: 8, textAlign: "left", fontFamily: "var(--font-mono)", fontSize: 10, letterSpacing: "0.10em", color: "#FF5A1F", textTransform: "uppercase", fontWeight: 500 }}>
                      {h}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {alignmentMatrix.map((row, i) => (
                  <tr key={row.focus}>
                    <td style={{ padding: "24px 20px", background: i % 2 === 0 ? "rgba(255,255,255,0.025)" : "rgba(255,255,255,0.015)", border: "1px solid rgba(255,255,255,0.07)", borderRadius: 8, verticalAlign: "top" }}>
                      <span style={{ fontFamily: "var(--font-archivo)", fontWeight: 700, fontSize: 14, color: "#FF5A1F" }}>{row.focus}</span>
                    </td>
                    <td style={{ padding: "24px 20px", background: i % 2 === 0 ? "rgba(255,255,255,0.025)" : "rgba(255,255,255,0.015)", border: "1px solid rgba(255,255,255,0.07)", borderRadius: 8, verticalAlign: "top" }}>
                      <p style={{ fontSize: 13, lineHeight: 1.75, color: "#A9B2BA" }}>{row.short}</p>
                    </td>
                    <td style={{ padding: "24px 20px", background: i % 2 === 0 ? "rgba(255,255,255,0.025)" : "rgba(255,255,255,0.015)", border: "1px solid rgba(255,255,255,0.07)", borderRadius: 8, verticalAlign: "top" }}>
                      <p style={{ fontSize: 13, lineHeight: 1.75, color: "#A9B2BA" }}>{row.medium}</p>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* 5 opportunities */}
      <section style={{ position: "relative", background: "#0C0E14", borderTop: "1px solid rgba(255,255,255,0.06)" }}>
        <div className="stripe-bg" style={{ position: "absolute", inset: 0, pointerEvents: "none" }} />
        <div style={{ position: "relative", zIndex: 1, padding: "80px 32px", maxWidth: 1280, margin: "0 auto" }}>
          <div className="label" style={{ marginBottom: 16 }}>Section 7 · Future Opportunities</div>
          <h2 style={{ fontFamily: "var(--font-archivo)", fontWeight: 800, fontSize: "clamp(24px, 3.5vw, 40px)", color: "#ECECE8", lineHeight: 1.1, marginBottom: 12 }}>
            Five strategic collaboration programmes.
          </h2>
          <p style={{ fontSize: 15, lineHeight: 1.75, color: "#8C9AA6", maxWidth: 580, marginBottom: 56 }}>
            Blackridge has identified five high-value collaborative programmes designed to ensure systemic operational stability and future-proof logistics capabilities over the next ten years.
          </p>

          <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
            {opportunities.map((op) => (
              <div
                key={op.num}
                style={{
                  padding: "48px 44px",
                  border: `1px solid ${op.color}18`,
                  borderRadius: 16,
                  background: `${op.color}05`,
                  display: "grid",
                  gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))",
                  gap: 40,
                  position: "relative",
                  overflow: "hidden",
                }}
              >
                <div style={{ position: "absolute", top: 0, left: 0, width: 3, height: "100%", background: `linear-gradient(to bottom, ${op.color}, transparent)` }} />
                <div style={{ position: "absolute", right: 20, bottom: -10, fontFamily: "var(--font-archivo)", fontWeight: 900, fontSize: 120, color: "transparent", WebkitTextStroke: `1px ${op.color}08`, lineHeight: 1, userSelect: "none" }}>{op.num}</div>

                <div style={{ position: "relative", zIndex: 1 }}>
                  <div style={{ fontFamily: "var(--font-mono)", fontSize: 11, letterSpacing: "0.12em", color: `${op.color}99`, marginBottom: 14 }}>{op.num}</div>
                  <h3 style={{ fontFamily: "var(--font-archivo)", fontWeight: 800, fontSize: "clamp(16px, 2vw, 22px)", color: "#ECECE8", lineHeight: 1.25, marginBottom: 16 }}>{op.title}</h3>
                  <div>
                    <span style={{ fontFamily: "var(--font-mono)", fontSize: 10, color: op.color, textTransform: "uppercase", letterSpacing: "0.08em" }}>Strategic Relevance: </span>
                    <span style={{ fontSize: 13, lineHeight: 1.7, color: "#8C9AA6" }}>{op.relevance}</span>
                  </div>
                </div>

                <div style={{ display: "flex", flexDirection: "column", gap: 16, position: "relative", zIndex: 1 }}>
                  <div style={{ padding: "18px 20px", background: `${op.color}08`, border: `1px solid ${op.color}20`, borderRadius: 10 }}>
                    <div style={{ fontFamily: "var(--font-mono)", fontSize: 10, letterSpacing: "0.10em", color: op.color, marginBottom: 8, textTransform: "uppercase" }}>Expected Value</div>
                    <p style={{ fontSize: 13, lineHeight: 1.65, color: "#ECECE8" }}>{op.value}</p>
                  </div>
                  <div style={{ padding: "18px 20px", border: "1px solid rgba(255,255,255,0.08)", borderRadius: 10, background: "rgba(255,255,255,0.02)" }}>
                    <div style={{ fontFamily: "var(--font-mono)", fontSize: 10, letterSpacing: "0.10em", color: "#8C9AA6", marginBottom: 8, textTransform: "uppercase" }}>Implementation Approach</div>
                    <p style={{ fontSize: 13, lineHeight: 1.65, color: "#A9B2BA" }}>{op.approach}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section style={{ padding: "72px 32px", maxWidth: 1280, margin: "0 auto" }}>
        <div style={{ display: "flex", flexWrap: "wrap", gap: 24, justifyContent: "space-between", alignItems: "center" }}>
          <div>
            <p style={{ fontFamily: "var(--font-archivo)", fontWeight: 700, fontSize: 20, color: "#ECECE8", marginBottom: 8 }}>Ready to build Ghana&apos;s energy future together?</p>
            <p style={{ fontSize: 14, color: "#8C9AA6" }}>Explore our full collaboration framework and partnership enquiries.</p>
          </div>
          <div style={{ display: "flex", gap: 14, flexWrap: "wrap" }}>
            <Link href="/contact#partnership" className="btn-primary" style={{ fontSize: 14, padding: "12px 28px" }}>Partnership Enquiry</Link>
            <Link href="/esg" className="btn-ghost" style={{ fontSize: 14, fontWeight: 600, padding: "12px 28px" }}>ESG Commitments</Link>
          </div>
        </div>
      </section>
    </div>
  );
}
