import type { Metadata } from "next";
import Image from "next/image";
import { PageHeader } from "@/components/PageHeader";
import { VolunteerBanner } from "@/components/VolunteerBanner";
import { Reveal } from "@/components/Reveal";
import { TEAM_MEMBERS } from "@/data/team";

export const metadata: Metadata = {
  title: "Leadership & Team",
  description:
    "Meet the Board of Trustees and Executive Leadership guiding Pragati Pratishthan's tribal empowerment initiatives across Palghar District.",
};

const EXECUTIVE_ROLES = new Set(["President", "Secretary", "Treasurer", "CEO"]);

export default function TeamPage() {
  const executiveMembers = TEAM_MEMBERS.filter((m) =>
    EXECUTIVE_ROLES.has(m.role)
  );
  const trustees = TEAM_MEMBERS.filter((m) => !EXECUTIVE_ROLES.has(m.role));

  return (
    <>
      <PageHeader
        eyebrow="Leadership"
        title="Meet Our Management & Trustees"
        description="Dedicated trustees and operational leaders steering Pragati Pratishthan's mission across Jawhar, Mokhada, and Thane."
        breadcrumbLabel="Leadership & Team"
        image="/images/programs/community-group.jpg"
        imageAlt="Pragati Pratishthan community leaders and team"
      />

      <section className="py-16 sm:py-20 bg-[#f4f8fa] border-b border-line">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
          {/* Executive Office Bearers */}
          <div>
            <Reveal>
              <div className="pb-4 mb-8 border-b border-line">
                <p className="text-xs font-semibold text-[#8f6203]">
                  Executive Committee
                </p>
                <h2 className="mt-1 font-serif-display font-bold text-2xl sm:text-3xl text-ink">
                  Office Bearers &amp; Management
                </h2>
              </div>
            </Reveal>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-x-7 gap-y-10">
              {executiveMembers.map((member, idx) => (
                <Reveal key={member.name} delay={idx * 0.06}>
                  <article className="flex flex-col">
                    <div className="relative aspect-[4/4.3] w-full rounded-xs bg-white border border-line overflow-hidden mb-3.5">
                      {member.image ? (
                        <Image
                          src={member.image}
                          alt={`${member.name} — ${member.role}`}
                          fill
                          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                          className="object-cover object-top"
                        />
                      ) : (
                        <div className="w-full h-full flex items-center justify-center bg-warm/60">
                          <span className="font-serif-display font-bold text-4xl text-espresso">
                            {member.initials}
                          </span>
                        </div>
                      )}
                    </div>
                    <p className="text-xs font-semibold text-espresso mb-0.5">
                      {member.role}
                    </p>
                    <h3 className="font-serif-display font-bold text-lg text-ink leading-snug">
                      {member.name}
                    </h3>
                  </article>
                </Reveal>
              ))}
            </div>
          </div>

          {/* Board of Trustees */}
          <div>
            <Reveal>
              <div className="pb-4 mb-8 border-b border-line">
                <p className="text-xs font-semibold text-[#8f6203]">
                  Governance
                </p>
                <h2 className="mt-1 font-serif-display font-bold text-2xl sm:text-3xl text-ink">
                  Board of Trustees
                </h2>
              </div>
            </Reveal>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-x-7 gap-y-10">
              {trustees.map((member, idx) => (
                <Reveal key={member.name} delay={(idx % 4) * 0.06}>
                  <article className="flex flex-col">
                    <div className="relative aspect-[4/4.3] w-full rounded-xs bg-white border border-line overflow-hidden mb-3.5">
                      {member.image ? (
                        <Image
                          src={member.image}
                          alt={`${member.name} — ${member.role}`}
                          fill
                          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                          className="object-cover object-top"
                        />
                      ) : (
                        <div className="w-full h-full flex items-center justify-center bg-warm/60">
                          <span className="font-serif-display font-bold text-4xl text-espresso">
                            {member.initials}
                          </span>
                        </div>
                      )}
                    </div>
                    <p className="text-xs font-medium text-muted mb-0.5">
                      {member.role}
                    </p>
                    <h3 className="font-serif-display font-bold text-lg text-ink leading-snug">
                      {member.name}
                    </h3>
                  </article>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </section>

      <VolunteerBanner />
    </>
  );
}
