"use client";

import Image from "next/image";
import { cormorant, inter } from "@/components/lhrtreatment/fonts";
import Reveal from "@/components/lhrtreatment/Reveal";
import GoldCta from "./GoldCta";

// Layout mirrors components/lhrtreatment/faq.tsx; questions are from the LHR offer.
const faqs = [
  {
    number: "1",
    question: "Is laser safe for Indian skin?",
    answer: "Yes, with the right settings. Diode lasers are suited to Indian skin tones, and your patch test confirms it before any full session.",
  },
  {
    number: "2",
    question: "What does \"fixed price\" exclude?",
    answer: "Nothing for the areas in your plan. No hair-density, skin-type or consumable surcharge. Adding an area is priced from the list above.",
  },
  {
    number: "3",
    question: "Does it hurt?",
    answer: "Most patients feel mild warmth or a light snap. Cooling is built into the laser head.",
  },
  {
    number: "4",
    question: "I have PCOS. Will it work for me?",
    answer: "It can, but you may need more sessions. Carewell will build a separate plan at your trial and tell you upfront what the promise covers.",
  },
  {
    number: "5",
    question: "Is the result permanent?",
    answer: "Laser gives long-term reduction, not a lifetime guarantee. That is why every plan includes 2 free touch-ups in the year after your course.",
  },
];

function FaqCard({ item }: { item: (typeof faqs)[number] }) {
  return (
    <details className="group rounded-2xl border border-[#c6a03b]/15 bg-white shadow-[0_10px_30px_rgba(23,23,23,.07)] open:border-[#c6a03b]/40">
      <summary className="flex cursor-pointer list-none items-center gap-3 px-4 py-4 text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#c6a03b] [&::-webkit-details-marker]:hidden">
        <span className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-white text-[14px] font-semibold text-[#c6a03b] ring-1 ring-[#c6a03b]/20">{item.number}</span>
        <span className="flex-1 text-[14px] font-medium leading-5 text-[#171717] sm:text-[15px]">{item.question}</span>
        <span className="grid h-7 w-7 shrink-0 place-items-center rounded-full bg-[#c6a03b] text-[18px] leading-none text-white transition-transform group-open:rotate-45 motion-reduce:transition-none">
          +
        </span>
      </summary>
      <div className="border-t border-[#c6a03b]/10 px-5 py-4 text-[14px] leading-relaxed text-[#171717]/70 sm:text-[15px]">👉 {item.answer}</div>
    </details>
  );
}

export default function Faq() {
  return (
    <section id="lhr-faq" aria-labelledby="lhr-offer-faq-heading" className={`${inter.className} scroll-mt-20 overflow-hidden bg-white px-4 py-8 sm:px-6 sm:py-10 lg:pb-10`}>
      <div className="mx-auto max-w-[1400px]">
        <Reveal direction="up" className="mx-auto max-w-[850px] text-center">
          <p className="text-[12px] font-semibold tracking-[0.16em] text-[#927421] sm:text-[13px]">FAQ’s</p>
          <h2
            id="lhr-offer-faq-heading"
            className={`${cormorant.className} mt-4 text-[28px] font-semibold leading-[1.15] text-[#171717] sm:text-[36px] md:text-[44px] lg:text-[52px] lg:leading-[1.12]`}
          >
            Questions <span className="text-[#c6a03b]">Patients Ask.</span>
          </h2>
        </Reveal>

        <div className="mt-12 grid items-center gap-8 lg:grid-cols-[1fr_330px_1fr] lg:gap-7 xl:grid-cols-[1fr_370px_1fr] xl:gap-10">
          <div className="grid gap-4">
            {faqs.slice(0, 3).map((item, i) => (
              <Reveal direction="left" delay={i * 100} key={item.number}>
                <FaqCard item={item} />
              </Reveal>
            ))}
          </div>

          <Reveal direction="up" className="relative order-first mx-auto aspect-[5/4] w-full max-w-[360px] lg:order-none">
            <span className="absolute -inset-4 rounded-[45%_55%_48%_52%/52%_42%_58%_48%] bg-[#c6a03b]/12" />
            <div className="relative h-full overflow-hidden rounded-[46%_54%_44%_56%/38%_42%_58%_62%] border-[7px] border-white shadow-[0_24px_55px_rgba(198,160,59,.2)]">
              <Image src="/clinic/consultation.webp" alt="A patient consultation at Carewell Clinic" fill sizes="(max-width: 1024px) 360px, 370px" className="object-cover object-center" />
            </div>
          </Reveal>

          <div className="grid gap-4">
            {faqs.slice(3).map((item, i) => (
              <Reveal direction="right" delay={i * 100} key={item.number}>
                <FaqCard item={item} />
              </Reveal>
            ))}
          </div>
        </div>

        <Reveal direction="up" className="mt-12 flex justify-center">
          <GoldCta>Still Have Questions? Talk to Our Experts.</GoldCta>
        </Reveal>
      </div>
    </section>
  );
}
