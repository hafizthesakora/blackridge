import Link from "next/link";
import Image from "next/image";
import PageHero from "@/components/PageHero";

const projects = [
  {
    id: "metlen", num: "01",
    name: "METLEN Energy from Waste Facility",
    category: "Industrial Coatings · Steel Protection",
    image: "https://images.unsplash.com/photo-1504307651254-35680f356dfd?auto=format&fit=crop&w=1200&q=80",
    scope: "Execution of high-durability coating systems across structural steel frameworks, pipe spools, and processing systems. Technical inspection and validation of coating thickness and structural adhesion under high thermal load environments.",
    takeaway: "Demonstrated mastery of asset life extension in aggressive industrial environments. Direct application to multi-product depot pipe systems.",
    tags: ["Structural Steel", "High-Thermal Coatings", "Pipe Spools", "DFT Validation"],
    accent: "#FF5A1F",
  },
  {
    id: "bridge-power", num: "02",
    name: "Bridge Power Project — Tema",
    category: "Fuel Storage · Tank Rehabilitation",
    image: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?auto=format&fit=crop&w=1200&q=80",
    scope: "Comprehensive blasting, internal coating, and external protection of major industrial fuel storage tanks, complex boiler units, water treatment infrastructure, and high-pressure fuel pipe networks.",
    takeaway: "Direct relevance to strategic fuel reserves. Confirms capability to handle massive fuel terminal rehabilitation programs.",
    tags: ["Industrial Tanks", "Boiler Units", "Fuel Pipe Networks", "Water Treatment"],
    accent: "#4FA3E0",
  },
  {
    id: "gpha", num: "03",
    name: "Ghana Ports & Harbours Authority",
    category: "Marine Corrosion · Coastal Infrastructure",
    image: "https://images.unsplash.com/photo-1578662996442-48f60103fc96?auto=format&fit=crop&w=1200&q=80",
    scope: "Structural assessment and complete lighthouse rehabilitation. Development of marine-grade corrosion shielding to withstand intense maritime salt spray and atmospheric weathering.",
    takeaway: "Applicable to marine assets, offshore loading platforms, and coastal reception pipelines.",
    tags: ["Marine Grade Coatings", "Salt-Spray Resistance", "Structural Assessment", "Lighthouse Rehab"],
    accent: "#4CAF50",
  },
  {
    id: "ghacem", num: "04",
    name: "GHACEM Marine Corrosion Project",
    category: "Marine Docking · Heavy Industrial Coatings",
    image: "https://images.unsplash.com/photo-1473341304170-971dccb5ac1e?auto=format&fit=crop&w=1200&q=80",
    scope: "Specialised surface preparation and application of heavy-duty industrial coatings on marine docking infrastructure subjected to high mechanical abrasion and tidal action.",
    takeaway: "Proves deep capacity in protective engineering for marine-facing offloading assets.",
    tags: ["Heavy-Duty Coatings", "Marine Docking", "Tidal Environment", "Mechanical Abrasion"],
    accent: "#F5A623",
  },
];

const sectors = [
  { label: "Downstream Oil & Gas", count: "4+" },
  { label: "Marine & Coastal", count: "2+" },
  { label: "Industrial Processing", count: "3+" },
  { label: "Power Generation", count: "2+" },
];

