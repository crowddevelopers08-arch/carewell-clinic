"use client";

import Image from "next/image";
import { Phone } from "lucide-react";
import { cormorant, inter } from "@/components/lhrtreatment/fonts";
import Reveal from "@/components/lhrtreatment/Reveal";
import GoldCta from "./GoldCta";

// Layout mirrors components/lhrtreatment/finalCta.tsx; copy is the clinic visit details.
const IMAGE_SRC = "https://res.cloudinary.com/glsztjdl/image/upload/v1790062587/_DSC4586.webp";

function Copy({ desktop }: { desktop?: boolean }) {
  return (
    <>
      <p className="text-[12px] font-semibold tracking-[0.16em] text-[#c6a03b] sm:text-[13px]">VISIT CAREWELL</p>
      <h2
        className={`${cormorant.className} mt-5 max-w-[650px] text-[28px] font-semibold leading-[1.15] sm:text-[36px] md:text-[44px] ${desktop ? "lg:text-[52px] lg:leading-[1.12]" : ""}`}
      >
        10 Minutes From <span className="text-[#c6a03b]">Your Office in Marol.</span>
      </h2>
      <p className="mt-4 max-w-[650px] text-[14px] leading-relaxed text-white/80 sm:text-[15px] lg:text-[16px]">
        1st Floor, Swaroop Aditya Avenue, A-107, Marol Pipeline Rd, J B Nagar, Andheri East, Mumbai 400099. [X] min walk from Marol Naka metro.
      </p>
      <p className="mt-2 max-w-[650px] text-[14px] leading-relaxed text-white/80 sm:text-[15px] lg:text-[16px]">
        Mon to Sat [10 am to 9 pm] · Lunch-hour slots 12:30 to 2:30
      </p>
    </>
  );
}

function Actions({ className }: { className: string }) {
  return (
    <div className={`${className} flex flex-wrap items-center gap-3 max-sm:justify-center`}>
      <GoldCta>Book ₹499 Trial</GoldCta>
      <a
        href="tel:+918691895355"
        className="inline-flex min-h-[52px] items-center gap-2.5 rounded-full border border-white/40 px-6 text-[13px] font-medium tracking-[0.03em] text-white transition-colors hover:border-[#c6a03b] hover:text-[#c6a03b] sm:text-sm"
      >
        <Phone size={16} className="text-[#c6a03b]" aria-hidden="true" />
        Call +91 86918 95355
      </a>
    </div>
  );
}

export default function VisitCarewell() {
  return (
    <section aria-label="Visit Carewell Clinic" className={`${inter.className} overflow-hidden bg-white pt-8 lg:py-0`}>
      <div className="relative mx-auto w-full overflow-hidden bg-[#171717] lg:grid lg:min-h-[430px] lg:grid-cols-[1.05fr_.95fr]">
        <span className="absolute -left-20 -top-24 h-72 w-72 rounded-full border border-white/10" />
        <span className="absolute left-[38%] top-10 h-40 w-40 rounded-full bg-[#c6a03b]/10 blur-2xl" />

        {/* Desktop layout */}
        <Reveal direction="left" className="relative z-10 hidden flex-col items-start justify-center px-7 py-10 text-white sm:px-12 lg:flex lg:px-16 lg:py-10">
          <Copy desktop />
          <Actions className="mt-8" />
        </Reveal>

        <Reveal direction="right" className="relative hidden min-h-[360px] lg:block lg:min-h-full">
          <span className="absolute inset-y-8 left-0 z-10 hidden w-px bg-white/15 lg:block" />
          <div className="absolute inset-5 overflow-hidden rounded-[24px] sm:inset-7 lg:bottom-0 lg:left-8 lg:right-0 lg:top-0 lg:rounded-l-[45%] lg:rounded-r-none">
            <Image src={IMAGE_SRC} alt="A consultation in progress at Carewell Clinic" fill sizes="(max-width: 1024px) 100vw, 620px" className="object-cover object-center" />
            <div className="absolute inset-0 bg-gradient-to-r from-[#171717]/25 via-transparent to-transparent" />
          </div>
        </Reveal>

        {/* Mobile / tablet layout — label, heading, image, buttons */}
        <div className="relative z-10 px-7 py-12 text-white sm:px-12 lg:hidden">
          <Reveal direction="left">
            <Copy />
          </Reveal>

          <Reveal direction="right" className="relative mt-7 aspect-[4/3] w-full overflow-hidden rounded-[24px] sm:aspect-[16/9]">
            <Image src={IMAGE_SRC} alt="A consultation in progress at Carewell Clinic" fill sizes="100vw" className="object-cover object-center" />
            <div className="absolute inset-0 bg-gradient-to-t from-[#171717]/35 via-transparent to-transparent" />
          </Reveal>

          <Reveal direction="up">
            <Actions className="mt-7" />
          </Reveal>
        </div>
      </div>
    </section>
  );
}
