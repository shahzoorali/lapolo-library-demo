# Brand Notes — La Polo Digital Gallery Library (prototype)

## Step 0 extraction outcome

I attempted to extract live brand tokens from `https://lapolo.in/`, but the
fetch returned only stripped page text/navigation markup — **no stylesheet,
no inline `<style>`, no `font-family` declarations, and no Google/Adobe Fonts
`<link>` tags were recoverable.** As a result, every visual token below is the
**documented luxury-polo fallback**, not a value confirmed from the live site.

Please correct any of these against the real brand guide.

## Brand extraction checklist

| Item | Status | Value used |
|------|--------|------------|
| Header background color | ⚠️ defaulted | Deep navy `#0D2B4E` |
| Accent / link / hover color | ⚠️ defaulted | Gold `#C49A2A` (primary accent), Oxblood `#7B2D26` (active/CTA) |
| Body text color | ⚠️ defaulted | Charcoal `#1A1A1A` |
| Heading color | ⚠️ defaulted | Navy `#0D2B4E` |
| Page background | ⚠️ defaulted | Cream `#F6F1E7` |
| Display typeface | ⚠️ defaulted | **Playfair Display** (Google Fonts, via `next/font`) |
| Body typeface | ⚠️ defaulted | **Inter** (Google Fonts, via `next/font`) |
| Logo wordmark | ✅ confirmed (text only) | Live site shows an uppercase **"LA POLO"** text wordmark. Recreated in Playfair Display with letter-spacing + a gold hairline rule — **not hotlinked**. |
| Signature UI detail | ⚠️ inferred | Gold hairline rules, serif display headings, oxblood for active/CTA states. |

## Full palette (in `app/globals.css` as CSS variables)

```
--navy:     #0D2B4E   /* header, footer, headings */
--oxblood:  #7B2D26   /* active filters, primary CTA, price */
--cream:    #F6F1E7   /* page background */
--gold:     #C49A2A   /* accent, focus ring, eyebrow labels */
--charcoal: #1A1A1A   /* body text */
```

## How to correct the brand

1. Replace the five hex values in the `:root` block of `app/globals.css`.
2. Swap the font imports in `app/layout.tsx` (`next/font/google`) if the real
   faces differ.
3. The Tailwind color/font aliases in `tailwind.config.ts` read straight from
   the CSS variables, so updating `globals.css` propagates everywhere.

## Other deliberate placeholders

- **Photos:** `picsum.photos/seed/<seed>` — random stock, not real polo imagery.
- **Face avatars:** `i.pravatar.cc/?u=<seed>` — stand-ins for AI face-recognition output.
- **Watermark:** CSS overlay only (no real watermarking pipeline).
