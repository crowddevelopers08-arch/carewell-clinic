"use client";

import { useId, useRef, useState, type FormEvent } from "react";
import { useRouter } from "next/navigation";
import { ArrowUpRight } from "lucide-react";
import { cormorant, inter } from "@/components/lhrtreatment/fonts";

// Layout mirrors components/lhrtreatment/ContactMapSection.tsx; the form is the ₹499 trial booking.
// The card carries id="contact" so every scrollToContact() CTA on the page lands here.
const AREAS = ["Full body", "Bikini + underarms", "Legs + arms", "Upper lip or chin", "Bikini"] as const;
const SLOTS = ["Lunch hour", "After 7 pm", "Weekend"] as const;

const MAP_SRC =
  "https://www.google.com/maps/embed?pb=!1m23!1m12!1m3!1d14776.86542977911!2d80.1540219!3d13.06632165!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!4m8!3e6!4m0!4m5!1s0x3be7c9247c2468c5%3A0xf36e253a5fc2bec3!2sCarewell%20Clinic%20and%20Acadamy%20%7C%20Dr.%20Dinesh%20Manjrekar%2C%201st%20Floor%2C%20Swaroop%20Aditya%20Avenue%20Building%2C%20A-107%2C%20Marol%20Pipeline%20Rd%2C%20Kanti%20Nagar%2C%20J%20B%20Nagar%2C%20Andheri%20East%2C%20Mumbai%2C%20Maharashtra%20400099!3m2!1d19.1050005!2d72.8672481!5e1!3m2!1sen!2sin!4v1786168574402!5m2!1sen!2sin";

const fieldClass =
  "min-h-11 w-full rounded-xl border border-[#171717]/15 bg-white px-4 py-3 text-[16px] text-[#171717] placeholder:text-[#171717]/40 focus:border-[#c6a03b] focus:outline-none focus:ring-2 focus:ring-[#c6a03b]/20";
const labelClass = "mb-1.5 block text-[13px] font-medium text-[#171717]/75";

