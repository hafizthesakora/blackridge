"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";

const links = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/capabilities", label: "Capabilities" },
  { href: "/portfolio", label: "Portfolio" },
  { href: "/vision", label: "Vision 2036" },
  { href: "/esg", label: "ESG" },
  { href: "/delivery", label: "Delivery" },
];

export default function Nav() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  return (
    <nav
      style={{
        position: "sticky",
        top: 0,
        zIndex: 100,
        background: "rgba(8,10,15,0.82)",
        backdropFilter: "blur(20px)",
        WebkitBackdropFilter: "blur(20px)",
        borderBottom: "1px solid rgba(255,255,255,0.07)",
      }}
    >
      {/* Top accent line */}
      <div style={{ height: 2, background: "linear-gradient(90deg, #FF5A1F 0%, rgba(255,90,31,0.3) 40%, transparent 70%)" }} />

      <div style={{ maxWidth: 1280, margin: "0 auto", padding: "0 32px" }}>
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", height: 64 }}>

          {/* Logo */}
          <Link href="/" style={{ display: "flex", alignItems: "center", gap: 12, textDecoration: "none" }}>
            <div style={{ position: "relative", width: 36, height: 36, flexShrink: 0 }}>
              <svg width="36" height="36" viewBox="0 0 36 36" fill="none">
                <polygon points="18,3 33,30 3,30" fill="#FF5A1F"/>
                <polygon points="18,10 28,28 8,28" fill="#080A0F"/>
                <circle cx="18" cy="20" r="3" fill="#FF5A1F"/>
              </svg>
            </div>
            <div>
              <div style={{ fontFamily: "var(--font-archivo)", fontWeight: 900, fontSize: 14, letterSpacing: "0.07em", color: "#ECECE8", lineHeight: 1.1 }}>
                BLACKRIDGE
              </div>
              <div style={{ fontFamily: "var(--font-mono)", fontSize: 8, letterSpacing: "0.18em", color: "#8C9AA6", textTransform: "uppercase" }}>
                Energy Services
              </div>
            </div>
          </Link>

          {/* Desktop nav */}
          <div className="hidden md:flex" style={{ alignItems: "center", gap: 36 }}>
            {links.map((l) => {
              const active = pathname === l.href;
              return (
                <Link
                  key={l.href}
                  href={l.href}
                  className="nav-link"
                  style={{
                    fontFamily: "var(--font-archivo)",
                    fontSize: 13,
                    fontWeight: active ? 700 : 500,
                    letterSpacing: "0.01em",
                    color: active ? "#FF5A1F" : "#8C9AA6",
                    textDecoration: "none",
                    paddingBottom: 3,
                    borderBottom: active ? "1px solid #FF5A1F" : "1px solid transparent",
                    transition: "color 0.15s, border-color 0.15s",
                  }}
                >
                  {l.label}
                </Link>
              );
            })}
          </div>

          {/* CTA */}
          <Link
            href="/contact"
            className="btn-primary hidden md:inline-block"
            style={{ fontSize: 13, fontWeight: 700, padding: "9px 22px", letterSpacing: "0.02em" }}
          >
            Contact Us
          </Link>

          {/* Mobile burger */}
          <button
            className="flex md:hidden"
            onClick={() => setOpen(!open)}
            style={{ background: "none", border: "none", cursor: "pointer", padding: 6 }}
            aria-label="Toggle menu"
          >
            <svg width="22" height="16" viewBox="0 0 22 16" fill="none">
              <rect y={open ? "7" : "0"} width="22" height="2" rx="1" fill="#ECECE8"
                style={{ transform: open ? "rotate(45deg)" : "none", transformOrigin: "11px 1px", transition: "transform 0.2s" }}/>
              <rect y="7" width={open ? "0" : "22"} height="2" rx="1" fill="#ECECE8"
                style={{ transition: "width 0.15s" }}/>
              <rect y={open ? "7" : "14"} width="22" height="2" rx="1" fill="#ECECE8"
                style={{ transform: open ? "rotate(-45deg)" : "none", transformOrigin: "11px 1px", transition: "transform 0.2s" }}/>
            </svg>
          </button>
        </div>
      </div>

      {/* Mobile drawer */}
      {open && (
        <div style={{
          background: "rgba(8,10,15,0.98)",
          borderTop: "1px solid rgba(255,255,255,0.07)",
          padding: "20px 32px 28px",
        }}>
          {links.map((l) => (
            <Link key={l.href} href={l.href} onClick={() => setOpen(false)}
              style={{ display: "block", padding: "13px 0", color: pathname === l.href ? "#FF5A1F" : "#ECECE8", textDecoration: "none", fontWeight: 600, fontSize: 16, borderBottom: "1px solid rgba(255,255,255,0.06)" }}>
              {l.label}
            </Link>
          ))}
          <Link href="/contact" onClick={() => setOpen(false)} className="btn-primary"
            style={{ display: "block", marginTop: 20, fontSize: 15, fontWeight: 700, padding: "13px 24px", textAlign: "center" }}>
            Contact Us
          </Link>
        </div>
      )}
    </nav>
  );
}
