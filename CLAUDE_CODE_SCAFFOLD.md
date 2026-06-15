# La Polo — Digital Gallery Library Frontend Prototype
## Claude Code Kickoff Package

This is everything you need to build the frontend prototype in Claude Code. Copy the **Kickoff Prompt** below into a fresh Claude Code session inside an empty folder, and let it work through the build in order.

The prototype is **frontend-only** with mock data — no backend, no real auth, no real payments. Goal: a clickable, brand-matched walkthrough of three screens (Gallery, Single Photo, AI Person Filter).

---

## How to run

```bash
mkdir lapolo-gallery && cd lapolo-gallery
claude
```

Then paste the Kickoff Prompt. When it finishes:

```bash
npm run dev
# open http://localhost:3000
```

---

## ════════════════════════════════════════════
## KICKOFF PROMPT (paste this into Claude Code)
## ════════════════════════════════════════════

> You are building a **frontend-only prototype** for **La Polo's Digital Gallery Library** — a Getty-Images-style photo licensing platform for polo/equestrian photography. No backend: all data is mock JSON. Build it to be clickable and demo-ready.
>
> **STEP 0 — Match the real La Polo brand before writing any UI.**
> Fetch `https://lapolo.in/` and inspect the live site's CSS. Extract the real brand tokens and write them into `app/globals.css` as CSS variables:
> - Primary/header background color, accent/link color, text colors
> - The display font and body font (check `font-family` declarations and any Google Fonts / Adobe Fonts links in the `<head>`)
> - Logo treatment (it's a wordmark — recreate "LA POLO" in the matched display face, don't hotlink their image)
> If you cannot reliably extract a value, fall back to this luxury-polo palette and TELL ME which values you defaulted: deep navy `#0D2B4E`, oxblood `#7B2D26`, cream `#F6F1E7`, gold `#C49A2A`, charcoal `#1A1A1A`. Display face: Playfair Display. Body face: Inter. Document every default in a `BRAND_NOTES.md` so I can correct them.
>
> **STEP 1 — Scaffold.**
> Next.js 14 (App Router) + TypeScript + Tailwind CSS. Install `lucide-react`. Use `npx create-next-app@latest . --typescript --tailwind --app --no-src-dir --eslint`. Configure the matched fonts via `next/font`.
>
> **STEP 2 — Mock data.** Create `lib/mockData.ts` exactly per the "Mock Data Shape" section I provide below. ~24 photos, 8 people, spread across the filter facets so every filter visibly does something.
>
> **STEP 3 — Build the three screens** per the "Screens & Components" spec below, in this order: (1) Gallery, (2) Single Photo, (3) wire up the AI Person Filter across both. Use Next.js routing: `/` = gallery, `/photo/[id]` = single photo. Person filtering is client-side state via URL search params (`?person=<id>`).
>
> **STEP 4 — Polish pass.** Responsive down to mobile, visible keyboard focus, `prefers-reduced-motion` respected. Watermark overlay on every gallery + preview image (diagonal repeating "LA POLO" text, low opacity). Hover micro-interactions on photo cards. Take a screenshot, critique it against the brand, fix what looks templated.
>
> Work screen by screen. After each screen runs cleanly, pause and show me before moving on.

## ════════════════════════════════════════════

---

## File tree (target)

```
lapolo-gallery/
├── app/
│   ├── globals.css            # brand tokens (extracted in Step 0)
│   ├── layout.tsx             # fonts, header, footer shell
│   ├── page.tsx               # GALLERY screen
│   └── photo/
│       └── [id]/
│           └── page.tsx       # SINGLE PHOTO screen
├── components/
│   ├── Header.tsx             # logo, search bar, account links
│   ├── TopFilters.tsx         # All | POLO | TIPA | Archival
│   ├── SidebarFilters.tsx     # sort, season, location, tournament
│   ├── PeopleStrip.tsx        # ★ "Browse by Player" face-chip strip
│   ├── PersonFacet.tsx        # ★ People filter inside sidebar
│   ├── PhotoCard.tsx          # watermarked thumb + hover meta
│   ├── PhotoGrid.tsx          # responsive masonry/grid
│   ├── Watermark.tsx          # diagonal repeating overlay
│   ├── LicenseSelector.tsx    # Creative/Editorial + Individual S/M/L
│   └── Footer.tsx
├── lib/
│   ├── mockData.ts            # photos + people + facets
│   └── types.ts
├── BRAND_NOTES.md             # what was extracted vs defaulted
└── ...next config files
```

