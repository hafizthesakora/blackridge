import Link from "next/link";
import PageHero from "@/components/PageHero";

const pillars = [
  {
    id: "environmental", letter: "E", title: "Environmental", color: "#4CAF50",
    headline: "Responsible stewardship of Ghana's natural resources.",
    items: ["Fugitive emissions monitoring across all site operations", "Carbon accounting and Scope 1, 2, 3 emissions tracking", "Wastewater treatment tracking and discharge compliance", "Spill prevention control planning and containment measures", "Waste management for abrasive blast media and solvent handling", "Biodiversity impact assessment near coastal and waterway operations"],
  },
  {
    id: "social", letter: "S", title: "Social", color: "#4FA3E0",
    headline: "Building communities and Ghanaian engineering capacity.",
    items: ["Structured community health and safety programmes", "Local employment tracking and workforce development", "Localised impact assessments for all project sites", "Ghanaian content maximisation across supply chains", "Stakeholder engagement and community relations frameworks", "Worker welfare programmes and mental health support"],
  },
  {
    id: "governance", letter: "G", title: "Governance", color: "#FF5A1F",
    headline: "Transparent accountability to international standards.",
    items: ["Alignment with GRI Standards for sustainability reporting", "SASB sector-specific metrics for oil & gas operations", "TCFD climate risk disclosure frameworks", "IFC Performance Standards compliance for development finance", "Regulatory compliance mapping for EPA Ghana requirements", "Anti-corruption and ethics management systems"],
  },
];

const frameworks = [
  { name: "GRI Standards", desc: "Global Reporting Initiative — material topic disclosures and performance metrics." },
  { name: "SASB", desc: "Sustainability Accounting Standards Board — sector-specific metrics for oil & gas." },
  { name: "TCFD", desc: "Task Force on Climate-related Financial Disclosures — climate risk and opportunity reporting." },
  { name: "IFC Performance Standards", desc: "International Finance Corporation — social and environmental risk management." },
  { name: "EPA Ghana", desc: "Environmental Protection Agency Ghana — local regulatory compliance and permits." },
  { name: "UN SDGs", desc: "United Nations Sustainable Development Goals — SDG 7, 8, 9, 13, 17 alignment." },
];

const metrics = [
  { value: "30–45%", label: "Estimated reduction in depot grid power bills through solarisation", color: "#4CAF50" },
  { value: "15 yrs", label: "Average tank lifespan extension through proactive corrosion management", color: "#FF5A1F" },
  { value: "~Zero", label: "Target pipeline leak risk profile with advanced NDT mapping", color: "#4FA3E0" },
];

