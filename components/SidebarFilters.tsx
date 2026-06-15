"use client";

import { LOCATIONS, SEASONS, TOURNAMENTS } from "@/lib/mockData";
import { SortKey } from "@/lib/filters";
import { useFilters } from "@/lib/useFilters";
import PersonFacet from "./PersonFacet";

const SORTS: Array<{ label: string; value: SortKey }> = [
  { label: "Best photos", value: "best" },
  { label: "Newest", value: "newest" },
  { label: "Oldest", value: "oldest" },
];

function GroupTitle({ children }: { children: React.ReactNode }) {
  return (
    <h3 className="mb-2 font-display text-sm font-semibold tracking-wide text-navy">
      {children}
    </h3>
  );
}

export default function SidebarFilters() {
  const { filters, setParam, toggleInList } = useFilters();

  return (
    <aside className="space-y-7">
      {/* Sort */}
      <div>
        <GroupTitle>Sort</GroupTitle>
        <div className="space-y-1.5">
          {SORTS.map((s) => (
            <label key={s.value} className="flex cursor-pointer items-center gap-2 text-sm">
              <input
                type="radio"
                name="sort"
                checked={filters.sort === s.value}
                onChange={() => setParam("sort", s.value === "best" ? null : s.value)}
                className="accent-oxblood"
              />
              {s.label}
            </label>
          ))}
        </div>
      </div>

      <FacetGroup
        title="Season"
        options={[...SEASONS]}
        selected={filters.seasons}
        onToggle={(v) => toggleInList("season", v)}
      />
      <FacetGroup
        title="Location"
        options={[...LOCATIONS]}
        selected={filters.locations}
        onToggle={(v) => toggleInList("loc", v)}
      />
      <FacetGroup
        title="Tournament"
        options={[...TOURNAMENTS]}
        selected={filters.tournaments}
        onToggle={(v) => toggleInList("tourn", v)}
      />

      <div>
        <GroupTitle>✦ Players</GroupTitle>
        <PersonFacet />
      </div>
    </aside>
  );
}

function FacetGroup({
  title,
  options,
  selected,
  onToggle,
}: {
  title: string;
  options: string[];
  selected: string[];
  onToggle: (v: string) => void;
}) {
  return (
    <div>
      <GroupTitle>{title}</GroupTitle>
      <div className="space-y-1.5">
        {options.map((opt) => (
          <label key={opt} className="flex cursor-pointer items-center gap-2 text-sm">
            <input
              type="checkbox"
              checked={selected.includes(opt)}
              onChange={() => onToggle(opt)}
              className="accent-oxblood"
            />
            {opt}
          </label>
        ))}
      </div>
    </div>
  );
}
