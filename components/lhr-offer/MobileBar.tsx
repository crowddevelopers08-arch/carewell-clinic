import type { CSSProperties } from "react";
import styles from "./lhr-offer.module.css";
import { GOLD, PHONE_TEL, WHATSAPP_URL } from "./ui";

const outline: CSSProperties = {
  flex: 1,
  minHeight: 48,
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  border: "1px solid #4A463E",
  borderRadius: 999,
  color: "#FFFFFF",
  textDecoration: "none",
  fontWeight: 600,
  fontSize: 15,
};

export default function MobileBar() {
  return (
    <div className={styles.mbar}>
      <a href={PHONE_TEL} aria-label="Call Carewell" style={outline}>
        Call
      </a>
      <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer" style={outline}>
        WhatsApp
      </a>
      <a
        href="#book"
        style={{
          flex: 1.6,
          minHeight: 48,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          background: GOLD,
          borderRadius: 999,
          color: "#171717",
          textDecoration: "none",
          fontWeight: 700,
          fontSize: 15,
        }}
      >
        Book ₹499 Trial
      </a>
    </div>
  );
}
