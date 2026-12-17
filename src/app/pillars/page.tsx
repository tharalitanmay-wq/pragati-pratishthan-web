import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight, ChevronRight } from "lucide-react";
import { PageHeader } from "@/components/PageHeader";
import { VolunteerBanner } from "@/components/VolunteerBanner";
import { Reveal } from "@/components/Reveal";
import { PillarIcon } from "@/components/PillarIcon";
import { FIVE_PILLARS } from "@/data/pillars";

export const metadata: Metadata = {
  title: "Our 5 Pillars",
  description:
    "Explore Pragati Pratishthan's five pillars of grassroots empowerment across Palghar District: Agriculture, Water, Education, Skill Development, and Art & Culture.",
};

export default function PillarsOverviewPage() {
  return (
    <>
      <PageHeader
        eyebrow="Our Core Programmes"
        title="Our 5 Pillars"
        description="Explore Pragati Pratishthan's integrated grassroots programmes across Agriculture, Water, Education, Skill Development, and Art & Culture—click any pillar or numbered initiative below to inspect full programme details."
        breadcrumbLabel="Our 5 Pillars"
        image="/images/programs/smart-agri.jpg"
        imageAlt="Sustainable agricultural and rural community initiatives in Palghar"
      />

      {/* Level 1 -> Level 2 & Level 3 Directory */}
      <section className="py-16 sm:py-20 bg-white border-b border-[#d7e5ea]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="max-w-2xl mb-10">
              <p className="text-xs font-bold uppercase tracking-widest text-[#8f6203]">
                Level 1 &middot; Five Focus Areas
              </p>
              <h2 className="mt-2 font-serif-display font-bold text-2xl sm:text-3xl text-[#102a43]">
                Explore All Five Pillars
              </h2>
              <p className="mt-2 text-sm sm:text-base text-[#4a6270]">
                Select any pillar to open its dedicated section, or click a numbered initiative directly to view its full description and field photographs.
              </p>
            </div>
          </Reveal>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
            {FIVE_PILLARS.map((pillar, idx) => (
              <Reveal key={pillar.id} delay={(idx % 3) * 0.06} className="h-full">
                <article className="h-full flex flex-col justify-between bg-white border border-[#dce6ec] border-b-4 border-b-[#e0a526] rounded-md overflow-hidden shadow-xs hover:border-[#e0a526] transition-colors">
                  <div>
                    <Link
                      href={`/pillars/${pillar.slug}`}
                      className="group block"
                    >
                      <div className="relative aspect-[16/10] w-full bg-[#f4f8fa] overflow-hidden border-b border-[#e4edf2]">
                        <Image
                          src={pillar.coverImage}
                          alt={pillar.coverImageAlt}
                          fill
                          sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                          className={`object-cover ${
                            pillar.coverObjectPosition ?? "object-center"
                          } transition-transform duration-300 group-hover:scale-[1.03]`}
                        />
                      </div>

                      <div className="p-5 pb-3 flex items-start gap-3">
                        <span className="mt-0.5 inline-flex items-center justify-center w-9 h-9 rounded-sm border border-[#f0d89e] bg-[#fdf6e4] text-[#b87e0e] shrink-0">
                          <PillarIcon name={pillar.icon} className="w-4 h-4" />
                        </span>
                        <div>
                          <span className="block text-[11px] font-bold uppercase tracking-wider text-[#8f6203]">
                            {idx + 1}. {pillar.subtitle}
                          </span>
                          <h3 className="font-serif-display font-bold text-xl text-[#102a43] group-hover:text-[#0b1f33]">
                            {pillar.title}
                          </h3>
                        </div>
                      </div>
                    </Link>

                    <ol className="px-5 pt-2 pb-4 space-y-1.5 border-t border-[#eef3f6]">
                      {pillar.initiatives.map((item) => (
                        <li key={item.number}>
                          <Link
                            href={`/pillars/${pillar.slug}?initiative=${item.number}#initiatives`}
                            className="group/item flex items-start gap-1.5 py-1 text-sm font-medium text-[#19394b] hover:text-[#102a43] transition-colors"
                          >
                            <ChevronRight
                              className="w-4 h-4 mt-0.5 shrink-0 text-[#d99b18] group-hover/item:translate-x-0.5 transition-transform"
                              aria-hidden="true"
                            />
                            <span className="group-hover/item:underline underline-offset-2 decoration-[#e0a526]">
                              {item.number}. {item.title.replace(/:$/, "")}
                            </span>
                          </Link>
                        </li>
                      ))}
                    </ol>
                  </div>

                  <div className="px-5 py-3.5 bg-[#fafcfd] border-t border-[#e4edf2]">
                    <Link
                      href={`/pillars/${pillar.slug}`}
                      className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wide text-[#8f6203] hover:text-[#102a43] transition-colors"
                    >
                      <span>Open {pillar.title} Details</span>
                      <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                    </Link>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <VolunteerBanner />
    </>
  );
}
