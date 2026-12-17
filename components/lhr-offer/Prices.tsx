/* eslint-disable @next/next/no-img-element */
import styles from "./lhr-offer.module.css";
import { Eyebrow, GOLD_LIGHT, GoldEm, PillCta, SectionHeading } from "./ui";

type Plan = {
  name: string;
  price: string;
  note: string;
  icon: string;
  featured?: boolean;
};

const plans: Plan[] = [
  { name: "Full Body", price: "₹64,999", note: "8 sessions · ₹80,000 if paid per session", icon: "/lhr-treatment/price-full-body.png", featured: true },
  { name: "Legs + Arms", price: "₹35,800", note: "6 sessions", icon: "/lhr-treatment/price-legs-arms.png" },
  { name: "Bikini + Underarms", price: "₹27,200", note: "6 sessions", icon: "/lhr-treatment/price-bikini.png" },
  { name: "Bikini", price: "₹21,600", note: "6 sessions", icon: "/lhr-treatment/price-bikini.png" },
  { name: "Upper lip", price: "₹5,500", note: "6 sessions", icon: "/lhr-treatment/price-face.png" },
  { name: "Chin", price: "₹5,500", note: "6 sessions", icon: "/lhr-treatment/price-face.png" },
];

export default function Prices() {
  return (
    <section id="prices" style={{ background: "#F7F5F1" }}>
      <div className={styles.container} style={{ display: "flex", flexDirection: "column", gap: 48 }}>
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            gap: 14,
            alignItems: "center",
            textAlign: "center",
            maxWidth: 860,
            margin: "0 auto",
          }}
        >
          <Eyebrow>Fixed prices</Eyebrow>
          <SectionHeading>
            The price on this page is <GoldEm>the price at the counter.</GoldEm>
          </SectionHeading>
          <p style={{ margin: 0, fontSize: 17, lineHeight: 1.6, color: "#4A463F" }}>
            Full Body is 8 sessions with the Results Promise and 2 free touch-ups. Area packages are 6 sessions. An experienced
            dermatologist signs off every session.
          </p>
        </div>

        <div className={styles.prices}>
          {plans.map((plan) => (
            <div
              key={plan.name}
              style={{
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                gap: 10,
                textAlign: "center",
                position: plan.featured ? "relative" : undefined,
              }}
            >
              {plan.featured && (
                <div
                  style={{
                    position: "absolute",
                    top: -12,
                    zIndex: 1,
                    background: "#171717",
                    color: GOLD_LIGHT,
                    fontSize: 11,
                    fontWeight: 700,
                    letterSpacing: ".08em",
                    textTransform: "uppercase",
                    padding: "5px 12px",
                    borderRadius: 999,
                  }}
                >
                  Most chosen
                </div>
              )}
              <div
                className={styles.priceCircle}
                style={{ boxShadow: plan.featured ? "0 0 0 5px #F7F5F1,0 0 0 7px #171717" : undefined }}
              >
                <img src={plan.icon} alt="" className={styles.priceIcon} />
              </div>
              <div style={{ fontWeight: 700, fontSize: 17, marginTop: 6 }}>{plan.name}</div>
              <div className={styles.priceValue}>{plan.price}</div>
              <div style={{ fontSize: 13, color: "#5F5A50", lineHeight: plan.featured ? 1.5 : undefined }}>{plan.note}</div>
            </div>
          ))}
        </div>

        <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 20 }}>
          <div style={{ fontSize: 15, color: "#4A463F", textAlign: "center" }}>
            Every Full Body plan includes the Results Promise and 2 free touch-ups.
          </div>
          <PillCta>Start with ₹499 trial</PillCta>
        </div>
      </div>
    </section>
  );
}
