import Link from "next/link";
import { getPersonById, avatarUrl } from "@/lib/mockData";

/**
 * ★ Face chips for everyone tagged in this photo. Each links back to the
 * gallery filtered to that person — closing the loop between the two screens.
 */
export default function PeopleInPhoto({ peopleIds }: { peopleIds: string[] }) {
  const people = peopleIds.map(getPersonById).filter(Boolean);
  if (people.length === 0) return null;

  return (
    <div>
      <p className="mb-2 text-[0.65rem] font-semibold tracking-[0.25em] text-accent-strong">
        ✦ PEOPLE IN THIS PHOTO
      </p>
      <div className="flex flex-wrap gap-2">
        {people.map((person) => (
          <Link
            key={person!.id}
            href={`/?person=${person!.id}`}
            className="group flex items-center gap-2 rounded-full bg-card py-1 pl-1 pr-3 ring-1 ring-hairline transition-colors hover:ring-gold"
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={avatarUrl(person!, 48)}
              alt=""
              width={28}
              height={28}
              className="h-7 w-7 rounded-full object-cover"
            />
            <span className="text-sm text-charcoal group-hover:text-oxblood">
              {person!.name}
            </span>
          </Link>
        ))}
      </div>
    </div>
  );
}
