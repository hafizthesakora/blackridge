import Image from "next/image";

interface PageHeroProps {
  label: string;
  title: React.ReactNode;
  subtitle?: string;
  bgImage?: string;
  accentSide?: "left" | "right";
}

export default function PageHero({ label, title, subtitle, bgImage, accentSide = "right" }: PageHeroProps) {
  return (
    <section style={{ position: "relative", padding: "110px 32px 90px", overflow: "hidden", background: "#080A0F", minHeight: 440 }}>

      {/* Background photo */}
      {bgImage && (
        <>
          <Image
            src={bgImage}
            alt=""
            fill
            style={{ objectFit: "cover", objectPosition: "center" }}
            priority
          />
          {/* Heavy dark overlay so text stays readable */}
          <div style={{ position: "absolute", inset: 0, background: "linear-gradient(120deg, rgba(8,10,15,0.97) 0%, rgba(8,10,15,0.88) 50%, rgba(8,10,15,0.75) 100%)" }} />
        </>
      )}

      {/* Grid overlay */}
      <div className="grid-bg" style={{ position: "absolute", inset: 0, pointerEvents: "none", opacity: bgImage ? 0.3 : 1 }} />

      {/* Orange glow */}
      <div style={{
        position: "absolute",
        top: "-10%",
        [accentSide]: "5%",
        width: 700,
        height: 700,
        background: "radial-gradient(circle, rgba(255,90,31,0.12) 0%, transparent 65%)",
        pointerEvents: "none",
        filter: "blur(30px)",
      }} />

      {/* Corner accent lines */}
      <div style={{ position: "absolute", top: 0, left: 0, width: 200, height: 2, background: "linear-gradient(90deg, #FF5A1F, transparent)" }} />
      <div style={{ position: "absolute", top: 0, left: 0, width: 2, height: 140, background: "linear-gradient(to bottom, #FF5A1F, transparent)" }} />

      {/* Content */}
      <div style={{ position: "relative", zIndex: 1, maxWidth: 1280, margin: "0 auto" }}>
        <div className="label fade-in" style={{ marginBottom: 20 }}>{label}</div>
        <div className="accent-line fade-in delay-100" style={{ marginBottom: 28 }} />
        <h1
          className="fade-up delay-200"
          style={{
            fontFamily: "var(--font-archivo)",
            fontWeight: 900,
            fontSize: "clamp(36px, 6vw, 76px)",
            lineHeight: 1.0,
            letterSpacing: "-0.025em",
            color: "#ECECE8",
            maxWidth: 820,
            marginBottom: subtitle ? 24 : 0,
          }}
        >
          {title}
        </h1>
        {subtitle && (
          <p
            className="fade-up delay-300"
            style={{ fontSize: "clamp(15px, 1.6vw, 18px)", lineHeight: 1.8, color: "#A9B2BA", maxWidth: 620 }}
          >
            {subtitle}
          </p>
        )}
      </div>
    </section>
  );
}
