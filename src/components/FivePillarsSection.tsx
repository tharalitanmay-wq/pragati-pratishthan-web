"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import {
  ArrowLeft,
  ArrowRight,
  ArrowUp,
  Camera,
  ChevronDown,
  ChevronRight,
  Droplets,
  GraduationCap,
  Music,
  Sprout,
  Wrench,
  X,
  ZoomIn,
} from "lucide-react";
import {
  FIVE_PILLARS,
  type PillarDetail,
  type PillarIconName,
} from "@/data/pillars";

function PillarIcon({
  name,
  className = "w-5 h-5",
}: {
  name: PillarIconName;
  className?: string;
}) {
  switch (name) {
    case "sprout":
      return <Sprout className={className} aria-hidden="true" />;
    case "droplets":
      return <Droplets className={className} aria-hidden="true" />;
    case "graduation-cap":
      return <GraduationCap className={className} aria-hidden="true" />;
    case "wrench":
      return <Wrench className={className} aria-hidden="true" />;
    case "music":
      return <Music className={className} aria-hidden="true" />;
  }
}

interface LightboxState {
  pillar: PillarDetail;
  photoIndex: number;
}

export function FivePillarsSection() {
  const [activePillarSlug, setActivePillarSlug] = useState<string>(
    FIVE_PILLARS[0].slug
  );
  const [expandedMobileSlug, setExpandedMobileSlug] = useState<string | null>(
    FIVE_PILLARS[0].slug
  );
  const [lightbox, setLightbox] = useState<LightboxState | null>(null);
  const overviewRef = useRef<HTMLDivElement>(null);

  const navigateToPillar = (slug: string, sectionId: string) => {
    setActivePillarSlug(slug);
    setExpandedMobileSlug(slug);

    window.requestAnimationFrame(() => {
      const target = document.getElementById(sectionId);
      if (target) {
        target.scrollIntoView({ behavior: "smooth", block: "start" });
      }
    });
  };

  const returnToOverview = () => {
    overviewRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  useEffect(() => {
    if (!lightbox) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setLightbox(null);
      } else if (event.key === "ArrowRight") {
        setLightbox((prev) =>
          prev
            ? {
                ...prev,
                photoIndex:
                  (prev.photoIndex + 1) % prev.pillar.photos.length,
              }
            : null
        );
      } else if (event.key === "ArrowLeft") {
        setLightbox((prev) =>
          prev
            ? {
                ...prev,
                photoIndex:
                  (prev.photoIndex - 1 + prev.pillar.photos.length) %
                  prev.pillar.photos.length,
              }
            : null
        );
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [lightbox]);

  return (
    <section
      id="our-5-pillars"
      aria-labelledby="five-pillars-heading"
      className="py-16 sm:py-24 bg-white border-y border-[#d7e5ea]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Heading & Mega-Menu Style Five Pillars Overview */}
        <div ref={overviewRef} className="scroll-mt-28">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
            <div className="max-w-2xl">
              <div className="inline-flex items-center gap-2.5 text-xs font-bold uppercase tracking-widest text-[#8f6203]">
                <span
                  className="inline-block w-6 h-[2px] bg-[#e0a526]"
                  aria-hidden="true"
                />
                <span>Pragati Pratishthan Core Programmes</span>
              </div>
              <h2
                id="five-pillars-heading"
                className="mt-2 font-serif-display font-bold text-3xl sm:text-4xl text-[#102a43]"
              >
                Our 5 Pillars
              </h2>
              <p className="mt-3 text-base text-[#3d5566] leading-relaxed">
                Five interconnected pillars guiding our grassroots work across
                Palghar District—select any pillar or initiative below to read
                the complete programme details and browse field photographs.
              </p>
            </div>
            <p className="text-xs font-semibold text-[#19394b]/75 shrink-0">
              Agriculture &middot; Water &middot; Education &middot; Skills &middot; Art &amp; Culture
            </p>
          </div>

          {/* Attached "Our Programs" Mega-Menu Style White Overview Directory */}
          <div className="bg-white border border-[#dce6ec] border-b-4 border-b-[#e0a526] rounded-md shadow-sm overflow-hidden">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 divide-y sm:divide-y-0 lg:divide-x divide-[#e6eef2]">
              {FIVE_PILLARS.map((pillar) => {
                const isSelected = activePillarSlug === pillar.slug;
                return (
                  <div
                    key={pillar.id}
                    className={`p-5 sm:p-6 flex flex-col justify-between transition-colors duration-200 ${
                      isSelected
                        ? "bg-[#fffdf7]"
                        : "bg-white hover:bg-[#fafcfd]"
                    }`}
                  >
                    <div>
                      {/* Icon + Dark Navy Heading */}
                      <button
                        type="button"
                        onClick={() => navigateToPillar(pillar.slug, pillar.id)}
                        className="group w-full text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-[#d99b18] rounded-sm"
                      >
                        <div className="flex items-start gap-2.5">
                          <span
                            className={`mt-0.5 inline-flex items-center justify-center w-8 h-8 rounded-sm border transition-colors shrink-0 ${
                              isSelected
                                ? "border-[#e0a526] bg-[#fdf6e4] text-[#b87e0e]"
                                : "border-[#e8eef2] bg-[#fffdf8] text-[#d99b18] group-hover:border-[#e0a526]"
                            }`}
                          >
                            <PillarIcon name={pillar.icon} className="w-4 h-4" />
                          </span>
                          <div>
                            <span className="block text-[11px] font-bold uppercase tracking-wider text-[#8f6203]">
                              {pillar.numberLabel}
                            </span>
                            <h3 className="font-serif-display font-bold text-lg text-[#102a43] group-hover:text-[#0b1f33] leading-snug">
                              {pillar.title}
                            </h3>
                          </div>
                        </div>

                        <p className="mt-2 text-xs font-medium text-[#4a6270] leading-snug">
                          {pillar.subtitle}
                        </p>

                        {/* Clean Pillar Photograph Preview */}
                        <div className="mt-3.5 relative aspect-[16/10] w-full rounded-sm overflow-hidden border border-[#e3ecf1] bg-[#f4f8fa]">
                          <Image
                            src={pillar.coverImage}
                            alt={pillar.coverImageAlt}
                            fill
                            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 20vw"
                            className={`object-cover ${
                              pillar.coverObjectPosition ?? "object-center"
                            } transition-transform duration-300 group-hover:scale-[1.03]`}
                          />
                        </div>
                      </button>

                      {/* Clickable '>' Initiative List matching Reference Screenshot */}
                      <ul className="mt-4 space-y-2 border-t border-[#eef3f6] pt-3.5">
                        {pillar.initiatives.map((item) => (
                          <li key={item.number}>
                            <button
                              type="button"
                              onClick={() =>
                                navigateToPillar(pillar.slug, pillar.id)
                              }
                              className="group/item w-full text-left flex items-start gap-1.5 text-[13px] font-medium text-[#19394b] hover:text-[#0b1f33] transition-colors leading-snug focus:outline-none focus-visible:underline"
                            >
                              <ChevronRight
                                className="w-3.5 h-3.5 mt-0.5 shrink-0 text-[#d99b18] group-hover/item:translate-x-0.5 transition-transform"
                                aria-hidden="true"
                              />
                              <span className="group-hover/item:underline underline-offset-2 decoration-[#e0a526]">
                                {item.title.replace(/:$/, "")}
                              </span>
                            </button>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="mt-5 pt-3 border-t border-[#eef3f6]">
                      <button
                        type="button"
                        onClick={() => navigateToPillar(pillar.slug, pillar.id)}
                        className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wide text-[#8f6203] hover:text-[#102a43] transition-colors focus:outline-none focus-visible:underline"
                      >
                        <span>View full details</span>
                        <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* Detailed Sections for All Five Pillars (Desktop Full View + Mobile Expandable Accordions) */}
        <div className="mt-12 sm:mt-16 space-y-5 sm:space-y-10">
          {FIVE_PILLARS.map((pillar) => {
            const isSelected = activePillarSlug === pillar.slug;
            const isMobileOpen = expandedMobileSlug === pillar.slug;

            return (
              <article
                key={pillar.id}
                id={pillar.id}
                aria-labelledby={`${pillar.id}-heading`}
                className={`scroll-mt-28 rounded-md border transition-colors duration-200 ${
                  isSelected
                    ? "bg-white border-[#e0a526] shadow-sm"
                    : "bg-[#fafcfd] border-[#dce6ec]"
                }`}
              >
                {/* Mobile Expandable Accordion Trigger (< md) */}
                <div className="md:hidden">
                  <button
                    type="button"
                    aria-expanded={isMobileOpen}
                    aria-controls={`${pillar.id}-panel`}
                    onClick={() => {
                      const nextOpen = isMobileOpen ? null : pillar.slug;
                      setExpandedMobileSlug(nextOpen);
                      if (nextOpen) setActivePillarSlug(pillar.slug);
                    }}
                    className="w-full px-5 py-4 flex items-center justify-between gap-4 text-left bg-white rounded-md focus:outline-none focus-visible:ring-2 focus-visible:ring-[#d99b18]"
                  >
                    <div className="flex items-center gap-3 min-w-0">
                      <span className="inline-flex items-center justify-center w-9 h-9 rounded-sm border border-[#f0d89e] bg-[#fdf6e4] text-[#b87e0e] shrink-0">
                        <PillarIcon name={pillar.icon} className="w-4 h-4" />
                      </span>
                      <div className="min-w-0">
                        <span className="block text-[11px] font-bold uppercase tracking-wider text-[#8f6203]">
                          {pillar.numberLabel} &middot; {pillar.subtitle}
                        </span>
                        <span className="block font-serif-display font-bold text-xl text-[#102a43] truncate">
                          {pillar.title}
                        </span>
                      </div>
                    </div>
                    <ChevronDown
                      className={`w-5 h-5 text-[#19394b] shrink-0 transition-transform duration-200 ${
                        isMobileOpen ? "rotate-180" : ""
                      }`}
                      aria-hidden="true"
                    />
                  </button>
                </div>

                {/* Detailed Pillar Content Panel (Accordion Controlled on Mobile, Always Visible on Tablet/Desktop) */}
                <div
                  id={`${pillar.id}-panel`}
                  className={`${
                    isMobileOpen ? "block" : "hidden"
                  } md:block px-5 pb-6 pt-3 sm:p-8 lg:p-10 border-t md:border-t-0 border-[#e6eef2]`}
                >
                  {/* Pillar Header */}
                  <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4 pb-6 border-b border-[#e4edf2]">
                    <div className="flex items-start gap-3.5">
                      <span className="hidden md:inline-flex items-center justify-center w-11 h-11 rounded-sm border border-[#f0d89e] bg-[#fdf6e4] text-[#b87e0e] shrink-0 mt-0.5">
                        <PillarIcon name={pillar.icon} className="w-5 h-5" />
                      </span>
                      <div>
                        <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-[#8f6203]">
                          <span>{pillar.numberLabel}</span>
                          <span aria-hidden="true">&middot;</span>
                          <span>{pillar.subtitle}</span>
                        </div>
                        <h3
                          id={`${pillar.id}-heading`}
                          className="mt-1 font-serif-display font-bold text-2xl sm:text-3xl text-[#102a43]"
                        >
                          {pillar.title}
                        </h3>
                      </div>
                    </div>

                    <button
                      type="button"
                      onClick={returnToOverview}
                      className="hidden md:inline-flex items-center gap-1.5 text-xs font-semibold text-[#19394b] hover:text-[#8f6203] border border-[#d7e5ea] hover:border-[#e0a526] bg-white px-3.5 py-2 rounded-sm transition-colors shrink-0 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#d99b18]"
                    >
                      <ArrowUp className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>Return to 5 Pillars</span>
                    </button>
                  </div>

                  {/* Pillar Overview Paragraphs */}
                  <div className="mt-6 max-w-4xl space-y-4">
                    {pillar.featuredTitle && (
                      <h4 className="font-serif-display font-bold text-xl text-[#102a43]">
                        {pillar.featuredTitle}
                      </h4>
                    )}
                    {pillar.overviewParagraphs.map((paragraph) => (
                      <p
                        key={paragraph.slice(0, 40)}
                        className="text-base text-[#334e68] leading-relaxed"
                      >
                        {paragraph}
                      </p>
                    ))}
                  </div>

                  {/* Numbered Key Initiatives */}
                  <div className="mt-8">
                    <h4 className="font-serif-display font-bold text-lg sm:text-xl text-[#102a43] mb-4">
                      {pillar.initiativesHeading}
                    </h4>

                    <ol className="grid grid-cols-1 md:grid-cols-2 gap-x-10 gap-y-5">
                      {pillar.initiatives.map((item) => (
                        <li
                          key={item.number}
                          className="flex items-start gap-3.5 pb-4 border-b border-[#eaf1f5] last:border-b-0 md:[&:nth-last-child(2):nth-child(odd)]:border-b-0"
                        >
                          <span className="inline-flex items-center justify-center w-7 h-7 rounded-sm bg-[#102a43] text-white font-bold text-xs tabular-nums shrink-0 mt-0.5">
                            {item.number}
                          </span>
                          <p className="text-sm sm:text-base text-[#334e68] leading-relaxed">
                            <strong className="font-bold text-[#102a43]">
                              {item.title}
                            </strong>{" "}
                            {item.description}
                          </p>
                        </li>
                      ))}
                    </ol>

                    {pillar.impactHighlight && (
                      <div className="mt-6 p-4 sm:p-5 rounded-sm bg-[#fdf8eb] border-l-4 border-[#e0a526] text-sm sm:text-base text-[#19394b] leading-relaxed">
                        <strong className="font-bold text-[#102a43]">
                          {pillar.impactHighlight.label}
                        </strong>{" "}
                        {pillar.impactHighlight.text}
                      </div>
                    )}
                  </div>

                  {/* Field Photo Gallery */}
                  <div className="mt-9 pt-7 border-t border-[#e4edf2]">
                    <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
                      <h4 className="text-xs font-bold uppercase tracking-widest text-[#19394b]">
                        Field Photographs &mdash; {pillar.title}
                      </h4>
                      <span className="text-xs text-[#4a6270]">
                        Click any photograph to enlarge
                      </span>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                      {pillar.photos.map((photo, index) => (
                        <button
                          key={photo.src}
                          type="button"
                          onClick={() =>
                            setLightbox({ pillar, photoIndex: index })
                          }
                          aria-label={`View larger photograph: ${photo.caption}`}
                          className="group text-left bg-white border border-[#dce6ec] hover:border-[#e0a526] rounded-sm overflow-hidden transition-all duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#d99b18]"
                        >
                          <div className="relative aspect-[4/3] w-full bg-[#f5f8fa] overflow-hidden">
                            <Image
                              src={photo.src}
                              alt={photo.alt}
                              fill
                              sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                              className={`${
                                photo.objectFit === "contain"
                                  ? "object-contain p-1.5"
                                  : "object-cover object-center"
                              } transition-transform duration-300 group-hover:scale-[1.03]`}
                            />
                            <span className="absolute right-2.5 bottom-2.5 inline-flex items-center gap-1 rounded-sm bg-[#102a43]/85 text-white text-[11px] font-medium px-2 py-1 opacity-0 group-hover:opacity-100 transition-opacity">
                              <ZoomIn className="w-3 h-3" aria-hidden="true" />
                              <span>Preview</span>
                            </span>
                          </div>
                          <p className="px-3 py-2.5 text-xs font-medium text-[#19394b] leading-snug">
                            {photo.caption}
                          </p>
                        </button>
                      ))}

                      {pillar.placeholders?.map((placeholder) => (
                        <div
                          key={placeholder.title}
                          className="aspect-[4/3] sm:aspect-auto min-h-[180px] border border-dashed border-[#c5d6e0] bg-[#f8fbfd] rounded-sm p-4 flex flex-col items-center justify-center text-center"
                        >
                          <Camera
                            className="w-6 h-6 text-[#d99b18] mb-2"
                            aria-hidden="true"
                          />
                          <p className="text-xs font-bold text-[#102a43] leading-snug">
                            {placeholder.title}
                          </p>
                          <p className="mt-1.5 text-[11px] text-[#4a6270] leading-relaxed">
                            {placeholder.note}
                          </p>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Mobile / Bottom Return to Pillars Control */}
                  <div className="mt-6 pt-4 border-t border-[#eef3f6] flex items-center justify-between">
                    <button
                      type="button"
                      onClick={returnToOverview}
                      className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#8f6203] hover:text-[#102a43] transition-colors focus:outline-none focus-visible:underline"
                    >
                      <ArrowUp className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>Return to Our 5 Pillars</span>
                    </button>

                    <span className="text-xs text-[#4a6270] hidden sm:inline">
                      {pillar.photos.length} field photograph
                      {pillar.photos.length === 1 ? "" : "s"}
                    </span>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>

      {/* Interactive Photo Preview Lightbox Modal */}
      {lightbox && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`Photograph preview: ${lightbox.pillar.photos[lightbox.photoIndex].caption}`}
          onClick={() => setLightbox(null)}
          className="fixed inset-0 z-50 bg-[#0b1f33]/90 backdrop-blur-xs flex items-center justify-center p-4 sm:p-6"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-4xl bg-white rounded-md overflow-hidden shadow-2xl border border-[#d7e5ea]"
          >
            {/* Modal Top Bar */}
            <div className="px-4 sm:px-6 py-3.5 border-b border-[#e4edf2] flex items-center justify-between gap-4 bg-white">
              <div className="min-w-0">
                <p className="text-[11px] font-bold uppercase tracking-wider text-[#8f6203]">
                  {lightbox.pillar.numberLabel} &middot; {lightbox.pillar.title}
                </p>
                <p className="text-sm sm:text-base font-bold text-[#102a43] truncate">
                  {lightbox.pillar.photos[lightbox.photoIndex].caption}
                </p>
              </div>

              <button
                type="button"
                onClick={() => setLightbox(null)}
                aria-label="Close photograph preview"
                className="inline-flex items-center justify-center w-9 h-9 rounded-sm border border-[#d7e5ea] text-[#102a43] hover:bg-[#f4f8fa] transition-colors shrink-0 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#d99b18]"
              >
                <X className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>

            {/* Uncropped Lightbox Photo */}
            <div className="relative h-[56vh] sm:h-[65vh] w-full bg-[#0f253a]">
              <Image
                src={lightbox.pillar.photos[lightbox.photoIndex].src}
                alt={lightbox.pillar.photos[lightbox.photoIndex].alt}
                fill
                sizes="90vw"
                className="object-contain p-2 sm:p-4"
                priority
              />
            </div>

            {/* Modal Footer Controls */}
            <div className="px-4 sm:px-6 py-3 border-t border-[#e4edf2] bg-white flex items-center justify-between gap-4">
              <span className="text-xs font-medium text-[#4a6270] tabular-nums">
                Photo {lightbox.photoIndex + 1} of{" "}
                {lightbox.pillar.photos.length}
              </span>

              {lightbox.pillar.photos.length > 1 && (
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() =>
                      setLightbox((prev) =>
                        prev
                          ? {
                              ...prev,
                              photoIndex:
                                (prev.photoIndex -
                                  1 +
                                  prev.pillar.photos.length) %
                                prev.pillar.photos.length,
                            }
                          : null
                      )
                    }
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-sm border border-[#d7e5ea] hover:border-[#e0a526] text-xs font-semibold text-[#102a43] transition-colors"
                  >
                    <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Previous</span>
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      setLightbox((prev) =>
                        prev
                          ? {
                              ...prev,
                              photoIndex:
                                (prev.photoIndex + 1) %
                                prev.pillar.photos.length,
                            }
                          : null
                      )
                    }
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-sm border border-[#d7e5ea] hover:border-[#e0a526] text-xs font-semibold text-[#102a43] transition-colors"
                  >
                    <span>Next</span>
                    <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
