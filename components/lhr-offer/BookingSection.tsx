"use client";

import { useRef, useState, type CSSProperties, type FormEvent } from "react";
import { useRouter } from "next/navigation";
import styles from "./lhr-offer.module.css";
import { ArrowUpRight, GOLD, GoldEm, WHATSAPP_URL } from "./ui";

const AREAS = ["Full body", "Bikini + underarms", "Legs + arms", "Upper lip or chin", "Bikini"] as const;
const SLOTS = ["Lunch hour", "After 7 pm", "Weekend"] as const;

const MAP_SRC =
  "https://www.google.com/maps?q=" +
  encodeURIComponent(
    "Carewell Clinic and Acadamy, Swaroop Aditya Avenue, A-107, Marol Pipeline Rd, J B Nagar, Andheri East, Mumbai 400099",
  ) +
  "&output=embed";

const labelStyle: CSSProperties = { display: "flex", flexDirection: "column", gap: 6, fontSize: 14, fontWeight: 600 };
const fieldStyle: CSSProperties = {
  height: 48,
  border: "1px solid #DDD5C5",
  borderRadius: 12,
  padding: "0 14px",
  font: "inherit",
  fontWeight: 400,
  fontSize: 16,
  background: "#FAF8F4",
  width: "100%",
  minWidth: 0,
};

export default function BookingSection() {
  const router = useRouter();
  const [slot, setSlot] = useState<(typeof SLOTS)[number]>("Lunch hour");
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const pending = useRef(false);

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (pending.current) return;
    setError(null);
    const data = new FormData(event.currentTarget);
    const name = String(data.get("name") ?? "").trim();
    const phone = String(data.get("phone") ?? "").trim();
    const area = String(data.get("area") ?? "");
    const digits = phone.replace(/\D/g, "");
    if (!name) {
      setError("Please enter your name.");
      return;
    }
    if (!/^\d{10}$/.test(digits) && !/^91\d{10}$/.test(digits)) {
      setError("Please enter a 10-digit mobile number, optionally with +91.");
      return;
    }
    pending.current = true;
    setSubmitting(true);
    try {
      const response = await fetch("/api/submissions", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          source: "lhr treatment",
          formName: "lhr-offer-trial",
          name,
          phone,
          concern: `LHR ₹499 trial - ${area} (${slot})`,
          pageUrl: window.location.href,
          rating: "",
          callback: "",
        }),
      });
      const result = await response.json().catch(() => null);
      if (!response.ok || result?.success !== true) {
        throw new Error(result?.error || "We couldn't submit your request. Please try again.");
      }
      router.push(`/treatment/thank-you?name=${encodeURIComponent(name)}`);
    } catch (cause) {
      setError(cause instanceof Error ? cause.message : "We couldn't submit your request. Please try again.");
    } finally {
      pending.current = false;
      setSubmitting(false);
    }
  };

  return (
    <section style={{ background: "linear-gradient(#FFFFFF 0%,#FBF6EA 100%)" }}>
      <div className={`${styles.container} ${styles.containerBook} ${styles.bookGrid}`}>
        <div className={styles.bookMap}>
          <iframe
            src={MAP_SRC}
            title="Map of Carewell Clinic, Marol Pipeline Rd, Andheri East"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            className={styles.bookMapFrame}
          />
        </div>

        <form id="book" onSubmit={handleSubmit} noValidate className={styles.bookForm}>
          <div style={{ fontSize: 13, fontWeight: 600, letterSpacing: ".14em", textTransform: "uppercase", color: "#85681C" }}>
            Contact now
          </div>
          <div className={styles.bookTitle}>
            Book your <GoldEm>₹499 Laser Trial</GoldEm>
          </div>
          <div style={{ fontSize: 15, color: "#5F5A50", lineHeight: 1.5 }}>
            Dermatologist consult, patch test and one real underarm session. ₹499 adjusts in full against your plan.
          </div>

          <label style={labelStyle}>
            Your name
            <input type="text" name="name" placeholder="Full name" autoComplete="name" required style={fieldStyle} />
          </label>
          <label style={labelStyle}>
            Mobile number
            <input
              type="tel"
              name="phone"
              placeholder="10-digit mobile"
              autoComplete="tel"
              inputMode="tel"
              required
              style={fieldStyle}
            />
          </label>
          <label style={labelStyle}>
            Area of interest
            <select name="area" defaultValue={AREAS[0]} style={{ ...fieldStyle, padding: "0 12px" }}>
              {AREAS.map((area) => (
                <option key={area}>{area}</option>
              ))}
            </select>
          </label>

          <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
            <div style={{ fontSize: 14, fontWeight: 600 }}>Preferred slot</div>
            <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
              {SLOTS.map((label) => {
                const on = label === slot;
                return (
                  <button
                    key={label}
                    type="button"
                    aria-pressed={on}
                    onClick={() => setSlot(label)}
                    style={{
                      minHeight: 44,
                      padding: "0 16px",
                      borderRadius: 999,
                      border: `1px solid ${on ? "#171717" : "#DDD5C5"}`,
                      background: on ? "#171717" : "#FFFFFF",
                      color: on ? "#FFFFFF" : "#171717",
                      font: "inherit",
                      fontSize: 14,
                      fontWeight: 600,
                      cursor: "pointer",
                    }}
                  >
                    {label}
                  </button>
                );
              })}
            </div>
          </div>

          {error && (
            <div role="alert" style={{ fontSize: 14, color: "#B42318", textAlign: "center" }}>
              {error}
            </div>
          )}

          <button
            type="submit"
            disabled={submitting}
            style={{
              alignSelf: "center",
              height: 52,
              border: 0,
              borderRadius: 999,
              background: GOLD,
              color: "#171717",
              font: "inherit",
              fontSize: 16,
              fontWeight: 700,
              cursor: submitting ? "wait" : "pointer",
              opacity: submitting ? 0.8 : 1,
              display: "flex",
              alignItems: "center",
              gap: 12,
              padding: "0 8px 0 26px",
            }}
          >
            {submitting ? "Booking…" : "Book my ₹499 trial"}
            <span
              style={{
                width: 34,
                height: 34,
                borderRadius: 999,
                background: "#FFFFFF",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              <ArrowUpRight />
            </span>
          </button>

          <div style={{ display: "flex", justifyContent: "space-between", gap: 12, flexWrap: "wrap", fontSize: 13, color: "#5F5A50" }}>
            <span>No advance payment. Pay ₹499 at the clinic on your visit.</span>
            <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer" style={{ fontWeight: 600 }}>
              Prefer WhatsApp?
            </a>
          </div>
        </form>
      </div>
    </section>
  );
}
