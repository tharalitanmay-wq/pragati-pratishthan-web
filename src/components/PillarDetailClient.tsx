"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { useSearchParams } from "next/navigation";
import {
  ArrowLeft,
  ArrowRight,
  Camera,
  ChevronDown,
  X,
  ZoomIn,
} from "lucide-react";
import type { PillarDetail } from "@/data/pillars";

export function PillarDetailClient({ pillar }: { pillar: PillarDetail }) {
  const searchParams = useSearchParams();
  const requestedParam = searchParams.get("initiative");
  const parsedParam = requestedParam ? Number(requestedParam) : NaN;
  const hasValidRequested =
    Number.isInteger(parsedParam) &&
    pillar.initiatives.some((item) => item.number === parsedParam);

  const searchKey = `${pillar.slug}:${requestedParam ?? ""}`;
  const defaultOpen = hasValidRequested
    ? [parsedParam]
    : [pillar.initiatives[0].number];

  const [initiativeState, setInitiativeState] = useState<{
    key: string;
    open: number[];
  }>({
    key: searchKey,
    open: defaultOpen,
  });
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const openInitiatives =
    initiativeState.key === searchKey ? initiativeState.open : defaultOpen;

  useEffect(() => {
    if (!hasValidRequested) return;
    const el = document.getElementById(
      `initiative-${pillar.slug}-${parsedParam}`
    );
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "center" });
    }
  }, [hasValidRequested, parsedParam, pillar.slug]);

  useEffect(() => {
    if (lightboxIndex === null) return;

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setLightboxIndex(null);
      } else if (event.key === "ArrowRight") {
        setLightboxIndex((prev) =>
          prev === null ? null : (prev + 1) % pillar.photos.length
        );
      } else if (event.key === "ArrowLeft") {
        setLightboxIndex((prev) =>
          prev === null
            ? null
            : (prev - 1 + pillar.photos.length) % pillar.photos.length
        );
      }
    };

    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [lightboxIndex, pillar.photos.length]);

  const toggleInitiative = (num: number) => {
    const next = openInitiatives.includes(num)
      ? openInitiatives.filter((n) => n !== num)
      : [...openInitiatives, num];
    setInitiativeState({ key: searchKey, open: next });
  };

  const allExpanded =
    openInitiatives.length === pillar.initiatives.length;

  const toggleExpandAll = () => {
    setInitiativeState({
      key: searchKey,
      open: allExpanded ? [] : pillar.initiatives.map((i) => i.number),
    });
  };

  return (
    <div className="space-y-14">
      {/* Level 3: Numbered Clickable Initiatives */}
      <section id="initiatives" className="scroll-mt-28">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-5 mb-6 border-b border-[#dce6ec]">
          <div>
            <p className="text-xs font-bold uppercase tracking-widest text-[#8f6203]">
              Level 3 &middot; Programme Initiatives
            </p>
            <h2 className="mt-1 font-serif-display font-bold text-2xl sm:text-3xl text-[#102a43]">
              {pillar.initiativesHeading}
            </h2>
            <p className="mt-1 text-sm text-[#4a6270]">
              Click any initiative below to read its complete description.
            </p>
          </div>

          <button
            type="button"
            onClick={toggleExpandAll}
            className="self-start sm:self-auto inline-flex items-center gap-1.5 text-xs font-semibold text-[#102a43] hover:text-[#8f6203] border border-[#dce6ec] hover:border-[#e0a526] bg-white px-3.5 py-2 rounded-sm transition-colors shrink-0 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#d99b18]"
          >
            <span>
              {allExpanded ? "Collapse all initiatives" : "Expand all initiatives"}
            </span>
          </button>
        </div>

        <ol className="space-y-3.5">
          {pillar.initiatives.map((item) => {
            const isOpen = openInitiatives.includes(item.number);
            const cleanTitle = item.title.replace(/:$/, "");

            return (
              <li
                key={item.number}
                id={`initiative-${pillar.slug}-${item.number}`}
                className={`rounded-md border transition-colors duration-200 ${
                  isOpen
                    ? "bg-white border-[#e0a526] shadow-xs"
                    : "bg-[#fafcfd] border-[#dce6ec] hover:border-[#b5cad6]"
                }`}
              >
                <button
                  type="button"
                  aria-expanded={isOpen}
                  aria-controls={`initiative-desc-${pillar.slug}-${item.number}`}
                  onClick={() => toggleInitiative(item.number)}
                  className="w-full px-4 py-3.5 sm:px-5 sm:py-4 min-h-12 flex items-center justify-between gap-3 sm:gap-4 text-left rounded-xs focus:outline-none focus-visible:ring-2 focus-visible:ring-[#d99b18]"
                >
                  <div className="flex items-center gap-3.5 min-w-0">
                    <span
                      className={`inline-flex items-center justify-center w-8 h-8 rounded-sm font-bold text-sm tabular-nums shrink-0 transition-colors ${
                        isOpen
                          ? "bg-[#e0a526] text-[#102a43]"
                          : "bg-[#102a43] text-white"
                      }`}
                    >
                      {item.number}
                    </span>
                    <span className="font-serif-display font-bold text-base sm:text-lg text-[#102a43] leading-snug">
                      {cleanTitle}
                    </span>
                  </div>

                  <ChevronDown
                    className={`w-5 h-5 text-[#19394b] shrink-0 transition-transform duration-200 ${
                      isOpen ? "rotate-180 text-[#8f6203]" : ""
                    }`}
                    aria-hidden="true"
                  />
                </button>

                {isOpen && (
                  <div
                    id={`initiative-desc-${pillar.slug}-${item.number}`}
                    className="px-4 pb-4 pt-2 sm:px-5 sm:pb-5 sm:pl-[4.125rem] border-t border-[#f0e5c8]/60 bg-[#fffdf8]"
                  >
                    <div
                      className={`pt-2 ${
                        item.photoIndex !== undefined &&
                        pillar.photos[item.photoIndex]
                          ? "grid grid-cols-1 md:grid-cols-[1fr_240px] gap-5 items-start"
                          : ""
                      }`}
                    >
                      <p className="text-sm sm:text-base text-[#334e68] leading-relaxed">
                        <strong className="font-bold text-[#102a43]">
                          {item.title}
                        </strong>{" "}
                        {item.description}
                      </p>

                      {item.photoIndex !== undefined &&
                        pillar.photos[item.photoIndex] && (
                          <button
                            type="button"
                            onClick={() =>
                              setLightboxIndex(item.photoIndex ?? 0)
                            }
                            aria-label={`View photograph: ${pillar.photos[item.photoIndex].caption}`}
                            className="group text-left bg-white border border-[#dce6ec] hover:border-[#e0a526] rounded-sm overflow-hidden transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#d99b18]"
                          >
                            <div className="relative aspect-[3/2] w-full bg-[#f5f8fa] overflow-hidden">
                              <Image
                                src={pillar.photos[item.photoIndex].src}
                                alt={pillar.photos[item.photoIndex].alt}
                                fill
                                sizes="240px"
                                className={`${
                                  pillar.photos[item.photoIndex].objectFit ===
                                  "contain"
                                    ? "object-contain p-1"
                                    : "object-cover object-[center_20%]"
                                } transition-transform duration-300 group-hover:scale-[1.03]`}
                              />
                              <span className="absolute right-2 bottom-2 inline-flex items-center gap-1 rounded-sm bg-[#102a43]/85 text-white text-[10px] font-medium px-2 py-0.5 opacity-0 group-hover:opacity-100 transition-opacity">
                                <ZoomIn className="w-3 h-3" aria-hidden="true" />
                                <span>Preview</span>
                              </span>
                            </div>
                            <p className="px-2.5 py-2 text-[11px] font-medium text-[#19394b] leading-snug">
                              {pillar.photos[item.photoIndex].caption}
                            </p>
                          </button>
                        )}
                    </div>
                  </div>
                )}
              </li>
            );
          })}
        </ol>

        {pillar.impactHighlight && (
          <div className="mt-6 p-5 rounded-sm bg-[#fdf8eb] border-l-4 border-[#e0a526] text-sm sm:text-base text-[#19394b] leading-relaxed">
            <strong className="font-bold text-[#102a43]">
              {pillar.impactHighlight.label}
            </strong>{" "}
            {pillar.impactHighlight.text}
          </div>
        )}
      </section>

      {/* Pillar Field Photographs Gallery */}
      <section className="pt-8 border-t border-[#dce6ec]">
        <div className="flex flex-wrap items-center justify-between gap-2 mb-5">
          <div>
            <h2 className="font-serif-display font-bold text-2xl text-[#102a43]">
              Field Photographs &mdash; {pillar.title}
            </h2>
            <p className="mt-1 text-xs sm:text-sm text-[#4a6270]">
              Genuine grassroots photographs from Pragati Pratishthan&apos;s work. Click any photograph for a full preview.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {pillar.photos.map((photo, idx) => (
            <button
              key={photo.src}
              type="button"
              onClick={() => setLightboxIndex(idx)}
              aria-label={`Enlarge photograph: ${photo.caption}`}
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
                      : "object-cover object-[center_20%]"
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
              className="min-h-[200px] border border-dashed border-[#c5d6e0] bg-[#f8fbfd] rounded-sm p-5 flex flex-col items-center justify-center text-center"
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
      </section>

      {/* Lightbox Modal */}
      {lightboxIndex !== null && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`Photograph preview: ${pillar.photos[lightboxIndex].caption}`}
          onClick={() => setLightboxIndex(null)}
          className="fixed inset-0 z-50 bg-[#0b1f33]/90 backdrop-blur-xs flex items-center justify-center p-2 sm:p-6"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-4xl bg-white rounded-xs overflow-hidden shadow-2xl border border-[#dce6ec]"
          >
            <div className="px-4 sm:px-6 py-3 border-b border-[#e4edf2] flex items-center justify-between gap-3 bg-white">
              <div className="min-w-0">
                <p className="text-[11px] font-semibold text-[#8f6203]">
                  {pillar.numberLabel} &middot; {pillar.title}
                </p>
                <p className="text-sm sm:text-base font-bold text-[#102a43] truncate">
                  {pillar.photos[lightboxIndex].caption}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setLightboxIndex(null)}
                aria-label="Close photograph preview"
                className="inline-flex items-center justify-center w-11 h-11 rounded-xs border border-[#d7e5ea] text-[#102a43] hover:bg-[#f4f8fa] transition-colors shrink-0"
              >
                <X className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>

            <div className="relative h-[52vh] sm:h-[65vh] w-full bg-[#0f253a]">
              <Image
                src={pillar.photos[lightboxIndex].src}
                alt={pillar.photos[lightboxIndex].alt}
                fill
                sizes="90vw"
                className="object-contain p-2 sm:p-4"
                priority
              />
            </div>

            <div className="px-4 sm:px-6 py-3 border-t border-[#e4edf2] bg-white flex items-center justify-between gap-4">
              <span className="text-xs font-medium text-[#4a6270] tabular-nums">
                Photo {lightboxIndex + 1} of {pillar.photos.length}
              </span>
              {pillar.photos.length > 1 && (
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() =>
                      setLightboxIndex((prev) =>
                        prev === null
                          ? null
                          : (prev - 1 + pillar.photos.length) %
                            pillar.photos.length
                      )
                    }
                    className="inline-flex items-center gap-1.5 min-h-10 px-3.5 py-2 rounded-xs border border-[#d7e5ea] hover:border-[#e0a526] text-xs font-semibold text-[#102a43] transition-colors"
                  >
                    <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Previous</span>
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      setLightboxIndex((prev) =>
                        prev === null ? null : (prev + 1) % pillar.photos.length
                      )
                    }
                    className="inline-flex items-center gap-1.5 min-h-10 px-3.5 py-2 rounded-xs border border-[#d7e5ea] hover:border-[#e0a526] text-xs font-semibold text-[#102a43] transition-colors"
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
    </div>
  );
}
