"use client";
import { useState } from "react";
import Image from "next/image";

const enquiryTypes = ["General Enquiry", "Capability Proposal Request", "Partnership / Strategic Alliance", "BOST Collaboration", "ESG Advisory", "Careers"];

const contactReasons = [
  { icon: "⚙", title: "Capability Proposals", desc: "Request a scoped technical proposal for your infrastructure project.", color: "#FF5A1F" },
  { icon: "🤝", title: "Strategic Partnerships", desc: "Explore long-term collaboration aligned to Vision 2036.", color: "#4FA3E0" },
  { icon: "🌿", title: "ESG Advisory", desc: "Build a sustainability framework tailored to your operations.", color: "#4CAF50" },
  { icon: "🎓", title: "Careers", desc: "Join Ghana's premier energy engineering team.", color: "#F5A623" },
];

export default function ContactPage() {
  const [form, setForm] = useState({ name: "", email: "", company: "", type: "", message: "" });
  const [submitted, setSubmitted] = useState(false);

  function handleChange(e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) {
    setForm((f) => ({ ...f, [e.target.name]: e.target.value }));
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setSubmitted(true);
  }

  return (
    <div style={{ background: "#080A0F" }}>

      {/* ── HERO ─────────────────────────────────── */}
      <section style={{ position: "relative", padding: "100px 32px 80px", overflow: "hidden", minHeight: 420 }}>
        <Image src="https://images.unsplash.com/photo-1565043589221-1a6fd9ae45c7?auto=format&fit=crop&w=1920&q=80" alt="" fill style={{ objectFit: "cover", objectPosition: "center" }} priority />
        <div style={{ position: "absolute", inset: 0, background: "linear-gradient(120deg, rgba(8,10,15,0.97) 0%, rgba(8,10,15,0.88) 55%, rgba(8,10,15,0.72) 100%)" }} />
        <div className="grid-bg" style={{ position: "absolute", inset: 0, pointerEvents: "none", opacity: 0.3 }} />
        <div style={{ position: "absolute", top: "-10%", right: "10%", width: 700, height: 700, background: "radial-gradient(circle, rgba(255,90,31,0.10) 0%, transparent 65%)", pointerEvents: "none", filter: "blur(30px)" }} />
        <div style={{ position: "absolute", top: 0, left: 0, width: 200, height: 2, background: "linear-gradient(90deg, #FF5A1F, transparent)" }} />
        <div style={{ position: "absolute", top: 0, left: 0, width: 2, height: 120, background: "linear-gradient(to bottom, #FF5A1F, transparent)" }} />

        <div style={{ position: "relative", zIndex: 1, maxWidth: 1280, margin: "0 auto" }}>
          <div className="label fade-in" style={{ marginBottom: 20 }}>Get in Touch</div>
          <div className="accent-line fade-in delay-100" style={{ marginBottom: 28 }} />
          <h1 className="fade-up delay-200" style={{ fontFamily: "var(--font-archivo)", fontWeight: 900, fontSize: "clamp(36px, 6vw, 76px)", lineHeight: 1.0, letterSpacing: "-0.025em", color: "#ECECE8", maxWidth: 720, marginBottom: 20 }}>
            Let&apos;s build Ghana&apos;s<br /><span style={{ color: "#FF5A1F" }}>energy future</span> together.
          </h1>
          <p className="fade-up delay-300" style={{ fontSize: "clamp(15px, 1.6vw, 18px)", lineHeight: 1.8, color: "#8C9AA6", maxWidth: 520 }}>
            Whether you&apos;re exploring a specific capability, developing a partnership, or setting up an ESG programme — Blackridge is ready to engage.
          </p>
        </div>
      </section>

      {/* ── CONTACT REASONS ──────────────────────── */}
      <section style={{ position: "relative", background: "#0C0E14", borderTop: "1px solid rgba(255,255,255,0.06)" }}>
        <div className="dot-grid" style={{ position: "absolute", inset: 0, opacity: 0.4, pointerEvents: "none" }} />
        <div style={{ position: "relative", zIndex: 1, padding: "48px 32px 0", maxWidth: 1280, margin: "0 auto" }}>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(220px, 1fr))", gap: 14 }}>
            {contactReasons.map((r) => (
              <div key={r.title} style={{ padding: "28px 24px", border: `1px solid ${r.color}22`, borderRadius: 14, background: `${r.color}06`, position: "relative", overflow: "hidden" }}>
                <div style={{ position: "absolute", top: 0, left: 0, right: 0, height: 2, background: `linear-gradient(90deg, ${r.color}, transparent)` }} />
                <div style={{ fontSize: 26, marginBottom: 14 }}>{r.icon}</div>
                <div style={{ fontFamily: "var(--font-archivo)", fontWeight: 700, fontSize: 15, color: "#ECECE8", marginBottom: 8 }}>{r.title}</div>
                <p style={{ fontSize: 12, lineHeight: 1.65, color: "#8C9AA6" }}>{r.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── FORM + INFO ──────────────────────────── */}
      <section style={{ padding: "0 32px 80px", maxWidth: 1280, margin: "0 auto" }}>
        <div style={{ paddingTop: 64, display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))", gap: 64 }}>

          {/* Form */}
          <div>
            <h2 style={{ fontFamily: "var(--font-archivo)", fontWeight: 800, fontSize: 28, color: "#ECECE8", marginBottom: 36 }}>Send a message</h2>

            {submitted ? (
              <div style={{ padding: "56px 40px", border: "1px solid rgba(76,175,80,0.30)", borderRadius: 16, background: "rgba(76,175,80,0.06)", textAlign: "center" }}>
                <div style={{ width: 56, height: 56, borderRadius: "50%", background: "#4CAF50", display: "flex", alignItems: "center", justifyContent: "center", margin: "0 auto 20px", fontSize: 26, color: "#080A0F", fontWeight: 900 }}>✓</div>
                <h3 style={{ fontFamily: "var(--font-archivo)", fontWeight: 700, fontSize: 22, color: "#ECECE8", marginBottom: 12 }}>Message received!</h3>
                <p style={{ fontSize: 14, lineHeight: 1.75, color: "#8C9AA6" }}>Thank you for reaching out. A member of the Blackridge team will be in touch within 2 business days.</p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} style={{ display: "flex", flexDirection: "column", gap: 18 }}>
                <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 14 }}>
                  <div>
                    <label className="label" style={{ display: "block", marginBottom: 8, fontSize: 10 }}>Full Name *</label>
                    <input name="name" required value={form.name} onChange={handleChange} placeholder="Your full name" className="input-field" />
                  </div>
                  <div>
                    <label className="label" style={{ display: "block", marginBottom: 8, fontSize: 10 }}>Email *</label>
                    <input name="email" type="email" required value={form.email} onChange={handleChange} placeholder="your@email.com" className="input-field" />
                  </div>
                </div>
                <div>
                  <label className="label" style={{ display: "block", marginBottom: 8, fontSize: 10 }}>Company / Organisation</label>
                  <input name="company" value={form.company} onChange={handleChange} placeholder="Your organisation" className="input-field" />
                </div>
                <div>
                  <label className="label" style={{ display: "block", marginBottom: 8, fontSize: 10 }}>Enquiry Type</label>
                  <select name="type" value={form.type} onChange={handleChange} className="input-field" style={{ appearance: "none", cursor: "pointer" }}>
                    <option value="">Select enquiry type…</option>
                    {enquiryTypes.map((t) => <option key={t} value={t}>{t}</option>)}
                  </select>
                </div>
                <div>
                  <label className="label" style={{ display: "block", marginBottom: 8, fontSize: 10 }}>Message *</label>
                  <textarea name="message" required rows={5} value={form.message} onChange={handleChange} placeholder="Describe your project, infrastructure challenge, or how we can help…" className="input-field" style={{ resize: "vertical", minHeight: 130 }} />
                </div>
                <button
                  type="submit"
                  className="btn-primary"
                  style={{ fontSize: 15, fontWeight: 700, padding: "15px 32px", border: "none", cursor: "pointer", width: "100%", textAlign: "center" }}
                >
                  Send Message →
                </button>
              </form>
            )}
          </div>

          {/* Info */}
          <div>
            <h2 style={{ fontFamily: "var(--font-archivo)", fontWeight: 800, fontSize: 28, color: "#ECECE8", marginBottom: 36 }}>Our offices</h2>

            <div style={{ padding: "32px 30px", border: "1px solid rgba(255,255,255,0.09)", borderRadius: 14, background: "rgba(255,255,255,0.03)", marginBottom: 16 }}>
              <div className="label" style={{ marginBottom: 10, fontSize: 10 }}>Corporate Headquarters</div>
              <h3 style={{ fontFamily: "var(--font-archivo)", fontWeight: 700, fontSize: 22, color: "#ECECE8", marginBottom: 4 }}>Accra, Ghana</h3>
              <p style={{ fontSize: 13, color: "#8C9AA6", marginBottom: 24 }}>Greater Accra Region, Ghana</p>
              <div style={{ display: "flex", flexDirection: "column", gap: 12, borderTop: "1px solid rgba(255,255,255,0.07)", paddingTop: 20 }}>
                {[{ label: "Email", val: "info@blackridgeenergy.com" }, { label: "Phone", val: "+233 (0) 000 000 000" }].map((c) => (
                  <div key={c.label} style={{ display: "flex", gap: 14, alignItems: "center" }}>
                    <span style={{ fontFamily: "var(--font-mono)", fontSize: 9, color: "#FF5A1F", width: 42, textTransform: "uppercase", letterSpacing: "0.08em" }}>{c.label}</span>
                    <span style={{ fontSize: 13, color: "#A9B2BA" }}>{c.val}</span>
                  </div>
                ))}
              </div>
            </div>

            <div id="partnership" style={{ padding: "32px 30px", background: "rgba(255,90,31,0.06)", border: "1px solid rgba(255,90,31,0.20)", borderRadius: 14, marginBottom: 16 }}>
              <div className="label" style={{ marginBottom: 12, fontSize: 10 }}>Strategic Partnerships</div>
              <p style={{ fontSize: 14, lineHeight: 1.75, color: "#A9B2BA" }}>
                Blackridge is actively seeking long-term strategic alliances with energy sector organisations committed to operational excellence, ESG leadership, and Ghana&apos;s energy transition — particularly aligned to the BOST 2026–2036 development matrix.
              </p>
            </div>

            <div id="careers" style={{ padding: "32px 30px", border: "1px solid rgba(255,255,255,0.09)", borderRadius: 14, background: "rgba(255,255,255,0.03)" }}>
              <div className="label" style={{ marginBottom: 12, fontSize: 10 }}>Careers</div>
              <p style={{ fontSize: 14, lineHeight: 1.75, color: "#A9B2BA", marginBottom: 14 }}>
                We are always looking for talented Ghanaian engineers, HSEQ specialists, and ESG professionals to join our growing team.
              </p>
              <p style={{ fontFamily: "var(--font-mono)", fontSize: 12, color: "#FF5A1F" }}>careers@blackridgeenergy.com</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
