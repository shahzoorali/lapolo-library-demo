import Link from "next/link";
import { notFound } from "next/navigation";
import { ChevronLeft, Calendar, MapPin, Trophy } from "lucide-react";
import { getPhotoById, imageUrl, photos } from "@/lib/mockData";
import Watermark from "@/components/Watermark";
import LicenseSelector from "@/components/LicenseSelector";
import PeopleInPhoto from "@/components/PeopleInPhoto";

export function generateStaticParams() {
  return photos.map((p) => ({ id: p.id }));
}

export default function PhotoPage({ params }: { params: { id: string } }) {
  const photo = getPhotoById(params.id);
  if (!photo) notFound();

  const niceTitle = photo.title.replace(/_/g, " ").replace("©La Polo", "© La Polo");
  const niceDate = new Date(photo.date).toLocaleDateString("en-IN", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });

  return (
    <div className="mx-auto max-w-7xl px-4 py-6 md:px-6">
      <Link
        href="/"
        className="mb-4 inline-flex items-center gap-1 text-sm text-muted hover:text-oxblood"
      >
        <ChevronLeft size={16} /> Back to gallery
      </Link>

      <div className="grid grid-cols-1 gap-8 lg:grid-cols-[1.4fr_1fr]">
        {/* Image */}
        <div>
          <div
            className="relative overflow-hidden rounded-xl ring-1 ring-hairline"
            style={{ aspectRatio: `${photo.width} / ${photo.height}` }}
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={imageUrl(photo)}
              alt={photo.caption}
              className="h-full w-full object-cover"
            />
            <Watermark density="dense" />
          </div>
          <p className="mt-2 text-xs italic text-muted">
            Preview is watermarked. Buyers receive the original HD image.
          </p>
        </div>

        {/* Details */}
        <div className="space-y-6">
          <div>
            <h1 className="font-display text-2xl font-bold leading-tight text-navy">
              {niceTitle}
            </h1>
            <p className="mt-2 text-sm leading-relaxed text-charcoal/80">{photo.caption}</p>
            <div className="mt-3 flex flex-wrap gap-x-4 gap-y-1 text-sm text-muted">
              <span className="flex items-center gap-1">
                <MapPin size={14} /> {photo.location}
              </span>
              <span className="flex items-center gap-1">
                <Trophy size={14} /> {photo.tournament}
              </span>
              <span className="flex items-center gap-1">
                <Calendar size={14} /> {niceDate}
              </span>
            </div>
          </div>

          <div className="border-t border-hairline pt-5">
            <PeopleInPhoto peopleIds={photo.peopleIds} />
          </div>

          <div className="border-t border-hairline pt-5">
            <LicenseSelector photo={photo} />
          </div>
        </div>
      </div>
    </div>
  );
}
