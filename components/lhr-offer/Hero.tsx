/* eslint-disable @next/next/no-img-element */
import styles from "./lhr-offer.module.css";
import { CheckIcon, GOLD, GOLD_LIGHT, PHONE_TEL, PillCta, SERIF } from "./ui";

const navLinks = [
  { href: "#prices", label: "Prices", active: true },
  { href: "#process", label: "Process" },
  { href: "#promise", label: "Results Promise" },
  { href: "#reviews", label: "Reviews" },
  { href: "#faq", label: "FAQs" },
  { href: "#book", label: "Contact" },
];

const highlights = [
  "70% reduction, or up to 4 sessions free",
  "2 free touch-ups for 12 months",
  "FDA-approved diode laser",
  "Lunch-hour and 9 pm slots",
];

export default function Hero() {
  return (
    <section className={styles.hero}>
      <img
        src="/lhr-treatment/hero-legs-laser.jpg"
        alt="Laser hair reduction session on the legs at Carewell"
        fetchPriority="high"
        className={styles.heroBg}
      />
      <div aria-hidden="true" className={styles.heroOverlay} />
      <div className={styles.heroInner}>
        <header className={styles.heroHeader}>
          <div className={styles.heroLogoBox}>
            <img src="/lhr-treatment/logo.png" alt="Carewell Clinic and Acadamy, Skin Hair Laser" className={styles.heroLogo} />
          </div>
          <nav className={styles.heroNav}>
            {navLinks.map((link) => (
              <a key={link.href} href={link.href} style={{ color: link.active ? GOLD_LIGHT : "#FFFFFF", textDecoration: "none" }}>
                {link.label}
              </a>
            ))}
          </nav>
          <div className={styles.hideM} style={{ display: "flex", alignItems: "center", gap: 20 }}>
            <a
              href={PHONE_TEL}
              className={styles.heroPhone}
              style={{ color: "#FFFFFF", textDecoration: "none", fontWeight: 600, fontSize: 15, alignItems: "center", gap: 8 }}
            >
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke={GOLD_LIGHT} strokeWidth="2" aria-hidden="true">
                <path d="M5 4h4l2 5-2.5 1.5a11 11 0 005 5L15 13l5 2v4a2 2 0 01-2 2A16 16 0 013 6a2 2 0 012-2" />
              </svg>
              +91 8691895355
            </a>
            <PillCta padding="7px 7px 7px 20px" fontSize={14} circle={30} icon={13} gap={10}>
              Book ₹499 Trial
            </PillCta>
          </div>
        </header>

        <div className={styles.heroBody}>
          <div style={{ fontSize: 13, fontWeight: 600, letterSpacing: ".14em", textTransform: "uppercase", color: GOLD_LIGHT }}>
            Dermatologist-led laser hair reduction · Andheri East
          </div>
          <h1 style={{ margin: 0, fontFamily: SERIF, fontWeight: 600, fontSize: "clamp(40px,5.4vw,72px)", lineHeight: 1.04 }}>
            Full body laser. 8 sessions. ₹64,999. <em style={{ color: GOLD_LIGHT }}>Fixed.</em>
          </h1>
          <p className={styles.heroLead}>
            No hair-density surcharge. A written results promise. And an experienced dermatologist, not a therapist, setting your laser.
          </p>
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit,minmax(min(100%,280px),1fr))",
              gap: "14px 28px",
              fontSize: 15,
              fontWeight: 500,
            }}
          >
            {highlights.map((item) => (
              <div key={item} style={{ display: "flex", gap: 10, alignItems: "center" }}>
                <span
                  style={{
                    width: 20,
                    height: 20,
                    flex: "none",
                    borderRadius: 999,
                    background: GOLD,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                  }}
                >
                  <CheckIcon />
                </span>
                {item}
              </div>
            ))}
          </div>
          <div style={{ display: "flex", alignItems: "center", gap: 18, flexWrap: "wrap", paddingTop: 6 }}>
            <PillCta fontWeight={700} circle={34}>
              Book ₹499 Laser Trial
            </PillCta>
            <span style={{ fontSize: 14, color: "#D6D0C4" }}>
              Only <strong style={{ color: GOLD_LIGHT }}>[40]</strong> new full-body plans this month ·{" "}
              <strong style={{ color: "#FFFFFF" }}>[12]</strong> left
            </span>
          </div>
        </div>

        <div className={styles.heroStats}>
          <HeroStat value="15+" label="Years of Experience" />
          <div aria-hidden="true" style={{ width: 1, height: 52, flex: "none", background: "rgba(255,255,255,.3)" }} />
          <HeroStat value="3,124+" label="Satisfied Patients" />
        </div>
      </div>
    </section>
  );
}

function HeroStat({ value, label }: { value: string; label: string }) {
  return (
    <div style={{ textAlign: "center" }}>
      <div className={styles.heroStatValue}>{value}</div>
      <div style={{ fontSize: 13, color: "#E6E1D8", marginTop: 6 }}>{label}</div>
    </div>
  );
}