export default function BookingSection() {
  const router = useRouter();
  const formId = useId();
  const [slot, setSlot] = useState<(typeof SLOTS)[number]>("Lunch hour");
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const pending = useRef(false);

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (pending.current) return;
    setError(null);
    const data = new FormData(event.currentTarget);
    const name = String(data.get("name") ?? "").trim();
    const phone = String(data.get("phone") ?? "").trim();
    const area = String(data.get("area") ?? "");
    const digits = phone.replace(/\D/g, "");
    if (!name) {
      setError("Please enter your name.");
      return;
    }
    if (!/^\d{10}$/.test(digits) && !/^91\d{10}$/.test(digits)) {
      setError("Please enter a 10-digit phone number, optionally with +91.");
      return;
    }
    pending.current = true;
    setSubmitting(true);
    try {
      const response = await fetch("/api/submissions", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          source: "LHR-Lead-Generation",
          formName: "LHR-Lead-Generation",
          name,
          phone,
          area,
          slot,
          concern: `LHR ₹499 trial - ${area} (${slot})`,
          pageUrl: window.location.href,
          rating: "",
          callback: "",
        }),
      });
      const result = await response.json().catch(() => null);
      if (!response.ok || result?.success !== true) {
        throw new Error(result?.error || "We couldn't submit your request. Please try again.");
      }
      router.push(`/lhr-treatment/thank-you?name=${encodeURIComponent(name)}`);
    } catch (cause) {
      setError(cause instanceof Error ? cause.message : "We couldn't submit your request. Please try again.");
    } finally {
      pending.current = false;
      setSubmitting(false);
    }
  };

  return (
    <section id="book" className={`${inter.className} relative w-full scroll-mt-8 overflow-hidden bg-white px-4 py-16 sm:px-6 lg:px-8`}>
      <div className="pointer-events-none absolute -right-24 -top-32 h-[420px] w-[420px] rounded-full bg-[#c6a03b]/[0.10] blur-3xl" />
      <div className="pointer-events-none absolute -bottom-28 -left-16 h-[360px] w-[360px] rounded-full bg-[#dd7900]/[0.08] blur-3xl" />

      <svg className="pointer-events-none absolute inset-0 h-full w-full opacity-[0.05]" preserveAspectRatio="none" viewBox="0 0 1200 800">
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

      <div className="relative z-10 mx-auto grid max-w-7xl grid-cols-1 items-center gap-8 lg:grid-cols-2 lg:gap-10">
        <div className="relative overflow-hidden rounded-2xl border border-slate-200 shadow-sm">
          <iframe
            src={MAP_SRC}
            title="Location map: Carewell Clinic, Marol Pipeline Rd, Andheri East"
            className="h-[420px] w-full grayscale contrast-125 sm:h-[480px] lg:h-[560px]"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          />
        </div>

        <div id="contact" className="scroll-mt-8 rounded-[24px] border border-[#c6a03b]/20 bg-white/95 p-5 shadow-[0_16px_50px_rgba(23,23,23,.06)] sm:p-7">
          <span className="inline-flex w-fit items-center gap-2 bg-white py-2 text-[12px] font-medium uppercase tracking-[0.18em] text-[#927421] sm:text-[13px]">Contact Now</span>
          <h2 id={`${formId}-heading`} className={`${cormorant.className} mt-4 text-[28px] font-semibold leading-[1.15] text-[#171717] sm:text-[36px] lg:text-[44px]`}>
            Book Your <span className="italic text-[#c6a03b]">₹499 Laser Trial</span>
          </h2>
          <p className="mt-2 text-[14px] leading-relaxed text-[#171717]/65 sm:text-[15px]">
            Dermatologist consult, patch test and one real underarm session. ₹499 adjusts in full against your plan.
          </p>
          <form onSubmit={handleSubmit} noValidate aria-labelledby={`${formId}-heading`} aria-busy={submitting} className="mt-5 space-y-4">
            <fieldset disabled={submitting} className="min-w-0 space-y-4 border-0 p-0">
              <div>
                <label htmlFor={`${formId}-name`} className={labelClass}>
                  Name
                </label>
                <input id={`${formId}-name`} name="name" type="text" autoComplete="name" required maxLength={100} placeholder="Your full name" className={fieldClass} />
              </div>
              <div>
                <label htmlFor={`${formId}-phone`} className={labelClass}>
                  Mobile Number
                </label>
                <input
                  id={`${formId}-phone`}
                  name="phone"
                  type="tel"
                  inputMode="tel"
                  autoComplete="tel"
                  required
                  maxLength={20}
                  placeholder="10-digit mobile"
                  className={fieldClass}
                />
              </div>
              <div>
                <label htmlFor={`${formId}-area`} className={labelClass}>
                  Area of Interest
                </label>
                <select id={`${formId}-area`} name="area" defaultValue={AREAS[0]} className={fieldClass}>
                  {AREAS.map((area) => (
                    <option key={area} value={area}>
                      {area}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <p className={labelClass}>Preferred Slot</p>
                <div className="flex flex-wrap gap-2">
                  {SLOTS.map((label) => {
                    const on = label === slot;
                    return (
                      <button
                        key={label}
                        type="button"
                        aria-pressed={on}
                        onClick={() => setSlot(label)}
                        className={`min-h-11 cursor-pointer rounded-full border px-4 text-[14px] font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#c6a03b] ${
                          on ? "border-[#171717] bg-[#171717] text-white" : "border-[#171717]/15 bg-white text-[#171717] hover:border-[#c6a03b]"
                        }`}
                      >
                        {label}
                      </button>
                    );
                  })}
                </div>
              </div>
            </fieldset>
            {error && (
              <p role="alert" className="text-[13px] leading-relaxed text-red-700">
                {error}
              </p>
            )}
            <div className="flex justify-center">
              <button
                type="submit"
                disabled={submitting}
                className="inline-flex min-h-12 cursor-pointer items-center justify-between gap-3 rounded-full bg-[#c6a03b] py-2.5 pl-6 pr-2.5 text-[13px] font-medium text-white transition-colors hover:bg-[#dd7900] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#c6a03b] disabled:cursor-wait disabled:opacity-60 sm:text-sm"
              >
                {submitting ? "Submitting..." : "Book My ₹499 Trial"}
                <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-white text-[#171717]">
                  <ArrowUpRight className="h-4 w-4" strokeWidth={2.5} aria-hidden="true" />
                </span>
              </button>
            </div>
            <div className="flex flex-wrap justify-between gap-2 text-[12px] text-[#171717]/60 sm:text-[13px]">
              <span>No advance payment. Pay ₹499 at the clinic on your visit.</span>
              <a href="https://wa.me/918691895355" target="_blank" rel="noopener noreferrer" className="font-medium text-[#927421] hover:text-[#c6a03b]">
                Prefer WhatsApp?
              </a>
            </div>
          </form>
        </div>
      </div>
    </section>
  );
}
