import Link from "next/link";
import PageHero from "@/components/PageHero";

const phases = [
  { num: "01", title: "Mobilisation & Pre-Assessment", duration: "Week 1–2", color: "#FF5A1F", items: ["Site hazard identification and HSEQ induction", "Environmental parameter baseline measurements", "Equipment calibration and pre-deployment QC checks", "Detailed method statement and ITP finalisation", "Stakeholder alignment and schedule confirmation"] },
  { num: "02", title: "Technical Execution", duration: "Weeks 3–N", color: "#4FA3E0", items: ["Surface preparation to specified profile standards", "Coating application per approved system data sheets", "Real-time DFT monitoring and environmental logging", "Daily progress reporting with photographic evidence", "Non-conformance management and corrective actions"] },
  { num: "03", title: "Inspection & Validation", duration: "Concurrent", color: "#F5A623", items: ["Independent NACE/AMPP inspector daily surveillance", "Holiday detection scanning for all tank floor linings", "Adhesion pull-off testing per ASTM D4541", "Full batch traceability documentation", "Third-party witness inspection coordination"] },
  { num: "04", title: "Handover & Documentation", duration: "Final Phase", color: "#4CAF50", items: ["Complete quality dossier compilation", "As-applied coating system records", "Inspection certificates and test reports", "Maintenance recommendation schedules", "Lessons learned and next-phase planning support"] },
];

const hseqPolicies = [
  { title: "Stop-Work Authority", desc: "Every team member has the absolute mandate to stop any operation if unsafe acts or non-compliant equipment are detected — without fear of reprisal." },
  { title: "Environmental Safety", desc: "Strict zero-spill procedures govern all abrasive blasting and solvent handling operations near waterways and soil banks." },
  { title: "Quality Assurance Systems", desc: "Calibrated inspection equipment tracking environmental parameters ensures coating systems achieve maximum chemical lifetimes." },
  { title: "Hazardous Area Certifications", desc: "All field staff undergo regular medical surveillance and specialized hazardous area certifications for downstream petroleum environments." },
  { title: "PPE & Respiratory Protection", desc: "Full respiratory protection, impermeable PPE, and specialized scaffolding safety systems deployed on all elevated or confined space operations." },
  { title: "Waste Management", desc: "Controlled disposal of abrasive blast media, used solvent containers, and coating materials through approved hazardous waste contractors." },
];

const enablers = ["Open Communication & Transparency", "Shared Data & Insights", "Aligned Processes & Systems", "Continuous Improvement & Innovation", "Capacity Building & Knowledge Transfer", "Integrity, Ethics & Accountability"];

