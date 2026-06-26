import Link from "next/link";
import PageHero from "@/components/PageHero";

const values = [
  {
    num: "01", name: "Safety First", color: "#FF5A1F",
    desc: "Enforcing absolute stop-work authority, rigorous job hazard analyses (JHA), and zero-harm goals across all high-risk midstream environments.",
    bullets: ["Zero-harm mindset", "Rigorous JHA protocols", "HSE compliance", "Environmental protection", "Workforce wellbeing"],
  },
  {
    num: "02", name: "Technical Precision", color: "#4FA3E0",
    desc: "Strict adherence to NACE/AMPP, API, ASME, and ISO specifications, supported by precision instrumentation and certified field inspectors.",
    bullets: ["Quality assurance", "Asset integrity", "Engineering excellence", "Inspection systems", "Data-driven decisions"],
  },
  {
    num: "03", name: "Sustainability", color: "#4CAF50",
    desc: "Supporting responsible infrastructure development by integrating environmental stewardship, ESG principles, and energy transition readiness.",
    bullets: ["ESG integration", "Resource efficiency", "Climate resilience", "Energy transition", "Long-term value creation"],
  },
  {
    num: "04", name: "Local Stewardship", color: "#F5A623",
    desc: "Maximising Ghanaian engineering talent, keeping domestic supply chains local, and supporting the Petroleum Commission's long-term targets.",
    bullets: ["Local content development", "Talent cultivation", "Supply chain localisation", "Technology transfer", "Community impact"],
  },
];

const team = [
  { role: "Technical Director", focus: "Asset integrity & corrosion engineering" },
  { role: "HSEQ Manager", focus: "Safety management systems & compliance" },
  { role: "ESG Advisory Lead", focus: "GRI, SASB, TCFD frameworks" },
  { role: "Field Operations Lead", focus: "Site deployment & quality control" },
  { role: "Project Coordination", focus: "Scheduling, reporting & delivery oversight" },
];

