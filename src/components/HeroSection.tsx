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
      className="relative bg-[#111713] text-white overflow-hidden"
    >
      {/* Bright, Sharp Full-Bleed Background Photography */}
      <div className="relative min-h-[500px] sm:min-h-[560px] lg:min-h-[620px] flex items-end">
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

        {/* Seamless, edge-free natural fade along bottom-left only (upper/right photo stays 100% bright) */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 h-[56%] bg-gradient-to-t from-[#111713]/85 via-[#111713]/35 to-transparent"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_bottom_left,rgba(14,20,16,0.52)_0%,rgba(14,20,16,0.16)_45%,transparent_72%)]"
        />

        {/* Seamlessly Integrated Hero Typography (No Card / No Box / No Borders) */}
        <div className="relative z-10 max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8 pt-36 pb-9 sm:pb-12">
          <div className="max-w-xl">
            <p className="text-[11px] sm:text-xs font-semibold uppercase tracking-[0.18em] text-amber-300 mb-2.5 [text-shadow:0_1px_10px_rgba(0,0,0,0.5)]">
              {current.eyebrow}
            </p>

            <h1 className="font-serif-display font-bold text-3xl sm:text-4xl lg:text-[46px] leading-[1.14] tracking-tight text-white [text-shadow:0_2px_16px_rgba(0,0,0,0.48)]">
              {current.title}
            </h1>

            <p className="mt-3.5 text-sm sm:text-base text-white/95 leading-relaxed [text-shadow:0_1px_10px_rgba(0,0,0,0.48)]">
              {current.subtitle}
            </p>

            <div className="mt-6 flex flex-wrap items-center gap-3.5">
              <Link
                href={current.primaryCta.href}
                className="inline-flex items-center justify-center bg-forest hover:bg-forest-dark text-white font-semibold text-sm px-6 py-3 rounded-md shadow-sm transition-colors"
              >
                {current.primaryCta.label}
              </Link>
              <Link
                href={current.secondaryCta.href}
                className="inline-flex items-center gap-2 bg-black/28 hover:bg-black/45 text-white border border-white/55 font-semibold text-sm px-6 py-3 rounded-md transition-colors"
              >
                <span>{current.secondaryCta.label}</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Editorial Slide Switcher */}
      <div className="relative z-10 border-t border-white/15 bg-[#111713]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 sm:grid-cols-3 divide-y sm:divide-y-0 sm:divide-x divide-white/15">
          {HERO_SLIDES.map((s, idx) => {
            const isActive = idx === active;
            return (
              <button
                key={s.image}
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
