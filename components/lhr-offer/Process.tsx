/* eslint-disable @next/next/no-img-element */
import type { CSSProperties } from "react";
import styles from "./lhr-offer.module.css";
import { Eyebrow, GOLD, GoldEm, PillCta, SectionHeading } from "./ui";

type Step = {
  n: number;
  title: string;
  text: string;
  icon: string;
  gradient: string;
  shadow: string;
  dot: string;
  /** Step 2 sits below the curve: dot first, then the card with the label under the icon. */
  below?: boolean;
};

const steps: Step[] = [
  {
    n: 1,
    title: "Dermatologist assessment",
    text: "An experienced dermatologist checks your skin type, hair type and hormonal history.",
    icon: "/lhr-treatment/step-1-assessment.png",
    gradient: "linear-gradient(#927421,#C6A03B)",
    shadow: "0 18px 40px -20px rgba(146,116,33,.8)",
    dot: GOLD,
  },
  {
    n: 2,
    title: "Patch test + underarm session",
    text: "Feel the laser before you commit. Mild warmth, a light snap, no downtime.",
    icon: "/lhr-treatment/step-2-patch-test.png",
    gradient: "linear-gradient(#3B3B3B,#171717)",
    shadow: "0 18px 40px -20px rgba(0,0,0,.8)",
    dot: "#171717",
    below: true,
  },
  {
    n: 3,
    title: "Written plan, fixed price",
    text: "Book within 7 days and your ₹499 adjusts in full. No pressure on the day.",
    icon: "/lhr-treatment/step-3-plan.png",
    gradient: "linear-gradient(#C26A00,#9C7A22)",
    shadow: "0 18px 40px -20px rgba(221,121,0,.8)",
    dot: "#DD7900",
  },
];

const labelStyle: CSSProperties = { fontSize: 13, fontWeight: 700, letterSpacing: ".06em" };
const iconStyle: CSSProperties = { width: 64, height: 64, filter: "brightness(0) invert(1)" };

function StepCard({ step }: { step: Step }) {
  const label = <span style={labelStyle}>Step {step.n}</span>;
  const icon = <img src={step.icon} alt="" style={iconStyle} />;
  return (
    <div
      style={{
        width: 150,
        height: 150,
        borderRadius: 18,
        background: step.gradient,
        color: "#FFFFFF",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        gap: 12,
        boxShadow: step.shadow,
      }}
    >
      {step.below ? (
        <>
          {icon}
          {label}
        </>
      ) : (
        <>
          {label}
          {icon}
        </>
      )}
    </div>
  );
}

function StepDot({ step }: { step: Step }) {
  return (
    <div
      className={step.below ? styles.stepDotLow : styles.stepDot}
      style={{
        width: 14,
        height: 14,
        flex: "none",
        borderRadius: 999,
        background: step.dot,
        border: "3px solid #FFFFFF",
        boxShadow: `0 0 0 1px ${step.dot}`,
      }}
    />
  );
}

export default function Process() {
  return (
    <section id="process" style={{ background: "#FFFFFF" }}>
      <div className={styles.container} style={{ display: "flex", flexDirection: "column", gap: 32 }}>
        <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
          <Eyebrow>Process</Eyebrow>
          <SectionHeading>
            Your ₹499 trial, <GoldEm>in 45 minutes.</GoldEm>
          </SectionHeading>
        </div>

        <div style={{ position: "relative" }}>
          <svg className={styles.stepCurve} aria-hidden="true" viewBox="0 0 1200 120" preserveAspectRatio="none">
            <path
              d="M0 90 C80 90 120 60 200 60 C300 60 330 112 400 112 C470 112 500 60 600 60 C700 60 730 8 800 8 C870 8 900 60 1000 60 C1080 60 1120 90 1200 90"
              fill="none"
              stroke="#171717"
              strokeWidth="3"
            />
          </svg>
          <div className={styles.steps}>
            {steps.map((step) => (
              <div key={step.n} style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 18, textAlign: "center" }}>
                {step.below ? (
                  <>
                    <StepDot step={step} />
                    <StepCard step={step} />
                  </>
                ) : (
                  <>
                    <StepCard step={step} />
                    <StepDot step={step} />
                  </>
                )}
                <div style={{ fontWeight: 700, fontSize: 18 }}>{step.title}</div>
                <div style={{ fontSize: 15, lineHeight: 1.6, color: "#4A463F", maxWidth: 300 }}>{step.text}</div>
              </div>
            ))}
          </div>
        </div>

        <div style={{ display: "flex", justifyContent: "center", paddingTop: 12 }}>
          <PillCta>Book your ₹499 trial</PillCta>
        </div>
      </div>
    </section>
  );
}
