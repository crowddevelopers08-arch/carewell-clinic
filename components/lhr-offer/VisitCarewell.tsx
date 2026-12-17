/* eslint-disable @next/next/no-img-element */
import styles from "./lhr-offer.module.css";
import { Eyebrow, GOLD_LIGHT, GoldEm, PHONE_TEL, PillCta, SectionHeading } from "./ui";

export default function VisitCarewell() {
  return (
    <section style={{ background: "#171717", color: "#FFFFFF" }}>
      <div className={styles.visitGrid}>
        <div className={styles.visitText}>
          <Eyebrow color={GOLD_LIGHT}>Visit Carewell</Eyebrow>
          <SectionHeading lineHeight={1.06}>
            10 minutes from <GoldEm color={GOLD_LIGHT}>your office in Marol.</GoldEm>
          </SectionHeading>
          <p style={{ margin: 0, fontSize: 16, lineHeight: 1.6, color: "#D6D0C4", maxWidth: 520 }}>
            1st Floor, Swaroop Aditya Avenue, A-107, Marol Pipeline Rd, J B Nagar, Andheri East, Mumbai 400099. [X] min walk from Marol
            Naka metro.
          </p>
          <p style={{ margin: 0, fontSize: 16, lineHeight: 1.6, color: "#D6D0C4" }}>
            Mon to Sat [10 am to 9 pm] · Lunch-hour slots 12:30 to 2:30
          </p>
          <div style={{ display: "flex", gap: 12, flexWrap: "wrap", paddingTop: 8 }}>
            <PillCta fontWeight={700}>Book ₹499 Trial</PillCta>
            <a
              href={PHONE_TEL}
              style={{
                border: "1.5px solid rgba(255,255,255,.6)",
                color: "#FFFFFF",
                textDecoration: "none",
                fontWeight: 600,
                padding: "0 22px",
                minHeight: 48,
                borderRadius: 999,
                display: "inline-flex",
                alignItems: "center",
              }}
            >
              Call +91 86918 95355
            </a>
          </div>
        </div>
        <div className={styles.visitMedia}>
          <img
            src="/lhr-treatment/visit-consultation.jpg"
            alt="A consultation in progress at Carewell Clinic"
            loading="lazy"
            className={styles.visitImg}
          />
        </div>
      </div>
    </section>
  );
}
