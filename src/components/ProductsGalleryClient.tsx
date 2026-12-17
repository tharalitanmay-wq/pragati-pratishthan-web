"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { ArrowLeft, ArrowRight, X, ZoomIn } from "lucide-react";

export interface ProductGalleryPhoto {
  src: string;
  alt: string;
  caption: string;
  subtitle: string;
  objectFit?: "cover" | "contain";
}

export const PRODUCT_SHOWCASE_PHOTOS: ProductGalleryPhoto[] = [
  {
    src: "/images/products/bakery-kitchen.jpg",
    alt: "Women entrepreneurs in hygienic hairnets and aprons preparing handmade bakery items in Pragati Pratishthan's Jawhar kitchen",
    caption: "Women-Led Bakery & Food Unit (Jawhar)",
    subtitle: "Hygienic small-batch preparation & baking",
    objectFit: "cover",
  },
  {
    src: "/images/products/ragi-cookies.jpg",
    alt: "Homemade crispy Ragi (Nachni) biscuits served beside whole red Ragi millet grains",
    caption: "Homemade Ragi (Nachni) Biscuits",
    subtitle: "Baked with nutritious local finger millet",
    objectFit: "contain",
  },
  {
    src: "/images/products/millet-moringa-laddu-top.jpg",
    alt: "Millet and fresh moringa leaf nutritious laddus arranged on an oval platter",
    caption: "Millet & Moringa Leaf Laddus",
    subtitle: "Fortified with drumstick (shevga) leaves & seeds",
    objectFit: "cover",
  },
  {
    src: "/images/products/millet-moringa-laddu.jpg",
    alt: "Close-up of hand-rolled nutritious millet and moringa laddus",
    caption: "Hand-Rolled Nutrition Laddus",
    subtitle: "Wholesale & festive gift boxes available",
    objectFit: "cover",
  },
  {
    src: "/images/programs/bakery.jpg",
    alt: "Packaged Ragi Laddu, Ragi Instant Dosa Mix, and Ragi Flour pouches made in Jawhar",
    caption: "Packaged Ragi Food Products (Jawhar)",
    subtitle: "Ragi Laddu, Dosa Mix & Ragi Flour pouches",
    objectFit: "contain",
  },
];

export function ProductsGalleryClient() {
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  useEffect(() => {
    if (lightboxIndex === null) return;

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setLightboxIndex(null);
      } else if (event.key === "ArrowRight") {
        setLightboxIndex((prev) =>
          prev === null ? null : (prev + 1) % PRODUCT_SHOWCASE_PHOTOS.length
        );
      } else if (event.key === "ArrowLeft") {
        setLightboxIndex((prev) =>
          prev === null
            ? null
            : (prev - 1 + PRODUCT_SHOWCASE_PHOTOS.length) %
              PRODUCT_SHOWCASE_PHOTOS.length
        );
      }
    };

    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [lightboxIndex]);

  return (
    <>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-5">
        {PRODUCT_SHOWCASE_PHOTOS.map((photo, idx) => (
          <button
            key={photo.src}
            type="button"
            onClick={() => setLightboxIndex(idx)}
            aria-label={`View larger product photograph: ${photo.caption}`}
            className="group text-left bg-white border border-[#dce6ec] hover:border-[#e0a526] rounded-sm overflow-hidden transition-all duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#d99b18]"
          >
            <div className="relative aspect-[4/3] w-full bg-[#f5f8fa] overflow-hidden">
              <Image
                src={photo.src}
                alt={photo.alt}
                fill
                sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 20vw"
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
            <div className="p-3.5">
              <p className="text-sm font-bold text-[#102a43] leading-snug">
                {photo.caption}
              </p>
              <p className="mt-1 text-xs text-[#4a6270] leading-snug">
                {photo.subtitle}
              </p>
            </div>
          </button>
        ))}
      </div>

      {/* Product Image Lightbox */}
      {lightboxIndex !== null && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`Product preview: ${PRODUCT_SHOWCASE_PHOTOS[lightboxIndex].caption}`}
          onClick={() => setLightboxIndex(null)}
          className="fixed inset-0 z-50 bg-[#0b1f33]/90 backdrop-blur-xs flex items-center justify-center p-4 sm:p-6"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-4xl bg-white rounded-md overflow-hidden shadow-2xl border border-[#dce6ec]"
          >
            <div className="px-4 sm:px-6 py-3.5 border-b border-[#e4edf2] flex items-center justify-between gap-4 bg-white">
              <div className="min-w-0">
                <p className="text-[11px] font-bold uppercase tracking-wider text-[#8f6203]">
                  Our Products &middot; Jawhar Food Enterprise
                </p>
                <p className="text-sm sm:text-base font-bold text-[#102a43] truncate">
                  {PRODUCT_SHOWCASE_PHOTOS[lightboxIndex].caption}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setLightboxIndex(null)}
                aria-label="Close product preview"
                className="inline-flex items-center justify-center w-9 h-9 rounded-sm border border-[#d7e5ea] text-[#102a43] hover:bg-[#f4f8fa] transition-colors shrink-0"
              >
                <X className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>

            <div className="relative h-[56vh] sm:h-[65vh] w-full bg-[#0f253a]">
              <Image
                src={PRODUCT_SHOWCASE_PHOTOS[lightboxIndex].src}
                alt={PRODUCT_SHOWCASE_PHOTOS[lightboxIndex].alt}
                fill
                sizes="90vw"
                className="object-contain p-2 sm:p-4"
                priority
              />
            </div>

            <div className="px-4 sm:px-6 py-3 border-t border-[#e4edf2] bg-white flex items-center justify-between gap-4">
              <span className="text-xs font-medium text-[#4a6270] tabular-nums">
                Photo {lightboxIndex + 1} of {PRODUCT_SHOWCASE_PHOTOS.length}
              </span>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() =>
                    setLightboxIndex((prev) =>
                      prev === null
                        ? null
                        : (prev - 1 + PRODUCT_SHOWCASE_PHOTOS.length) %
                          PRODUCT_SHOWCASE_PHOTOS.length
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
                    setLightboxIndex((prev) =>
                      prev === null
                        ? null
                        : (prev + 1) % PRODUCT_SHOWCASE_PHOTOS.length
                    )
                  }
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-sm border border-[#d7e5ea] hover:border-[#e0a526] text-xs font-semibold text-[#102a43] transition-colors"
                >
                  <span>Next</span>
                  <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
