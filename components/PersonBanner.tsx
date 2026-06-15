"use client";

import { X } from "lucide-react";
import { getPersonById, avatarUrl } from "@/lib/mockData";
import { useFilters } from "@/lib/useFilters";

export default function PersonBanner({ count }: { count: number }) {
  const { filters, setParam } = useFilters();
  if (!filters.person) return null;

  const person = getPersonById(filters.person);
  if (!person) return null;

  return (
    <div className="mb-5 flex items-center gap-3 rounded-lg border border-gold/40 bg-gold/10 px-4 py-3">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={avatarUrl(person, 48)}
        alt=""
        width={32}
        height={32}
        className="h-8 w-8 rounded-full object-cover ring-2 ring-gold"
      />
      <p className="text-sm text-charcoal">
        Showing <strong>{count}</strong> photo{count === 1 ? "" : "s"} featuring{" "}
        <strong>{person.name}</strong>
        <span className="ml-2 rounded-full bg-navy px-2 py-0.5 text-[0.6rem] font-semibold tracking-wide text-cream">
          AI-TAGGED
        </span>
      </p>
      <button
        type="button"
        onClick={() => setParam("person", null)}
        className="ml-auto flex items-center gap-1 rounded-full px-2 py-1 text-sm text-muted hover:text-oxblood"
      >
        <X size={14} /> clear
      </button>
    </div>
  );
}
