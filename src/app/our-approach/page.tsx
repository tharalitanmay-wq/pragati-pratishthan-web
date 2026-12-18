import type { Metadata } from "next";
import Image from "next/image";
import { Check } from "lucide-react";
import { PageHeader } from "@/components/PageHeader";
import { VolunteerBanner } from "@/components/VolunteerBanner";
import { Reveal } from "@/components/Reveal";
import { APPROACH_SECTIONS } from "@/data/programs";

export const metadata: Metadata = {
  title: "Our Approach",
  description:
    "How Pragati Pratishthan leverages local resources, watershed engineering, smart agriculture, skill training, and inclusive education to create lasting rural livelihoods.",
};

export default function OurApproachPage() {
  return (
    <>
      <PageHeader
        eyebrow="Our Methodology"
        title="Leveraging Local Resources for Lasting Livelihoods"
        description="By identifying local strengths and community priorities, we co-create practical interventions that restore water security, raise farm incomes, and build local skills."
        breadcrumbLabel="Our Approach"
        image="/images/programs/smart-agri.jpg"
        imageAlt="Smart agriculture and community-led rural development"
      />

      {/* 3-Step Methodology Framework */}
      <section className="py-14 sm:py-18 bg-[#f4f8fa] border-b border-line">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="max-w-2xl mb-10">
              <p className="text-xs font-semibold text-[#8f6203] mb-1.5">
                How Change Happens
              </p>
              <h2 className="font-serif-display font-bold text-2xl sm:text-3xl text-ink">
                Our Community-First Model
              </h2>
            </div>
          </Reveal>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 divide-y md:divide-y-0 md:divide-x divide-line bg-white border border-line rounded-xs p-6 sm:p-9">
            {[
              {
                step: "01",
                title: "Identify Local Resources & Challenges",
                desc: "Listening closely to village priorities around water, soil, education, and youth employment across Palghar.",
              },
              {
                step: "02",
                title: "Intervention & Value Addition",
                desc: "Building check dams, solar irrigation, millet bakeries, and specialized classrooms with community ownership.",
              },
              {
                step: "03",
                title: "Improved Livelihood & Self-Reliance",
                desc: "Higher year-round farm yields, local enterprise, reduced distress migration, and confident educated youth.",
              },
            ].map((card, i) => (
              <Reveal
                key={card.step}
                delay={i * 0.08}
                className={`pt-6 first:pt-0 md:pt-0 ${
                  i > 0 ? "md:pl-8" : ""
                }`}
              >
                <span className="font-serif-display font-bold text-2xl text-[#8f6203] tabular-nums">
                  {card.step}
                </span>
                <h3 className="mt-2 font-serif-display font-bold text-xl text-ink">
                  {card.title}
                </h3>
                <p className="mt-2 text-sm text-muted leading-relaxed">
                  {card.desc}
                </p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Detailed Approach Programs */}
      <section className="py-16 sm:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-2 gap-x-10 gap-y-14">
          {APPROACH_SECTIONS.map((section, idx) => (
            <Reveal key={section.title} delay={(idx % 2) * 0.08}>
              <article className="flex flex-col">
                <div className="relative aspect-[16/10] w-full rounded-xs overflow-hidden border border-line mb-5 bg-warm/40">
                  <Image
                    src={section.image}
                    alt={section.imageAlt}
                    fill
                    sizes="(max-width: 768px) 100vw, 50vw"
                    className="object-cover object-[center_20%]"
                  />
                </div>
                <h2 className="font-serif-display font-bold text-2xl text-ink">
                  {section.title}
                </h2>
                <p className="mt-2.5 text-sm sm:text-base text-muted leading-relaxed">
                  {section.summary}
                </p>

                <ul className="mt-4 pt-4 border-t border-line flex flex-wrap gap-x-5 gap-y-2">
                  {section.highlights.map((tag) => (
                    <li
                      key={tag}
                      className="inline-flex items-center gap-1.5 text-xs font-semibold text-espresso"
                    >
                      <Check className="w-3.5 h-3.5 text-[#d99b18]" aria-hidden="true" />
                      <span>{tag}</span>
                    </li>
                  ))}
                </ul>
              </article>
            </Reveal>
          ))}
        </div>
      </section>

      <VolunteerBanner />
    </>
  );
}