export default function ESGPage() {
  return (
    <div style={{ background: "#080A0F" }}>

      <PageHero
        label="Section 4.4 · ESG & Sustainability"
        title={<>Sustainability isn&apos;t a compliance exercise.<br /><span style={{ color: "#4CAF50" }}>It&apos;s how we operate.</span></>}
        subtitle="Blackridge integrates environmental stewardship, social responsibility, and transparent governance into every project — ensuring our clients meet EPA Ghana requirements and attract international investment."
        bgImage="https://images.unsplash.com/photo-1509391366360-2e959784a276?auto=format&fit=crop&w=1920&q=80"
        accentSide="left"
      />

      {/* E / S / G pillars */}
      <section style={{ position: "relative", background: "#0C0E14", borderTop: "1px solid rgba(255,255,255,0.06)" }}>
        <div className="dot-grid" style={{ position: "absolute", inset: 0, opacity: 0.4, pointerEvents: "none" }} />
        <div style={{ position: "relative", zIndex: 1, padding: "80px 32px", maxWidth: 1280, margin: "0 auto" }}>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(300px, 1fr))", gap: 20 }}>
            {pillars.map((p) => {
              const rgb = p.color === "#4CAF50" ? "76,175,80" : p.color === "#4FA3E0" ? "79,163,224" : "255,90,31";
              return (
                <div
                  key={p.id}
                  id={p.id}
                  style={{ padding: "44px 36px", border: `1px solid rgba(${rgb},0.25)`, borderRadius: 16, background: `rgba(${rgb},0.04)`, position: "relative", overflow: "hidden" }}
                >
                  {/* Top corner bar */}
                  <div style={{ position: "absolute", top: 0, left: 0, right: 0, height: 3, background: `linear-gradient(90deg, ${p.color}, transparent)` }} />
                  {/* Ghost letter */}
                  <div style={{ position: "absolute", right: -10, bottom: -20, fontFamily: "var(--font-archivo)", fontWeight: 900, fontSize: 180, color: "transparent", WebkitTextStroke: `1px rgba(${rgb},0.06)`, lineHeight: 1, userSelect: "none" }}>
                    {p.letter}
                  </div>

                  <div style={{ position: "relative", zIndex: 1 }}>
                    <div style={{ width: 52, height: 52, borderRadius: 14, background: p.color, display: "flex", alignItems: "center", justifyContent: "center", fontFamily: "var(--font-archivo)", fontWeight: 900, fontSize: 26, color: "#080A0F", marginBottom: 24 }}>
                      {p.letter}
                    </div>
                    <h2 style={{ fontFamily: "var(--font-archivo)", fontWeight: 800, fontSize: 22, color: "#ECECE8", marginBottom: 10 }}>{p.title}</h2>
                    <p style={{ fontSize: 14, color: p.color, fontWeight: 500, marginBottom: 24, lineHeight: 1.5 }}>{p.headline}</p>
                    <ul style={{ listStyle: "none", display: "flex", flexDirection: "column", gap: 12 }}>
                      {p.items.map((item) => (
                        <li key={item} style={{ display: "flex", gap: 12, alignItems: "flex-start" }}>
                          <span style={{ width: 5, height: 5, background: p.color, borderRadius: "50%", flexShrink: 0, marginTop: 7 }} />
                          <span style={{ fontSize: 13, lineHeight: 1.65, color: "#A9B2BA" }}>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Frameworks */}
      <section style={{ position: "relative", background: "#080A0F" }}>
        <div className="grid-bg" style={{ position: "absolute", inset: 0, opacity: 0.4, pointerEvents: "none" }} />
        <div style={{ position: "relative", zIndex: 1, padding: "80px 32px", maxWidth: 1280, margin: "0 auto" }}>
          <div className="label" style={{ marginBottom: 16 }}>Standards & Frameworks</div>
          <h2 style={{ fontFamily: "var(--font-archivo)", fontWeight: 800, fontSize: "clamp(24px, 3.5vw, 40px)", color: "#ECECE8", lineHeight: 1.1, marginBottom: 48 }}>
            Internationally recognised reporting standards.
          </h2>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(280px, 1fr))", gap: 14 }}>
            {frameworks.map((f) => (
              <div key={f.name} className="card" style={{ padding: "28px 26px" }}>
                <div style={{ fontFamily: "var(--font-archivo)", fontWeight: 700, fontSize: 15, color: "#FF5A1F", marginBottom: 10 }}>{f.name}</div>
                <p style={{ fontSize: 13, lineHeight: 1.7, color: "#8C9AA6" }}>{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Metrics */}
      <section style={{ position: "relative", background: "#080D18", borderTop: "1px solid rgba(255,255,255,0.06)" }}>
        <div className="stripe-bg" style={{ position: "absolute", inset: 0, pointerEvents: "none" }} />
        <div style={{ position: "relative", zIndex: 1, padding: "80px 32px", maxWidth: 1280, margin: "0 auto" }}>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))", gap: 48, alignItems: "center" }}>
            <div>
              <div className="label" style={{ marginBottom: 20 }}>Investment Value</div>
              <div className="accent-line" style={{ marginBottom: 28 }} />
              <h2 style={{ fontFamily: "var(--font-archivo)", fontWeight: 800, fontSize: "clamp(22px, 3vw, 36px)", color: "#ECECE8", lineHeight: 1.2, marginBottom: 20 }}>
                ESG compliance opens doors to international financing.
              </h2>
              <p style={{ fontSize: 14, lineHeight: 1.85, color: "#8C9AA6" }}>
                Organisations with verifiable ESG performance attract multilateral development finance from the IFC, AfDB, and MIGA at reduced borrowing costs. Our carbon accounting and sustainability reporting directly positions clients for international green capital access.
              </p>
            </div>
            <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
              {metrics.map((m) => (
                <div key={m.value} style={{ padding: "24px 28px", border: `1px solid ${m.color}25`, borderRadius: 12, background: `${m.color}06`, display: "flex", gap: 20, alignItems: "center" }}>
                  <div style={{ fontFamily: "var(--font-archivo)", fontWeight: 900, fontSize: 34, color: m.color, lineHeight: 1, flexShrink: 0, letterSpacing: "-0.02em" }}>{m.value}</div>
                  <div style={{ fontSize: 13, lineHeight: 1.65, color: "#A9B2BA" }}>{m.label}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section style={{ padding: "72px 32px", maxWidth: 1280, margin: "0 auto" }}>
        <div style={{ padding: "56px 48px", background: "linear-gradient(135deg, rgba(76,175,80,0.09) 0%, rgba(76,175,80,0.02) 100%)", border: "1px solid rgba(76,175,80,0.22)", borderRadius: 16, display: "flex", flexWrap: "wrap", gap: 32, justifyContent: "space-between", alignItems: "center" }}>
          <div>
            <h3 style={{ fontFamily: "var(--font-archivo)", fontWeight: 800, fontSize: 22, color: "#ECECE8", marginBottom: 10 }}>Ready to strengthen your ESG position?</h3>
            <p style={{ fontSize: 14, color: "#8C9AA6", maxWidth: 480 }}>Let us build a tailored ESG compliance roadmap aligned to your operational context, investor requirements, and Ghana&apos;s regulatory landscape.</p>
          </div>
          <Link href="/contact" style={{ background: "#4CAF50", color: "#080A0F", fontWeight: 700, fontSize: 15, padding: "14px 32px", borderRadius: 8, textDecoration: "none", whiteSpace: "nowrap", display: "inline-block", transition: "opacity 0.15s" }}>
            Request ESG Advisory →
          </Link>
        </div>
      </section>
    </div>
  );
}
