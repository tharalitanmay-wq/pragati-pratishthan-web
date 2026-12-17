import { Suspense } from "react";
import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, ChevronRight } from "lucide-react";
import { VolunteerBanner } from "@/components/VolunteerBanner";
import { PillarDetailClient } from "@/components/PillarDetailClient";
import { PillarIcon } from "@/components/PillarIcon";
import { FIVE_PILLARS } from "@/data/pillars";

interface PillarPageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return FIVE_PILLARS.map((pillar) => ({ slug: pillar.slug }));
}

export async function generateMetadata({
  params,
}: PillarPageProps): Promise<Metadata> {
  const { slug } = await params;
  const pillar = FIVE_PILLARS.find((p) => p.slug === slug);
  if (!pillar) {
    return { title: "Our 5 Pillars" };
  }

  return {
    title: `${pillar.title} — ${pillar.subtitle}`,
    description: pillar.overviewParagraphs[0],
  };
}

export default async function PillarDetailPage({ params }: PillarPageProps) {
  const { slug } = await params;
  const index = FIVE_PILLARS.findIndex((p) => p.slug === slug);

  if (index === -1) {
    notFound();
  }

  const pillar = FIVE_PILLARS[index];
  const prevPillar = index > 0 ? FIVE_PILLARS[index - 1] : null;
  const nextPillar =
    index < FIVE_PILLARS.length - 1 ? FIVE_PILLARS[index + 1] : null;

  return (
    <>
      {/* Level 2 Pillar Hero / Breadcrumb Band */}
      <section className="bg-warm border-b border-[#d7e5ea]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-14">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
            <div className="lg:col-span-7">
              <nav
                aria-label="Breadcrumb"
                className="flex flex-wrap items-center gap-1.5 text-xs sm:text-sm text-[#4a6270] mb-5"
              >
                <Link
                  href="/"
                  className="hover:text-[#102a43] transition-colors"
                >
                  Home
                </Link>
                <ChevronRight
                  className="w-3.5 h-3.5 opacity-60"
                  aria-hidden="true"
                />
                <Link
                  href="/pillars"
                  className="hover:text-[#102a43] transition-colors"
                >
                  Our 5 Pillars
                </Link>
                <ChevronRight
                  className="w-3.5 h-3.5 opacity-60"
                  aria-hidden="true"
                />
                <span className="text-[#102a43] font-semibold">
                  {pillar.title}
                </span>
              </nav>

              <div className="inline-flex items-center gap-2.5 text-xs font-bold uppercase tracking-widest text-[#8f6203] mb-2.5">
                <span className="inline-flex items-center justify-center w-7 h-7 rounded-sm border border-[#f0d89e] bg-[#fdf6e4] text-[#b87e0e]">
                  <PillarIcon name={pillar.icon} className="w-4 h-4" />
                </span>
                <span>
                  {pillar.numberLabel} &middot; {pillar.subtitle}
                </span>
              </div>

              <h1 className="font-serif-display font-bold text-3xl sm:text-4xl lg:text-[44px] text-[#102a43] tracking-tight leading-[1.15]">
                {pillar.title}
              </h1>

              {pillar.featuredTitle && (
                <h2 className="mt-4 font-serif-display font-bold text-xl sm:text-2xl text-[#19394b]">
                  {pillar.featuredTitle}
                </h2>
              )}

              <div className="mt-4 space-y-3 text-base text-[#334e68] leading-relaxed max-w-2xl">
                {pillar.overviewParagraphs.map((paragraph) => (
                  <p key={paragraph.slice(0, 40)}>{paragraph}</p>
                ))}
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="relative aspect-[16/10] w-full rounded-md overflow-hidden border border-[#dce6ec] bg-white shadow-xs">
                <Image
                  src={pillar.coverImage}
                  alt={pillar.coverImageAlt}
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 40vw"
                  className={`object-cover ${
                    pillar.coverObjectPosition ?? "object-center"
                  }`}
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Level 1 -> Level 2 Switcher Bar */}
      <div className="bg-white border-b border-[#e4edf2]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3 flex items-center gap-2 overflow-x-auto">
          <Link
            href="/pillars"
            className="inline-flex items-center gap-1 text-xs font-bold uppercase tracking-wide text-[#8f6203] hover:text-[#102a43] pr-3 mr-1 border-r border-[#dce6ec] whitespace-nowrap shrink-0"
          >
            <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
            <span>All 5 Pillars</span>
          </Link>

          {FIVE_PILLARS.map((item, idx) => {
            const active = item.slug === pillar.slug;
            return (
              <Link
                key={item.slug}
                href={`/pillars/${item.slug}`}
                className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-sm text-xs sm:text-sm font-semibold whitespace-nowrap shrink-0 transition-colors ${
                  active
                    ? "bg-[#102a43] text-white border-b-2 border-[#e0a526]"
                    : "text-[#19394b] hover:bg-[#f4f8fa] hover:text-[#102a43]"
                }`}
              >
                <span className={active ? "text-[#e0a526]" : "text-[#8f6203]"}>
                  {idx + 1}.
                </span>
                <span>{item.title}</span>
              </Link>
            );
          })}
        </div>
      </div>

      {/* Level 3 Initiatives & Field Gallery */}
      <section className="py-12 sm:py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Suspense fallback={null}>
            <PillarDetailClient pillar={pillar} />
          </Suspense>

          {/* Previous / Next Pillar Navigation */}
          <div className="mt-12 pt-8 border-t border-[#dce6ec] flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-4">
            {prevPillar ? (
              <Link
                href={`/pillars/${prevPillar.slug}`}
                className="inline-flex items-center gap-2 text-sm font-semibold text-[#102a43] hover:text-[#8f6203] transition-colors"
              >
                <ArrowLeft className="w-4 h-4" aria-hidden="true" />
                <span>
                  Previous Pillar: {prevPillar.title}
                </span>
              </Link>
            ) : (
              <Link
                href="/pillars"
                className="inline-flex items-center gap-2 text-sm font-semibold text-[#102a43] hover:text-[#8f6203] transition-colors"
              >
                <ArrowLeft className="w-4 h-4" aria-hidden="true" />
                <span>Back to Our 5 Pillars</span>
              </Link>
            )}

            {nextPillar && (
              <Link
                href={`/pillars/${nextPillar.slug}`}
                className="inline-flex items-center justify-end gap-2 text-sm font-semibold text-[#102a43] hover:text-[#8f6203] transition-colors"
              >
                <span>Next Pillar: {nextPillar.title}</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </Link>
            )}
          </div>
        </div>
      </section>

      <VolunteerBanner />
    </>
  );
}
