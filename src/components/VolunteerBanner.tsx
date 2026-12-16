import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Reveal } from "@/components/Reveal";

interface VolunteerBannerProps {
  title?: string;
  subtitle?: string;
}

export function VolunteerBanner({
  title = "Help Build Self-Reliant Tribal Communities",
  subtitle = "Whether you support a student's education, partner through CSR, or volunteer your skills in Palghar, your involvement creates lasting change.",
}: VolunteerBannerProps) {
  return (
    <section className="bg-espresso text-white border-t border-espresso-dark">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-16 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-8">
        <Reveal className="max-w-2xl border-l-2 border-peach pl-5">
          <p className="text-xs font-bold uppercase tracking-widest text-[#7ce5f1] mb-2">
            Take Action With Us
          </p>
          <h2 className="font-serif-display font-bold text-2xl sm:text-3xl leading-snug">
            {title}
          </h2>
          <p className="mt-3 text-sm sm:text-base text-warm leading-relaxed">
            {subtitle}
          </p>
        </Reveal>

        <Reveal
          className="flex flex-wrap items-center gap-3.5 shrink-0"
          delay={0.08}
        >
          <Link
            href="/donate"
            className="inline-flex items-center justify-center bg-warm text-espresso-deep hover:bg-white font-bold text-sm sm:text-base px-6 py-3 rounded-md transition-colors"
          >
            Donate Now
          </Link>
          <Link
            href="/join-us"
            className="inline-flex items-center gap-2 border border-peach/60 hover:bg-espresso-dark text-white font-semibold text-sm sm:text-base px-6 py-3 rounded-md transition-colors"
          >
            <span>Become a Volunteer</span>
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </Link>
        </Reveal>
      </div>
    </section>
  );
}
