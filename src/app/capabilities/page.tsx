import Link from "next/link";
import PageHero from "@/components/PageHero";

const capabilities = [
  {
    id: "infrastructure", num: "01", color: "#FF5A1F",
    title: "Energy Infrastructure Support",
    headline: "Comprehensive site services to guarantee depot and facility operational readiness.",
    desc: "Blackridge delivers comprehensive site services to guarantee depot and facility operational readiness, encompassing pre-commissioning asset checks, full physical depot support, specialized mechanical interventions, and structural health monitoring. Our field deployment squads evaluate pipeline manifolds, pumping stations, and bulk loading racks to identify anomalies before they impact supply chains.",
    items: ["Pre-commissioning asset checks & baseline audits", "Full physical depot support & operational readiness reviews", "Specialised mechanical interventions & structural health monitoring", "Pipeline manifold and pumping station evaluations", "Bulk loading rack inspections and anomaly detection", "Project coordination and technical reporting"],
  },
  {
    id: "corrosion", num: "02", color: "#4FA3E0",
    title: "Asset Integrity & Corrosion Management",
    headline: "Specialised corrosion mitigation engineered for industrial tanks, marine assets, and cross-country pipelines.",
    desc: "Corrosion is a direct threat to the structural integrity of fuel storage networks. Blackridge provides specialized corrosion mitigation treatments engineered for industrial tanks, marine assets, and cross-country pipelines.",
    items: ["Bulk Storage Tanks — Complete internal/external abrasive blasting and high-build chemical-resistant lining", "Structural Steel & Pipe Spools — Advanced zinc-rich primers, epoxy intermediates, and polyurethane topcoats", "Marine & Offshore Assets — Splash-zone corrosion control systems for SPM and coastal terminal infrastructure", "Cross-country pipeline coating systems and cathodic protection reviews", "Asset life-extension strategies reducing replacement capex by 10–20 years"],
  },
  {
    id: "inspection", num: "03", color: "#F5A623",
    title: "Technical Inspection & QA/QC",
    headline: "Independent quality assurance using certified AMPP/NACE inspectors ensuring international compliance.",
    desc: "We operate an independent quality assurance division using certified AMPP/NACE inspectors. Our technical inspection capabilities ensure that all contractor interventions meet international metrics.",
    items: ["Surface profile assessment and environmental parameter monitoring (humidity, dew point)", "Dry Film Thickness (DFT) verification using calibrated digital electromagnetic gauges", "Holiday detection — high/low voltage pinhole scanning for interior tank floor linings", "Full documentation compiling and quality compliance mapping for regulatory reviews", "Non-Destructive Testing (NDT) — LRUT and phased-array inspections", "Coating adhesion pull-off testing and thermal imaging surveys"],
  },
  {
    id: "esg-services", num: "04", color: "#4CAF50",
    title: "ESG & Sustainability Services",
    headline: "Integrating sustainability frameworks directly into operational models aligned to EPA Ghana and international investor metrics.",
    desc: "Blackridge helps energy organisations integrate sustainability frameworks directly into their operational models, ensuring alignment with EPA Ghana rules and international investor metrics.",
    items: ["Environmental — Fugitive emissions monitoring, carbon accounting, wastewater treatment tracking, spill prevention planning", "Social — Structured community health safety programmes, local employment tracking, localised impact assessments", "Governance — Alignment with GRI, SASB, TCFD, and IFC Performance Standards for international development finance", "Scope 1, 2, and 3 emissions reporting across all transit assets", "ESG gap analysis and framework implementation roadmaps", "Regulatory compliance mapping for EPA Ghana requirements"],
  },
  {
    id: "green", num: "05", color: "#8BC34A",
    title: "Green Transition & Alternative Fuels",
    headline: "Strategic engineering support for Ghana's decade of energy diversification (2026–2036).",
    desc: "The decade spanning 2026–2036 will see significant diversification in bulk energy logistics. Blackridge provides strategic engineering support for alternative fuel systems.",
    items: ["Compressed Natural Gas (CNG) storage system engineering and safety reviews", "Liquefied Natural Gas (LNG) distribution network design and commissioning", "Solar photovoltaic integration for off-grid depot solarisation", "Technical reviews for biofuel blending infrastructure", "Feasibility studies for depot energy transition programmes", "Smart hydrogen infrastructure trial support"],
  },
  {
    id: "capacity", num: "06", color: "#CE93D8",
    title: "Capacity Building & Training",
    headline: "Developing the next generation of Ghanaian energy engineers.",
    desc: "Building internal engineering competencies is core to Blackridge's mandate. We facilitate structured knowledge transfer, mentorship, and skills development programmes.",
    items: ["NACE/AMPP coating inspector certification training pathways", "NDT technique training — ultrasonic, radiographic, and magnetic particle inspection", "HSE management systems and hazardous area certifications", "ESG reporting and sustainability framework literacy", "Project management and technical documentation systems", "Local content compliance and procurement advisory"],
  },
];

const standards = ["NACE/AMPP", "API 653", "ASME", "ISO 9001", "GRI Standards", "TCFD", "IFC Performance Standards", "SASB", "EPA Ghana"];

