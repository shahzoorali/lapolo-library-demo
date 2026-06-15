"use client";

import Link from "next/link";
import { MapPin, Users } from "lucide-react";
import { Photo } from "@/lib/types";
import { imageUrl } from "@/lib/mockData";
import Watermark from "./Watermark";

export default function PhotoCard({ photo }: { photo: Photo }) {
  const aspect = `${photo.width} / ${photo.height}`;

  return (
    <Link
      href={`/photo/${photo.id}`}
      className="group relative block break-inside-avoid overflow-hidden rounded-lg bg-card shadow-sm ring-1 ring-hairline transition-shadow hover:shadow-xl"
    >
      <div className="relative w-full" style={{ aspectRatio: aspect }}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={imageUrl(photo)}
          alt={photo.caption}
          loading="lazy"
          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.04]"
        />
        <Watermark />

        {photo.isBest && (
          <span className="absolute left-2 top-2 rounded-full bg-gold/90 px-2 py-0.5 text-[0.6rem] font-bold tracking-wide text-charcoal">
            BEST
          </span>
        )}
        {photo.peopleIds.length > 0 && (
          <span className="absolute right-2 top-2 flex items-center gap-1 rounded-full bg-navy/80 px-2 py-0.5 text-[0.65rem] font-medium text-cream backdrop-blur-sm">
            <Users size={11} />
            {photo.peopleIds.length}
          </span>
        )}

        {/* Hover meta overlay */}
        <div className="pointer-events-none absolute inset-x-0 bottom-0 translate-y-2 bg-gradient-to-t from-black/85 via-black/40 to-transparent p-3 opacity-0 transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100">
          <p className="line-clamp-1 font-display text-sm font-semibold text-white">
            {photo.title.replace(/_/g, " ").replace("©La Polo", "© La Polo")}
          </p>
          <p className="mt-0.5 flex items-center gap-1 text-xs text-cream/80">
            <MapPin size={11} />
            {photo.location} · {photo.tournament}
          </p>
        </div>
      </div>
    </Link>
  );
}
