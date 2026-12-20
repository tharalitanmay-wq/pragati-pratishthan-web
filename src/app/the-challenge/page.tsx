import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { PageHeader } from "@/components/PageHeader";
import { VolunteerBanner } from "@/components/VolunteerBanner";
import { Reveal } from "@/components/Reveal";
import { CHALLENGES_LIST } from "@/data/programs";

export const metadata: Metadata = {
  title: "The Challenge",
  description:
    "Understanding the interrelated challenges in water scarcity, agriculture, inclusive education, youth skills, and rural human resources in Palghar District.",
};

export default function TheChallengePage() {
  return (
    <>
      <PageHeader
        eyebrow="The Ground Realities"
        title="The Challenges We Work to Overcome"
        description="Pragati Pratishthan addresses interconnected barriers facing tribal families—from non-monsoon water scarcity and erratic farming to educational access for hearing-impaired children."
        breadcrumbLabel="The Challenge"
        image="/images/programs/water-woman.jpg"
        imageAlt="Rural water and livelihood realities in Palghar District"
      />

      <section className="py-14 sm:py-20 bg-[#f4f8fa]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 divide-y divide-line border-t border-b border-line bg-white">
          {CHALLENGES_LIST.map((item, idx) => {
            const needsContain =
              item.image.includes("water-woman.jpg") ||
              item.image.includes("rural-health-camp.jpg");
            return (
              <article
                key={item.id}
                className="p-6 sm:p-10 lg:p-12 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center"
              >
                <Reveal className="lg:col-span-1 self-start">
                  <span className="font-serif-display font-bold text-2xl sm:text-3xl text-[#8f6203] tabular-nums">
                    0{idx + 1}
                  </span>
                </Reveal>

                <Reveal className="lg:col-span-6 space-y-3.5" delay={0.05}>
                  <h2 className="font-serif-display font-bold text-2xl sm:text-3xl text-ink">
                    {item.title}
                  </h2>
                  <p className="text-base text-muted leading-relaxed">
                    {item.body}
                  </p>
                  <div className="pt-1">
                    <Link
                      href="/our-approach"
                      className="inline-flex items-center gap-1.5 text-sm font-semibold text-espresso hover:text-espresso-dark underline underline-offset-4 decoration-stone hover:decoration-espresso transition-colors"
                    >
                      <span>See how we address this</span>
                      <ArrowRight className="w-4 h-4" aria-hidden="true" />
                    </Link>
                  </div>
                </Reveal>

                <Reveal className="lg:col-span-5" delay={0.08}>
                  <div className="relative aspect-[4/3] w-full rounded-xs overflow-hidden border border-line bg-warm/45">
                    <Image
                      src={item.image}
                      alt={item.imageAlt}
                      fill
                      sizes="(max-width: 1024px) 100vw, 40vw"
                      className={
                        needsContain
                          ? "object-contain p-1.5"
                          : "object-cover object-[center_20%]"
                      }
                    />
                  </div>
                </Reveal>
              </article>
            );
          })}
        </div>
      </section>

      <VolunteerBanner />
    </>
  );
}