export default function AboutPage() {
  return (
    <div style={{ background: "#080A0F" }}>

      <PageHero
        label="Section 2 · Who We Are"
        title={<>Ghana&apos;s specialist<br /><span style={{ color: "#FF5A1F" }}>energy engineering</span> firm.</>}
        subtitle="Blackridge Energy Services is a 100% Ghanaian-owned corporate entity established to provide premium engineering support, specialised industrial protective coatings, asset life-extension services, QA/QC inspections, and comprehensive sustainability advisory."
        bgImage="https://images.unsplash.com/photo-1504307651254-35680f356dfd?auto=format&fit=crop&w=1920&q=80"
        accentSide="right"
      />

      {/* ── MISSION & VISION ─────────────────────── */}
      <section style={{ position: "relative", background: "#0C0E14", borderTop: "1px solid rgba(255,255,255,0.06)" }}>
        <div className="dot-grid" style={{ position: "absolute", inset: 0, opacity: 0.4, pointerEvents: "none" }} />
        <div style={{ position: "relative", zIndex: 1, padding: "80px 32px", maxWidth: 1280, margin: "0 auto" }}>
          <div className="label" style={{ marginBottom: 40 }}>Corporate Identity & Strategic Foundation</div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))", gap: 20 }}>
            {[
              {
                tag: "Mission",
                text: "To safeguard critical industrial assets and deliver innovative energy solutions through uncompromised safety, technological excellence, and robust ESG frameworks — ensuring long-term operational resilience for our clients.",
              },
              {
                tag: "Vision",
                text: "To be recognised as West Africa's premier technical partner for asset integrity and energy transition services by 2036 — celebrated for local talent development and international quality standards.",
              },
            ].map((m) => (
              <div key={m.tag} className="card-gb" style={{ padding: "44px 40px" }}>
                <div className="label" style={{ marginBottom: 20 }}>{m.tag}</div>
                <div className="accent-line" style={{ marginBottom: 24 }} />
                <p style={{ fontFamily: "var(--font-archivo)", fontWeight: 600, fontSize: 17, lineHeight: 1.65, color: "#ECECE8" }}>{m.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── CORE VALUES ──────────────────────────── */}
      <section style={{ position: "relative", background: "#080A0F" }}>
        <div className="grid-bg" style={{ position: "absolute", inset: 0, opacity: 0.5, pointerEvents: "none" }} />
        <div style={{ position: "absolute", top: "40%", left: "50%", width: 800, height: 800, background: "radial-gradient(circle, rgba(255,90,31,0.05) 0%, transparent 65%)", transform: "translate(-50%,-50%)", pointerEvents: "none" }} />

        <div style={{ position: "relative", zIndex: 1, padding: "100px 32px", maxWidth: 1280, margin: "0 auto" }}>
          <div className="label" style={{ marginBottom: 16 }}>Core Values</div>
          <h2 style={{ fontFamily: "var(--font-archivo)", fontWeight: 800, fontSize: "clamp(26px, 4vw, 44px)", color: "#ECECE8", lineHeight: 1.1, marginBottom: 64 }}>
            Guiding our actions.<br />Building Ghana&apos;s energy future.
          </h2>

          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(280px, 1fr))", gap: 20 }}>
            {values.map((v) => (
              <div
                key={v.num}
                style={{
                  padding: "36px 30px",
                  border: `1px solid ${v.color}28`,
                  borderRadius: 14,
                  background: `${v.color}08`,
                  position: "relative",
                  overflow: "hidden",
                }}
              >
                {/* Big ghost number */}
                <div style={{ position: "absolute", bottom: -16, right: 8, fontFamily: "var(--font-archivo)", fontWeight: 900, fontSize: 100, color: "transparent", WebkitTextStroke: `1px ${v.color}12`, lineHeight: 1, userSelect: "none", pointerEvents: "none" }}>
                  {v.num}
                </div>
                <div style={{ position: "relative", zIndex: 1 }}>
                  <div style={{ width: 40, height: 40, borderRadius: 10, background: v.color, display: "flex", alignItems: "center", justifyContent: "center", marginBottom: 20, fontFamily: "var(--font-mono)", fontSize: 12, color: "#080A0F", fontWeight: 700 }}>
                    {v.num}
                  </div>
                  <h3 style={{ fontFamily: "var(--font-archivo)", fontWeight: 800, fontSize: 20, color: "#ECECE8", marginBottom: 12 }}>{v.name}</h3>
                  <p style={{ fontSize: 13, lineHeight: 1.7, color: "#8C9AA6", marginBottom: 20 }}>{v.desc}</p>
                  <ul style={{ listStyle: "none", display: "flex", flexDirection: "column", gap: 8 }}>
                    {v.bullets.map((b) => (
                      <li key={b} style={{ display: "flex", alignItems: "center", gap: 8, fontSize: 12, color: "#A9B2BA" }}>
                        <span style={{ width: 4, height: 4, background: v.color, borderRadius: "50%", flexShrink: 0 }} />{b}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── INSTITUTIONAL DESIGN ─────────────────── */}
      <section style={{ position: "relative", background: "#080D18", borderTop: "1px solid rgba(255,255,255,0.06)" }}>
        <div className="stripe-bg" style={{ position: "absolute", inset: 0, pointerEvents: "none" }} />
        <div style={{ position: "absolute", left: 0, top: 0, width: 3, height: "100%", background: "linear-gradient(to bottom, transparent, rgba(255,90,31,0.6), transparent)" }} />

        <div style={{ position: "relative", zIndex: 1, padding: "100px 32px", maxWidth: 1280, margin: "0 auto" }}>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))", gap: 72, alignItems: "start" }}>
            <div>
              <div className="label" style={{ marginBottom: 20 }}>Institutional Design</div>
              <div className="accent-line" style={{ marginBottom: 28 }} />
              <h2 style={{ fontFamily: "var(--font-archivo)", fontWeight: 800, fontSize: "clamp(24px, 3vw, 38px)", color: "#ECECE8", lineHeight: 1.15, marginBottom: 24 }}>
                Global standards.<br />Local anchoring.
              </h2>
              <p style={{ fontSize: 14, lineHeight: 1.85, color: "#8C9AA6", marginBottom: 16 }}>
                Our institutional design matches the strict standards of global engineering practices while ensuring that substantial economic value and engineering capabilities remain within Ghana.
              </p>
              <p style={{ fontSize: 14, lineHeight: 1.85, color: "#8C9AA6" }}>
                We do not look at operations through a transactional lens but rather as long-term partners in secure national energy logistics — committed to the 2026–2036 strategic horizon.
              </p>
            </div>

            <div>
              <div className="label" style={{ marginBottom: 20 }}>Leadership Structure</div>
              <div style={{ background: "rgba(255,255,255,0.02)", border: "1px solid rgba(255,255,255,0.07)", borderRadius: 14, overflow: "hidden" }}>
                {team.map((t, i) => (
                  <div
                    key={t.role}
                    style={{
                      display: "flex",
                      gap: 16,
                      alignItems: "center",
                      padding: "20px 24px",
                      borderBottom: i < team.length - 1 ? "1px solid rgba(255,255,255,0.06)" : "none",
                      background: i % 2 === 0 ? "transparent" : "rgba(255,255,255,0.015)",
                    }}
                  >
                    <div style={{ fontFamily: "var(--font-mono)", fontSize: 10, color: "rgba(255,90,31,0.5)", width: 24, flexShrink: 0 }}>{String(i + 1).padStart(2, "0")}</div>
                    <div>
                      <div style={{ fontWeight: 700, fontSize: 14, color: "#ECECE8", marginBottom: 2 }}>{t.role}</div>
                      <div style={{ fontSize: 11, color: "#8C9AA6", fontFamily: "var(--font-mono)", letterSpacing: "0.04em" }}>{t.focus}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── CTA ──────────────────────────────────── */}
      <section style={{ padding: "80px 32px", maxWidth: 1280, margin: "0 auto" }}>
        <div style={{ padding: "56px 48px", background: "linear-gradient(135deg, rgba(255,90,31,0.10) 0%, rgba(255,90,31,0.03) 100%)", border: "1px solid rgba(255,90,31,0.20)", borderRadius: 16, display: "flex", flexWrap: "wrap", gap: 32, justifyContent: "space-between", alignItems: "center" }}>
          <div>
            <p style={{ fontFamily: "var(--font-archivo)", fontWeight: 800, fontSize: 22, color: "#ECECE8", marginBottom: 8 }}>Ready to explore a partnership?</p>
            <p style={{ fontSize: 14, color: "#8C9AA6" }}>Learn how Blackridge aligns with your operational and strategic goals.</p>
          </div>
          <div style={{ display: "flex", gap: 14, flexWrap: "wrap" }}>
            <Link href="/capabilities" className="btn-primary" style={{ fontSize: 14, padding: "12px 28px" }}>View Capabilities</Link>
            <Link href="/contact" className="btn-ghost" style={{ fontSize: 14, fontWeight: 600, padding: "12px 28px" }}>Contact Us</Link>
          </div>
        </div>
      </section>
    </div>
  );
}
