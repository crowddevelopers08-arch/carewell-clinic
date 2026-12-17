import Link from "next/link";

// Mirrors components/lhrtreatment/Footer.tsx, plus the offer's results disclaimer.
export default function Footer() {
  return (
    <footer className="bg-black py-5 text-white/80 [font-family:'Cormorant_Garamond',serif] max-sm:mb-11 max-sm:pb-10">
      <div className="relative z-10 mx-auto max-w-6xl px-4">
        <div className="flex flex-col items-center justify-between gap-3 text-center sm:flex-row sm:text-left">
          <p className="text-[16px] text-white/80">© {new Date().getFullYear()} Carewell Clinic and Acadamy. All rights reserved.</p>
          <div className="flex items-center gap-5">
            <Link href="/treatment/privacy-policy" className="text-[16px] text-white/10">
              Privacy Policy
            </Link>
          </div>
        </div>
        <p className="mt-3 text-center text-[14px] text-white/50 sm:text-left">
          Laser hair reduction offers long-term reduction; individual results vary. Results Promise terms apply as stated above.
        </p>
      </div>
    </footer>
  );
}
