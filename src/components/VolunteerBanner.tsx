import Link from "next/link";
import { ArrowRight } from "lucide-react";

interface VolunteerBannerProps {
  title?: string;
  subtitle?: string;
}

export function VolunteerBanner({
  title = "Help Build Self-Reliant Tribal Communities",
  subtitle = "Whether you support a student's education, partner through CSR, or volunteer your skills in Palghar, your involvement creates lasting change.",
}: VolunteerBannerProps) {
  return (
    <section className="bg-[#16291e] text-white border-t border-stone-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-16 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-8">
        <div className="max-w-2xl border-l-2 border-amber-400 pl-5">
          <p className="text-xs font-bold uppercase tracking-widest text-emerald-300 mb-2">
            Take Action With Us
          </p>
          <h2 className="font-serif-display font-bold text-2xl sm:text-3xl leading-snug">
            {title}
          </h2>
          <p className="mt-3 text-sm sm:text-base text-stone-300 leading-relaxed">
            {subtitle}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3.5 shrink-0">
          <Link
            href="/donate"
            className="inline-flex items-center justify-center bg-white text-[#16291e] hover:bg-stone-100 font-bold text-sm sm:text-base px-6 py-3 rounded-md transition-colors"
          >
            Donate Now
          </Link>
          <Link
            href="/join-us"
            className="inline-flex items-center gap-2 border border-stone-500 hover:border-white text-white font-semibold text-sm sm:text-base px-6 py-3 rounded-md transition-colors"
          >
            <span>Become a Volunteer</span>
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </section>
  );
}
