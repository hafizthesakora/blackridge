import Link from "next/link";
import Image from "next/image";

const IMGS = {
  heroBg:       "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?auto=format&fit=crop&w=1920&q=80",
  inspectionBg: "https://images.unsplash.com/photo-1504307651254-35680f356dfd?auto=format&fit=crop&w=1200&q=80",
  projects: [
    "https://images.unsplash.com/photo-1504307651254-35680f356dfd?auto=format&fit=crop&w=800&q=75",
    "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?auto=format&fit=crop&w=800&q=75",
    "https://images.unsplash.com/photo-1578662996442-48f60103fc96?auto=format&fit=crop&w=800&q=75",
    "https://images.unsplash.com/photo-1473341304170-971dccb5ac1e?auto=format&fit=crop&w=800&q=75",
  ],
};

const stats = [
  { value: "100%", label: "Ghanaian-Owned" },
  { value: "5+", label: "Core Service Lines" },
  { value: "2036", label: "Strategic Horizon" },
  { value: "Zero", label: "Harm Target" },
];

const services = [
  { num: "01", title: "Energy Infrastructure Support", desc: "Pre-commissioning asset checks, full physical depot support, and structural health monitoring for pipeline manifolds and bulk loading racks.", href: "/capabilities#infrastructure" },
  { num: "02", title: "Asset Integrity & Corrosion Management", desc: "Specialised corrosion mitigation for industrial tanks, marine assets, and cross-country pipelines using advanced protective coatings.", href: "/capabilities#corrosion" },
  { num: "03", title: "Technical Inspection & QA/QC", desc: "Independent quality assurance using certified AMPP/NACE inspectors, DFT verification, holiday detection, and full documentation.", href: "/capabilities#inspection" },
  { num: "04", title: "ESG & Sustainability Services", desc: "Carbon accounting, emissions monitoring, and governance frameworks aligned to GRI, SASB, TCFD, and IFC Performance Standards.", href: "/esg" },
  { num: "05", title: "Green Transition & Alternative Fuels", desc: "Strategic engineering support for CNG storage, LNG distribution networks, solar photovoltaic integration, and biofuel blending.", href: "/capabilities#green" },
  { num: "06", title: "Capacity Building & Training", desc: "Maximising Ghanaian engineering talent through structured knowledge transfer and local supply chain development.", href: "/about#values" },
];

const projects = [
  { name: "METLEN Energy from Waste", tag: "Industrial Coatings", desc: "High-durability coating systems across structural steel frameworks, pipe spools, and processing systems under high thermal load." },
  { name: "Bridge Power Project — Tema", tag: "Fuel Terminal", desc: "Internal coating and external protection of major industrial fuel storage tanks, boiler units, and high-pressure fuel pipe networks." },
  { name: "Ghana Ports & Harbours Authority", tag: "Marine · Coastal", desc: "Marine-grade corrosion shielding and structural lighthouse rehabilitation for coastal reception infrastructure." },
  { name: "GHACEM Marine Corrosion", tag: "Marine Docking", desc: "Heavy-duty industrial coatings on marine docking infrastructure subjected to high mechanical abrasion and tidal action." },
];

