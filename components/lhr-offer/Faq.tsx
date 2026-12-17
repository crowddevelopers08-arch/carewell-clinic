/* eslint-disable @next/next/no-img-element */
import styles from "./lhr-offer.module.css";
import { Eyebrow, GOLD, GoldEm, SectionHeading } from "./ui";

type FaqItem = { n: number; q: string; a: string };

const left: FaqItem[] = [
  {
    n: 1,
    q: "Is laser safe for Indian skin?",
    a: "Yes, with the right settings. Diode lasers are suited to Indian skin tones, and your patch test confirms it before any full session.",
  },
  {
    n: 2,
    q: "What does \"fixed price\" exclude?",
    a: "Nothing for the areas in your plan. No hair-density, skin-type or consumable surcharge. Adding an area is priced from the list above.",
  },
  { n: 3, q: "Does it hurt?", a: "Most patients feel mild warmth or a light snap. Cooling is built into the laser head." },
];

const right: FaqItem[] = [
  {
    n: 4,
    q: "I have PCOS. Will it work for me?",
    a: "It can, but you may need more sessions. Carewell will build a separate plan at your trial and tell you upfront what the promise covers.",
  },
  {
    n: 5,
    q: "Is the result permanent?",
    a: "Laser gives long-term reduction, not a lifetime guarantee. That is why every plan includes 2 free touch-ups in the year after your course.",
  },
];

function FaqDetails({ item }: { item: FaqItem }) {
  return (
    <details
      style={{
        background: "#fff",
        border: "1px solid #EDE7DB",
        borderRadius: 16,
        padding: "16px 18px",
        boxShadow: "0 10px 30px -22px rgba(0,0,0,.35)",
      }}
    >
      <summary style={{ display: "flex", alignItems: "center", gap: 14, fontWeight: 600, fontSize: 15 }}>
        <span
          style={{
            width: 28,
            height: 28,
            flex: "none",
            borderRadius: 999,
            border: "1px solid #E3D6B5",
            color: "#85681C",
            fontSize: 13,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          {item.n}
        </span>
        <span style={{ flex: 1 }}>{item.q}</span>
        <span
          aria-hidden="true"
          style={{
            width: 24,
            height: 24,
            flex: "none",
            borderRadius: 999,
            background: GOLD,
            color: "#171717",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            fontWeight: 700,
          }}
        >
          +
        </span>
      </summary>
      <p className={styles.faqAnswer}>{item.a}</p>
    </details>
  );
}

export default function Faq() {
  return (
    <section id="faq" style={{ background: "#FFFFFF" }}>
      <div className={styles.container} style={{ display: "flex", flexDirection: "column", gap: 44 }}>
        <div style={{ display: "flex", flexDirection: "column", gap: 14, alignItems: "center", textAlign: "center" }}>
          <Eyebrow>FAQs</Eyebrow>
          <SectionHeading>
            Questions <GoldEm>patients ask.</GoldEm>
          </SectionHeading>
        </div>

        <div className={styles.faqGrid}>
          <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
            {left.map((item) => (
              <FaqDetails key={item.n} item={item} />
            ))}
          </div>
          <div className={styles.faqImage}>
            <div style={{ width: 300, height: 300, borderRadius: 999, padding: 10, background: "#F3E9CF" }}>
              <img
                src="/lhr-treatment/consultation.jpg"
                alt="A patient consultation at Carewell Clinic"
                loading="lazy"
                style={{ width: "100%", height: "100%", objectFit: "cover", borderRadius: 999, display: "block" }}
              />
            </div>
          </div>
          <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
            {right.map((item) => (
              <FaqDetails key={item.n} item={item} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
