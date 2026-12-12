import type { Metadata } from "next";
import Image from "next/image";
import { Check } from "lucide-react";
import { PageHeader } from "@/components/PageHeader";
import { VolunteerBanner } from "@/components/VolunteerBanner";
import { Reveal } from "@/components/Reveal";
import { AREAS_OF_WORK, STORY_PILLARS } from "@/data/programs";
import { SITE_INFO } from "@/data/site";

export const metadata: Metadata = {
  title: "Our Story",
  description:
    "Founded in 1972 by Shri Vasantrao Patwardhan, Pragati Pratishthan has worked for over five decades toward holistic tribal development in Palghar District.",
};

export default function OurStoryPage() {
  return (
    <>
      <PageHeader
        eyebrow="Who We Are"
        title="Five Decades of Grassroots Service in Palghar"
        description="Established in 1972 under the Public Charitable Trust Act and the Societies Registration Act (1860), serving tribal communities with dignity and self-reliance."
        breadcrumbLabel="Our Story"
        image="/images/programs/children-1.jpg"
        imageAlt="Tribal children at Pragati Pratishthan campus"
      />

      {/* Genesis & Founder */}
      <section className="py-16 sm:py-20 bg-white border-b border-line">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <Reveal className="lg:col-span-6 space-y-5">
            <p className="text-xs font-bold uppercase tracking-widest text-clay-dark">
              Our Genesis (1972)
            </p>
            <h2 className="font-serif-display font-bold text-3xl sm:text-4xl text-ink leading-tight">
              Rooted in the Vision of {SITE_INFO.founder}
            </h2>
            <p className="text-base text-muted leading-relaxed">
              Pragati Pratishthan stands as a beacon of hope and progress,
              transcending political affiliations and driven solely by societal
              welfare. Established in {SITE_INFO.foundedYear} under the{" "}
              <strong className="text-ink">Public Charitable Trust Act</strong>{" "}
              and the{" "}
              <strong className="text-ink">
                Societies Registration Act (1860)
              </strong>
              , our organization has been steadfast in its commitment to
              holistic development in Palghar District for over five decades.
            </p>
            <p className="text-base text-muted leading-relaxed">
              Our genesis is rooted in the visionary endeavours of{" "}
              <strong className="text-ink">{SITE_INFO.founder}</strong>, whose
              journeys through the region unveiled the stark realities faced by
              tribal communities. Moved by their resilience and needs, he
              spearheaded the formation of Pragati Pratishthan&mdash;catalyzing a
              movement dedicated to uplifting the marginalized and fostering
              sustainable change.
            </p>
          </Reveal>

          <Reveal className="lg:col-span-6 grid grid-cols-2 gap-4" delay={0.08}>
            <div className="relative h-64 sm:h-80 rounded-md overflow-hidden border border-line">
              <Image
                src="/images/programs/children-2.jpg"
                alt="Students learning and engaging at Pragati Pratishthan"
                fill
                sizes="(max-width: 1024px) 50vw, 25vw"
                className="object-cover"
              />
            </div>
            <div className="relative h-64 sm:h-80 rounded-md overflow-hidden border border-line mt-6">
              <Image
                src="/images/programs/tailoring.jpg"
                alt="Women's vocational tailoring training in Jawhar"
                fill
                sizes="(max-width: 1024px) 50vw, 25vw"
                className="object-cover"
              />
            </div>
          </Reveal>
        </div>
      </section>

      {/* Vision, Mission & 4 Action Priorities */}
      <section className="py-16 sm:py-20 bg-canvas border-b border-line">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16">
            <Reveal className="border-l-2 border-clay pl-6 space-y-3">
              <p className="text-xs font-bold uppercase tracking-widest text-clay-dark">
                Our Vision
              </p>
              <h2 className="font-serif-display font-bold text-2xl sm:text-3xl text-ink">
                Empowerment of Tribals for Self-Reliant Progress
              </h2>
              <p className="text-base text-muted leading-relaxed">
                Empowerment of tribal communities to build resilient local
                institutions, partner effectively with public initiatives, and
                thrive across water security, sustainable agriculture,
                education, and rural enterprise.
              </p>
            </Reveal>

            <Reveal className="border-l-2 border-espresso pl-6 space-y-3" delay={0.08}>
              <p className="text-xs font-bold uppercase tracking-widest text-espresso">
                Our Mission
              </p>
              <h2 className="font-serif-display font-bold text-2xl sm:text-3xl text-ink">
                Empowering One Lac Tribals to Become Atmanirbhar
              </h2>
              <p className="text-base text-muted leading-relaxed">
                We aim to empower One Lac tribals to become Atmanirbhar by
                addressing challenges in Water Management, Agricultural
                Development, Education, Skill Development, and Human Resources.
              </p>
            </Reveal>
          </div>

          <div className="pt-8 border-t border-line">
            <Reveal>
              <h3 className="font-serif-display font-bold text-2xl sm:text-3xl text-ink mb-8">
                Four Action Priorities
              </h3>
            </Reveal>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
              {STORY_PILLARS.map((pillar, idx) => (
                <Reveal key={pillar.title} delay={idx * 0.06}>
                  <div className="border-t-2 border-espresso pt-4">
                    <h4 className="font-bold text-base sm:text-lg text-ink mb-3.5">
                      {pillar.title}
                    </h4>
                    <ul className="space-y-2 text-sm text-muted">
                      {pillar.points.map((pt) => (
                        <li key={pt} className="flex items-start gap-2">
                          <Check
                            className="w-4 h-4 text-espresso shrink-0 mt-0.5"
                            aria-hidden="true"
                          />
                          <span>{pt}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Areas of Work */}
      <section className="py-16 sm:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="max-w-2xl mb-10">
              <p className="text-xs font-bold uppercase tracking-widest text-clay-dark">
                Areas of Work
              </p>
              <h2 className="mt-2 font-serif-display font-bold text-3xl text-ink">
                Long-Term Goals Guiding Every Program
              </h2>
            </div>
          </Reveal>

          <ol className="grid grid-cols-1 md:grid-cols-2 gap-x-12 divide-y divide-line border-t border-b border-line">
            {AREAS_OF_WORK.map((item, idx) => (
              <li key={item.title} className="py-5">
                <Reveal delay={(idx % 2) * 0.06} className="flex items-baseline gap-4">
                  <span className="font-serif-display font-bold text-base text-espresso tabular-nums shrink-0">
                    0{idx + 1}
                  </span>
                  <div>
                    <h3 className="font-bold text-base text-ink">{item.title}</h3>
                    <p className="mt-1 text-sm text-muted leading-relaxed">
                      {item.description}
                    </p>
                  </div>
                </Reveal>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <VolunteerBanner />
    </>
  );
}
