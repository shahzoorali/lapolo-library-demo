/**
 * Diagonal repeating "LA POLO" overlay. Purely decorative — sits above the
 * image and below interactive content. Pointer-events disabled so clicks pass
 * through to the card/link beneath.
 */
export default function Watermark({ density = "normal" }: { density?: "normal" | "dense" }) {
  const text = "LA POLO · ";
  const row = text.repeat(density === "dense" ? 8 : 5);
  const rows = density === "dense" ? 9 : 6;

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 overflow-hidden select-none"
    >
      <div className="absolute inset-[-25%] flex flex-col justify-around rotate-[-30deg]">
        {Array.from({ length: rows }).map((_, i) => (
          <span
            key={i}
            className="whitespace-nowrap text-white/15 font-display tracking-[0.3em] text-sm md:text-base"
          >
            {row}
          </span>
        ))}
      </div>
    </div>
  );
}
