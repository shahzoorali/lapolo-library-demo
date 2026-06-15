"use client";

import { people, avatarUrl } from "@/lib/mockData";
import { useFilters } from "@/lib/useFilters";

/**
 * ★ List-form of the person filter, living inside the sidebar — redundant with
 * the PeopleStrip but useful as a persistent facet while scrolling.
 */
export default function PersonFacet() {
  const { filters, setParam } = useFilters();

  return (
    <ul className="space-y-1">
      {people.map((person) => {
        const active = filters.person === person.id;
        return (
          <li key={person.id}>
            <button
              type="button"
              onClick={() => setParam("person", active ? null : person.id)}
              aria-pressed={active}
              className={`flex w-full items-center gap-2 rounded-md px-2 py-1.5 text-left text-sm transition-colors ${
                active ? "bg-navy/5 font-semibold text-oxblood" : "hover:bg-navy/5"
              }`}
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={avatarUrl(person, 48)}
                alt=""
                width={24}
                height={24}
                loading="lazy"
                className={`h-6 w-6 rounded-full object-cover ${
                  active ? "ring-2 ring-gold" : ""
                }`}
              />
              <span className="flex-1 truncate">{person.name}</span>
              <span className="text-xs text-muted">{person.photoCount}</span>
            </button>
          </li>
        );
      })}
    </ul>
  );
}
