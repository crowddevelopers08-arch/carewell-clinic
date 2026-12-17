import type { CSSProperties, ReactNode } from "react";

export const SERIF = "var(--font-lhr-serif), 'Cormorant Garamond', Georgia, serif";
export const SANS = "var(--font-lhr-sans), Inter, system-ui, sans-serif";

export const GOLD = "#C6A03B";
export const GOLD_LIGHT = "#D9B451";
export const GOLD_DARK = "#A8862A";
export const INK = "#171717";

export const PHONE_TEL = "tel:+918691895355";
export const WHATSAPP_URL = "https://wa.me/918691895355";

export function Eyebrow({ children, color = "#85681C" }: { children: ReactNode; color?: string }) {
  return (
    <div
      style={{
        fontSize: 13,
        fontWeight: 600,
        letterSpacing: ".14em",
        textTransform: "uppercase",
        color,
      }}
    >
      {children}
    </div>
  );
}

export function ArrowUpRight({ size = 14, strokeWidth = 2.6 }: { size?: number; strokeWidth?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="#171717" strokeWidth={strokeWidth} aria-hidden="true">
      <path d="M7 17L17 7M9 7h8v8" />
    </svg>
  );
}

export function CheckIcon() {
  return (
    <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="#171717" strokeWidth="3.4" aria-hidden="true">
      <path d="M5 12.5l4.5 4.5L19 7" />
    </svg>
  );
}

type PillCtaProps = {
  children: ReactNode;
  href?: string;
  padding?: string;
  fontSize?: number;
  fontWeight?: number;
  circle?: number;
  icon?: number;
  gap?: number;
};

/** Gold pill button with a white arrow circle, used for every "Book" CTA. */
export function PillCta({
  children,
  href = "#book",
  padding = "8px 8px 8px 24px",
  fontSize = 15,
  fontWeight = 600,
  circle = 32,
  icon = 14,
  gap = 12,
}: PillCtaProps) {
  const style: CSSProperties = {
    background: GOLD,
    color: INK,
    textDecoration: "none",
    fontWeight,
    fontSize,
    padding,
    borderRadius: 999,
    display: "inline-flex",
    alignItems: "center",
    gap,
  };
  return (
    <a href={href} style={style}>
      {children}
      <span
        style={{
          width: circle,
          height: circle,
          borderRadius: 999,
          background: "#FFFFFF",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        <ArrowUpRight size={icon} />
      </span>
    </a>
  );
}

export function SectionHeading({
  children,
  size = "clamp(36px,4.2vw,54px)",
  lineHeight = 1.08,
  style,
}: {
  children: ReactNode;
  size?: string;
  lineHeight?: number;
  style?: CSSProperties;
}) {
  return (
    <h2
      style={{
        margin: 0,
        fontFamily: SERIF,
        fontSize: size,
        fontWeight: 600,
        lineHeight,
        ...style,
      }}
    >
      {children}
    </h2>
  );
}

export function GoldEm({ children, color = GOLD_DARK }: { children: ReactNode; color?: string }) {
  return <em style={{ color }}>{children}</em>;
}
