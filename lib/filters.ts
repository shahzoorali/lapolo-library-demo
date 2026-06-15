import { Photo } from "./types";

export type SortKey = "best" | "newest" | "oldest";

export interface FilterState {
  category: string | null; // top filter: POLO | TIPA | Archival | null(All)
  person: string | null; // ?person=<id>
  seasons: string[];
  locations: string[];
  tournaments: string[];
  sort: SortKey;
}

export function parseFilters(params: URLSearchParams): FilterState {
  const list = (key: string) =>
    (params.get(key)?.split(",").filter(Boolean) ?? []) as string[];
  const sort = (params.get("sort") as SortKey) || "best";
  return {
    category: params.get("cat"),
    person: params.get("person"),
    seasons: list("season"),
    locations: list("loc"),
    tournaments: list("tourn"),
    sort: ["best", "newest", "oldest"].includes(sort) ? sort : "best",
  };
}

export function applyFilters(photos: Photo[], f: FilterState): Photo[] {
  const out = photos.filter((p) => {
    if (f.category && p.category !== f.category) return false;
    if (f.person && !p.peopleIds.includes(f.person)) return false;
    if (f.seasons.length && !f.seasons.includes(p.season)) return false;
    if (f.locations.length && !f.locations.includes(p.location)) return false;
    if (f.tournaments.length && !f.tournaments.includes(p.tournament)) return false;
    return true;
  });

  out.sort((a, b) => {
    if (f.sort === "best") {
      if (a.isBest !== b.isBest) return a.isBest ? -1 : 1;
      return b.date.localeCompare(a.date);
    }
    if (f.sort === "newest") return b.date.localeCompare(a.date);
    return a.date.localeCompare(b.date); // oldest
  });

  return out;
}

export function activeFilterCount(f: FilterState): number {
  return (
    (f.category ? 1 : 0) +
    f.seasons.length +
    f.locations.length +
    f.tournaments.length
  );
}
