import Link from "next/link";
import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { Reveal } from "@/components/Reveal";

const VOLUNTEER_ROLES = [
  {
    title: "Classroom Mentorship, Arts & Life Skills",
    detail:
      "Spend time with hearing-impaired students at Jawhar and residential hostel students at Mokhada through reading circles, art, storytelling, karate, and sports.",
  },
  {
    title: "Water Conservation & Farm Field Support",
    detail:
      "Collaborate with local field teams on watershed mapping, solar drip irrigation documentation, soil care workshops, and farmer training camps.",
  },
  {
    title: "Youth Digital Literacy & Enterprise Coaching",
    detail:
      "Lead practical workshops at Jawhar Skill Development Center in basic computing, spoken communication, tailoring enterprise bookkeeping, and market linkages.",
  },
];

export function VolunteerSection() {
  return (
    <section
      id="volunteer"
      aria-labelledby="volunteer-section-heading"
      className="py-14 sm:py-20 lg:py-24 bg-[#f4f8fa] border-t border-line"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-center">
          {/* Left: Genuine Groundwork Photography Pair */}
          <Reveal className="lg:col-span-6 space-y-3 sm:space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-12 gap-3 sm:gap-4 items-end">
              <div className="sm:col-span-8">
                <div className="relative aspect-[4/3] w-full overflow-hidden rounded-xs border border-line bg-white">
                  <Image
                    src="/images/education/campus-tree-planting-group.jpg"
                    alt="Volunteers and educators guiding residential school students planting saplings on the Jawhar campus"
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 66vw, 34vw"
                    className="object-cover object-[center_20%]"
                  />
                </div>
              </div>
              <div className="sm:col-span-4">
                <div className="relative aspect-[4/3] sm:aspect-[3/4] w-full overflow-hidden rounded-xs border border-line bg-white">
                  <Image
                    src="/images/skills/tailoring-pattern-guidance.jpg"
                    alt="Trainer and woman trainee working together on pattern measurements in Jawhar"
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 33vw, 17vw"
                    className="object-cover object-top"
                  />
                </div>
              </div>
            </div>

            <div className="relative aspect-[16/9] sm:aspect-[21/9] w-full overflow-hidden rounded-xs border border-line bg-white">
              <Image
                src="/images/programs/farmers-meet.jpg"
                alt="Farmers and field staff interacting during Pragati Shetkari Shibir training workshop"
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover object-[center_25%]"
              />
            </div>

            <p className="text-xs text-muted leading-relaxed">
              Educators, mentors, and local field workers collaborating on
              campus greenery drives, skill workshops, and farmers&apos;
              training sessions in Jawhar.
            </p>
          </Reveal>

          {/* Right: Editorial Volunteer Invitation & Opportunities */}
          <Reveal className="lg:col-span-6 space-y-6" delay={0.08}>
            <div>
              <p className="text-xs font-semibold text-[#8f6203] tracking-wide mb-2">
                Volunteer in Jawhar, Mokhada, Dahanu or Remotely
              </p>
              <h2
                id="volunteer-section-heading"
                className="font-serif-display font-bold text-3xl sm:text-4xl text-ink leading-tight"
              >
                Be a Part of the Change
              </h2>
              <p className="mt-4 text-base text-muted leading-relaxed">
                Real progress across Palghar&apos;s villages happens person to
                person. Whether you can join our residential campuses for a
                weekend workshop, assist our engineering and farm teams during
                the dry season, or mentor young adults remotely, your time
                strengthens what local communities are building for themselves.
              </p>
            </div>

            <div className="border-t border-line divide-y divide-line">
              {VOLUNTEER_ROLES.map((role, idx) => (
                <div key={role.title} className="py-4 flex items-start gap-4">
                  <span className="font-serif-display font-bold text-base text-[#8f6203] tabular-nums pt-0.5 shrink-0">
                    0{idx + 1}
                  </span>
                  <div>
                    <h3 className="font-bold text-base text-ink leading-snug">
                      {role.title}
                    </h3>
                    <p className="mt-1 text-sm text-muted leading-relaxed">
                      {role.detail}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            <div className="pt-2 flex flex-col sm:flex-row flex-wrap items-stretch sm:items-center gap-4 sm:gap-6">
              <Link
                href="/join-us#volunteer-registration"
                className="w-full sm:w-auto inline-flex items-center justify-center min-h-11 gap-2 bg-espresso hover:bg-espresso-dark text-white font-semibold text-sm sm:text-base px-6 py-3 rounded transition-colors"
              >
                <span>Become a Volunteer</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </Link>
              <Link
                href="/contact"
                className="text-sm font-semibold text-ink hover:text-espresso underline underline-offset-4 decoration-stone hover:decoration-espresso transition-colors"
              >
                Plan a campus visit &rarr;
              </Link>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