★ = the AI face-tagging differentiator.

---

## Mock Data Shape

Paste this into the prompt (or hand it over when Claude Code reaches Step 2):

```typescript
// lib/types.ts
export type LicenseTier = "creative-editorial" | "individual";

export interface Person {
  id: string;
  name: string;            // e.g. "Padmanabh Singh"
  role?: string;           // e.g. "Player — Jaipur"
  avatarSeed: string;      // for placeholder face avatar
  photoCount: number;      // computed or hardcoded
}

export interface Photo {
  id: string;
  title: string;           // Player1_Player2_Cup-Name_©La_Polo format
  caption: string;
  category: "POLO" | "TIPA" | "Archival";
  season: "2026-27" | "2025-26";
  location: "Jaipur" | "Delhi" | "Mumbai";
  tournament: "Army Cdr Cup" | "BM Birla Cup" | string;
  date: string;            // ISO
  isBest: boolean;
  peopleIds: string[];     // ★ face-tagged people in this photo
  // pricing
  creativePrice: number;   // ₹ for creative/editorial base
  individual: { small: number; medium: number; large: number };
  // placeholder image
  imageSeed: string;       // use https://picsum.photos/seed/<seed>/800/600
  width: number;
  height: number;
}
```

**Generation rules for the mock set (~24 photos, 8 people):**
- Use `picsum.photos/seed/<imageSeed>/W/H` for placeholder images (vary W/H for masonry: mix 800x600, 600x800, 800x800).
- Each photo tagged with 1–3 `peopleIds`. Make 2–3 "star" players appear in 6+ photos each so the person filter clearly groups them.
- Spread `category`, `season`, `location`, `tournament` so each sidebar filter returns a different visible subset.
- Prices: creative ₹8,000–25,000; individual small ₹1,500 / medium ₹3,500 / large ₹6,500 (vary slightly per photo).
- `isBest: true` on ~6 photos for the "Best Photos" sort.

---

## Screens & Components spec

### Screen 1 — Gallery (`/`)

```
┌──────────────────────────────────────────────────────┐
│ HEADER: [LA POLO wordmark]   [ search… 🔍 ]  Sign in │
├──────────────────────────────────────────────────────┤
│ TOP FILTERS:   All  |  POLO  |  TIPA  |  Archival     │
├──────────────────────────────────────────────────────┤
│ ★ BROWSE BY PLAYER:  (○)(○)(○)(○)(○)  → face chips    │
├───────────┬──────────────────────────────────────────┤
│ SIDEBAR   │  PHOTO GRID (watermarked, masonry)        │
│ Sort:     │  ┌────┐ ┌────┐ ┌────┐                     │
│ • Best    │  │ ▦  │ │ ▦  │ │ ▦  │   hover → title +   │
│ • Newest  │  └────┘ └────┘ └────┘   location overlay  │
│ • Oldest  │  ┌────┐ ┌────┐ ┌────┐                     │
│ Season ☑  │  │ ▦  │ │ ▦  │ │ ▦  │                     │
│ Location☑ │  └────┘ └────┘ └────┘                     │
│ Tournmnt☑ │                                           │
│ ★ People  │                                           │
└───────────┴──────────────────────────────────────────┘
```

- **PeopleStrip** (`★`): horizontal scroll of circular face avatars with names beneath. Clicking one sets `?person=<id>` and filters the grid to that player's photos. Active chip gets a ring in the accent color. This is the hero feature — give it a labeled eyebrow ("AI-TAGGED · BROWSE BY PLAYER").
- **SidebarFilters**: checkboxes for Season (2026-27, 2025-26), Location (Jaipur/Delhi/Mumbai), Tournament (Army Cdr Cup, BM Birla Cup); radio for sort (Best/Newest/Oldest). Also a **PersonFacet** list — same filter as the strip, for redundancy.
- **PhotoCard**: watermarked thumb; on hover, dark gradient + title + location + a small "person" badge count if face-tagged. Click → `/photo/[id]`.
- All filtering is client-side over the mock array. Multiple active filters = AND.

