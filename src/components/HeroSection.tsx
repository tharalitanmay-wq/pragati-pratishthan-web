"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { HERO_SLIDES } from "@/data/programs";

export function HeroSection() {
  const [active, setActive] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setActive((prev) => (prev + 1) % HERO_SLIDES.length);
    }, 6500);
    return () => clearInterval(timer);
  }, []);

  const current = HERO_SLIDES[active];

  return (
    <section
      aria-label="Featured Initiatives"
      className="relative bg-espresso-deep text-white overflow-hidden"
    >
      {/* 100% Clear, Bright, Unshaded Background Photography */}
      <div className="relative min-h-[430px] sm:min-h-[560px] lg:min-h-[640px] flex items-end">
        {HERO_SLIDES.map((slide, idx) => (
          <div
            key={slide.image}
            className={`absolute inset-0 transition-opacity duration-700 ${
              idx === active ? "opacity-100" : "opacity-0 pointer-events-none"
            }`}
            aria-hidden={idx !== active}
          >
            <Image
              src={slide.image}
              alt={slide.imageAlt}
              fill
              priority={idx === 0}
              quality={90}
              sizes="100vw"
              className={`object-cover ${slide.objectPosition ?? "object-center"}`}
            />
          </div>
        ))}

        {/* Text Container with Subtle Feathered Shade Strictly Behind Text Only */}
        <div className="relative z-10 max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8 pt-28 sm:pt-40 pb-8 sm:pb-12">
          <div className="relative max-w-xl">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -inset-x-4 sm:-inset-x-6 -inset-y-4 sm:-inset-y-5 bg-[radial-gradient(closest-side,rgba(0,0,0,0.52)_0%,rgba(0,0,0,0.28)_64%,transparent_100%)]"
            />

            <div className="relative z-10">
              <p className="text-[11px] sm:text-xs font-bold uppercase tracking-[0.16em] sm:tracking-[0.18em] text-[#7ce5f1] mb-2 [text-shadow:0_1px_10px_rgba(0,0,0,0.9)]">
                {current.eyebrow}
              </p>

              <h1 className="font-serif-display font-bold text-[28px] sm:text-4xl lg:text-[46px] leading-[1.15] tracking-tight text-white [text-shadow:0_2px_14px_rgba(0,0,0,0.78),0_1px_3px_rgba(0,0,0,0.92)]">
                {current.title}
              </h1>

              <p className="mt-3 text-sm sm:text-base text-white leading-relaxed [text-shadow:0_1px_12px_rgba(0,0,0,0.86),0_1px_3px_rgba(0,0,0,0.92)]">
                {current.subtitle}
              </p>

              <div className="mt-6 flex flex-col sm:flex-row flex-wrap items-stretch sm:items-center gap-3 sm:gap-3.5">
                <Link
                  href={current.primaryCta.href}
                  className="inline-flex items-center justify-center min-h-11 bg-espresso hover:bg-espresso-dark text-white font-semibold text-sm px-6 py-3 rounded shadow-md transition-colors"
                >
                  {current.primaryCta.label}
                </Link>
                <Link
                  href={current.secondaryCta.href}
                  className="inline-flex items-center justify-center gap-2 min-h-11 bg-black/35 hover:bg-black/52 text-white border border-peach/80 font-semibold text-sm px-6 py-3 rounded shadow-sm transition-colors"
                >
                  <span>{current.secondaryCta.label}</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
