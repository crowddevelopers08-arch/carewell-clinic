"use client";

import { useState } from "react";
import Image from "next/image";
import { ArrowUpRight, Clock, Menu, Phone, RefreshCw, ShieldCheck, X, Zap } from "lucide-react";
import { cormorant, inter } from "@/components/lhrtreatment/fonts";
import AnimatedNumber from "@/components/lhrtreatment/AnimatedNumber";
import { scrollToContact } from "@/components/lhrtreatment/scrollToContact";

// Layout mirrors components/lhrtreatment/hero.tsx; only the copy is the LHR offer.
const LOGO_SRC = "/lp-logos.webp";

const navLinks = [
  { label: "Home", href: "#home", active: true },
  { label: "Prices", href: "#prices", active: false },
  { label: "Process", href: "#lhr-process", active: false },
  { label: "Results Promise", href: "#promise", active: false },
  { label: "Reviews", href: "#reviews", active: false },
  { label: "FAQs", href: "#lhr-faq", active: false },
  { label: "Contact Us", action: "scroll", active: false },
] as const;

const trustPoints = [
  { icon: ShieldCheck, title: "70% reduction", sub: "or up to 4 sessions free" },
  { icon: RefreshCw, title: "2 free touch-ups", sub: "within 12 months" },
  { icon: Zap, title: "FDA-approved", sub: "diode laser" },
  { icon: Clock, title: "Lunch-hour & 9 pm", sub: "appointment slots" },
] as const;

const bgSlides = ["/lhr-banner.png", "/lhr-banners.png"];

