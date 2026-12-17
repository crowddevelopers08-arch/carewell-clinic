import Link from "next/link";
import styles from "./lhr-offer.module.css";

export default function Footer() {
  return (
    <footer style={{ background: "#171717", color: "#B8B1A4", fontSize: 13, lineHeight: 1.6 }}>
      <div className={styles.footerInner}>
        <span>
          © 2026 Carewell Clinic and Acadamy · Laser hair reduction offers long-term reduction; individual results vary. Results Promise
          terms apply as stated above.
        </span>
        <Link href="/treatment/privacy-policy" style={{ color: "#E6E1D8" }}>
          Privacy Policy
        </Link>
      </div>
    </footer>
  );
}
