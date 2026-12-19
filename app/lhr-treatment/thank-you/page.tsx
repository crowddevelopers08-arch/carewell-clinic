import Link from "next/link";
import type { Metadata } from "next";
import Script from "next/script";
import { ArrowLeft, Phone } from "lucide-react";
import Footer from "@/components/lhr-offer/Footer";
import { cormorant, inter } from "@/components/lhrtreatment/fonts";

export const metadata: Metadata = {
  title: "Thank You | ₹499 Laser Trial | Carewell Clinic and Acadamy",
  description: "Your ₹499 laser hair reduction trial request has been received.",
  robots: { index: false, follow: false },
};

const PHONE_HREF = "tel:+918691895355";
const PHONE_LABEL = "+91 86918 95355";
const WHATSAPP_HREF =
  "https://wa.me/918691895355?text=Hi%2C%20I%20just%20booked%20the%20%E2%82%B9499%20laser%20hair%20reduction%20trial%20at%20Carewell.";

const nextSteps = [
  {
    number: "01",
    title: "We call to confirm your slot",
    text: "Our care coordinator will call you shortly to fix a time that suits you, including lunch hour, after 7 pm or the weekend.",
  },
  {
    number: "02",
    title: "Your 45-minute trial visit",
    text: "Dermatologist consultation, a patch test and one real underarm laser session, all in a single visit.",
  },
  {
    number: "03",
    title: "Pay ₹499 at the clinic",
    text: "No advance payment. The ₹499 adjusts in full against your plan if you choose to continue.",
  },
];

