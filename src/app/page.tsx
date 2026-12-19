import Link from "next/link";
import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { HeroSection } from "@/components/HeroSection";
import { ImpactTimeline } from "@/components/ImpactTimeline";
import { VolunteerSection } from "@/components/VolunteerSection";
import { VolunteerBanner } from "@/components/VolunteerBanner";
import { Reveal } from "@/components/Reveal";
import {
  AREAS_OF_WORK,
  CORE_PROGRAMS,
  HEADLINE_STATS,
} from "@/data/programs";
import { CSR_PARTNERS, SITE_INFO, TESTIMONIALS } from "@/data/site";
import { BLOG_POSTS } from "@/data/blog";

export default function HomePage() {
  const [leadProgram, ...otherPrograms] = CORE_PROGRAMS;
  const marqueeStats = [...HEADLINE_STATS, ...HEADLINE_STATS];

  return (
    <>
      {/* 1. Hero Slideshow */}
      <HeroSection />

      {/* 2. Continuous Horizontal Impact Marquee */}
      <section
        aria-label="Key impact highlights"
        className="bg-warm border-b border-line overflow-x-clip overflow-hidden py-7 sm:py-9 max-w-full"
      >
        <div className="animate-stats-marquee">
          <div className="flex shrink-0 motion-reduce:grid motion-reduce:w-full motion-reduce:max-w-7xl motion-reduce:mx-auto motion-reduce:px-4 motion-reduce:sm:px-6 motion-reduce:lg:px-8 motion-reduce:grid-cols-1 motion-reduce:sm:grid-cols-2 motion-reduce:lg:grid-cols-4 motion-reduce:gap-8">
            {marqueeStats.map((stat, idx) => (
              <div
                key={`track-a-${idx}-${stat.label}`}
                className={`w-[235px] sm:w-[310px] lg:w-[340px] shrink-0 px-5 sm:px-9 border-r border-stone/45 motion-reduce:w-auto motion-reduce:px-0 motion-reduce:border-r-0 ${
                  idx >= HEADLINE_STATS.length ? "motion-reduce:hidden" : ""
                }`}
              >
                <p className="font-serif-display font-bold text-2xl sm:text-4xl text-espresso tabular-nums whitespace-nowrap">
                  {stat.value}
                </p>
                <p className="mt-1 font-semibold text-sm sm:text-base text-ink">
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
                className="w-[235px] sm:w-[310px] lg:w-[340px] shrink-0 px-5 sm:px-9 border-r border-stone/45"
              >
                <p className="font-serif-display font-bold text-2xl sm:text-4xl text-espresso tabular-nums whitespace-nowrap">
                  {stat.value}
                </p>
                <p className="mt-1 font-semibold text-sm sm:text-base text-ink">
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

      {/* 3. Hearing Impaired School Appeal */}
      <section className="py-12 sm:py-20 lg:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-center">
            <Reveal className="lg:col-span-6">
              <div className="relative aspect-video w-full rounded-md overflow-hidden bg-espresso-deep shadow-sm">
                <iframe
                  src={`https://www.youtube-nocookie.com/embed/${SITE_INFO.youtubeVideoId}`}
                  title="Empowering Futures: The Journey of Hearing Impaired Students at Pragati Pratishthan"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                  className="w-full h-full"
                  loading="lazy"
                />
              </div>
              <p className="mt-3 text-xs text-muted">
                From Silence to Strength — Residential Hearing Impaired School,
                Jawhar.
              </p>
            </Reveal>

            <Reveal className="lg:col-span-6 space-y-5" delay={0.08}>
              <h2 className="font-serif-display font-bold text-2xl sm:text-3xl lg:text-[38px] text-ink leading-tight">
                Empowering 72 Hearing-Impaired Tribal Students
              </h2>

              <p className="text-base text-muted leading-relaxed">
                At Pragati Pratishthan&apos;s Hearing Impaired School in
                Jawhar, we equip 72 tribal students with quality residential
                education, speech therapy, sign language, and extracurricular
                activities like Craft, Warli Art, and Karate.
              </p>

              <div className="pt-1 flex flex-wrap gap-x-10 gap-y-4">
                <div>
                  <p className="font-serif-display font-bold text-xl text-espresso tabular-nums">
                    ₹1,000 / year
                  </p>
                  <p className="text-xs text-muted mt-0.5">
                    School &amp; Sports Uniform
                  </p>
                </div>
                <div>
                  <p className="font-serif-display font-bold text-xl text-espresso tabular-nums">
                    ₹10,000 / year
                  </p>
                  <p className="text-xs text-muted mt-0.5">
                    Sponsor a Student (दत्तक पालक)
                  </p>
                </div>
              </div>

              <div className="flex flex-col sm:flex-row flex-wrap items-stretch sm:items-center gap-4 sm:gap-6 pt-3">
                <Link
                  href="/donate"
                  className="w-full sm:w-auto inline-flex items-center justify-center min-h-11 bg-espresso hover:bg-espresso-dark text-white font-semibold text-sm sm:text-base px-6 py-3 rounded transition-colors"
                >
                  Donate to Support Students
                </Link>
                <Link
                  href="/our-impact"
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-espresso hover:text-espresso-dark underline underline-offset-4 decoration-stone hover:decoration-espresso transition-colors"
                >
                  <span>See 50+ years of impact</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </Link>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* 4. What We Do — Clean Editorial Showcase */}
      <section className="py-16 sm:py-24 bg-[#f4f8fa] border-y border-line">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-10 mb-12 border-b border-line">
              <div className="max-w-2xl">
                <h2 className="font-serif-display font-bold text-3xl sm:text-4xl text-ink">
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
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-espresso hover:text-espresso-dark underline underline-offset-4 decoration-stone hover:decoration-espresso transition-colors shrink-0"
              >
                <span>Explore our approach</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </Link>
            </div>
          </Reveal>

          {/* Lead Program */}
          <Reveal className="pb-14 mb-14 border-b border-line">
            <article className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-14 items-center">
              <div className="lg:col-span-6 bg-warm/75 rounded-md overflow-hidden">
                <div className="relative aspect-[3/2] w-full">
                  <Image
                    src={leadProgram.image}
                    alt={leadProgram.imageAlt}
                    fill
                    sizes="(max-width: 1024px) 100vw, 50vw"
                    className="object-contain object-center"
                  />
                </div>
              </div>
              <div className="lg:col-span-6 space-y-4">
                <p className="text-xs font-semibold text-[#8f6203]">
                  {leadProgram.category}
                </p>
                <h3 className="font-serif-display font-bold text-2xl sm:text-3xl text-ink leading-snug">
                  {leadProgram.title}
                </h3>
                <p className="text-sm font-semibold text-espresso">
                  {leadProgram.metric}
                </p>
                <p className="text-base text-muted leading-relaxed">
                  {leadProgram.summary}
                </p>
                <div className="pt-2">
                  <Link
                    href="/our-impact"
                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-espresso hover:text-espresso-dark underline underline-offset-4 decoration-stone hover:decoration-espresso transition-colors"
                  >
                    <span>View education outcomes</span>
                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </Link>
                </div>
              </div>
            </article>
          </Reveal>

          {/* Supporting 3 Programs */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-10 lg:gap-12">
            {otherPrograms.map((program, idx) => (
              <Reveal key={program.id} delay={idx * 0.08} className="h-full">
                <article className="group h-full flex flex-col justify-between">
                  <div>
                    <div className="bg-warm/75 rounded-md overflow-hidden mb-5">
                      <div className="relative aspect-[4/3] w-full">
                        <Image
                          src={program.image}
                          alt={program.imageAlt}
                          fill
                          sizes="(max-width: 768px) 100vw, 33vw"
                          className="object-contain object-center"
                        />
                      </div>
                    </div>

                    <p className="text-xs font-semibold text-[#8f6203] mb-1.5">
                      {program.category}
                    </p>
                    <h3 className="font-serif-display font-bold text-xl text-ink leading-snug group-hover:text-espresso transition-colors">
                      <Link href="/our-impact">{program.title}</Link>
                    </h3>
                    <p className="mt-1.5 text-xs font-semibold text-espresso">
                      {program.metric}
                    </p>
                    <p className="mt-3 text-sm text-muted leading-relaxed">
                      {program.summary}
                    </p>
                  </div>

                  <div className="mt-5">
                    <Link
                      href="/our-impact"
                      className="inline-flex items-center gap-1.5 text-sm font-semibold text-espresso hover:text-espresso-dark underline underline-offset-4 decoration-stone hover:decoration-espresso transition-colors"
                    >
                      <span>Explore outcomes</span>
                      <ArrowRight className="w-4 h-4" aria-hidden="true" />
                    </Link>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 5. Who We Are & Areas of Work */}
      <section className="py-16 sm:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
            <div className="lg:col-span-5 lg:sticky lg:top-28">
              <Reveal className="space-y-5">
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
                  <div className="relative rounded-md overflow-hidden aspect-[4/3]">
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
                    className="w-full sm:w-auto inline-flex items-center justify-center min-h-11 gap-2 bg-espresso hover:bg-espresso-dark text-white font-semibold text-sm px-6 py-3 rounded transition-colors"
                  >
                    <span>Read Our Full Story</span>
                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </Link>
                </div>
              </Reveal>
            </div>

            <div className="lg:col-span-7">
              <Reveal>
                <div className="pb-5 mb-6 border-b border-line">
                  <h3 className="font-serif-display font-bold text-2xl sm:text-3xl text-ink">
                    Seven Areas of Rural Transformation
                  </h3>
                </div>
              </Reveal>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-10 gap-y-8">
                {AREAS_OF_WORK.map((area, idx) => (
                  <Reveal key={area.title} delay={(idx % 2) * 0.06}>
                    <div>
                      <h4 className="font-bold text-base text-ink">
                        {area.title}
                      </h4>
                      <p className="mt-1.5 text-sm text-muted leading-relaxed">
                        {area.description}
                      </p>
                    </div>
                  </Reveal>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 6. Timeline Section */}
      <section className="py-16 sm:py-24 bg-[#f4f8fa] border-y border-line">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="max-w-2xl mb-10">
              <h2 className="font-serif-display font-bold text-3xl sm:text-4xl text-ink">
                Five Decades of Milestones (1972–2024)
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

      {/* 7. CSR / FCRA Partners — Open Whitespace Gallery */}
      <section className="py-14 sm:py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-10">
              <h2 className="font-serif-display font-bold text-2xl sm:text-3xl text-ink">
                CSR &amp; FCRA Partners
              </h2>
              <Link
                href="/join-us?track=csr#csr-partnership"
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-espresso hover:text-espresso-dark underline underline-offset-4 decoration-stone hover:decoration-espresso transition-colors"
              >
                <span>Partner with us for CSR</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </Link>
            </div>
          </Reveal>

          <Reveal delay={0.08}>
            <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-7 gap-8 items-center">
              {CSR_PARTNERS.map((partner) => (
                <div
                  key={partner.name}
                  className="h-16 flex items-center justify-center opacity-85 hover:opacity-100 transition-opacity"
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

      {/* 8. Community Voices */}
      <section className="py-16 sm:py-22 bg-warm border-y border-line">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Reveal>
            <h2 className="font-serif-display font-bold text-3xl sm:text-4xl text-ink mb-12">
              What Supporters Say
            </h2>
          </Reveal>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 lg:gap-16">
            {TESTIMONIALS.map((t, idx) => (
              <Reveal key={t.author} delay={idx * 0.08}>
                <blockquote className="flex flex-col justify-between h-full">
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
      <section className="py-16 sm:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-8 mb-10 border-b border-line">
              <h2 className="font-serif-display font-bold text-3xl sm:text-4xl text-ink">
                Stories from the Field
              </h2>
              <Link
                href="/blog"
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-espresso hover:text-espresso-dark underline underline-offset-4 decoration-stone hover:decoration-espresso transition-colors"
              >
                <span>View all updates</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </Link>
            </div>
          </Reveal>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-9 lg:gap-11">
            {BLOG_POSTS.map((post, idx) => (
              <Reveal key={post.slug} delay={idx * 0.08}>
                <article className="group flex flex-col justify-between h-full">
                  <div>
                    <div className="relative aspect-[16/10] w-full rounded-md overflow-hidden mb-4">
                      <Image
                        src={post.image}
                        alt={post.imageAlt}
                        fill
                        sizes="(max-width: 768px) 100vw, 33vw"
                        className="object-cover"
                      />
                    </div>
                    <p className="text-xs font-medium text-clay-dark mb-1.5">
                      {post.category} &middot; {post.publishedAt}
                    </p>
                    <h3 className="font-serif-display font-bold text-lg sm:text-xl text-ink leading-snug group-hover:text-espresso transition-colors">
                      <Link href={`/blog/${post.slug}`}>{post.title}</Link>
                    </h3>
                    <p className="mt-2.5 text-sm text-muted leading-relaxed line-clamp-3">
                      {post.excerpt}
                    </p>
                  </div>
                  <div className="mt-4">
                    <Link
                      href={`/blog/${post.slug}`}
                      className="inline-flex items-center gap-1.5 text-sm font-semibold text-espresso hover:text-espresso-dark underline underline-offset-4 decoration-stone hover:decoration-espresso transition-colors"
                    >
                      <span>Read story</span>
                      <ArrowRight className="w-4 h-4" aria-hidden="true" />
                    </Link>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 10. Dedicated Volunteer Section */}
      <VolunteerSection />

      {/* 11. Grounded CTA Band */}
      <VolunteerBanner />
    </>
  );
}
