"use client";

import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { cormorant, inter } from "@/components/lhrtreatment/fonts";
import GoldCta from "./GoldCta";

// Used on both /lhr-treatment and /treatment, styled like the other /treatment sections.
const areas = [
  { name: "Underarms", slug: "underarm", before: "Underarm with visible hair", after: "Smooth underarm after laser hair reduction" },
  { name: "Legs", slug: "legs", before: "Leg with visible hair", after: "Smooth leg after laser hair reduction" },
  { name: "Arms", slug: "arms", before: "Forearm with visible hair", after: "Smooth forearm after laser hair reduction" },
  { name: "Upper Lip", slug: "upper-lip", before: "Upper lip with visible hair", after: "Smooth upper lip after laser hair reduction" },
  { name: "Bikini Line", slug: "bikini", before: "Bikini line with visible hair", after: "Smooth bikini line after laser hair reduction" },
];

type BeforeAfterProps = {
  /** Background, so the section contrasts with its neighbours on each page. */
  tone?: "cream" | "white";
};

export default function BeforeAfter({ tone = "cream" }: BeforeAfterProps) {
  return (
    <section
      id="results"
      className={`${inter.className} scroll-mt-20 px-4 py-8 text-[#171717] sm:px-6 sm:py-10 lg:py-12 ${tone === "cream" ? "bg-[#f7f5f1]" : "bg-white"}`}
      aria-labelledby="lhr-results-heading"
    >
      <div className="mx-auto max-w-[1272px]">
        <div className="mb-10 text-center sm:mb-12">
          <p className="mb-3 text-[12px] font-semibold tracking-[0.16em] text-[#927421] sm:text-[13px]">WHAT TO EXPECT</p>
          <h2
            id="lhr-results-heading"
            className={`${cormorant.className} mx-auto max-w-[820px] text-[28px] font-semibold leading-[1.15] tracking-[-0.02em] sm:text-[36px] md:text-[44px] lg:text-[52px] lg:leading-[1.12]`}
          >
            Smoother Skin, <span className="text-[#c6a03b]">Area by Area.</span>
          </h2>
        </div>

        <div className="flex flex-wrap justify-center gap-4 sm:gap-6">
          {areas.map((area) => (
            <figure
              key={area.slug}
              className="m-0 w-full max-w-[400px] rounded-[18px] border border-[#171717]/10 bg-white p-3 shadow-[0_10px_30px_rgba(23,23,23,.07)] sm:w-[calc(50%-12px)] lg:w-[calc(33.333%-16px)]"
            >
              <div className="relative grid grid-cols-2 gap-1.5">
                <Image
                  src={`/lhr-treatment/${area.slug}-before.jpg`}
                  alt={area.before}
                  width={273}
                  height={290}
                  sizes="(max-width: 640px) 45vw, 200px"
                  className="h-[180px] w-full rounded-l-[14px] rounded-r-[4px] object-cover sm:h-[220px] lg:h-[250px]"
                />
                <Image
                  src={`/lhr-treatment/${area.slug}-after.jpg`}
                  alt={area.after}
                  width={273}
                  height={290}
                  sizes="(max-width: 640px) 45vw, 200px"
                  className="h-[180px] w-full rounded-l-[4px] rounded-r-[14px] object-cover sm:h-[220px] lg:h-[250px]"
                />
                <span
                  aria-hidden="true"
                  className="absolute left-1/2 top-1/2 flex h-9 w-9 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border-[3px] border-white bg-[#c6a03b] text-white shadow-sm"
                >
                  <ArrowRight className="h-4 w-4" strokeWidth={2.5} />
                </span>
              </div>
              <figcaption className={`${cormorant.className} pb-1 pt-3 text-center text-[22px] font-semibold sm:text-[24px]`}>{area.name}</figcaption>
            </figure>
          ))}
        </div>

        <div className="mt-10 flex flex-col items-center gap-5 text-center sm:mt-12 sm:gap-6">
          <p className="max-w-[760px] text-[13px] leading-relaxed text-[#171717]/60 sm:text-[14px]">
            Representative images. Individual results vary with skin type, hair type and number of sessions.
          </p>
          <GoldCta>Book ₹499 Trial</GoldCta>
        </div>
      </div>
    </section>
  );
}
