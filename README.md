# Airbnb-Clone App — Take-Home Submission

A three-view clone (Listing Page → Photo Tour → Lightbox) built with
Next.js 15 (App Router), TypeScript, and Tailwind CSS.

**⚠️ Important note on fidelity:** the reference URL
(`https://airbnb-clone-umber-two.vercel.app`) blocks automated
fetch/scrape access via `robots.txt`, so this implementation could not be
built by directly inspecting the live reference's DOM/CSS/images. It was
built from established Airbnb listing-page UI conventions instead
(layout proportions, spacing rhythm, color tokens, overlay/motion
behavior). If you have direct browser access to the reference, re-running
the `ui-fidelity-reviewer` sub-agent (see `.claude/agents/`) with
side-by-side screenshots is the fastest way to close any remaining visual
gaps.

## What's implemented

- **Listing Page** — sticky header/search pill, title row with
  Share/Save (heart pulse), 5-tile hero photo grid, overview row with
  host avatar and Superhost badge, amenities grid + "show all" dialog,
  reviews grid, and a sticky booking card with date/guest inputs and a
  price breakdown.
- **Photo Tour** — full-page scrollable gallery of all 8 photos with
  room name + caption, opened from "Show all photos" or any hero tile.
- **Lightbox** — single-photo full-screen viewer with prev/next buttons,
  `←`/`→` keyboard navigation (wraps at the ends), `Escape` to close,
  focus moved to the close button on open, and an `aria-live` "n / total"
  counter for screen readers.
- **Accessibility** — every icon-only control has an `aria-label`, all
  three overlays use `role="dialog" aria-modal="true"`, visible
  focus-ring styling is preserved everywhere, and `prefers-reduced-motion`
  is respected globally.
- **Motion** — hero tiles scale gently on hover, modals fade + rise in,
  the lightbox crossfades between photos, and the save heart pulses on
  toggle (see `app/globals.css` and `.claude/skills/motion-matching`).

## Project structure

```
airbnb-clone/
├── app/
│   ├── layout.tsx        # root layout + metadata
│   ├── page.tsx           # composes the listing page + overlay state
│   └── globals.css        # design tokens + motion keyframes
├── components/
│   ├── Header.tsx
│   ├── ListingHeader.tsx
│   ├── HeroGallery.tsx
│   ├── PhotoTour.tsx
│   ├── Lightbox.tsx
│   ├── Overview.tsx
│   ├── Amenities.tsx
│   ├── Reviews.tsx
│   └── BookingCard.tsx
├── data/
│   └── listing.ts         # single source of truth for all content
├── public/images/         # generated placeholder room photos (SVG)
├── .claude/
│   ├── agents/             # sub-agent configs used during development
│   │   ├── ui-fidelity-reviewer.md
│   │   └── a11y-auditor.md
│   └── skills/              # skill configs used during development
│       ├── motion-matching/SKILL.md
│       └── listing-content-model/SKILL.md
├── architecture-diagram.svg / .png   # production-scale system diagram
├── PROMPTS.md              # sequence of AI prompts used to build this
└── README.md
```

## Run locally

Requires Node.js 18.18+ (Node 20/22 recommended) and npm.

```bash
# 1. Install dependencies
npm install

# 2. Run the dev server
npm run dev
# open http://localhost:3000

# — or —

# 2b. Build + run production server
npm run build
npm run start
# open http://localhost:3000
```

No environment variables, database, or backend are required — all
listing content is static, defined in `data/listing.ts`, so the app runs
entirely client-side after the initial page load.

## Deploying

The app is a standard Next.js project and deploys as-is to Vercel:

```bash
npm i -g vercel
vercel
```

(Or connect the folder to a new Vercel project via the dashboard.)

## Architecture diagram

`architecture-diagram.svg` (and the rendered `architecture-diagram.png`)
show a production-scale design for a vacation-rental marketplace: CDN +
edge caching in front of an API gateway, independently-scaled backend
services (listings/booking/payments/search/reviews) communicating over an
event bus, sharded Postgres with Redis caching and an eventually-consistent
OpenSearch index, S3-backed media storage with an image pipeline, and a
Kubernetes + CI/CD + multi-region deployment layer with observability.

## Notes for reviewers

- `PROMPTS.md` documents the exact sequence of prompts/instructions used
  during AI-assisted development, as requested in the task brief.
- `.claude/agents` and `.claude/skills` contain the sub-agent and skill
  configs used to keep fidelity, accessibility, and content-modeling
  consistent across the build — included per the submission requirements.
- Desktop-only, per the task's scope note; no mobile breakpoints were
  built out.
