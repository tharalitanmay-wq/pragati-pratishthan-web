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
    }, 7000);
    return () => clearInterval(timer);
  }, []);

  const current = HERO_SLIDES[active];

  return (
    <section
      aria-label="Featured Initiatives"
      className="relative bg-[#131915] text-white overflow-hidden"
    >
      {/* Background Photography */}
      <div className="relative min-h-[500px] sm:min-h-[560px] lg:min-h-[600px] flex items-end sm:items-center">
        {HERO_SLIDES.map((slide, idx) => (
          <div
            key={slide.title}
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
              sizes="100vw"
              className="object-cover object-center"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-[#0d130f]/88 via-[#0d130f]/62 to-[#0d130f]/25" />
          </div>
        ))}

        {/* Editorial Foreground Copy */}
        <div className="relative z-10 max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8 py-14 sm:py-20">
          <div className="max-w-2xl">
            <p className="text-xs sm:text-sm font-bold uppercase tracking-[0.16em] text-amber-300 mb-3">
              {current.eyebrow}
            </p>

            <h1 className="font-serif-display font-bold text-3xl sm:text-5xl lg:text-[54px] leading-[1.12] tracking-tight text-white">
              {current.title}
            </h1>

            <p className="mt-4 sm:mt-5 text-base sm:text-lg text-stone-100/90 leading-relaxed max-w-xl">
              {current.subtitle}
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3.5">
              <Link
                href={current.primaryCta.href}
                className="inline-flex items-center justify-center bg-forest hover:bg-forest-dark text-white font-semibold text-sm sm:text-base px-6 py-3 rounded-md transition-colors"
              >
                {current.primaryCta.label}
              </Link>
              <Link
                href={current.secondaryCta.href}
                className="inline-flex items-center gap-2 bg-white/10 hover:bg-white/20 text-white border border-white/40 font-semibold text-sm sm:text-base px-6 py-3 rounded-md transition-colors"
              >
                <span>{current.secondaryCta.label}</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Editorial Story Bar */}
      <div className="relative z-10 border-t border-white/15 bg-[#101612]/90">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 sm:grid-cols-3 divide-y sm:divide-y-0 sm:divide-x divide-white/15">
          {HERO_SLIDES.map((s, idx) => {
            const isActive = idx === active;
            return (
              <button
                key={s.title}
                type="button"
                onClick={() => setActive(idx)}
                className={`text-left py-3.5 sm:px-5 first:sm:pl-0 last:sm:pr-0 transition-colors cursor-pointer flex items-center gap-3 ${
                  isActive
                    ? "text-white"
                    : "text-stone-400 hover:text-stone-200"
                }`}
              >
                <span
                  className={`text-xs font-bold tabular-nums ${
                    isActive ? "text-amber-300" : "text-stone-500"
                  }`}
                >
                  0{idx + 1}
                </span>
                <span className="text-xs sm:text-sm font-semibold truncate">
                  {s.title}
                </span>
                {isActive && (
                  <span className="ml-auto w-8 h-0.5 bg-amber-400 shrink-0 hidden md:block" />
                )}
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
