import type { Metadata } from "next";
import styles from "@/components/lhr-offer/lhr-offer.module.css";
import { lhrSans, lhrSerif } from "@/components/lhr-offer/fonts";
import { SANS } from "@/components/lhr-offer/ui";
import Hero from "@/components/lhr-offer/Hero";
import Reviews from "@/components/lhr-offer/Reviews";
import WhyCarewell from "@/components/lhr-offer/WhyCarewell";
import Process from "@/components/lhr-offer/Process";
import Prices from "@/components/lhr-offer/Prices";
import Dermatologist from "@/components/lhr-offer/Dermatologist";
import ResultsPromise from "@/components/lhr-offer/ResultsPromise";
import BeforeAfter from "@/components/lhr-offer/BeforeAfter";
import Faq from "@/components/lhr-offer/Faq";
import VisitCarewell from "@/components/lhr-offer/VisitCarewell";
import BookingSection from "@/components/lhr-offer/BookingSection";
import Footer from "@/components/lhr-offer/Footer";
import MobileBar from "@/components/lhr-offer/MobileBar";

export const metadata: Metadata = {
  title: "Full Body Laser Hair Reduction ₹64,999 Fixed | ₹499 Trial, Andheri East",
  description:
    "Dermatologist-led full body laser hair reduction in Andheri East. 8 sessions for ₹64,999, fixed. 70% reduction or up to 4 sessions free, plus 2 free touch-ups. Book a ₹499 laser trial.",
};

export default function LhrTreatmentPage() {
  return (
    <main
      className={`${styles.root} ${lhrSans.variable} ${lhrSerif.variable}`}
      style={{ width: "100%", fontFamily: SANS, color: "#171717", background: "#FFFFFF" }}
    >
      <Hero />
      <Reviews />
      <WhyCarewell />
      <Process />
      <Prices />
      <Dermatologist />
      <ResultsPromise />
      <BeforeAfter />
      <Faq />
      <VisitCarewell />
      <BookingSection />
      <Footer />
      <MobileBar />
    </main>
  );
}
