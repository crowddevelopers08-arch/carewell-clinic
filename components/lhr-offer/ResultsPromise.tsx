"use client";

import { Check } from "lucide-react";
import styles from "@/components/lhrtreatment/clinic-com.module.css";
import { cormorant, inter } from "@/components/lhrtreatment/fonts";
import GoldCta from "./GoldCta";

// Layout mirrors components/lhrtreatment/clinic-com.tsx (dark parallax clinic background).
const finePrint = [
  "Sessions every 4 to 6 weeks.",
  "No waxing, threading or plucking during the course. Shaving is fine.",
  "Grey, white or very fine blonde hair is excluded. No laser treats it.",
  "PCOS, thyroid or other hormonal conditions get a separate plan, covered once the dermatologist signs it off.",
];

export default function ResultsPromise() {
  return (
    <section
      id="promise"
      aria-labelledby="lhr-offer-promise-heading"
      className={`${styles.section} ${inter.className} relative isolate scroll-mt-20 overflow-hidden px-4 py-10 text-white sm:px-6 sm:py-12 lg:py-16`}
    >
      <div className={`${styles.background} pointer-events-none absolute inset-0 -z-20`} aria-hidden="true" />
      <div className="pointer-events-none absolute inset-0 -z-10 bg-[#171717]/75" aria-hidden="true" />
      <div className="mx-auto max-w-[1272px]">
        <div className="mb-6 text-center sm:mb-8">
          <p className="mb-3 text-[12px] font-semibold tracking-[0.16em] text-[#e3c776] sm:text-[13px]">THE RESULTS PROMISE</p>
          <h2
            id="lhr-offer-promise-heading"
            className={`${cormorant.className} mx-auto max-w-[1000px] text-[28px] font-semibold leading-[1.15] tracking-[-0.02em] sm:text-[36px] md:text-[44px] lg:text-[52px] lg:leading-[1.12]`}
          >
            70% Less Hair After 8 Sessions. <span className="text-[#e3c776]">Or We Keep Going, Free.</span>
          </h2>
        </div>
        <div className="mx-auto max-w-[900px] text-center">
          <p className="text-[14px] leading-[1.8] text-white/90 sm:text-[15px] lg:text-[16px]">
            Complete your 8 sessions on schedule. If Carewell&apos;s before-and-after photos do not show at least 70% reduction in a treated
            area, we treat that area free for up to 4 more sessions. Printed on your invoice.
          </p>

          <div className="mx-auto mt-6 max-w-[820px] rounded-[18px] border border-white/20 bg-[#171717]/40 p-5 text-left backdrop-blur-sm sm:p-6">
            <p className="mb-3 text-[15px] font-semibold text-white sm:text-[16px]">The fine print, in plain sight</p>
            <ul className="space-y-2.5">
              {finePrint.map((line) => (
                <li key={line} className="flex items-start gap-2.5 text-[13px] leading-relaxed text-white/85 sm:text-[14px]">
                  <span className="mt-0.5 inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#c6a03b]">
                    <Check size={12} className="text-white" strokeWidth={3} aria-hidden="true" />
                  </span>
                  {line}
                </li>
              ))}
            </ul>
          </div>

          <GoldCta className="mt-7">Book ₹499 Trial</GoldCta>
        </div>
      </div>
    </section>
  );
}
