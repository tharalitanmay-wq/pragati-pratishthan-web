import type { Metadata } from "next";
import Image from "next/image";
import { PageHeader } from "@/components/PageHeader";
import { ImpactTimeline } from "@/components/ImpactTimeline";
import { VolunteerBanner } from "@/components/VolunteerBanner";
import { Reveal } from "@/components/Reveal";

export const metadata: Metadata = {
  title: "Our Impact",
  description:
    "Explore Pragati Pratishthan's measurable impact since 1972 across clean tap water, watershed agriculture, inclusive education, and Solar Gram electrification.",
};

const IMPACT_PILLARS = [
  {
    title: "Tap Water Scheme",
    headline: "134+ Villages Covered • 30,000+ Women Empowered",
    body: "Through community piped tap water systems installed in remote tribal hamlets across 134–145 villages, Pragati Pratishthan has relieved over 30,000 women from arduous daily water walks—improving household health, school attendance, and community resilience.",
    image: "/images/programs/water-woman.jpg",
    imageAlt: "Water security restoring time and dignity for rural women",
  },
  {
    title: "Agricultural Development",
    headline: "24 Cement Dams • 10 Wire Mesh Dams • 50+ Farm Ponds",
    body: "Since 2003, our watershed structures have secured year-round water availability for over 2,500 farmers directly—and partnered with 10,000+ farmers across training & irrigation drives. Over 250 farmers equipped with solar pump irrigation have increased incomes by 30% to 35%, halting seasonal migration.",
    image: "/images/programs/dam.jpg",
    imageAlt: "Check dam and farm pond watershed conservation",
  },
  {
    title: "Education & Inclusion",
    headline: "1,100+ Students Mainstreamed Since 1985",
    body: "Our residential Hearing Impaired School & Rehabilitation Centre (est. 1985) has empowered over 400 hearing-impaired students, while our Mokhada hostel (est. 1986) has supported over 700 tribal students with safe housing, schooling, aptitude guidance, and vocational readiness.",
    image: "/images/programs/school-campus.jpg",
    imageAlt: "Students at Pragati Pratishthan residential campus",
  },
  {
    title: "Solar Gram Scheme",
    headline: "26 Villages Electrified • 6,000+ Families • 213 Street Lights",
    body: "Our Solar Gram microgrid program brought clean, reliable solar electricity to 26 remote villages and 7 Ashram Schools, benefiting over 5,000–6,000 rural families and installing 213 solar street lights for community safety and evening study.",
    image: "/images/programs/micro-grid.jpg",
    imageAlt: "Solar microgrid electrification in Palghar villages",
  },
];

export default function OurImpactPage() {
  return (
    <>
      <PageHeader
        eyebrow="The Results"
        title="Our Impact Since 1972"
        description="Five decades of measurable, community-owned progress across healthcare, clean water, watershed agriculture, solar energy, and inclusive education."
        breadcrumbLabel="Our Impact"
        image="/images/programs/tarpa-culture.jpg"
        imageAlt="Vibrant tribal culture and community empowerment in Palghar"
      />

      <div className="divide-y divide-line">
        {IMPACT_PILLARS.map((item, idx) => {
          const reversed = idx % 2 === 1;
          return (
            <section
              key={item.title}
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
                  className={`lg:col-span-7 space-y-3.5 ${
                    reversed ? "lg:order-1" : ""
                  }`}
                  delay={0.08}
                >
                  <p className="text-xs font-bold uppercase tracking-wider text-clay-dark">
                    {item.headline}
                  </p>
                  <h2 className="font-serif-display font-bold text-2xl sm:text-3xl text-ink">
                    {item.title}
                  </h2>
                  <p className="text-base text-muted leading-relaxed">
                    {item.body}
                  </p>
                </Reveal>
              </div>
            </section>
          );
        })}
      </div>

      <section className="py-16 sm:py-20 bg-white border-t border-line">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="max-w-2xl mb-10">
              <p className="text-xs font-bold uppercase tracking-widest text-clay-dark">
                Historical Archive
              </p>
              <h2 className="mt-2 font-serif-display font-bold text-3xl text-ink">
                Complete Milestone Timeline (1972–2024)
              </h2>
            </div>
          </Reveal>
          <Reveal delay={0.08}>
            <ImpactTimeline />
          </Reveal>
        </div>
      </section>

      <VolunteerBanner />
    </>
  );
}