export default function CapabilitiesPage() {
  return (
    <div style={{ background: "#080A0F" }}>

      <PageHero
        label="Section 4 · Core Capability Areas"
        title={<>Six integrated service lines<br />for West Africa&apos;s <span style={{ color: "#FF5A1F" }}>energy sector.</span></>}
        subtitle="From asset integrity to energy transition, our capabilities span the full lifecycle of downstream oil & gas infrastructure — delivered to international standards by Ghanaian engineers."
        bgImage="https://images.unsplash.com/photo-1581093450021-4a7360e9a6b5?auto=format&fit=crop&w=1920&q=80"
        accentSide="right"
      />

      {/* Standards strip */}
      <div style={{ background: "#0C0E14", borderTop: "1px solid rgba(255,255,255,0.06)", borderBottom: "1px solid rgba(255,255,255,0.06)", padding: "18px 32px", overflowX: "auto" }}>
        <div style={{ maxWidth: 1280, margin: "0 auto", display: "flex", gap: 36, alignItems: "center", whiteSpace: "nowrap" }}>
          <span className="label" style={{ flexShrink: 0 }}>Standards:</span>
          {standards.map((s) => (
            <span key={s} style={{ fontFamily: "var(--font-mono)", fontSize: 10, letterSpacing: "0.08em", color: "rgba(140,154,166,0.55)", flexShrink: 0 }}>{s}</span>
          ))}
        </div>
      </div>

      {/* Capabilities */}
      <div style={{ maxWidth: 1280, margin: "0 auto", padding: "80px 32px" }}>
        <div style={{ display: "flex", flexDirection: "column", gap: 2 }}>
          {capabilities.map((cap, idx) => (
            <div
              key={cap.id}
              id={cap.id}
              style={{
                padding: "72px 0",
                borderBottom: idx < capabilities.length - 1 ? "1px solid rgba(255,255,255,0.06)" : "none",
                display: "grid",
                gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))",
                gap: 56,
                alignItems: "start",
              }}
            >
              {/* Left */}
              <div>
                <div style={{ display: "flex", alignItems: "center", gap: 14, marginBottom: 24 }}>
                  <div style={{ width: 44, height: 44, borderRadius: 12, background: cap.color, display: "flex", alignItems: "center", justifyContent: "center", fontFamily: "var(--font-mono)", fontSize: 13, color: "#080A0F", fontWeight: 700, flexShrink: 0 }}>
                    {cap.num}
                  </div>
                  <div style={{ height: 1, flex: 1, background: `linear-gradient(90deg, ${cap.color}50, transparent)` }} />
                </div>
                <h2 style={{ fontFamily: "var(--font-archivo)", fontWeight: 800, fontSize: "clamp(20px, 2.5vw, 30px)", color: "#ECECE8", lineHeight: 1.2, marginBottom: 14 }}>
                  {cap.title}
                </h2>
                <p style={{ fontFamily: "var(--font-archivo)", fontWeight: 500, fontSize: 14, lineHeight: 1.65, color: cap.color, fontStyle: "italic", marginBottom: 16 }}>
                  {cap.headline}
                </p>
                <p style={{ fontSize: 14, lineHeight: 1.85, color: "#8C9AA6" }}>{cap.desc}</p>
              </div>

              {/* Right */}
              <div style={{
                padding: "32px 28px",
                border: `1px solid ${cap.color}22`,
                borderRadius: 14,
                background: `${cap.color}06`,
                position: "relative",
                overflow: "hidden",
              }}>
                {/* Corner accent */}
                <div style={{ position: "absolute", top: 0, left: 0, width: 40, height: 3, background: cap.color, borderRadius: "0 0 2px 0" }} />
                <div style={{ fontFamily: "var(--font-mono)", fontSize: 10, letterSpacing: "0.12em", color: cap.color, marginBottom: 20, textTransform: "uppercase" }}>Service Scope</div>
                <ul style={{ listStyle: "none", display: "flex", flexDirection: "column", gap: 14 }}>
                  {cap.items.map((item) => (
                    <li key={item} style={{ display: "flex", gap: 12, alignItems: "flex-start" }}>
                      <span style={{ width: 5, height: 5, background: cap.color, borderRadius: "50%", flexShrink: 0, marginTop: 7 }} />
                      <span style={{ fontSize: 13, lineHeight: 1.65, color: "#A9B2BA" }}>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* CTA */}
      <section style={{ padding: "0 32px 80px", maxWidth: 1280, margin: "0 auto" }}>
        <div style={{ position: "relative", overflow: "hidden", padding: "56px 48px", background: "linear-gradient(135deg, rgba(255,90,31,0.12) 0%, rgba(255,90,31,0.03) 100%)", border: "1px solid rgba(255,90,31,0.22)", borderRadius: 16, display: "flex", flexWrap: "wrap", gap: 32, justifyContent: "space-between", alignItems: "center" }}>
          <div style={{ position: "absolute", top: 0, right: 0, width: 3, height: "100%", background: "linear-gradient(to bottom, #FF5A1F, transparent)" }} />
          <div>
            <h3 style={{ fontFamily: "var(--font-archivo)", fontWeight: 800, fontSize: 24, color: "#ECECE8", marginBottom: 10 }}>Want a tailored capability proposal?</h3>
            <p style={{ fontSize: 14, color: "#8C9AA6", maxWidth: 440 }}>Tell us about your infrastructure challenges and we&apos;ll prepare a scoped technical proposal aligned to your operational context.</p>
          </div>
          <Link href="/contact" className="btn-primary" style={{ fontSize: 15, padding: "14px 32px", whiteSpace: "nowrap" }}>Request a Proposal →</Link>
        </div>
      </section>
    </div>
  );
}
