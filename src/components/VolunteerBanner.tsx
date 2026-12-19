import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Reveal } from "@/components/Reveal";

interface VolunteerBannerProps {
  title?: string;
  subtitle?: string;
}

export function VolunteerBanner({
  title = "Help Build Self-Reliant Tribal Communities",
  subtitle = "Whether you sponsor a student's academic year, partner through CSR, or volunteer on the ground in Palghar, your support strengthens grassroots work.",
}: VolunteerBannerProps) {
  return (
    <section className="bg-espresso text-white border-t border-espresso-dark">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-14 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-8">
        <Reveal className="max-w-2xl">
          <h2 className="font-serif-display font-bold text-2xl sm:text-3xl leading-snug">
            {title}
          </h2>
          <p className="mt-2.5 text-sm sm:text-base text-warm/95 leading-relaxed">
            {subtitle}
          </p>
        </Reveal>

        <Reveal
          className="flex flex-col sm:flex-row flex-wrap items-stretch sm:items-center gap-3.5 w-full lg:w-auto shrink-0"
          delay={0.08}
        >
          <Link
            href="/donate"
            className="w-full sm:w-auto inline-flex items-center justify-center min-h-11 bg-white text-espresso-deep hover:bg-warm font-semibold text-sm sm:text-base px-6 py-3 rounded transition-colors"
          >
            Donate Now
          </Link>
          <Link
            href="/join-us#volunteer-registration"
            className="w-full sm:w-auto inline-flex items-center justify-center min-h-11 gap-2 border border-white/45 hover:bg-espresso-dark text-white font-semibold text-sm sm:text-base px-6 py-3 rounded transition-colors"
          >
            <span>Become a Volunteer</span>
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </Link>
        </Reveal>
      </div>
    </section>
  );
}