export default function Hero() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <section id="home" className={`${inter.className} relative w-full scroll-mt-20 overflow-hidden bg-[#171717] lg:min-h-screen`}>
      {bgSlides.map((src, index) => (
        <Image
          key={src}
          src={src}
          alt="Laser hair reduction session at Carewell Clinic"
          fill
          priority={index === 0}
          sizes="100vw"
          className={`lhr-hero-slide lhr-hero-slide-${index + 1} object-cover`}
        />
      ))}
      <div className="absolute inset-0 bg-black/45" />
      <div className="absolute inset-0 bg-gradient-to-r from-[#171717]/95 via-[#171717]/55 to-transparent" />

      <div className="relative z-10 flex flex-col lg:min-h-screen">
        {/* Nav */}
        <nav className="mx-auto flex w-full max-w-[1800px] items-center justify-between px-4 py-3 sm:px-6 sm:py-4 lg:grid lg:grid-cols-[auto_1fr_auto] lg:gap-6 lg:px-12 lg:py-4">
          <a href="#" className="relative h-11 w-[170px] shrink-0 rounded-lg bg-white/95 shadow-sm sm:h-12 sm:w-[200px] lg:h-14 lg:w-[254px]">
            <Image
              src={LOGO_SRC}
              alt="Carewell Clinic and Acadamy — Skin, Hair, Laser"
              fill
              priority
              sizes="(max-width: 1023px) 200px, 270px"
              className="object-contain object-center p-1.5 sm:p-2"
            />
          </a>

          <div className="hidden items-center justify-center gap-4 text-[13px] font-medium lg:flex xl:gap-6 xl:text-[14px]">
            {navLinks.map(({ label, active, ...link }) =>
              "action" in link ? (
                <button key={label} type="button" onClick={scrollToContact} className="group cursor-pointer">
                  <span className="text-white transition-colors group-hover:text-[#c6a03b]">{label}</span>
                </button>
              ) : (
                <a key={label} href={link.href} className="group">
                  <span className={`transition-colors group-hover:text-[#c6a03b] ${active ? "text-[#c6a03b]" : "text-white"}`}>{label}</span>
                </a>
              ),
            )}
          </div>

          <div className="flex shrink-0 items-center gap-2.5 sm:gap-4 lg:gap-5">
            <a
              href="tel:+918691895355"
              className="hidden items-center gap-2.5 rounded-full border border-[#c6a03b]/50 bg-[#171717]/85 px-4 py-2.5 text-white no-underline shadow-sm backdrop-blur-sm transition-colors hover:border-[#c6a03b] hover:bg-[#171717] md:flex"
            >
              <Phone size={17} className="text-[#c6a03b]" />
              <span className="text-[15px] font-medium leading-none text-white">+91 8691895355</span>
            </a>

            <button
              type="button"
              onClick={scrollToContact}
              className="hidden shrink-0 cursor-pointer items-center gap-3 rounded-full bg-[#c6a03b] py-2 pl-5 pr-2 text-sm font-medium tracking-[0.03em] shadow-sm transition-colors hover:bg-[#dd7900] sm:inline-flex"
            >
              <span className="text-white">Book ₹499 Trial</span>
              <span className="inline-flex h-7 w-7 items-center justify-center rounded-full bg-white text-[#171717]">
                <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={2.5} />
              </span>
            </button>

            <button
              type="button"
              aria-label={menuOpen ? "Close menu" : "Open menu"}
              aria-expanded={menuOpen}
              aria-controls="lhr-offer-mobile-menu"
              onClick={() => setMenuOpen((open) => !open)}
              className="grid h-9 w-9 shrink-0 cursor-pointer place-items-center rounded-full border border-white/25 bg-white/10 text-white transition-colors hover:bg-white/20 lg:hidden"
            >
              {menuOpen ? <X size={18} /> : <Menu size={18} />}
            </button>
          </div>
        </nav>

        {menuOpen && (
          <div id="lhr-offer-mobile-menu" className="border-t border-white/10 bg-[#171717]/95 px-4 py-4 sm:px-6 lg:hidden">
            <nav aria-label="Mobile navigation" className="flex flex-col gap-1">
              {navLinks.map(({ label, active, ...link }) =>
                "action" in link ? (
                  <button
                    key={label}
                    type="button"
                    onClick={() => {
                      setMenuOpen(false);
                      scrollToContact();
                    }}
                    className="cursor-pointer rounded-xl px-3 py-2.5 text-left text-[15px] font-medium text-white transition-colors hover:bg-white/10"
                  >
                    {label}
                  </button>
                ) : (
                  <a
                    key={label}
                    href={link.href}
                    onClick={() => setMenuOpen(false)}
                    className="rounded-xl px-3 py-2.5 text-[15px] font-medium transition-colors hover:bg-white/10"
                  >
                    <span className={active ? "text-[#c6a03b]" : "text-white"}>{label}</span>
                  </a>
                ),
              )}
              <a href="tel:+918691895355" className="mt-2 flex items-center gap-2.5 px-3 text-white/80 md:hidden">
                <Phone size={16} className="text-[#c6a03b]" />
                <span className="text-[14px] font-medium">+91 8691895355</span>
              </a>
            </nav>
          </div>
        )}

        {/* Hero content */}
        <div className="mx-auto flex w-full max-w-[1800px] flex-1 items-center px-4 sm:px-6 lg:px-12">
          <div className="max-w-[760px] py-6 sm:py-8 lg:py-10">
            <p className="mb-3 text-[12px] font-semibold tracking-[0.16em] text-[#c6a03b] sm:mb-4 sm:text-[13px]">
              DERMATOLOGIST-LED LASER HAIR REDUCTION · ANDHERI EAST
            </p>
            <h1
              className={`${cormorant.className} break-words text-[30px] font-semibold leading-[1.15] text-white sm:text-[38px] md:text-[48px] lg:text-[64px] lg:leading-[1.12]`}
            >
              Full Body Laser. 8 Sessions. <s className="text-white/50 decoration-[#c6a03b] decoration-2">₹64,999</s> ₹49,999. <em className="italic text-[#c6a03b]">Fixed.</em>
            </h1>
            <p className="mt-3 inline-flex items-center gap-2 rounded-full bg-[#dd7900] px-3 py-1 text-[11px] font-bold uppercase tracking-[0.14em] text-white shadow-sm sm:text-[12px]">
              <Clock className="h-3.5 w-3.5" strokeWidth={2.5} aria-hidden="true" />
              Limited-time offer · Save ₹15,000
            </p>

            <p className="mt-4 max-w-[560px] text-[14px] leading-relaxed text-white/80 sm:mt-5 sm:text-[15px] md:text-[16px] lg:mt-6 lg:text-[17px]">
              No hair-density surcharge. A written results promise. And an experienced dermatologist, not a therapist, setting your
              laser.
            </p>

            <ul className="mt-5 grid max-w-[600px] grid-cols-2 gap-2.5 sm:gap-3 lg:mt-7">
              {trustPoints.map(({ icon: Icon, title, sub }) => (
                <li
                  key={title}
                  className="flex items-center gap-2.5 rounded-2xl border border-white/10 bg-white/[0.06] px-3 py-2.5 backdrop-blur-sm transition-colors hover:border-[#c6a03b]/50 sm:gap-3 sm:px-4 sm:py-3"
                >
                  <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#c6a03b]/15 ring-1 ring-[#c6a03b]/40 sm:h-9 sm:w-9">
                    <Icon className="h-4 w-4 text-[#c6a03b]" strokeWidth={2.25} aria-hidden="true" />
                  </span>
                  <span className="min-w-0 leading-tight">
                    <span className="block text-[13px] font-semibold text-white sm:text-[14px] lg:text-[15px]">{title}</span>
                    <span className="mt-0.5 block text-[11px] text-white/65 sm:text-[12px] lg:text-[13px]">{sub}</span>
                  </span>
                </li>
              ))}
            </ul>

            <button
              type="button"
              onClick={scrollToContact}
              className="mt-6 inline-flex cursor-pointer items-center gap-2.5 rounded-full bg-[#c6a03b] py-2 pl-5 pr-2 text-[13px] font-medium tracking-[0.03em] shadow-sm transition-colors hover:bg-[#dd7900] sm:gap-3 sm:py-2.5 sm:pl-6 sm:pr-2.5 sm:text-sm lg:mt-8"
            >
              <span className="text-white">Book ₹499 Laser Trial</span>
              <span className="inline-flex h-7 w-7 items-center justify-center rounded-full bg-white text-[#171717] sm:h-8 sm:w-8">
                <ArrowUpRight className="h-3.5 w-3.5 sm:h-4 sm:w-4" strokeWidth={2.5} />
              </span>
            </button>
            <p className="mt-4 inline-flex max-w-full items-center gap-2.5 whitespace-nowrap rounded-full border border-[#c6a03b]/70 bg-[#171717]/85 px-3.5 py-2 text-[13px] font-semibold leading-none text-white shadow-[0_0_18px_rgba(198,160,59,0.35)] backdrop-blur-sm sm:px-4 sm:text-[15px]">
              <span className="relative flex h-2.5 w-2.5 shrink-0">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#dd7900] opacity-75" />
                <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-[#dd7900]" />
              </span>
              <span>
                Only <strong className="text-[15px] font-extrabold text-[#c6a03b] sm:text-[17px]">40</strong>{" "}
                <span className="hidden sm:inline">new full-body </span>plans this month ·{" "}
                <strong className="rounded-md bg-[#dd7900] px-1.5 py-0.5 text-[15px] font-extrabold text-white sm:text-[17px]">12</strong> left
              </span>
            </p>
          </div>
        </div>
      </div>

      {/* Stats — same placement as the /treatment hero. */}
      <div className="relative z-10 mt-6 max-sm:mt-0 flex items-center max-sm:justify-start justify-end gap-4 px-4 pb-6 sm:absolute sm:mt-0 sm:bottom-8 sm:right-6 sm:gap-6 sm:px-0 sm:pb-0 lg:bottom-10 lg:right-24 lg:gap-10">
        <div className="text-right">
          <AnimatedNumber value="15+" className={`${cormorant.className} block text-[22px] font-semibold leading-none text-white sm:text-[40px]`} />
          <span className="mt-1 block text-[10px] font-medium text-white/75 sm:mt-1.5 sm:text-[13px]">Years of Experience</span>
        </div>
        <div className="h-8 w-px bg-white/25 sm:h-9" />
        <div className="text-right">
          <AnimatedNumber value="3,124+" className={`${cormorant.className} block text-[22px] font-semibold leading-none text-white sm:text-[40px]`} />
          <span className="mt-1 block text-[10px] font-medium text-white/75 sm:mt-1.5 sm:text-[13px]">Satisfied Patients</span>
        </div>
      </div>

      <style>{`
        .lhr-hero-slide { opacity: 0; animation: lhr-hero-fade 10s ease-in-out infinite; }
        .lhr-hero-slide-1 { animation-delay: 0s; }
        .lhr-hero-slide-2 { animation-delay: 5s; }
        @keyframes lhr-hero-fade {
          0% { opacity: 0; transform: scale(1.09); }
          4% { opacity: 1; transform: scale(1.08); }
          46% { opacity: 1; transform: scale(1); }
          50% { opacity: 0; transform: scale(1); }
          100% { opacity: 0; transform: scale(1.09); }
        }
        @media (prefers-reduced-motion: reduce) {
          .lhr-hero-slide { animation: none; opacity: 0; }
          .lhr-hero-slide-1 { opacity: 1; }
        }
      `}</style>
    </section>
  );
}
