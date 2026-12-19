"use client";

import { useState } from "react";
import { IMPACT_TIMELINE } from "@/data/programs";

type FilterType = "all" | "ongoing" | "completed";

export function ImpactTimeline() {
  const [filter, setFilter] = useState<FilterType>("all");

  const items = IMPACT_TIMELINE.filter((m) => {
    if (filter === "ongoing") return m.ongoing;
    if (filter === "completed") return !m.ongoing;
    return true;
  });

  return (
    <div>
      {/* Understated Filter Tabs */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-line pb-3 mb-2">
        <div
          className="flex flex-wrap items-center gap-x-5 gap-y-2"
          role="group"
          aria-label="Filter milestones"
        >
          {(
            [
              { id: "all", label: "All Milestones (1972–2024)" },
              { id: "ongoing", label: "Ongoing Initiatives (*)" },
              { id: "completed", label: "Foundational Milestones" },
            ] as const
          ).map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => setFilter(tab.id)}
              className={`py-1.5 text-xs sm:text-sm font-semibold border-b-2 transition-colors cursor-pointer ${
                filter === tab.id
                  ? "border-espresso text-espresso"
                  : "border-transparent text-muted hover:text-ink"
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
        <p className="text-xs text-muted">
          Entries marked <span className="font-bold text-espresso">*</span> are
          actively ongoing.
        </p>
      </div>

      {/* Chronological Ledger */}
      <ol className="divide-y divide-line">
        {items.map((item) => (
          <li
            key={`${item.year}-${item.title}`}
            className="py-5 grid grid-cols-1 md:grid-cols-12 gap-2 md:gap-6 items-baseline"
          >
            <div className="md:col-span-2">
              <span className="font-serif-display font-bold text-lg text-espresso tabular-nums">
                {item.year}
              </span>
            </div>
            <div className="md:col-span-4">
              <h3 className="font-bold text-base sm:text-lg text-ink">
                {item.title}
              </h3>
            </div>
            <div className="md:col-span-4">
              <p className="text-sm text-muted leading-relaxed">
                {item.detail}
              </p>
            </div>
            <div className="md:col-span-2 md:text-right">
              {item.ongoing ? (
                <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-espresso">
                  <span className="w-1.5 h-1.5 rounded-full bg-espresso" />
                  Ongoing
                </span>
              ) : (
                <span className="text-xs font-medium text-clay-dark">
                  Milestone
                </span>
              )}
            </div>
          </li>
        ))}
      </ol>
    </div>
  );
}