export default function DeliveryPage() {
  return (
    <div style={{ background: "#080A0F" }}>

      <PageHero
        label="Sections 8–9 · HSEQ & Delivery Model"
        title={<>HSEQ is not a paper exercise.<br /><span style={{ color: "#FF5A1F" }}>It dictates our daily workflow.</span></>}
        subtitle="Operating within hazardous downstream environments demands uncompromised adherence to international health and safety protocols. Blackridge integrates HSEQ into every phase of project delivery."
        bgImage="https://images.unsplash.com/photo-1504439904031-93ded9f93e4e?auto=format&fit=crop&w=1920&q=80"
        accentSide="right"
      />

      {/* Safety commitment */}
      <section style={{ position: "relative", background: "#0C0E14", borderTop: "1px solid rgba(255,255,255,0.06)" }}>
        <div className="dot-grid" style={{ position: "absolute", inset: 0, opacity: 0.4, pointerEvents: "none" }} />
        <div style={{ position: "relative", zIndex: 1, padding: "64px 32px", maxWidth: 1280, margin: "0 auto" }}>
          <div style={{ padding: "48px 52px", background: "rgba(255,90,31,0.07)", border: "1px solid rgba(255,90,31,0.25)", borderRadius: 16, borderLeft: "4px solid #FF5A1F", position: "relative", overflow: "hidden" }}>
            <div style={{ position: "absolute", top: "50%", right: 40, transform: "translateY(-50%)", fontFamily: "var(--font-archivo)", fontWeight: 900, fontSize: 120, color: "transparent", WebkitTextStroke: "1px rgba(255,90,31,0.06)", lineHeight: 1, userSelect: "none" }}>ZERO</div>
            <div className="label" style={{ marginBottom: 14 }}>Safety Commitment</div>
            <p style={{ fontFamily: "var(--font-archivo)", fontWeight: 700, fontSize: "clamp(17px, 2.5vw, 24px)", color: "#ECECE8", lineHeight: 1.5, maxWidth: 780, position: "relative", zIndex: 1 }}>
              &ldquo;We target zero injuries, zero environmental spill incidents, and 100% specification adherence across all site deployments.&rdquo;
            </p>
          </div>
        </div>
      </section>

      {/* HSEQ policies */}
      <section style={{ position: "relative", background: "#080A0F" }}>
        <div className="grid-bg" style={{ position: "absolute", inset: 0, opacity: 0.4, pointerEvents: "none" }} />
        <div style={{ position: "relative", zIndex: 1, padding: "80px 32px", maxWidth: 1280, margin: "0 auto" }}>
          <div className="label" style={{ marginBottom: 16 }}>HSEQ Policies</div>
          <h2 style={{ fontFamily: "var(--font-archivo)", fontWeight: 800, fontSize: "clamp(24px, 3.5vw, 40px)", color: "#ECECE8", lineHeight: 1.1, marginBottom: 48 }}>
            Uncompromised standards on every site.
          </h2>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(280px, 1fr))", gap: 16 }}>
            {hseqPolicies.map((policy, i) => (
              <div key={policy.title} className="card" style={{ padding: "32px 28px" }}>
                <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 16 }}>
                  <div style={{ width: 36, height: 36, borderRadius: 10, background: "rgba(255,90,31,0.12)", border: "1px solid rgba(255,90,31,0.25)", display: "flex", alignItems: "center", justifyContent: "center", fontFamily: "var(--font-mono)", fontSize: 11, color: "#FF5A1F", flexShrink: 0 }}>
                    {String(i + 1).padStart(2, "0")}
                  </div>
                  <h3 style={{ fontFamily: "var(--font-archivo)", fontWeight: 700, fontSize: 15, color: "#ECECE8" }}>{policy.title}</h3>
                </div>
                <p style={{ fontSize: 13, lineHeight: 1.75, color: "#8C9AA6" }}>{policy.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4-phase delivery */}
      <section style={{ position: "relative", background: "#080D18", borderTop: "1px solid rgba(255,255,255,0.06)" }}>
        <div className="stripe-bg" style={{ position: "absolute", inset: 0, pointerEvents: "none" }} />
        <div style={{ position: "relative", zIndex: 1, padding: "80px 32px", maxWidth: 1280, margin: "0 auto" }}>
          <div className="label" style={{ marginBottom: 16 }}>Our Delivery Model</div>
          <h2 style={{ fontFamily: "var(--font-archivo)", fontWeight: 800, fontSize: "clamp(24px, 3.5vw, 40px)", color: "#ECECE8", lineHeight: 1.1, marginBottom: 56 }}>
            Four-phase project execution framework.
          </h2>

          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(260px, 1fr))", gap: 16 }}>
            {phases.map((phase) => (
              <div key={phase.num} style={{ padding: "36px 30px", border: `1px solid ${phase.color}22`, borderRadius: 14, background: `${phase.color}06`, position: "relative", overflow: "hidden" }}>
                <div style={{ position: "absolute", top: 0, left: 0, right: 0, height: 3, background: `linear-gradient(90deg, ${phase.color}, transparent)` }} />
                <div style={{ position: "absolute", bottom: -14, right: 8, fontFamily: "var(--font-archivo)", fontWeight: 900, fontSize: 80, color: "transparent", WebkitTextStroke: `1px ${phase.color}10`, lineHeight: 1, userSelect: "none" }}>
                  {phase.num}
                </div>
                <div style={{ position: "relative", zIndex: 1 }}>
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 20 }}>
                    <div style={{ width: 36, height: 36, borderRadius: 10, background: phase.color, display: "flex", alignItems: "center", justifyContent: "center", fontFamily: "var(--font-mono)", fontSize: 12, color: "#080A0F", fontWeight: 700 }}>
                      {phase.num}
                    </div>
                    <span style={{ fontFamily: "var(--font-mono)", fontSize: 9, letterSpacing: "0.10em", color: "#8C9AA6", background: "rgba(255,255,255,0.06)", padding: "4px 10px", borderRadius: 100, border: "1px solid rgba(255,255,255,0.08)", textTransform: "uppercase" }}>
                      {phase.duration}
                    </span>
                  </div>
                  <h3 style={{ fontFamily: "var(--font-archivo)", fontWeight: 700, fontSize: 17, color: "#ECECE8", marginBottom: 20, lineHeight: 1.3 }}>{phase.title}</h3>
                  <ul style={{ listStyle: "none", display: "flex", flexDirection: "column", gap: 10 }}>
                    {phase.items.map((item) => (
                      <li key={item} style={{ display: "flex", gap: 10, alignItems: "flex-start" }}>
                        <span style={{ width: 4, height: 4, background: phase.color, borderRadius: "50%", flexShrink: 0, marginTop: 7 }} />
                        <span style={{ fontSize: 12, lineHeight: 1.65, color: "#8C9AA6" }}>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Collaboration enablers */}
      <section style={{ position: "relative", background: "#0C0E14", borderTop: "1px solid rgba(255,255,255,0.06)", padding: "64px 32px" }}>
        <div className="dot-grid" style={{ position: "absolute", inset: 0, opacity: 0.4, pointerEvents: "none" }} />
        <div style={{ position: "relative", zIndex: 1, maxWidth: 1280, margin: "0 auto" }}>
          <div className="label" style={{ marginBottom: 20 }}>Collaboration Enablers</div>
          <p style={{ fontSize: 15, lineHeight: 1.75, color: "#8C9AA6", maxWidth: 580, marginBottom: 36 }}>
            Blackridge works as an extension of your teams — providing practical technical expertise, ESG integration, and operational support to deliver measurable, sustainable results.
          </p>
          <div style={{ display: "flex", flexWrap: "wrap", gap: 10 }}>
            {enablers.map((e) => (
              <div key={e} style={{ display: "flex", alignItems: "center", gap: 8, padding: "10px 18px", border: "1px solid rgba(255,255,255,0.10)", borderRadius: 100, background: "rgba(255,255,255,0.04)" }}>
                <span style={{ width: 5, height: 5, background: "#FF5A1F", borderRadius: "50%" }} />
                <span style={{ fontSize: 13, color: "#ECECE8", fontWeight: 500 }}>{e}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section style={{ padding: "72px 32px", maxWidth: 1280, margin: "0 auto" }}>
        <div style={{ display: "flex", flexWrap: "wrap", gap: 24, justifyContent: "space-between", alignItems: "center" }}>
          <div>
            <p style={{ fontFamily: "var(--font-archivo)", fontWeight: 700, fontSize: 20, color: "#ECECE8", marginBottom: 8 }}>See our track record in action.</p>
            <p style={{ fontSize: 14, color: "#8C9AA6" }}>Explore completed projects demonstrating our delivery model at scale.</p>
          </div>
          <div style={{ display: "flex", gap: 14, flexWrap: "wrap" }}>
            <Link href="/portfolio" className="btn-primary" style={{ fontSize: 14, padding: "12px 28px" }}>View Portfolio</Link>
            <Link href="/contact" className="btn-ghost" style={{ fontSize: 14, fontWeight: 600, padding: "12px 28px" }}>Contact Us</Link>
          </div>
        </div>
      </section>
    </div>
  );
}
