import type { ReactNode } from "react";
import styles from "./lhr-offer.module.css";
import { Eyebrow, GOLD_DARK, GOLD_LIGHT, GoldEm, PillCta, SERIF, SectionHeading } from "./ui";

const iconProps = {
  width: 40,
  height: 40,
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: GOLD_DARK,
  strokeWidth: 1.4,
  "aria-hidden": true,
} as const;

const stats: { value: string; label: string; icon: ReactNode }[] = [
  {
    value: "15+",
    label: "Years, experienced dermatologist",
    icon: (
      <svg {...iconProps}>
        <circle cx="12" cy="9" r="6" />
        <path d="M8.5 14l-1.5 7 5-3 5 3-1.5-7" />
      </svg>
    ),
  },
  {
    value: "3,124+",
    label: "Satisfied patients",
    icon: (
      <svg {...iconProps}>
        <circle cx="9" cy="8" r="3.5" />
        <path d="M2.5 20c.8-3.6 3.4-5.5 6.5-5.5s5.7 1.9 6.5 5.5" />
        <path d="M16 4.5a3.5 3.5 0 010 7M18 14.8c2 .7 3.2 2.5 3.6 5.2" />
      </svg>
    ),
  },
  {
    value: "4.9",
    label: "Google rating",
    icon: (
      <svg {...iconProps}>
        <path d="M12 2.8l2.8 6 6.4.6-4.8 4.3 1.4 6.4L12 16.8l-5.8 3.3 1.4-6.4-4.8-4.3 6.4-.6z" />
      </svg>
    ),
  },
];

const rows = [
  ["Full-body price", "₹64,999, fixed and published", "\"Approximate\" range, final quote after hair-density check"],
  ["If results fall short", "Up to 4 extra sessions free, in writing", "\"Results vary\""],
  ["Regrowth after the course", "2 free touch-ups within 12 months", "New package"],
  ["Who sets your laser", "Experienced dermatologist signs off every session", "Usually a trained therapist"],
  ["First visit", "₹499 with a real laser session", "Free consult and a sales pitch"],
  ["Timings", "Lunch-hour and till 9 pm", "Mall hours"],
];

export default function WhyCarewell() {
  return (
    <section style={{ background: "#F7F5F1" }}>
      <div className={styles.container} style={{ display: "flex", flexDirection: "column", gap: 44 }}>
        <div style={{ display: "flex", flexDirection: "column", gap: 14, alignItems: "center", textAlign: "center" }}>
          <Eyebrow>Why Carewell</Eyebrow>
          <SectionHeading style={{ maxWidth: 860 }}>
            Why women in Andheri East switch <GoldEm>from chain clinics</GoldEm>
          </SectionHeading>
        </div>

        <div className={styles.whyStats}>
          {stats.map((stat) => (
            <div key={stat.label} style={{ display: "flex", gap: 14, alignItems: "center", justifyContent: "center" }}>
              {stat.icon}
              <div>
                <div style={{ fontFamily: SERIF, fontSize: 36, fontWeight: 600, lineHeight: 1 }}>{stat.value}</div>
                <div style={{ fontSize: 14, color: "#5F5A50", marginTop: 4 }}>{stat.label}</div>
              </div>
            </div>
          ))}
        </div>

        <div className={styles.cmpWrap}>
          <table className={styles.cmp}>
            <thead>
              <tr>
                <th scope="col" style={{ width: "34%", background: "#FFFFFF" }}>
                  <br />
                </th>
                <th
                  scope="col"
                  style={{ width: "33%", background: "#171717", color: GOLD_LIGHT, fontFamily: SERIF, fontSize: 22, fontWeight: 600 }}
                >
                  Carewell
                </th>
                <th scope="col" style={{ width: "33%", background: "#FFFFFF", color: "#5F5A50", fontWeight: 600 }}>
                  Typical chain clinic
                </th>
              </tr>
            </thead>
            <tbody>
              {rows.map(([label, carewell, chain]) => (
                <tr key={label}>
                  <th scope="row" style={{ fontWeight: 600 }}>
                    {label}
                  </th>
                  <td data-label="Carewell" style={{ fontWeight: 600 }}>
                    {carewell}
                  </td>
                  <td data-label="Typical chain clinic" style={{ color: "#5F5A50" }}>
                    {chain}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 20 }}>
          <div style={{ fontSize: 13, color: "#5F5A50", textAlign: "center" }}>
            Chain pricing as published on national chains&apos; own laser price pages, December 2026. FDA-approved diode laser · MMC reg.
            no. [0000]
          </div>
          <PillCta>Book ₹499 Trial</PillCta>
        </div>
      </div>
    </section>
  );
}
