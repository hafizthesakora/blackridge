import Link from "next/link";

const cols = [
  {
    title: "Services",
    links: [
      { href: "/capabilities#infrastructure", label: "Energy Infrastructure Support" },
      { href: "/capabilities#corrosion", label: "Asset Integrity & Corrosion" },
      { href: "/capabilities#inspection", label: "Technical Inspection & QA/QC" },
      { href: "/capabilities#esg-services", label: "ESG & Sustainability" },
      { href: "/capabilities#green", label: "Green Transition & Alt. Fuels" },
    ],
  },
  {
    title: "Company",
    links: [
      { href: "/about", label: "Who We Are" },
      { href: "/portfolio", label: "Project Portfolio" },
      { href: "/vision", label: "Vision 2036" },
      { href: "/delivery", label: "Our Delivery Model" },
      { href: "/esg", label: "ESG Commitments" },
    ],
  },
  {
    title: "Connect",
    links: [
      { href: "/contact", label: "Get in Touch" },
      { href: "/contact#partnership", label: "Partnership Enquiry" },
      { href: "/contact#careers", label: "Careers" },
    ],
  },
];

export default function Footer() {
  return (
    <footer style={{ position: "relative", background: "#080A0F", borderTop: "1px solid rgba(255,255,255,0.07)", overflow: "hidden" }}>
      {/* Top orange line */}
      <div style={{ height: 2, background: "linear-gradient(90deg, #FF5A1F 0%, rgba(255,90,31,0.4) 30%, transparent 60%)" }} />

      {/* Subtle bg */}
      <div className="grid-bg" style={{ position: "absolute", inset: 0, opacity: 0.3, pointerEvents: "none" }} />
      <div style={{ position: "absolute", bottom: 0, right: 0, width: 500, height: 400, background: "radial-gradient(circle, rgba(255,90,31,0.05) 0%, transparent 65%)", pointerEvents: "none" }} />

      <div style={{ position: "relative", zIndex: 1, maxWidth: 1280, margin: "0 auto", padding: "72px 32px 40px" }}>

        {/* Top grid */}
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))", gap: 48, marginBottom: 64 }}>

          {/* Brand */}
          <div>
            <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 20 }}>
              <svg width="32" height="32" viewBox="0 0 36 36" fill="none">
                <polygon points="18,3 33,30 3,30" fill="#FF5A1F"/>
                <polygon points="18,10 28,28 8,28" fill="#080A0F"/>
                <circle cx="18" cy="20" r="3" fill="#FF5A1F"/>
              </svg>
              <div>
                <div style={{ fontFamily: "var(--font-archivo)", fontWeight: 900, fontSize: 13, letterSpacing: "0.08em", color: "#ECECE8" }}>BLACKRIDGE</div>
                <div style={{ fontFamily: "var(--font-mono)", fontSize: 8, letterSpacing: "0.18em", color: "#8C9AA6" }}>ENERGY SERVICES</div>
              </div>
            </div>
            <p style={{ fontSize: 13, lineHeight: 1.75, color: "#8C9AA6", maxWidth: 220, marginBottom: 20 }}>
              100% Ghanaian-owned engineering firm. Serving West Africa&apos;s energy sector with technical precision and ESG leadership.
            </p>
            <div style={{ fontFamily: "var(--font-mono)", fontSize: 10, color: "#FF5A1F", letterSpacing: "0.10em", textTransform: "uppercase" }}>
              Powering Safe Operations.
            </div>
          </div>

          {cols.map((col) => (
            <div key={col.title}>
              <div style={{ fontFamily: "var(--font-mono)", fontSize: 10, letterSpacing: "0.14em", color: "#FF5A1F", marginBottom: 20, textTransform: "uppercase" }}>
                {col.title}
              </div>
              <ul style={{ listStyle: "none", display: "flex", flexDirection: "column", gap: 12 }}>
                {col.links.map((l) => (
                  <li key={l.href}>
                    <Link href={l.href} className="footer-link" style={{ fontSize: 13, color: "#8C9AA6", textDecoration: "none" }}>
                      {l.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom bar */}
        <div style={{ borderTop: "1px solid rgba(255,255,255,0.07)", paddingTop: 28, display: "flex", flexWrap: "wrap", gap: 16, justifyContent: "space-between", alignItems: "center" }}>
          <p style={{ fontSize: 12, color: "rgba(140,154,166,0.55)" }}>
            © {new Date().getFullYear()} Blackridge Energy Services. All rights reserved. Accra, Ghana.
          </p>
          <div style={{ display: "flex", gap: 24, flexWrap: "wrap" }}>
            {["NACE/AMPP", "API", "ASME", "ISO", "GRI"].map((cert) => (
              <span key={cert} style={{ fontFamily: "var(--font-mono)", fontSize: 9, letterSpacing: "0.12em", color: "rgba(140,154,166,0.35)", textTransform: "uppercase" }}>{cert}</span>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
