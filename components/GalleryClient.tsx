"use client";

import { useMemo } from "react";
import { photos } from "@/lib/mockData";
import { applyFilters } from "@/lib/filters";
import { useFilters } from "@/lib/useFilters";
import TopFilters from "./TopFilters";
import PeopleStrip from "./PeopleStrip";
import SidebarFilters from "./SidebarFilters";
import PhotoGrid from "./PhotoGrid";
import PersonBanner from "./PersonBanner";

export default function GalleryClient() {
  const { filters, clearAll } = useFilters();
  const results = useMemo(() => applyFilters(photos, filters), [filters]);

  return (
    <>
      <TopFilters />
      <PeopleStrip />

      <div className="mx-auto max-w-7xl px-4 py-6 md:px-6">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-[220px_1fr]">
          <div className="hidden lg:block">
            <SidebarFilters />
          </div>

          <div>
            <div className="mb-4 flex items-center justify-between">
              <p className="text-sm text-muted">
                <span className="font-semibold text-charcoal">{results.length}</span> of{" "}
                {photos.length} images
              </p>
              <button
                type="button"
                onClick={clearAll}
                className="text-sm text-muted underline-offset-2 hover:text-oxblood hover:underline"
              >
                Clear all filters
              </button>
            </div>

            <PersonBanner count={results.length} />
            <PhotoGrid photos={results} />
          </div>
        </div>
      </div>
    </>
  );
}
