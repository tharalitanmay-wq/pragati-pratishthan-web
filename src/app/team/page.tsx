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

export default function TeamPage() {
  return (
    <>
      <PageHeader
        eyebrow="Our Team"
        title="Meet Our Management & Trustees"
        description="Dedicated trustees and operational leaders steering Pragati Pratishthan's mission across Jawhar, Mokhada, and Thane."
        breadcrumbLabel="Leadership & Team"
        image="/images/programs/community-group.jpg"
        imageAlt="Pragati Pratishthan community leaders and team"
      />

      <section className="py-16 sm:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-x-7 gap-y-10">
            {TEAM_MEMBERS.map((member, idx) => {
              const isExecutive =
                member.role === "President" ||
                member.role === "Secretary" ||
                member.role === "Treasurer" ||
                member.role === "CEO";

              return (
                <Reveal key={member.name} delay={(idx % 4) * 0.06}>
                  <article className="flex flex-col">
                    <div className="relative aspect-[4/4.3] w-full rounded-md bg-warm border border-line overflow-hidden mb-3.5">
                      {member.image ? (
                        <Image
                          src={member.image}
                          alt={`${member.name} — ${member.role}`}
                          fill
                          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                          className="object-cover object-top"
                        />
                      ) : (
                        <div className="w-full h-full flex items-center justify-center bg-warm">
                          <span className="font-serif-display font-bold text-4xl text-espresso">
                            {member.initials}
                          </span>
                        </div>
                      )}
                    </div>
                    <p
                      className={`text-[11px] font-bold uppercase tracking-widest mb-1 ${
                        isExecutive ? "text-espresso" : "text-clay-dark"
                      }`}
                    >
                      {member.role}
                    </p>
                    <h2 className="font-serif-display font-bold text-lg text-ink leading-snug">
                      {member.name}
                    </h2>
                  </article>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      <VolunteerBanner />
    </>
  );
}
