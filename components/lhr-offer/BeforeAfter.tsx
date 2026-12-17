/* eslint-disable @next/next/no-img-element */
import styles from "./lhr-offer.module.css";
import { Eyebrow, GOLD, GoldEm, PillCta, SERIF, SectionHeading } from "./ui";

const areas = [
  { name: "Underarms", slug: "underarm", before: "Underarm with visible hair", after: "Smooth underarm after laser hair reduction" },
  { name: "Legs", slug: "legs", before: "Leg with visible hair", after: "Smooth leg after laser hair reduction" },
  { name: "Arms", slug: "arms", before: "Forearm with visible hair", after: "Smooth forearm after laser hair reduction" },
  { name: "Upper lip", slug: "upper-lip", before: "Upper lip with visible hair", after: "Smooth upper lip after laser hair reduction" },
  { name: "Bikini line", slug: "bikini", before: "Bikini line with visible hair", after: "Smooth bikini line after laser hair reduction" },
];


export default function BeforeAfter() {
  return (
    <section id="results" style={{ background: "#F7F5F1" }}>
      <div className={styles.container} style={{ display: "flex", flexDirection: "column", gap: 44 }}>
        <div style={{ display: "flex", flexDirection: "column", gap: 14, alignItems: "center", textAlign: "center" }}>
          <Eyebrow>What to expect</Eyebrow>
          <SectionHeading>
            Smoother skin, <GoldEm>area by area.</GoldEm>
          </SectionHeading>
        </div>

        <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "center", gap: 24 }}>
          {areas.map((area) => (
            <figure key={area.slug} className={styles.baFigure}>
              <div style={{ position: "relative", display: "grid", gridTemplateColumns: "repeat(2,minmax(0,1fr))", gap: 6 }}>
                <img
                  src={`/lhr-treatment/${area.slug}-before.jpg`}
                  alt={area.before}
                  loading="lazy"
                  className={styles.baImg}
                  style={{ borderRadius: "14px 4px 4px 14px" }}
                />
                <img
                  src={`/lhr-treatment/${area.slug}-after.jpg`}
                  alt={area.after}
                  loading="lazy"
                  className={styles.baImg}
                  style={{ borderRadius: "4px 14px 14px 4px" }}
                />
                <span
                  aria-hidden="true"
                  style={{
                    position: "absolute",
                    left: "50%",
                    top: "50%",
                    transform: "translate(-50%,-50%)",
                    width: 38,
                    height: 38,
                    borderRadius: 999,
                    background: GOLD,
                    border: "3px solid #FFFFFF",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                  }}
                >
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#171717" strokeWidth="2.6">
                    <path d="M5 12h14M13 6l6 6-6 6" />
                  </svg>
                </span>
              </div>
              <figcaption style={{ fontFamily: SERIF, fontSize: 24, fontWeight: 600, textAlign: "center", paddingBottom: 4 }}>
                {area.name}
              </figcaption>
            </figure>
          ))}
        </div>

        <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 20 }}>
          <div style={{ fontSize: 13, color: "#5F5A50", textAlign: "center" }}>
            Representative images. Individual results vary with skin type, hair type and number of sessions.
          </div>
          <PillCta>Book ₹499 Trial</PillCta>
        </div>
      </div>
    </section>
  );
}
