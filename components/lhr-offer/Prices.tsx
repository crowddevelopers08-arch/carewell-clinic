"use client";

import Image from "next/image";
import { cormorant, inter } from "@/components/lhrtreatment/fonts";
import GoldCta from "./GoldCta";

// Layout mirrors components/lhrtreatment/TreatmentAreas.tsx (floating gold icon circles), with prices.
const plans = [
  { id: "full-body", icon: "/tre-lhr-4.png", name: "Full Body", price: "₹49,999", oldPrice: "₹64,999", note: "8 sessions · ₹80,000 if paid per session", featured: true },
  { id: "legs-arms", icon: "/tre-lhr-3.png", name: "Legs + Arms", price: "₹35,800", note: "6 sessions" },
  { id: "bikini-underarms", icon: "/tre-lhr-2.png", name: "Bikini + Underarms", price: "₹27,200", note: "6 sessions" },
  { id: "bikini", icon: "/tre-lhr-2.png", name: "Bikini", price: "₹21,600", note: "6 sessions" },
  { id: "upper-lip", icon: "/tre-lhr-1.png", name: "Upper Lip", price: "₹5,500", note: "6 sessions" },
  { id: "chin", icon: "/tre-lhr-1.png", name: "Chin", price: "₹5,500", note: "6 sessions" },
] as const;

export default function Prices() {
  return (
    <section id="prices" className={`${inter.className} scroll-mt-20 bg-[#f7f5f1] px-4 py-8 text-[#171717] sm:px-6 sm:py-10 lg:py-12`} aria-labelledby="lhr-offer-prices-heading">
      <div className="mx-auto max-w-[1272px]">
        <div className="mb-10 text-center sm:mb-12">
          <h2
            id="lhr-offer-prices-heading"
            className={`${cormorant.className} mx-auto max-w-[860px] text-[28px] font-semibold leading-[1.15] tracking-[-0.02em] sm:text-[36px] md:text-[44px] lg:text-[52px] lg:leading-[1.12]`}
          >
            The Price on This Page Is <span className="text-[#c6a03b]">the Price at the Counter.</span>
          </h2>
          <p className="mx-auto mt-4 max-w-[760px] text-[14px] leading-relaxed text-[#171717]/65 sm:text-[15px]">
            Full Body is 8 sessions with the Results Promise and 2 free touch-ups. Area packages are 6 sessions. An experienced dermatologist
            signs off every session.
          </p>
        </div>

        <div className="mx-auto grid max-w-[1150px] grid-cols-2 gap-x-4 gap-y-10 sm:grid-cols-3 sm:gap-x-8 lg:grid-cols-6 lg:gap-x-6">
          {plans.map((plan, index) => (
            <div key={plan.id} className="group relative flex flex-col items-center gap-2 text-center">
              <div className="lhr-icon-float relative" style={{ animationDelay: `${index * -0.7}s` }}>
                {"featured" in plan && (
                  <span className="absolute -top-3 left-1/2 z-10 -translate-x-1/2 whitespace-nowrap rounded-full bg-[#171717] px-3 py-1 text-[10px] font-semibold tracking-[0.12em] text-[#c6a03b] sm:text-[11px]">
                    MOST CHOSEN
                  </span>
                )}
                <span
                  className={`flex h-28 w-28 items-center justify-center rounded-full bg-[#c6a03b] shadow-sm transition-all duration-300 group-hover:scale-110 group-hover:bg-[#dd7900] group-hover:shadow-lg motion-reduce:transition-none sm:h-32 sm:w-32 ${
                    "featured" in plan ? "ring-2 ring-[#171717] ring-offset-4 ring-offset-[#f7f5f1]" : ""
                  }`}
                >
                  <Image
                    src={plan.icon}
                    alt=""
                    width={80}
                    height={80}
                    className="h-16 w-16 object-contain brightness-0 invert transition-transform duration-300 group-hover:rotate-6 motion-reduce:transition-none sm:h-20 sm:w-20"
                  />
                </span>
              </div>
              <h3 className="mt-2 text-[14px] font-semibold leading-snug text-[#171717] sm:text-[16px]">{plan.name}</h3>
              {"oldPrice" in plan && (
                <p className={`${cormorant.className} text-[18px] font-semibold leading-none text-[#171717]/45 line-through sm:text-[20px]`}>{plan.oldPrice}</p>
              )}
              <p className={`${cormorant.className} text-[28px] font-semibold leading-none sm:text-[32px]`}>{plan.price}</p>
              {"oldPrice" in plan && (
                <span className="rounded-full bg-[#dd7900] px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-[0.12em] text-white sm:text-[11px]">
                  Limited-time offer
                </span>
              )}
              <p className="text-[12px] leading-snug text-[#171717]/60 sm:text-[13px]">{plan.note}</p>
            </div>
          ))}
        </div>

        <div className="mt-10 flex flex-col items-center gap-5 text-center sm:mt-12 sm:gap-6">
          <p className="max-w-[760px] text-[14px] leading-relaxed text-[#171717]/65 sm:text-[15px]">
            Every Full Body plan includes the Results Promise and 2 free touch-ups.
          </p>
          <GoldCta>Start With ₹499 Trial</GoldCta>
        </div>
      </div>

      <style>{`
        .lhr-icon-float { animation: lhr-icon-float 3.4s ease-in-out infinite; }
        @keyframes lhr-icon-float {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-8px); }
        }
        @media (prefers-reduced-motion: reduce) {
          .lhr-icon-float { animation: none; }
        }
      `}</style>
    </section>
  );
}
