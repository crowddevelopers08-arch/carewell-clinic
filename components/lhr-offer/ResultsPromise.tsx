/* eslint-disable @next/next/no-img-element */
import styles from "./lhr-offer.module.css";
import { Eyebrow, GOLD_LIGHT, GoldEm, PillCta, SectionHeading } from "./ui";

const finePrint = [
  "Sessions every 4 to 6 weeks.",
  "No waxing, threading or plucking during the course. Shaving is fine.",
  "Grey, white or very fine blonde hair is excluded. No laser treats it.",
  "PCOS, thyroid or other hormonal conditions get a separate plan, covered once the dermatologist signs it off.",
];

export default function ResultsPromise() {
  return (
    <section id="promise" style={{ position: "relative", overflow: "hidden", background: "#171717", color: "#FFFFFF" }}>
      <img
        src="/lhr-treatment/promise-bg.jpg"
        alt=""
        loading="lazy"
        style={{ position: "absolute", inset: 0, width: "100%", height: "100%", objectFit: "cover" }}
      />
      <div aria-hidden="true" style={{ position: "absolute", inset: 0, background: "rgba(17,17,17,.72)", pointerEvents: "none" }} />
      <div className={styles.promiseInner}>
        <Eyebrow color={GOLD_LIGHT}>The Results Promise</Eyebrow>
        <SectionHeading size="clamp(38px,4.6vw,60px)" lineHeight={1.06}>
          70% less hair after 8 sessions. <GoldEm color={GOLD_LIGHT}>Or we keep going, free.</GoldEm>
        </SectionHeading>
        <p className={styles.promiseLead}>
          Complete your 8 sessions on schedule. If Carewell&apos;s before-and-after photos do not show at least 70% reduction in a
          treated area, we treat that area free for up to 4 more sessions. Printed on your invoice.
        </p>
        <div className={styles.finePrint}>
          <div style={{ fontWeight: 700, color: "#FFFFFF", fontSize: 16 }}>The fine print, in plain sight</div>
          {finePrint.map((line) => (
            <div key={line}>{line}</div>
          ))}
        </div>
        <PillCta>Book ₹499 Trial</PillCta>
      </div>
    </section>
  );
}
