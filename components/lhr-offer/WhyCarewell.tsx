"use client";

import { Award, Star, Users } from "lucide-react";
import { cormorant, inter } from "@/components/lhrtreatment/fonts";
import AnimatedNumber from "@/components/lhrtreatment/AnimatedNumber";
import GoldCta from "./GoldCta";

// Layout mirrors components/lhrtreatment/WhyChooseUs.tsx, plus the offer's comparison table.
const stats = [
  { icon: Award, value: "15 +", label: "Years, Experienced Dermatologist" },
  { icon: Users, value: "3,124 +", label: "Satisfied Patients" },
  { icon: Star, value: "4.9", label: "Google Rating" },
] as const;

const rows = [
  ["Full-body price", "₹64,999, fixed and published", "\"Approximate\" range, final quote after hair-density check"],
  ["If results fall short", "Up to 4 extra sessions free, in writing", "\"Results vary\""],
  ["Regrowth after the course", "2 free touch-ups within 12 months", "New package"],
  ["Who sets your laser", "Experienced dermatologist signs off every session", "Usually a trained therapist"],
  ["First visit", "₹499 with a real laser session", "Free consult and a sales pitch"],
  ["Timings", "Lunch-hour and till 9 pm", "Mall hours"],
] as const;

export default function WhyCarewell() {
  return (
    <section id="why-choose-us" className={`${inter.className} scroll-mt-20 bg-[#f7f5f1] px-4 py-10 text-[#171717] sm:px-6 sm:py-12 lg:py-16`}>
      <div className="mx-auto max-w-[1272px] text-center">
        <p className="mb-2 text-[12px] font-semibold tracking-[0.16em] text-[#927421] sm:text-[13px]">WHY CAREWELL</p>
        <h2
          className={`${cormorant.className} mx-auto mb-8 max-w-[860px] text-[28px] font-semibold leading-[1.15] text-[#171717] sm:mb-10 sm:text-[36px] md:text-[44px] lg:mb-12 lg:text-[52px] lg:leading-[1.12]`}
        >
          Why Women in Andheri East Switch <span className="text-[#c6a03b]">From Chain Clinics</span>
        </h2>

        <div className="mx-auto flex max-w-[900px] flex-col items-center gap-8 sm:flex-row sm:items-start sm:justify-between sm:gap-6">
          {stats.map(({ icon: Icon, value, label }) => (
            <div key={label} className="flex items-center gap-4">
              <Icon className="h-10 w-10 shrink-0 text-[#c6a03b] sm:h-11 sm:w-11" strokeWidth={1.5} aria-hidden="true" />
              <div className="text-left">
                <AnimatedNumber value={value} className={`${cormorant.className} block text-[32px] font-semibold leading-none text-[#171717] sm:text-[38px]`} />
                <p className="mt-1.5 text-[13px] font-medium text-[#171717]/65 sm:text-[14px]">{label}</p>
              </div>
            </div>
          ))}
        </div>

        {/* Comparison: table from sm up, stacked cards on phones. */}
        <div className="mx-auto mt-10 max-w-[1000px] text-left sm:mt-12">
          <div className="hidden overflow-hidden rounded-[18px] border border-[#171717]/10 bg-white shadow-[0_10px_30px_rgba(23,23,23,.05)] sm:block">
            <table className="w-full border-collapse text-[14px] lg:text-[15px]">
              <thead>
                <tr>
                  <th scope="col" className="w-[34%] p-4 lg:px-6" />
                  <th scope="col" className={`${cormorant.className} w-[33%] bg-[#171717] p-4 text-left text-[22px] font-semibold text-[#c6a03b] lg:px-6`}>
                    Carewell
                  </th>
                  <th scope="col" className="w-[33%] p-4 text-left font-semibold text-[#171717]/60 lg:px-6">
                    Typical chain clinic
                  </th>
                </tr>
              </thead>
              <tbody>
                {rows.map(([label, carewell, chain]) => (
                  <tr key={label} className="border-t border-[#171717]/8">
                    <th scope="row" className="p-4 text-left font-semibold lg:px-6">
                      {label}
                    </th>
                    <td className="bg-[#c6a03b]/8 p-4 font-medium lg:px-6">{carewell}</td>
                    <td className="p-4 text-[#171717]/60 lg:px-6">{chain}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="grid gap-3 sm:hidden">
            {rows.map(([label, carewell, chain]) => (
              <div key={label} className="overflow-hidden rounded-[18px] border border-[#171717]/10 bg-white">
                <p className="bg-[#171717] px-4 py-3 text-[15px] font-semibold text-white">{label}</p>
                <div className="border-b border-[#171717]/8 bg-[#c6a03b]/8 px-4 py-3">
                  <p className="text-[11px] font-semibold tracking-[0.12em] text-[#927421]">CAREWELL</p>
                  <p className="mt-1 text-[14px] font-medium">{carewell}</p>
                </div>
                <div className="px-4 py-3">
                  <p className="text-[11px] font-semibold tracking-[0.12em] text-[#171717]/50">TYPICAL CHAIN CLINIC</p>
                  <p className="mt-1 text-[14px] text-[#171717]/60">{chain}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        <p className="mx-auto mt-6 max-w-[760px] text-[12px] leading-relaxed text-[#171717]/55 sm:text-[13px]">
          Chain pricing as published on national chains&apos; own laser price pages, December 2026. FDA-approved diode laser · MMC reg. no. [0000]
        </p>

        <div className="mt-8 flex justify-center sm:mt-10">
          <GoldCta>Book ₹499 Trial</GoldCta>
        </div>
      </div>
    </section>
  );
}