export default async function LhrThankYouPage({
  searchParams,
}: {
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>;
}) {
  const rawName = (await searchParams).name;
  const name = (Array.isArray(rawName) ? rawName[0] : rawName)?.trim().slice(0, 40) ?? "";
  const firstName = name.split(/\s+/)[0] ?? "";

  return (
    <>
      {/* Google Ads conversion — fires when this page loads */}
      <Script
        id="google-ads-conversion"
        strategy="afterInteractive"
        dangerouslySetInnerHTML={{
          __html: `
            gtag('event', 'conversion', {'send_to': 'AW-18400739132/_HkCCKrpquUcELz-k8ZE'});
          `,
        }}
      />

      {/* Meta Pixel — Lead conversion */}
      <Script id="meta-lead-conversion" strategy="afterInteractive">
        {`
          if (typeof fbq === 'function') {
            fbq('track', 'Lead', { value: 499.0, currency: 'INR', content_name: 'LHR-Lead-Generation' });
          }
        `}
      </Script>

      <main className={`${inter.className} min-h-screen overflow-hidden bg-[#f7f5f1] text-[#171717]`}>
        {/* NAV */}
        <nav className="flex items-center justify-between gap-4 border-b border-[#171717]/8 px-4 py-4 sm:justify-around sm:px-10 lg:px-14">
          <Link href="/lhr-treatment" aria-label="Carewell Clinic and Acadamy" className="flex shrink-0 items-center">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img className="h-9 w-auto sm:h-11" src="/lp-logos.webp" alt="Carewell Clinic and Acadamy — Skin, Hair, Laser" />
          </Link>

          <div className="flex items-center gap-3 sm:gap-6">
            <a
              href={PHONE_HREF}
              className="hidden items-center gap-2 text-[14px] font-medium text-[#171717] transition-colors hover:text-[#dd7900] sm:inline-flex"
            >
              <Phone size={16} className="text-[#c6a03b]" />
              {PHONE_LABEL}
            </a>

            <Link
              href="/lhr-treatment"
              className="inline-flex shrink-0 items-center gap-2 rounded-full bg-[#171717] px-4 py-2.5 text-[13px] font-medium tracking-[0.03em] !text-white transition-colors hover:bg-[#dd7900] hover:!text-white"
            >
              <ArrowLeft size={15} />
              Back to Home
            </Link>
          </div>
        </nav>

        <section className="relative isolate overflow-hidden px-4 py-8 sm:px-6 sm:py-10 lg:px-8 lg:py-12">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-24 -top-32 -z-10 h-[420px] w-[420px] rounded-full bg-[#c6a03b]/[0.10] blur-3xl"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -bottom-28 -left-16 -z-10 h-[360px] w-[360px] rounded-full bg-[#dd7900]/[0.08] blur-3xl"
          />

          <svg
            className="pointer-events-none absolute inset-0 -z-10 h-full w-full opacity-[0.05]"
            preserveAspectRatio="none"
            viewBox="0 0 1200 800"
            aria-hidden="true"
          >
            {Array.from({ length: 6 }).map((_, i) => (
              <path
                key={i}
                d={`M ${1300 - i * 70} -50 C ${1050 - i * 70} 250, ${1150 - i * 70} 540, ${900 - i * 90} 850`}
                stroke={i % 2 === 0 ? "#c6a03b" : "#dd7900"}
                strokeWidth="1.5"
                fill="none"
              />
            ))}
          </svg>

          <div className="mx-auto max-w-5xl">
            <div className="relative overflow-hidden rounded-[24px] border border-[#c6a03b]/25 bg-white px-5 py-8 text-center shadow-[0_30px_80px_rgba(23,23,23,0.10)] sm:rounded-[32px] sm:px-12 sm:py-9 lg:px-20">
              <span
                aria-hidden="true"
                className="absolute top-0 left-1/2 h-1.5 w-20 -translate-x-1/2 rounded-b-full bg-[#c6a03b] sm:w-28"
              />

              <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-[#171717] text-[#c6a03b] shadow-[0_16px_38px_rgba(23,23,23,0.25)] sm:h-20 sm:w-20">
                <svg className="h-8 w-8 sm:h-10 sm:w-10" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                  <path d="m5 12.5 4.2 4.2L19 7" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </div>

              <p className="mt-4 flex items-center justify-center gap-2 text-[11px] font-bold uppercase tracking-[.22em] text-[#927421] sm:mt-5 sm:gap-3 sm:text-xs sm:tracking-[.28em] md:text-sm">
                <span className="flex items-center" aria-hidden="true">
                  <i className="w-5 border-t border-[#c6a03b] sm:w-8" />
                  <i className="h-2 w-2 rotate-45 border border-[#c6a03b]" />
                </span>
                ₹499 trial booked
                <span className="flex items-center" aria-hidden="true">
                  <i className="h-2 w-2 rotate-45 border border-[#c6a03b]" />
                  <i className="w-5 border-t border-[#c6a03b] sm:w-8" />
                </span>
              </p>

              <h1
                className={`${cormorant.className} mx-auto mt-4 max-w-3xl text-[28px] leading-[1.15] font-semibold tracking-tight sm:text-4xl sm:leading-[1.1] md:text-5xl lg:text-[58px]`}
              >
                {firstName ? `Thank you, ${firstName}.` : "Thank you."}{" "}
                <span className="italic text-[#c6a03b]">Your laser trial is on its way.</span>
              </h1>
              <p className="mx-auto mt-3 max-w-2xl text-[15px] leading-7 text-[#171717]/65 sm:mt-4 sm:text-base sm:leading-8 lg:text-lg">
                Your ₹499 laser hair reduction trial request has reached our team. We&apos;ll call you shortly
                to confirm your slot at Carewell, Andheri East.
              </p>

              <div className="mt-6 grid gap-3 text-left sm:mt-8 sm:grid-cols-2 lg:grid-cols-3">
                {nextSteps.map((step) => (
                  <article key={step.number} className="rounded-2xl border border-[#c6a03b]/20 bg-[#f7f5f1] p-5">
                    <span className={`${cormorant.className} text-sm font-bold text-[#c6a03b]/70`}>{step.number}</span>
                    <h2 className="mt-3 text-base font-bold text-[#171717] sm:text-lg">{step.title}</h2>
                    <p className="mt-2 text-[13.5px] leading-6 text-[#171717]/60 sm:text-sm">{step.text}</p>
                  </article>
                ))}
              </div>

              <div className="mt-6 flex flex-col items-center justify-center gap-3 sm:mt-8 sm:flex-row">
                <a
                  href={WHATSAPP_HREF}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex h-[52px] w-full min-w-0 items-center justify-center rounded-full bg-[#c6a03b] px-7 text-sm font-bold !text-white shadow-lg shadow-[#c6a03b]/25 transition hover:-translate-y-0.5 hover:bg-[#dd7900] hover:!text-white sm:w-auto sm:min-w-[230px]"
                >
                  Continue on WhatsApp →
                </a>
                <a
                  href={PHONE_HREF}
                  className="inline-flex h-[52px] w-full min-w-0 items-center justify-center rounded-full border border-[#c6a03b]/40 bg-white px-7 text-sm font-bold text-[#171717] transition hover:-translate-y-0.5 hover:border-[#dd7900] hover:text-[#dd7900] sm:w-auto sm:min-w-[210px]"
                >
                  Call {PHONE_LABEL}
                </a>
              </div>

              <Link
                href="/lhr-treatment"
                className="mt-5 inline-flex text-sm font-semibold text-[#927421] underline-offset-4 hover:text-[#dd7900] hover:underline"
              >
                ← Return to homepage
              </Link>
            </div>

            <p className="mt-4 text-center text-[13px] text-[#171717]/50 sm:text-sm">
              Carewell Clinic and Acadamy · Marol, Andheri (E), Mumbai · No advance payment needed
            </p>
          </div>
        </section>

        <Footer />
      </main>
    </>
  );
}
