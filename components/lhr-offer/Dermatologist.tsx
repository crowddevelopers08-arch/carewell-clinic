/* eslint-disable @next/next/no-img-element */
import type { CSSProperties } from "react";
import styles from "./lhr-offer.module.css";
import { Eyebrow, GoldEm, PillCta, SectionHeading } from "./ui";

const photoStyle: CSSProperties = {
  width: "100%",
  height: "auto",
  objectFit: "cover",
  borderRadius: 18,
  boxShadow: "0 18px 40px -24px rgba(0,0,0,.5)",
  display: "block",
};

export default function Dermatologist() {
  return (
    <section style={{ background: "#FFFFFF" }}>
      <div className={styles.container} style={{ display: "flex", flexDirection: "column", gap: 48 }}>
        <div style={{ display: "flex", flexDirection: "column", gap: 14, alignItems: "center", textAlign: "center" }}>
          <Eyebrow>Your dermatologist</Eyebrow>
          <SectionHeading>
            Dermatologist-led, <GoldEm>every session.</GoldEm>
          </SectionHeading>
        </div>

        <div className={styles.dermGrid}>
          <div className={styles.dermPhotos}>
            <div className={styles.dermCol}>
              <img
                src="/lhr-treatment/consultation.jpg"
                alt="A consultation at Carewell Clinic"
                loading="lazy"
                style={{ ...photoStyle, aspectRatio: "4 / 3" }}
              />
              <img
                src="/lhr-treatment/reception.jpg"
                alt="The reception at Carewell Clinic, Andheri East"
                loading="lazy"
                style={{ ...photoStyle, aspectRatio: "4 / 5" }}
              />
            </div>
            <div style={{ background: "#F7F5F1", borderRadius: 22, overflow: "hidden", aspectRatio: "2 / 3" }}>
              <img
                src="/lhr-treatment/dermatologist.jpg"
                alt="Carewell's lead physician"
                loading="lazy"
                style={{ width: "100%", height: "100%", objectFit: "cover", display: "block" }}
              />
            </div>
          </div>

          <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
            <div style={{ fontWeight: 700, fontSize: 20 }}>Experienced dermatologist</div>
            <div style={{ fontStyle: "italic", fontWeight: 500, color: "#85681C" }}>15+ years of practice</div>
            <p style={{ margin: 0, fontSize: 17, lineHeight: 1.7, color: "#4A463F" }}>
              Every Carewell plan is set by an experienced dermatologist with 15+ years of practice. The dermatologist assesses every
              new patient, sets the laser for your skin and hair, and reviews your photos at sessions 1, 4 and 8.
            </p>
            <div style={{ paddingTop: 8 }}>
              <PillCta>Consult our dermatologist</PillCta>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