export default function Home() {
  return (
    <div style={{ background: "#080A0F" }}>

      {/* ═══════════════════════════════════════════
          HERO — full-bleed background image
      ═══════════════════════════════════════════ */}
      <section style={{ position: "relative", minHeight: "100vh", display: "flex", flexDirection: "column", justifyContent: "center", overflow: "hidden" }}>

        {/* Photo */}
        <Image
          src={IMGS.heroBg}
          alt="Blackridge Energy — industrial oil storage facility"
          fill
          style={{ objectFit: "cover", objectPosition: "center 40%" }}
          priority
        />

        {/* Dark gradient overlay — stronger on left for readability */}
        <div style={{ position: "absolute", inset: 0, background: "linear-gradient(105deg, rgba(8,10,15,0.97) 0%, rgba(8,10,15,0.92) 45%, rgba(8,10,15,0.60) 100%)" }} />

        {/* Grid over photo */}
        <div className="grid-bg" style={{ position: "absolute", inset: 0, opacity: 0.3, pointerEvents: "none" }} />

        {/* Orange glow */}
        <div style={{ position: "absolute", top: "20%", left: "50%", width: 900, height: 900, background: "radial-gradient(circle, rgba(255,90,31,0.08) 0%, transparent 60%)", pointerEvents: "none", transform: "translate(-50%,-50%)" }} />

        {/* Vertical accent lines */}
        <div style={{ position: "absolute", top: 0, right: "14%", width: 1, height: "65%", background: "linear-gradient(to bottom, transparent, rgba(255,90,31,0.25), transparent)", pointerEvents: "none" }} />
        <div style={{ position: "absolute", top: 0, right: "calc(14% + 18px)", width: 1, height: "40%", background: "linear-gradient(to bottom, transparent, rgba(255,90,31,0.10), transparent)", pointerEvents: "none" }} />

        {/* Ghost watermark */}
        <div style={{ position: "absolute", right: "-2%", top: "50%", transform: "translateY(-50%)", fontFamily: "var(--font-archivo)", fontWeight: 900, fontSize: "clamp(120px, 18vw, 280px)", letterSpacing: "-0.05em", color: "transparent", WebkitTextStroke: "1px rgba(255,255,255,0.03)", userSelect: "none", pointerEvents: "none", lineHeight: 1, whiteSpace: "nowrap" }}>
          BES
        </div>

        {/* Content */}
        <div style={{ position: "relative", zIndex: 2, maxWidth: 1280, margin: "0 auto", padding: "100px 32px 120px", width: "100%" }}>

          <div className="fade-in" style={{ marginBottom: 36 }}>
            <div className="badge">
              <span className="badge-dot" />
              STRATEGIC CAPABILITY PROFILE · 2026–2036
            </div>
          </div>

          <div style={{ maxWidth: 860 }}>
            <div className="fade-up delay-100" style={{ fontFamily: "var(--font-mono)", fontSize: 12, letterSpacing: "0.14em", color: "#8C9AA6", marginBottom: 20, textTransform: "uppercase" }}>
              100% Ghanaian-Owned Engineering
            </div>
            <h1 className="fade-up delay-200" style={{ fontFamily: "var(--font-archivo)", fontWeight: 900, fontSize: "clamp(48px, 8vw, 96px)", lineHeight: 0.95, letterSpacing: "-0.03em", color: "#ECECE8", marginBottom: 32 }}>
              Powering<br />
              <span style={{ color: "#FF5A1F", position: "relative", display: "inline-block" }}>
                Safe
                <svg style={{ position: "absolute", bottom: -6, left: 0, width: "100%" }} height="4" viewBox="0 0 100 4" preserveAspectRatio="none">
                  <rect width="100" height="4" fill="url(#ul)" rx="2"/>
                  <defs><linearGradient id="ul" x1="0" x2="1"><stop offset="0" stopColor="#FF5A1F"/><stop offset="1" stopColor="transparent"/></linearGradient></defs>
                </svg>
              </span>{" "}Operations.
            </h1>
            <p className="fade-up delay-300" style={{ fontSize: "clamp(16px, 1.8vw, 20px)", lineHeight: 1.75, color: "#A9B2BA", maxWidth: 580, marginBottom: 48 }}>
              Ghana&apos;s specialist technical services firm for asset integrity management, industrial corrosion control, ESG integration, and energy transition across downstream oil &amp; gas infrastructure.
            </p>
            <div className="fade-up delay-400" style={{ display: "flex", flexWrap: "wrap", gap: 14 }}>
              <Link href="/capabilities" className="btn-primary" style={{ fontSize: 15, padding: "15px 34px", letterSpacing: "0.01em" }}>Explore Capabilities →</Link>
              <Link href="/vision" className="btn-ghost" style={{ fontSize: 15, fontWeight: 600, padding: "15px 34px" }}>View 2036 Roadmap</Link>
            </div>
          </div>

          {/* Stats strip */}
          <div className="fade-up delay-500" style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(140px, 1fr))", marginTop: 96, position: "relative" }}>
            <div className="divider-gradient" style={{ position: "absolute", top: 0, left: 0, right: 0 }} />
            {stats.map((s, i) => (
              <div key={s.value} style={{ paddingTop: 36, paddingRight: 32, paddingBottom: 8, borderRight: i < stats.length - 1 ? "1px solid rgba(255,255,255,0.06)" : "none" }}>
                <div style={{ fontFamily: "var(--font-archivo)", fontWeight: 900, fontSize: "clamp(32px, 5vw, 52px)", color: "#FF5A1F", lineHeight: 1, marginBottom: 8, letterSpacing: "-0.02em" }}>{s.value}</div>
                <div style={{ fontFamily: "var(--font-mono)", fontSize: 10, letterSpacing: "0.14em", color: "#8C9AA6", textTransform: "uppercase" }}>{s.label}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Bottom fade into next section */}
        <div style={{ position: "absolute", bottom: 0, left: 0, right: 0, height: 120, background: "linear-gradient(to top, #0C0E14, transparent)", pointerEvents: "none", zIndex: 2 }} />
      </section>

      {/* ═══════════════════════════════════════════
          SERVICES
      ═══════════════════════════════════════════ */}
      <section style={{ position: "relative", background: "#0C0E14" }}>
        <div className="dot-grid" style={{ position: "absolute", inset: 0, opacity: 0.5, pointerEvents: "none" }} />
        <div style={{ position: "absolute", top: "30%", right: 0, width: 500, height: 500, background: "radial-gradient(circle, rgba(255,90,31,0.06) 0%, transparent 70%)", pointerEvents: "none" }} />
        <div style={{ position: "relative", zIndex: 1, padding: "100px 32px", maxWidth: 1280, margin: "0 auto" }}>
          <div style={{ display: "flex", flexWrap: "wrap", gap: 16, justifyContent: "space-between", alignItems: "flex-end", marginBottom: 64 }}>
            <div>
              <div className="label" style={{ marginBottom: 16 }}>Core Capabilities</div>
              <h2 style={{ fontFamily: "var(--font-archivo)", fontWeight: 800, fontSize: "clamp(28px, 4vw, 48px)", color: "#ECECE8", lineHeight: 1.1, maxWidth: 560 }}>Full-lifecycle engineering across Ghana&apos;s energy sector.</h2>
            </div>
            <Link href="/capabilities" style={{ fontSize: 13, color: "#FF5A1F", fontWeight: 600, textDecoration: "none", fontFamily: "var(--font-mono)", letterSpacing: "0.06em", whiteSpace: "nowrap" }}>All Capabilities →</Link>
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(300px, 1fr))", gap: 16 }}>
            {services.map((s) => (
              <Link key={s.num} href={s.href} style={{ textDecoration: "none" }}>
                <div className="card card-gb" style={{ padding: "36px 32px", height: "100%", cursor: "pointer" }}>
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 20 }}>
                    <div style={{ fontFamily: "var(--font-mono)", fontSize: 11, letterSpacing: "0.14em", color: "rgba(255,90,31,0.6)" }}>{s.num}</div>
                    <div style={{ width: 28, height: 28, borderRadius: 8, background: "rgba(255,90,31,0.10)", border: "1px solid rgba(255,90,31,0.20)", display: "flex", alignItems: "center", justifyContent: "center" }}>
                      <svg width="12" height="12" viewBox="0 0 12 12" fill="none"><path d="M2 6h8M7 3l3 3-3 3" stroke="#FF5A1F" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/></svg>
                    </div>
                  </div>
                  <h3 style={{ fontFamily: "var(--font-archivo)", fontWeight: 700, fontSize: 17, color: "#ECECE8", marginBottom: 12, lineHeight: 1.3 }}>{s.title}</h3>
                  <p style={{ fontSize: 13, lineHeight: 1.75, color: "#8C9AA6" }}>{s.desc}</p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════
          WHY BLACKRIDGE — image split
      ═══════════════════════════════════════════ */}
      <section style={{ position: "relative", background: "#080D18", overflow: "hidden" }}>
        <div className="stripe-bg" style={{ position: "absolute", inset: 0, pointerEvents: "none" }} />
        <div style={{ position: "absolute", left: 0, top: 0, width: 3, height: "100%", background: "linear-gradient(to bottom, transparent, rgba(255,90,31,0.6), transparent)" }} />

        <div style={{ position: "relative", zIndex: 1, maxWidth: 1280, margin: "0 auto", padding: "100px 32px", display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))", gap: 64, alignItems: "center" }}>
          <div>
            <div className="label" style={{ marginBottom: 20 }}>Why Blackridge Exists</div>
            <div className="accent-line" style={{ marginBottom: 28 }} />
            <h2 style={{ fontFamily: "var(--font-archivo)", fontWeight: 800, fontSize: "clamp(26px, 3.5vw, 42px)", color: "#ECECE8", lineHeight: 1.15, marginBottom: 24 }}>
              Bridging operational continuity with future-ready modernisation.
            </h2>
            <p style={{ fontSize: 15, lineHeight: 1.85, color: "#8C9AA6", marginBottom: 16 }}>
              Ghana&apos;s downstream energy infrastructure faces persistent structural challenges — coastal corrosion, escalating compliance demands, and fragmented service delivery.
            </p>
            <p style={{ fontSize: 15, lineHeight: 1.85, color: "#8C9AA6", marginBottom: 36 }}>
              Blackridge was created to eliminate these operational gaps with full-lifecycle engineering competencies rooted in local expertise and international standards.
            </p>
            <div style={{ display: "flex", gap: 14, flexWrap: "wrap" }}>
              <Link href="/about" className="btn-primary" style={{ fontSize: 14, padding: "12px 28px" }}>Our Full Story →</Link>
              <Link href="/capabilities" className="btn-ghost" style={{ fontSize: 14, fontWeight: 600, padding: "12px 28px" }}>Capabilities</Link>
            </div>
          </div>

          {/* Image card */}
          <div style={{ position: "relative", borderRadius: 16, overflow: "hidden", aspectRatio: "4/3" }}>
            <Image
              src={IMGS.inspectionBg}
              alt="Industrial engineering and inspection work"
              fill
              style={{ objectFit: "cover", objectPosition: "center" }}
            />
            {/* Subtle overlay */}
            <div style={{ position: "absolute", inset: 0, background: "linear-gradient(180deg, transparent 50%, rgba(8,13,24,0.8) 100%)" }} />
            {/* Overlay badge */}
            <div style={{ position: "absolute", bottom: 24, left: 24, right: 24 }}>
              <div style={{ display: "inline-flex", alignItems: "center", gap: 8, background: "rgba(8,10,15,0.82)", backdropFilter: "blur(12px)", border: "1px solid rgba(255,90,31,0.30)", borderRadius: 100, padding: "8px 16px" }}>
                <span style={{ width: 6, height: 6, borderRadius: "50%", background: "#FF5A1F" }} />
                <span style={{ fontFamily: "var(--font-mono)", fontSize: 10, letterSpacing: "0.10em", color: "#FF5A1F", textTransform: "uppercase" }}>Certified Field Operations</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════
          PROJECT HIGHLIGHTS — with image thumbnails
      ═══════════════════════════════════════════ */}
      <section style={{ position: "relative", background: "#080A0F", borderTop: "1px solid rgba(255,255,255,0.05)" }}>
        <div className="grid-bg" style={{ position: "absolute", inset: 0, opacity: 0.4, pointerEvents: "none" }} />
        <div style={{ position: "relative", zIndex: 1, padding: "100px 32px", maxWidth: 1280, margin: "0 auto" }}>
          <div style={{ display: "flex", flexWrap: "wrap", gap: 20, justifyContent: "space-between", alignItems: "flex-end", marginBottom: 56 }}>
            <div>
              <div className="label" style={{ marginBottom: 16 }}>Project Portfolio</div>
              <h2 style={{ fontFamily: "var(--font-archivo)", fontWeight: 800, fontSize: "clamp(26px, 4vw, 44px)", color: "#ECECE8", lineHeight: 1.1 }}>
                Proven technical precision<br />under complex conditions.
              </h2>
            </div>
            <Link href="/portfolio" style={{ fontSize: 13, color: "#FF5A1F", fontWeight: 600, textDecoration: "none", fontFamily: "var(--font-mono)", letterSpacing: "0.06em", whiteSpace: "nowrap" }}>All Projects →</Link>
          </div>

          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(280px, 1fr))", gap: 16 }}>
            {projects.map((p, i) => (
              <Link key={p.name} href="/portfolio" style={{ textDecoration: "none" }}>
                <div className="card" style={{ overflow: "hidden", cursor: "pointer" }}>
                  {/* Project image */}
                  <div style={{ position: "relative", height: 180, overflow: "hidden" }}>
                    <Image
                      src={IMGS.projects[i]}
                      alt={p.name}
                      fill
                      style={{ objectFit: "cover", objectPosition: "center", transition: "transform 0.4s ease" }}
                    />
                    <div style={{ position: "absolute", inset: 0, background: "linear-gradient(180deg, rgba(8,10,15,0.15) 0%, rgba(8,10,15,0.70) 100%)" }} />
                    <div style={{ position: "absolute", top: 12, left: 14 }}>
                      <span style={{ fontFamily: "var(--font-mono)", fontSize: 9, letterSpacing: "0.12em", color: "#FF5A1F", background: "rgba(8,10,15,0.80)", padding: "4px 10px", borderRadius: 100, border: "1px solid rgba(255,90,31,0.30)", textTransform: "uppercase" }}>{p.tag}</span>
                    </div>
                  </div>
                  {/* Text */}
                  <div style={{ padding: "24px 24px 28px" }}>
                    <h3 style={{ fontFamily: "var(--font-archivo)", fontWeight: 700, fontSize: 16, color: "#ECECE8", marginBottom: 10, lineHeight: 1.3 }}>{p.name}</h3>
                    <p style={{ fontSize: 13, lineHeight: 1.7, color: "#8C9AA6" }}>{p.desc}</p>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════
          STANDARDS STRIP
      ═══════════════════════════════════════════ */}
      <div style={{ background: "#0C0E14", borderTop: "1px solid rgba(255,255,255,0.06)", borderBottom: "1px solid rgba(255,255,255,0.06)", padding: "20px 32px", overflowX: "auto" }}>
        <div style={{ maxWidth: 1280, margin: "0 auto", display: "flex", gap: 40, alignItems: "center", whiteSpace: "nowrap" }}>
          <span className="label" style={{ flexShrink: 0, fontSize: 10 }}>Certified Standards:</span>
          {["NACE/AMPP", "API 653", "ASME", "ISO 9001", "GRI", "TCFD", "SASB", "IFC Performance Standards", "EPA Ghana"].map((s) => (
            <span key={s} style={{ fontFamily: "var(--font-mono)", fontSize: 10, letterSpacing: "0.08em", color: "rgba(140,154,166,0.5)", flexShrink: 0 }}>{s}</span>
          ))}
        </div>
      </div>

      {/* ═══════════════════════════════════════════
          CTA — full-bleed with background photo
      ═══════════════════════════════════════════ */}
      <section style={{ position: "relative", overflow: "hidden", minHeight: 500, display: "flex", alignItems: "center" }}>
        {/* Background image */}
        <Image
          src="https://images.unsplash.com/photo-1581093450021-4a7360e9a6b5?auto=format&fit=crop&w=1920&q=80"
          alt="Industrial refinery — Blackridge Energy Services"
          fill
          style={{ objectFit: "cover", objectPosition: "center" }}
        />
        {/* Overlay */}
        <div style={{ position: "absolute", inset: 0, background: "linear-gradient(105deg, rgba(8,10,15,0.97) 0%, rgba(8,10,15,0.90) 55%, rgba(8,10,15,0.70) 100%)" }} />
        <div style={{ position: "absolute", inset: 0, background: "linear-gradient(135deg, rgba(255,90,31,0.10) 0%, transparent 50%)" }} />
        <div className="grid-bg" style={{ position: "absolute", inset: 0, opacity: 0.25, pointerEvents: "none" }} />

        <div style={{ position: "relative", zIndex: 1, maxWidth: 1280, margin: "0 auto", padding: "100px 32px", width: "100%" }}>
          <div style={{ maxWidth: 700 }}>
            <div className="label" style={{ marginBottom: 20 }}>Partner With Blackridge</div>
            <h2 style={{ fontFamily: "var(--font-archivo)", fontWeight: 900, fontSize: "clamp(32px, 5vw, 64px)", lineHeight: 1.0, letterSpacing: "-0.02em", color: "#ECECE8", marginBottom: 24 }}>
              Ready to strengthen your energy infrastructure?
            </h2>
            <p style={{ fontSize: "clamp(15px, 1.6vw, 18px)", lineHeight: 1.8, color: "#A9B2BA", marginBottom: 48, maxWidth: 520 }}>
              Blackridge works as a long-term strategic partner — not a transactional contractor. Let&apos;s build Ghana&apos;s energy future together.
            </p>
            <div style={{ display: "flex", flexWrap: "wrap", gap: 14 }}>
              <Link href="/contact" className="btn-primary" style={{ fontSize: 15, padding: "16px 40px" }}>Start a Conversation →</Link>
              <Link href="/capabilities" className="btn-ghost" style={{ fontSize: 15, fontWeight: 600, padding: "16px 32px" }}>View Capabilities</Link>
            </div>
          </div>
        </div>

        {/* Ghost year */}
        <div style={{ position: "absolute", right: "-2%", bottom: "5%", fontFamily: "var(--font-archivo)", fontWeight: 900, fontSize: "clamp(100px, 15vw, 220px)", letterSpacing: "-0.05em", color: "transparent", WebkitTextStroke: "1px rgba(255,90,31,0.06)", userSelect: "none", pointerEvents: "none", lineHeight: 1 }}>
          2036
        </div>
      </section>
    </div>
  );
}
