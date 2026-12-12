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
        eyebrow="The Problems"
        title="The Challenges We Work to Overcome"
        description="Pragati Pratishthan addresses interconnected barriers facing tribal families—from non-monsoon water scarcity and erratic farming to educational access for hearing-impaired children."
        breadcrumbLabel="The Challenge"
        image="/images/programs/water-woman.jpg"
        imageAlt="Rural water and livelihood realities in Palghar District"
      />

      <div className="divide-y divide-line">
        {CHALLENGES_LIST.map((item, idx) => {
          const reversed = idx % 2 === 1;
          return (
            <section
              key={item.id}
              className={`py-14 sm:py-18 ${
                idx % 2 === 0 ? "bg-white" : "bg-canvas"
              }`}
            >
              <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-14 items-center">
                <Reveal
                  className={`lg:col-span-5 ${reversed ? "lg:order-2" : ""}`}
                >
                  <div className="relative aspect-[4/3] w-full rounded-md overflow-hidden border border-line">
                    <Image
                      src={item.image}
                      alt={item.imageAlt}
                      fill
                      sizes="(max-width: 1024px) 100vw, 42vw"
                      className="object-cover"
                    />
                  </div>
                </Reveal>
                <Reveal
                  className={`lg:col-span-7 space-y-4 ${
                    reversed ? "lg:order-1" : ""
                  }`}
                  delay={0.08}
                >
                  <p className="text-xs font-bold uppercase tracking-widest text-clay-dark tabular-nums">
                    Challenge 0{idx + 1}
                  </p>
                  <h2 className="font-serif-display font-bold text-2xl sm:text-3xl text-ink">
                    {item.title}
                  </h2>
                  <p className="text-base text-muted leading-relaxed">
                    {item.body}
                  </p>
                  <div className="pt-1">
                    <Link
                      href="/our-approach"
                      className="inline-flex items-center gap-1.5 text-sm font-bold text-espresso hover:text-espresso-dark transition-colors"
                    >
                      <span>See How We Address This</span>
                      <ArrowRight className="w-4 h-4" aria-hidden="true" />
                    </Link>
                  </div>
                </Reveal>
              </div>
            </section>
          );
        })}
      </div>

      <VolunteerBanner />
    </>
  );
}
