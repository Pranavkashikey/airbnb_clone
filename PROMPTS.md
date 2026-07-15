# AI-Assisted Development — Prompt Sequence

This project was built with Claude in an agentic coding workflow. Below is
the sequence of prompts/instructions used, in order, along with the intent
behind each.

1. **Scaffold**
   "Scaffold a Next.js (App Router, TypeScript, Tailwind) project for an
   Airbnb listing-page clone. No src directory, `@/*` import alias."

2. **Data model first**
   "Create `data/listing.ts` with typed exports for the listing, its 8
   photos, amenities, and reviews, so every UI section reads from one
   source of truth instead of hardcoded copy." → produced the
   `listing-content-model` skill as a standing rule for future edits.

3. **Placeholder imagery**
   "Since we can't pull the reference site's actual photos (no scraping
   real estate imagery / respecting robots.txt), generate labeled SVG
   placeholders per room (living room, kitchen, bedroom, bathroom, pool,
   exterior, jacuzzi) so the gallery has 8 distinct, captioned images."

4. **Global tokens & motion primitives**
   "Set up `app/globals.css` with Airbnb-like tokens (Rausch red #FF385C,
   12px card radius, muted gray text) and keyframes for: hero hover zoom,
   overlay fade, modal rise, lightbox crossfade, heart pulse. Respect
   `prefers-reduced-motion`." → produced the `motion-matching` skill.

5. **Header + Listing header**
   "Build the sticky top nav (logo, search pill, host CTA, menu) and the
   listing title row with working Share and Save (heart fill + pulse)
   actions."

6. **Hero gallery → Photo Tour**
   "Build the 5-tile hero photo grid (1 large + 4 small, rounded corners on
   the outer corners only) with a 'Show all photos' button. Clicking any
   tile or the button opens the full-page Photo Tour overlay, not the
   lightbox directly — that's the 3-view flow described in the task."

7. **Photo Tour → Lightbox**
   "Build the Photo Tour as a scrollable full-bleed list of all 8 photos
   with room name + caption per photo. Clicking a photo opens the Lightbox
   at that exact index."

8. **Lightbox keyboard/focus behavior**
   "Build the Lightbox as a single-photo viewer with prev/next buttons,
   ArrowLeft/ArrowRight keyboard navigation (wrapping), Escape to close,
   focus moved to the close button on open, and an aria-live '1 / 8'
   counter for screen readers."

9. **Overview, Amenities, Reviews, Booking card**
   "Add the overview row (type/meta/rating/host avatar), an amenities grid
   with a 'Show all amenities' dialog, a 2-column reviews section, and a
   sticky booking card (dates, guests, Reserve CTA, price breakdown)."

10. **Accessibility pass**
    "Add aria-labels to every icon-only button, role='dialog'
    aria-modal='true' on all three overlay types, and confirm focus-visible
    styling is never suppressed." → produced the `a11y-auditor` sub-agent
    to re-check this before submission.

11. **Fidelity review**
    Ran the `ui-fidelity-reviewer` sub-agent against the built components to
    check spacing rhythm, border radius, accent color usage, and that hover/
    modal motion durations stayed in the 200–350ms range described in the
    `motion-matching` skill.

12. **Build verification**
    "Run `npm run build` and fix any TypeScript/ESLint errors; start the
    production server locally and confirm the listing page, Photo Tour, and
    Lightbox all render and respond to keyboard input."

13. **Architecture diagram + packaging**
    "Produce a production-scale architecture diagram (frontend, backend,
    storage, search, deployment/CDN scaling) as a standalone image, write a
    README with run instructions, and zip the whole project excluding
    node_modules/.next."

## Fidelity pass from user screenshots

After the initial build, the user supplied 8 screenshots of the actual
reference page's sections (promo banner, pricing/calendar, host card,
map, reviews with rating breakdown, "Things to know," "Where you'll
sleep," "More stays nearby"). The following prompt drove a fast fidelity
pass:

"[8 reference screenshots] this the mentioned url screenshot make like
this" → "do it fast"

Changes made from the screenshots:
- Replaced generic listing copy with the real title, host name
  ("Mirashya Homes"), rating (4.95), review count (19), price (₹28,499
  for 5 nights), and dates (10/18/2026–10/23/2026).
- Added the "Get 10% off your next stay" promo banner with a Claim
  button above the booking card.
- Rebuilt the booking card to match exactly: underlined price, two-field
  check-in/checkout row, guest count dropdown, an inline two-month date
  picker, the "Free cancellation before 17 October" pill, and gradient
  Reserve button.
- Added the "Guest favourite" laurel card (rating / review count) under
  the listing type line, and the three highlight rows (Outdoor
  entertainment, Designed for staying cool, Self check-in).
- Added new sections that didn't exist yet: Where you'll sleep, rating
  breakdown (cleanliness/accuracy/check-in/communication/location/value)
  with a histogram and review-tag pills, Where you'll be (map
  placeholder with search/zoom controls and a home pin), Meet your host
  (host card + co-hosts grid + host details + Message host), Things to
  know (cancellation/house rules/safety columns), and More stays nearby
  (paginated thumbnail row).
- Updated amenities to match the visible set (Kitchen, Wifi, Dedicated
  workspace, Free parking, Pool, Hot tub) and reviews to use the real
  names/quotes shown in the screenshots.

## Note on the reference site (initial build)

The reference URL (`airbnb-clone-umber-two.vercel.app`) blocks automated
fetch/scrape access (`robots.txt` disallow), so this clone was built from
well-established Airbnb listing-page UI conventions (layout proportions,
spacing rhythm, motion timing, accent color, overlay behavior) rather than
pixel-sampled from the live reference. If direct visual access is available
in your environment, the recommended next step is to screenshot the
reference at each of the three views and run the `ui-fidelity-reviewer`
sub-agent again with those screenshots attached for a tighter pixel diff.
