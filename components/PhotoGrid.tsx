"use client";

import { Photo } from "@/lib/types";
import PhotoCard from "./PhotoCard";

export default function PhotoGrid({ photos }: { photos: Photo[] }) {
  if (photos.length === 0) {
    return (
      <div className="rounded-lg border border-dashed border-hairline bg-card/50 py-20 text-center">
        <p className="font-display text-lg text-navy">No photos match these filters</p>
        <p className="mt-1 text-sm text-muted">Try clearing a filter to widen the results.</p>
      </div>
    );
  }

  // CSS columns give a simple, dependency-free masonry layout.
  return (
    <div className="columns-1 gap-4 sm:columns-2 lg:columns-3 [&>a]:mb-4">
      {photos.map((photo) => (
        <PhotoCard key={photo.id} photo={photo} />
      ))}
    </div>
  );
}