### Screen 2 — Single Photo (`/photo/[id]`)

```
┌──────────────────────────────────────────────────────┐
│ HEADER                                                │
├───────────────────────────┬──────────────────────────┤
│  LARGE WATERMARKED IMAGE   │  Title (©La_Polo format) │
│                            │  Caption text…           │
│      ▦ ▦ ▦ ▦ ▦ ▦           │  Location · Tournament    │
│      LA POLO  LA POLO      │  ───────────────────     │
│      ▦ ▦ ▦ ▦ ▦ ▦           │  ★ People in this photo: │
│                            │   (○ Name) (○ Name)      │
│                            │   → click → gallery       │
│                            │     filtered to them      │
│                            │  ───────────────────     │
│                            │  SELECT LICENSE:          │
│                            │  ◉ Creative / Editorial   │
│                            │    ▸ Advertising          │
│                            │    ▸ Marketing            │
│                            │    ▸ Publishing           │
│                            │  ○ Individual             │
│                            │    ▸ Small ▸ Med ▸ Large  │
│                            │  ───────────────────     │
│                            │  PRICE: ₹ ____            │
│                            │  [ Add to Basket ][Buy Now]│
└───────────────────────────┴──────────────────────────┘
```

- **LicenseSelector**: switching tier/size updates the displayed price live from mock data. Creative/Editorial shows the three use-cases (Advertising, Marketing, Publishing); Individual shows S/M/L with respective prices.
- **People in this photo** (`★`): face chips of tagged people; clicking routes to `/?person=<id>` — closing the loop between the two screens.
- Buttons are non-functional (prototype) — `Add to Basket` shows a toast "Added (demo)", `Buy Now` shows a "Checkout coming in full build" toast.
- Note line under image: "Preview is watermarked. Buyers receive the original HD image."

### Screen 3 — AI Person Filter (cross-cutting, not a separate route)

Not a standalone page — it's the connective tissue:
- **PeopleStrip** on gallery → filter by player
- **PersonFacet** in sidebar → same filter, list form
- **People-in-photo chips** on single photo → jump back to filtered gallery
- When `?person=<id>` is active, show a dismissible banner at the top of the grid: *"Showing 7 photos featuring **Padmanabh Singh** · AI-tagged · ✕ clear"*
- Each face avatar: use a placeholder (e.g. `https://i.pravatar.cc/120?u=<avatarSeed>`) so it looks like real face-recognition output without needing real photos.

---

## Brand extraction checklist (Step 0)

When Claude Code fetches the site, have it confirm these and record in `BRAND_NOTES.md`:

- [ ] Header background color (hex)
- [ ] Accent / link / hover color (hex)
- [ ] Body text color + heading color (hex)
- [ ] Display typeface name (+ source: Google/Adobe/self-hosted)
- [ ] Body typeface name
- [ ] Whether the logo is uppercase "LA POLO" wordmark (recreate, don't hotlink)
- [ ] Any signature UI detail worth echoing (rule lines, serif numerals, gold accents)

---

## What's intentionally NOT in this prototype

- No real authentication (Sign in is a non-functional modal or link)
- No real payment / Razorpay integration
- No real S3 / image upload / watermarking pipeline (watermark is a CSS overlay)
- No real face recognition (person tags are pre-baked in mock data)
- No admin panel

These are all in the full build (see the proposal document). This prototype is to validate the **look, the browsing flow, and the AI-person-filter UX** before backend work begins.

---

## Suggested follow-up prompts for Claude Code (after the base build)

1. *"Add a basket drawer that slides in from the right and lists added items with a running total."*
2. *"Add a lightbox so clicking a gallery thumb can also open a quick-preview modal without leaving the page."*
3. *"Make the PeopleStrip show a '+N more players' overflow chip that opens a full people directory modal."*
4. *"Add skeleton loading states to the grid to simulate fetch latency."*
5. *"Generate a short Loom-style script I can use to demo this to the client."*
