import Link from "next/link";

/**
 * "LA POLO" wordmark recreated in the matched display face (not hotlinked from
 * the live site). Gold hairline rule beneath echoes the luxury masthead feel.
 */
export default function Logo() {
  return (
    <Link href="/" className="group inline-flex flex-col leading-none" aria-label="La Polo — home">
      <span className="font-display text-2xl md:text-[1.7rem] font-bold tracking-[0.35em] text-white">
        LA&nbsp;POLO
      </span>
      <span className="mt-1 h-px w-full bg-gold/70 transition-all group-hover:bg-gold" />
      <span className="mt-1 text-[0.55rem] tracking-[0.45em] text-cream/70">
        DIGITAL GALLERY LIBRARY
      </span>
    </Link>
  );
}
