import Link from "next/link";
import Image from "next/image";
import {
  ArrowRight,
  Droplets,
  GraduationCap,
  Sun,
  Wrench,
} from "lucide-react";
import { HeroSection } from "@/components/HeroSection";
import { ImpactTimeline } from "@/components/ImpactTimeline";
import { VolunteerBanner } from "@/components/VolunteerBanner";
import { Reveal } from "@/components/Reveal";
import {
  AREAS_OF_WORK,
  CORE_PROGRAMS,
  HEADLINE_STATS,
} from "@/data/programs";
import { CSR_PARTNERS, SITE_INFO, TESTIMONIALS } from "@/data/site";
import { BLOG_POSTS } from "@/data/blog";

const PROGRAM_ICONS = {
  education: GraduationCap,
  skills: Wrench,
  water: Droplets,
  agriculture: Sun,
} as const;

export default function HomePage() {
  const [leadProgram, ...otherPrograms] = CORE_PROGRAMS;
  const marqueeStats = [...HEADLINE_STATS, ...HEADLINE_STATS];

  return (
    <>
      {/* 1. Editorial Hero */}
      <HeroSection />

      {/* 2. Continuous Horizontal Impact Marquee */}
      <section
        aria-label="Key impact highlights"
        className="bg-warm border-b border-line overflow-hidden py-8 sm:py-10"
      >
        <div className="animate-stats-marquee">
          <div className="flex shrink-0 motion-reduce:grid motion-reduce:w-full motion-reduce:max-w-7xl motion-reduce:mx-auto motion-reduce:px-4 motion-reduce:sm:px-6 motion-reduce:lg:px-8 motion-reduce:grid-cols-1 motion-reduce:sm:grid-cols-2 motion-reduce:lg:grid-cols-4 motion-reduce:gap-8">
            {marqueeStats.map((stat, idx) => (
              <div
                key={`track-a-${idx}-${stat.label}`}
                className={`w-[270px] sm:w-[310px] lg:w-[340px] shrink-0 px-7 sm:px-9 border-r border-line motion-reduce:w-auto motion-reduce:px-0 motion-reduce:border-r-0 ${
                  idx >= HEADLINE_STATS.length ? "motion-reduce:hidden" : ""
                }`}
              >
                <p className="font-serif-display font-bold text-3xl sm:text-4xl text-espresso tabular-nums whitespace-nowrap">
                  {stat.value}
                </p>
                <p className="mt-1.5 font-bold text-sm sm:text-base text-ink">
                  {stat.label}
                </p>
                <p className="mt-1 text-xs sm:text-sm text-muted leading-snug">
                  {stat.detail}
                </p>
              </div>
            ))}
          </div>

          <div
            aria-hidden="true"
            className="flex shrink-0 motion-reduce:hidden"
          >
            {marqueeStats.map((stat, idx) => (
              <div
                key={`track-b-${idx}-${stat.label}`}
                className="w-[270px] sm:w-[310px] lg:w-[340px] shrink-0 px-7 sm:px-9 border-r border-line"
              >
                <p className="font-serif-display font-bold text-3xl sm:text-4xl text-espresso tabular-nums whitespace-nowrap">
                  {stat.value}
                </p>
                <p className="mt-1.5 font-bold text-sm sm:text-base text-ink">
                  {stat.label}
                </p>
                <p className="mt-1 text-xs sm:text-sm text-muted leading-snug">
                  {stat.detail}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 3. Hearing Impaired School Active Appeal (Asymmetric Feature) */}
      <section className="py-16 sm:py-22 bg-canvas">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
            <Reveal className="lg:col-span-6">
              <div className="relative aspect-video w-full rounded-md overflow-hidden bg-espresso-deep border border-line shadow-sm">
                <iframe
                  src={`https://www.youtube-nocookie.com/embed/${SITE_INFO.youtubeVideoId}`}
                  title="Empowering Futures: The Journey of Hearing Impaired Students at Pragati Pratishthan"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                  className="w-full h-full"
                  loading="lazy"
                />
              </div>
              <p className="mt-3 text-xs text-muted border-l-2 border-clay pl-3">
                From Silence to Strength — Watch the journey of our students
                in Jawhar, Palghar District.
              </p>
            </Reveal>

            <Reveal className="lg:col-span-6 space-y-5" delay={0.08}>
              <p className="text-xs font-bold uppercase tracking-widest text-clay-dark">
                Active Academic Year Appeal
              </p>

              <h2 className="font-serif-display font-bold text-2xl sm:text-3xl lg:text-4xl text-ink leading-tight">
                Empowering 72 Hearing-Impaired Tribal Students
              </h2>

              <p className="text-base text-muted leading-relaxed">
                At Pragati Pratishthan&apos;s Hearing Impaired School in
                Jawhar, we equip 72 tribal students with quality residential
                education, speech therapy, sign language, and extracurricular
                activities like Craft, Warli Art, and Karate.
              </p>

              {/* Clean hairline sponsorship preview */}
              <div className="border-y border-line divide-y divide-line">
                <div className="py-3 flex items-center justify-between gap-4">
                  <span className="text-sm font-medium text-ink">
                    School &amp; Sports Uniform (Annual)
                  </span>
                  <span className="font-serif-display font-bold text-base text-espresso tabular-nums">
                    ₹1,000 / year
                  </span>
                </div>
                <div className="py-3 flex items-center justify-between gap-4">
                  <span className="text-sm font-medium text-ink">
                    Sponsor a Student (दत्तक पालक)
                  </span>
                  <span className="font-serif-display font-bold text-base text-espresso tabular-nums">
                    ₹10,000 / year
                  </span>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-5 pt-2">
                <Link
                  href="/donate"
                  className="inline-flex items-center justify-center bg-espresso hover:bg-espresso-dark text-white font-semibold text-sm sm:text-base px-6 py-3 rounded-md transition-colors"
                >
                  Donate to Support Students
                </Link>
                <Link
                  href="/our-impact"
                  className="inline-flex items-center gap-1.5 text-sm font-bold text-espresso hover:text-espresso-dark transition-colors"
                >
                  <span>See 50+ Years of Impact</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </Link>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* 4. What We Do — Elevated Lead Feature + 3-Card Program Grid */}
      <section className="py-16 sm:py-22 bg-white border-y border-line">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-10 mb-10 border-b border-line">
              <div className="max-w-2xl">
                <p className="text-xs font-bold uppercase tracking-widest text-clay-dark">
                  What We Do
                </p>
                <h2 className="mt-2 font-serif-display font-bold text-3xl sm:text-4xl text-ink">
                  Integrated Solutions for Tribal Self-Reliance
                </h2>
                <p className="mt-3 text-base text-muted leading-relaxed">
                  For over five decades, we have mobilized communities across
                  Palghar District to manage water, land, education, and clean
                  energy sustainably.
                </p>
              </div>
              <Link
                href="/our-approach"
                className="inline-flex items-center gap-2 border border-line bg-canvas hover:bg-warm text-espresso font-semibold text-sm px-5 py-2.5 rounded-md transition-colors shrink-0"
              >
                <span>Explore Our Approach</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </Link>
            </div>
          </Reveal>

          {/* Lead Program Feature */}
          <Reveal className="mb-10">
            <article className="group rounded-lg bg-canvas border border-line overflow-hidden hover:border-clay hover:shadow-md transition-all duration-300 grid grid-cols-1 lg:grid-cols-12 items-stretch">
              <div className="lg:col-span-6 bg-warm/70 p-3 sm:p-4 flex items-center justify-center border-b lg:border-b-0 lg:border-r border-line">
                <div className="relative aspect-[3/2] w-full overflow-hidden rounded-sm">
                  <Image
                    src={leadProgram.image}
                    alt={leadProgram.imageAlt}
                    fill
                    sizes="(max-width: 1024px) 100vw, 50vw"
                    className="object-contain object-center"
                  />
                </div>
              </div>
              <div className="lg:col-span-6 p-7 sm:p-9 lg:p-10 flex flex-col justify-between space-y-5">
                <div className="space-y-4">
                  <div className="flex items-center justify-between gap-3">
                    <span className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-espresso">
                      <span className="w-7 h-7 rounded-sm bg-peach/18 text-espresso flex items-center justify-center">
                        <GraduationCap className="w-4 h-4" aria-hidden="true" />
                      </span>
                      <span>{leadProgram.category}</span>
                    </span>
                    <span className="font-serif-display font-bold text-sm text-clay tabular-nums">
                      01
                    </span>
                  </div>

                  <h3 className="font-serif-display font-bold text-2xl sm:text-3xl text-ink leading-snug group-hover:text-espresso transition-colors">
                    {leadProgram.title}
                  </h3>

                  <p className="border-l-2 border-espresso bg-warm/80 px-3.5 py-2 text-xs sm:text-sm font-semibold text-espresso">
                    {leadProgram.metric}
                  </p>

                  <p className="text-sm sm:text-base text-muted leading-relaxed">
                    {leadProgram.summary}
                  </p>
                </div>

                <div className="pt-4 border-t border-line flex items-center justify-between">
                  <Link
                    href="/our-impact"
                    className="inline-flex items-center gap-2 bg-espresso hover:bg-espresso-dark text-white font-semibold text-sm px-5 py-2.5 rounded-md transition-colors"
                  >
                    <span>View Education Outcomes</span>
                    <ArrowRight
                      className="w-4 h-4 group-hover:translate-x-0.5 transition-transform"
                      aria-hidden="true"
                    />
                  </Link>
                </div>
              </div>
            </article>
          </Reveal>

          {/* Supporting 3 Programs */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-7 lg:gap-8">
            {otherPrograms.map((program, idx) => {
              const Icon = PROGRAM_ICONS[program.id];
              return (
                <Reveal key={program.id} delay={idx * 0.08} className="h-full">
                  <article className="group h-full rounded-lg bg-canvas border border-line overflow-hidden hover:border-clay hover:-translate-y-1 hover:shadow-md transition-all duration-300 flex flex-col">
                    <div className="bg-warm/70 p-2.5 sm:p-3 border-b border-line">
                      <div className="relative aspect-[4/3] w-full overflow-hidden rounded-sm">
                        <Image
                          src={program.image}
                          alt={program.imageAlt}
                          fill
                          sizes="(max-width: 768px) 100vw, 33vw"
                          className="object-contain object-center"
                        />
                      </div>
                    </div>

                    <div className="p-6 flex-1 flex flex-col justify-between space-y-5">
                      <div className="space-y-3">
                        <div className="flex items-center justify-between gap-2">
                          <span className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-clay-dark">
                            <span className="w-7 h-7 rounded-sm bg-peach/18 text-espresso flex items-center justify-center shrink-0">
                              <Icon className="w-4 h-4" aria-hidden="true" />
                            </span>
                            <span>{program.category}</span>
                          </span>
                          <span className="font-serif-display font-bold text-sm text-clay tabular-nums">
                            0{idx + 2}
                          </span>
                        </div>

                        <h3 className="font-serif-display font-bold text-xl text-ink leading-snug group-hover:text-espresso transition-colors">
                          {program.title}
                        </h3>

                        <p className="border-l-2 border-clay bg-warm/75 px-3 py-1.5 text-xs font-semibold text-espresso leading-snug">
                          {program.metric}
                        </p>

                        <p className="text-sm text-muted leading-relaxed">
                          {program.summary}
                        </p>
                      </div>

                      <div className="pt-4 border-t border-line">
                        <Link
                          href="/our-impact"
                          className="inline-flex items-center justify-between w-full text-sm font-bold text-espresso group-hover:text-espresso-dark transition-colors"
                        >
                          <span>Explore Outcomes</span>
                          <span className="w-7 h-7 rounded-sm bg-warm group-hover:bg-espresso group-hover:text-white flex items-center justify-center transition-colors">
                            <ArrowRight
                              className="w-4 h-4 group-hover:translate-x-0.5 transition-transform"
                              aria-hidden="true"
                            />
                          </span>
                        </Link>
                      </div>
                    </div>
                  </article>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* 5. Who We Are & 7 Numbered Pillars */}
      <section className="py-16 sm:py-22 bg-canvas">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
            <div className="lg:col-span-5 lg:sticky lg:top-28">
              <Reveal className="space-y-5">
                <p className="text-xs font-bold uppercase tracking-widest text-clay-dark">
                  Who We Are
                </p>
                <h2 className="font-serif-display font-bold text-3xl sm:text-4xl text-ink leading-tight">
                  Striving to Empower One Lac Tribals Toward Atmanirbharta
                </h2>
                <p className="text-base text-muted leading-relaxed">
                  Founded in 1972 by {SITE_INFO.founder}, Pragati Pratishthan
                  provides holistic, non-partisan grassroots solutions that
                  empower tribal communities to manage land, water, forests, and
                  livelihoods with dignity.
                </p>

                <figure className="pt-2">
                  <div className="relative rounded-md overflow-hidden border border-line aspect-[4/3]">
                    <Image
                      src="/images/programs/micro-grid.jpg"
                      alt="Solar microgrid installation and community members in Palghar"
                      fill
                      sizes="(max-width: 1024px) 100vw, 40vw"
                      className="object-cover"
                    />
                  </div>
                  <figcaption className="mt-2.5 text-xs text-muted">
                    Solar Gram Microgrids: Electrifying 26 villages and over
                    6,000 tribal families.
                  </figcaption>
                </figure>

                <div className="pt-2">
                  <Link
                    href="/our-story"
                    className="inline-flex items-center gap-2 bg-espresso hover:bg-espresso-dark text-white font-semibold text-sm px-6 py-3 rounded-md transition-colors"
                  >
                    <span>Read Our Full Story</span>
                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </Link>
                </div>
              </Reveal>
            </div>

            <div className="lg:col-span-7">
              <Reveal>
                <div className="pb-4 border-b border-line">
                  <p className="text-xs font-bold uppercase tracking-widest text-clay-dark">
                    Areas of Work
                  </p>
                  <h3 className="mt-1 font-serif-display font-bold text-2xl sm:text-3xl text-ink">
                    Seven Strategic Pillars of Change
                  </h3>
                </div>
              </Reveal>

              <ol className="divide-y divide-line">
                {AREAS_OF_WORK.map((area, idx) => (
                  <li key={area.title}>
                    <Reveal delay={idx * 0.04}>
                      <div className="py-5 grid grid-cols-1 sm:grid-cols-12 gap-2 sm:gap-5 items-baseline">
                        <span className="sm:col-span-1 font-serif-display font-bold text-lg text-espresso tabular-nums">
                          0{idx + 1}
                        </span>
                        <div className="sm:col-span-11">
                          <h4 className="font-bold text-base sm:text-lg text-ink">
                            {area.title}
                          </h4>
                          <p className="mt-1 text-sm text-muted leading-relaxed">
                            {area.description}
                          </p>
                        </div>
                      </div>
                    </Reveal>
                  </li>
                ))}
              </ol>
            </div>
          </div>
        </div>
      </section>

      {/* 6. Timeline Section */}
      <section className="py-16 sm:py-22 bg-white border-y border-line">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="max-w-2xl mb-10">
              <p className="text-xs font-bold uppercase tracking-widest text-clay-dark">
                1972 – Present
              </p>
              <h2 className="mt-2 font-serif-display font-bold text-3xl sm:text-4xl text-ink">
                Five Decades of Milestones
              </h2>
              <p className="mt-3 text-base text-muted leading-relaxed">
                From six rural health centres in 1972 to residential schools,
                watershed dams, solar microgrids, and modern skill centres.
              </p>
            </div>
          </Reveal>
          <Reveal delay={0.08}>
            <ImpactTimeline />
          </Reveal>
        </div>
      </section>

      {/* 7. CSR / FCRA Partners */}
      <section className="py-14 sm:py-16 bg-canvas border-b border-line">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
              <div>
                <p className="text-xs font-bold uppercase tracking-widest text-clay-dark">
                  Institutional Support
                </p>
                <h2 className="mt-1 font-serif-display font-bold text-2xl sm:text-3xl text-ink">
                  CSR &amp; FCRA Partners
                </h2>
              </div>
              <Link
                href="/join-us#csr-partnership"
                className="inline-flex items-center gap-1.5 text-sm font-bold text-espresso hover:text-espresso-dark transition-colors"
              >
                <span>Partner With Us for CSR</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </Link>
            </div>
          </Reveal>

          <Reveal delay={0.08}>
            <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-7 gap-px bg-line border border-line rounded-md overflow-hidden">
              {CSR_PARTNERS.map((partner) => (
                <div
                  key={partner.name}
                  className="bg-white p-4 h-24 flex items-center justify-center"
                  title={partner.name}
                >
                  <Image
                    src={partner.logo}
                    alt={partner.name}
                    width={130}
                    height={64}
                    className="object-contain max-h-12 w-auto"
                  />
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      {/* 8. Community Voices (Editorial Pull-Quotes) */}
      <section className="py-16 sm:py-20 bg-warm border-b border-line">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="max-w-2xl mb-12">
              <p className="text-xs font-bold uppercase tracking-widest text-clay-dark">
                Community Voices
              </p>
              <h2 className="mt-2 font-serif-display font-bold text-3xl sm:text-4xl text-ink">
                What Supporters Say About Us
              </h2>
            </div>
          </Reveal>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-10 lg:gap-14">
            {TESTIMONIALS.map((t, idx) => (
              <Reveal key={t.author} delay={idx * 0.08}>
                <blockquote className="border-l-2 border-espresso pl-6 flex flex-col justify-between h-full">
                  <p className="font-serif-display italic text-lg sm:text-xl text-ink leading-relaxed">
                    &ldquo;{t.quote}&rdquo;
                  </p>
                  <footer className="mt-6">
                    <cite className="not-italic font-bold text-sm text-ink block">
                      {t.author}
                    </cite>
                    <span className="text-xs text-muted">{t.context}</span>
                  </footer>
                </blockquote>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 9. Latest Field Stories */}
      <section className="py-16 sm:py-22 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-8 mb-10 border-b border-line">
              <div>
                <p className="text-xs font-bold uppercase tracking-widest text-clay-dark">
                  Field Updates
                </p>
                <h2 className="mt-2 font-serif-display font-bold text-3xl sm:text-4xl text-ink">
                  Stories of Transformation
                </h2>
              </div>
              <Link
                href="/blog"
                className="inline-flex items-center gap-2 text-sm font-bold text-espresso hover:text-espresso-dark transition-colors"
              >
                <span>View All Updates</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </Link>
            </div>
          </Reveal>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 lg:gap-10">
            {BLOG_POSTS.map((post, idx) => (
              <Reveal key={post.slug} delay={idx * 0.08}>
                <article className="group flex flex-col justify-between h-full">
                  <div>
                    <div className="relative aspect-[16/10] w-full rounded-md overflow-hidden border border-line mb-4">
                      <Image
                        src={post.image}
                        alt={post.imageAlt}
                        fill
                        sizes="(max-width: 768px) 100vw, 33vw"
                        className="object-cover group-hover:scale-102 transition-transform duration-500"
                      />
                    </div>
                    <p className="text-[11px] font-bold uppercase tracking-wider text-clay-dark mb-1.5">
                      {post.category} &bull; {post.publishedAt}
                    </p>
                    <h3 className="font-serif-display font-bold text-lg sm:text-xl text-ink leading-snug group-hover:text-espresso transition-colors">
                      <Link href={`/blog/${post.slug}`}>{post.title}</Link>
                    </h3>
                    <p className="mt-2.5 text-sm text-muted leading-relaxed line-clamp-3">
                      {post.excerpt}
                    </p>
                  </div>
                  <div className="mt-5 pt-3 border-t border-line">
                    <Link
                      href={`/blog/${post.slug}`}
                      className="inline-flex items-center gap-1.5 text-sm font-bold text-espresso hover:text-espresso-dark"
                    >
                      <span>Read Story</span>
                      <ArrowRight className="w-4 h-4" aria-hidden="true" />
                    </Link>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 10. Grounded CTA Band */}
      <VolunteerBanner />
    </>
  );
}
