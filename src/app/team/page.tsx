import type { Metadata } from "next";
import Image from "next/image";
import { PageHeader } from "@/components/PageHeader";
import { VolunteerBanner } from "@/components/VolunteerBanner";
import { Reveal } from "@/components/Reveal";
import { TEAM_MEMBERS, type TeamMember } from "@/data/team";

export const metadata: Metadata = {
  title: "Leadership & Team",
  description:
    "Meet the Board of Trustees and Executive Leadership guiding Pragati Pratishthan's tribal empowerment initiatives across Palghar District.",
};

const EXECUTIVE_ROLES = new Set(["President", "Secretary", "Treasurer", "CEO"]);

function TeamMemberCard({
  member,
  index,
  isExecutive,
}: {
  member: TeamMember;
  index: number;
  isExecutive: boolean;
}) {
  return (
    <Reveal delay={(index % 4) * 0.06}>
      <article className="flex flex-col">
        <div className="relative aspect-square w-full rounded-xs bg-white border border-line overflow-hidden mb-3">
          {member.image ? (
            <Image
              src={member.image}
              alt={`${member.name} — ${member.role}`}
              fill
              sizes="(max-width: 640px) 46vw, (max-width: 1024px) 30vw, 23vw"
              className="object-contain object-center p-2"
            />
          ) : (
            <div className="w-full h-full flex items-center justify-center bg-warm/55">
              <span className="font-serif-display font-bold text-3xl sm:text-4xl text-espresso">
                {member.initials}
              </span>
            </div>
          )}
        </div>
        <p
          className={`text-xs mb-0.5 ${
            isExecutive ? "font-semibold text-espresso" : "font-medium text-muted"
          }`}
        >
          {member.role}
        </p>
        <h3 className="font-serif-display font-bold text-base sm:text-lg text-ink leading-snug">
          {member.name}
        </h3>
      </article>
    </Reveal>
  );
}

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
        imageAlt="Pragati Pratishthan community leaders and campus students"
        imageFit="contain"
      />

      <section className="py-12 sm:py-18 lg:py-20 bg-[#f4f8fa] border-b border-line">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-14 sm:space-y-16">
          {/* Executive Office Bearers */}
          <div>
            <Reveal>
              <div className="pb-4 mb-7 sm:mb-8 border-b border-line">
                <p className="text-xs font-semibold text-[#8f6203]">
                  Executive Committee
                </p>
                <h2 className="mt-1 font-serif-display font-bold text-2xl sm:text-3xl text-ink">
                  Office Bearers &amp; Management
                </h2>
              </div>
            </Reveal>

            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-x-4 sm:gap-x-7 gap-y-8 sm:gap-y-10">
              {executiveMembers.map((member, idx) => (
                <TeamMemberCard
                  key={member.name}
                  member={member}
                  index={idx}
                  isExecutive
                />
              ))}
            </div>
          </div>

          {/* Board of Trustees */}
          <div>
            <Reveal>
              <div className="pb-4 mb-7 sm:mb-8 border-b border-line">
                <p className="text-xs font-semibold text-[#8f6203]">
                  Governance
                </p>
                <h2 className="mt-1 font-serif-display font-bold text-2xl sm:text-3xl text-ink">
                  Board of Trustees
                </h2>
              </div>
            </Reveal>

            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-x-4 sm:gap-x-7 gap-y-8 sm:gap-y-10">
              {trustees.map((member, idx) => (
                <TeamMemberCard
                  key={member.name}
                  member={member}
                  index={idx}
                  isExecutive={false}
                />
              ))}
            </div>
          </div>
        </div>
      </section>

      <VolunteerBanner />
    </>
  );
}
