"use client";

import { people, avatarUrl } from "@/lib/mockData";
import { useFilters } from "@/lib/useFilters";

/**
 * ★ Hero feature: the AI-tagged "Browse by Player" face-chip strip.
 * Clicking a face sets ?person=<id> and filters the grid to that player.
 */
export default function PeopleStrip() {
  const { filters, setParam } = useFilters();

  return (
    <section className="border-b border-hairline bg-card/70">
      <div className="mx-auto max-w-7xl px-4 py-4 md:px-6">
        <p className="mb-3 text-[0.65rem] font-semibold tracking-[0.25em] text-accent-strong">
          ✦ AI-TAGGED · BROWSE BY PLAYER
        </p>
        <div className="flex gap-5 overflow-x-auto pb-1 no-scrollbar">
          {people.map((person) => {
            const active = filters.person === person.id;
            return (
              <button
                key={person.id}
                type="button"
                onClick={() => setParam("person", active ? null : person.id)}
                aria-pressed={active}
                className="group flex w-20 shrink-0 flex-col items-center gap-2 text-center"
              >
                <span
                  className={`relative inline-block rounded-full p-0.5 transition-transform group-hover:-translate-y-0.5 ${
                    active ? "ring-2 ring-gold ring-offset-2 ring-offset-cream" : "ring-1 ring-hairline"
                  }`}
                >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={avatarUrl(person)}
                    alt={person.name}
                    width={56}
                    height={56}
                    loading="lazy"
                    className="h-14 w-14 rounded-full object-cover"
                  />
                  <span className="absolute -bottom-1 -right-1 rounded-full bg-navy px-1.5 py-0.5 text-[0.6rem] font-semibold text-cream">
                    {person.photoCount}
                  </span>
                </span>
                <span
                  className={`line-clamp-1 text-xs leading-tight ${
                    active ? "font-semibold text-oxblood" : "text-charcoal"
                  }`}
                >
                  {person.name.split(" ")[0]}
                </span>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
