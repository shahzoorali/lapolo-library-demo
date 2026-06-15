"use client";

import { CATEGORIES } from "@/lib/mockData";
import { useFilters } from "@/lib/useFilters";

const TABS: Array<{ label: string; value: string | null }> = [
  { label: "All", value: null },
  ...CATEGORIES.map((c) => ({ label: c, value: c })),
];

export default function TopFilters() {
  const { filters, setParam } = useFilters();

  return (
    <div className="border-b border-hairline bg-cream/60">
      <div className="mx-auto flex max-w-7xl items-center gap-1 overflow-x-auto px-4 md:px-6 no-scrollbar">
        {TABS.map((tab) => {
          const active = filters.category === tab.value;
          return (
            <button
              key={tab.label}
              type="button"
              onClick={() => setParam("cat", tab.value)}
              aria-pressed={active}
              className={`relative whitespace-nowrap px-4 py-3 text-sm font-medium tracking-wide transition-colors ${
                active ? "text-oxblood" : "text-muted hover:text-charcoal"
              }`}
            >
              {tab.label.toUpperCase()}
              {active && (
                <span className="absolute inset-x-3 -bottom-px h-0.5 bg-oxblood" />
              )}
            </button>
          );
        })}
      </div>
    </div>
  );
}
