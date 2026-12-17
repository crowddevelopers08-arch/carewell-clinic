import { Cormorant_Garamond, Inter } from "next/font/google";

export const lhrSans = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
  variable: "--font-lhr-sans",
});

export const lhrSerif = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["500", "600"],
  style: ["normal", "italic"],
  display: "swap",
  variable: "--font-lhr-serif",
});