export default function PortfolioPage() {
  return (
    <div style={{ background: "#080A0F" }}>

      <PageHero
        label="Section 5 · Experience & Project Portfolio"
        title={<>Proven technical precision<br />under <span style={{ color: "#FF5A1F" }}>complex conditions.</span></>}
        subtitle="Our track record across high-value energy and heavy industrial installations highlights Blackridge's capacity to deliver technical precision where the stakes are highest."
        bgImage="https://images.unsplash.com/photo-1611534851870-1849c98b1e17?auto=format&fit=crop&w=1920&q=80"
        accentSide="left"
      />

      {/* Sector stats */}
      <section style={{ position: "relative", background: "#0C0E14", borderTop: "1px solid rgba(255,255,255,0.06)" }}>
        <div className="dot-grid" style={{ position: "absolute", inset: 0, opacity: 0.4, pointerEvents: "none" }} />
        <div style={{ position: "relative", zIndex: 1, padding: "64px 32px", maxWidth: 1280, margin: "0 auto" }}>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(180px, 1fr))", gap: 16 }}>
            {sectors.map((s) => (
              <div key={s.label} className="stat-card" style={{ padding: "32px 28px" }}>
                <div style={{ fontFamily: "var(--font-archivo)", fontWeight: 900, fontSize: 44, color: "#FF5A1F", lineHeight: 1, marginBottom: 10, letterSpacing: "-0.02em" }}>{s.count}</div>
                <div style={{ fontFamily: "var(--font-mono)", fontSize: 10, letterSpacing: "0.10em", color: "#8C9AA6", textTransform: "uppercase" }}>{s.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Projects */}
      <div style={{ maxWidth: 1280, margin: "0 auto", padding: "80px 32px" }}>
        <div style={{ display: "flex", flexDirection: "column", gap: 32 }}>
          {projects.map((p, idx) => (
            <div
              key={p.id}
              id={p.id}
              style={{
                borderRadius: 20,
                border: `1px solid ${p.accent}18`,
                background: `${p.accent}04`,
                overflow: "hidden",
                position: "relative",
              }}
            >
              {/* Left accent bar */}
              <div style={{ position: "absolute", top: 0, left: 0, width: 3, height: "100%", background: `linear-gradient(to bottom, ${p.accent}, transparent)`, zIndex: 2 }} />

              {/* Image + content layout */}
              <div style={{ display: "grid", gridTemplateColumns: idx % 2 === 0 ? "1fr 1.8fr" : "1.8fr 1fr" }}>

                {/* Image panel */}
                {idx % 2 !== 0 && (
                  <div style={{ position: "relative", minHeight: 340, overflow: "hidden" }}>
                    <Image
                      src={p.image}
                      alt={p.name}
                      fill
                      style={{ objectFit: "cover", objectPosition: "center" }}
                    />
                    <div style={{ position: "absolute", inset: 0, background: `linear-gradient(90deg, rgba(8,10,15,0.5) 0%, transparent 50%)` }} />
                    {/* Category badge */}
                    <div style={{ position: "absolute", bottom: 20, right: 20 }}>
                      <span style={{ fontFamily: "var(--font-mono)", fontSize: 9, letterSpacing: "0.10em", color: "#ECECE8", background: "rgba(8,10,15,0.82)", backdropFilter: "blur(8px)", padding: "6px 12px", borderRadius: 100, border: `1px solid ${p.accent}40`, textTransform: "uppercase" }}>{p.category}</span>
                    </div>
                  </div>
                )}

                {/* Text panel */}
                <div style={{ padding: "48px 44px", position: "relative" }}>
                  {/* Ghost num */}
                  <div style={{ position: "absolute", right: 20, bottom: -10, fontFamily: "var(--font-archivo)", fontWeight: 900, fontSize: 140, color: "transparent", WebkitTextStroke: `1px ${p.accent}08`, lineHeight: 1, userSelect: "none" }}>{p.num}</div>
                  <div style={{ position: "relative", zIndex: 1 }}>
                    <div style={{ fontFamily: "var(--font-mono)", fontSize: 11, letterSpacing: "0.12em", color: `${p.accent}99`, marginBottom: 16 }}>{p.num} · {p.category}</div>
                    <h2 style={{ fontFamily: "var(--font-archivo)", fontWeight: 800, fontSize: "clamp(20px, 2.5vw, 28px)", color: "#ECECE8", lineHeight: 1.2, marginBottom: 20 }}>{p.name}</h2>
                    <p style={{ fontSize: 14, lineHeight: 1.8, color: "#A9B2BA", marginBottom: 24 }}>{p.scope}</p>
                    <div style={{ padding: "18px 20px", background: `${p.accent}0A`, border: `1px solid ${p.accent}22`, borderRadius: 10, marginBottom: 24 }}>
                      <div style={{ fontFamily: "var(--font-mono)", fontSize: 10, letterSpacing: "0.10em", color: p.accent, marginBottom: 8, textTransform: "uppercase" }}>Strategic Takeaway</div>
                      <p style={{ fontSize: 13, lineHeight: 1.65, color: "#ECECE8" }}>{p.takeaway}</p>
                    </div>
                    <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
                      {p.tags.map((tag) => (
                        <span key={tag} style={{ fontFamily: "var(--font-mono)", fontSize: 10, letterSpacing: "0.08em", color: "#8C9AA6", background: "rgba(255,255,255,0.05)", border: "1px solid rgba(255,255,255,0.10)", borderRadius: 100, padding: "5px 12px" }}>{tag}</span>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Image panel (even rows on right) */}
                {idx % 2 === 0 && (
                  <div style={{ position: "relative", minHeight: 340, overflow: "hidden" }}>
                    <Image
                      src={p.image}
                      alt={p.name}
                      fill
                      style={{ objectFit: "cover", objectPosition: "center" }}
                    />
                    <div style={{ position: "absolute", inset: 0, background: `linear-gradient(270deg, rgba(8,10,15,0.3) 0%, transparent 50%)` }} />
                    <div style={{ position: "absolute", bottom: 20, left: 20 }}>
                      <span style={{ fontFamily: "var(--font-mono)", fontSize: 9, letterSpacing: "0.10em", color: "#ECECE8", background: "rgba(8,10,15,0.82)", backdropFilter: "blur(8px)", padding: "6px 12px", borderRadius: 100, border: `1px solid ${p.accent}40`, textTransform: "uppercase" }}>{p.category}</span>
                    </div>
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Safety commitment */}
      <section style={{ position: "relative", overflow: "hidden", minHeight: 300, display: "flex", alignItems: "center" }}>
        <Image
          src="https://images.unsplash.com/photo-1581093450021-4a7360e9a6b5?auto=format&fit=crop&w=1920&q=80"
          alt="Industrial facility"
          fill
          style={{ objectFit: "cover", objectPosition: "center" }}
        />
        <div style={{ position: "absolute", inset: 0, background: "rgba(8,10,15,0.92)" }} />
        <div className="grid-bg" style={{ position: "absolute", inset: 0, opacity: 0.3, pointerEvents: "none" }} />
        <div style={{ position: "relative", zIndex: 1, padding: "80px 32px", maxWidth: 1280, margin: "0 auto", width: "100%", textAlign: "center" }}>
          <div className="label" style={{ marginBottom: 20, display: "block" }}>Safety Commitment</div>
          <div className="divider-gradient" style={{ maxWidth: 300, margin: "0 auto 40px" }} />
          <blockquote style={{ fontFamily: "var(--font-archivo)", fontWeight: 700, fontSize: "clamp(18px, 2.5vw, 28px)", color: "#ECECE8", lineHeight: 1.45, maxWidth: 820, margin: "0 auto" }}>
            &ldquo;We target zero injuries, zero environmental spill incidents, and 100% specification adherence across all site deployments.&rdquo;
          </blockquote>
        </div>
      </section>

      {/* CTA */}
      <section style={{ padding: "72px 32px", maxWidth: 1280, margin: "0 auto" }}>
        <div style={{ display: "flex", flexWrap: "wrap", gap: 24, justifyContent: "space-between", alignItems: "center" }}>
          <div>
            <p style={{ fontFamily: "var(--font-archivo)", fontWeight: 700, fontSize: 20, color: "#ECECE8", marginBottom: 8 }}>Interested in how Blackridge can support your next project?</p>
            <p style={{ fontSize: 14, color: "#8C9AA6" }}>Get in touch to discuss your specific infrastructure challenges.</p>
          </div>
          <div style={{ display: "flex", gap: 14, flexWrap: "wrap" }}>
            <Link href="/capabilities" className="btn-primary" style={{ fontSize: 14, padding: "12px 28px" }}>Our Capabilities</Link>
            <Link href="/contact" className="btn-ghost" style={{ fontSize: 14, fontWeight: 600, padding: "12px 28px" }}>Contact Us</Link>
          </div>
        </div>
      </section>
    </div>
  );
}
