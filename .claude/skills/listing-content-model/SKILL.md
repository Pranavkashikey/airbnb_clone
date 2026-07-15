---
name: listing-content-model
description: Use when adding or editing listing content (photos, amenities, reviews, pricing) so every section reads from data/listing.ts instead of being hardcoded in components.
---

# Listing Content Model

All listing content lives in `data/listing.ts` as typed exports:
`listing`, `photos`, `amenities`, `reviews`.

Rules:
- Components must import from this file, never inline copy that duplicates
  it. This keeps the Listing Page, Photo Tour, and Lightbox in sync — they
  all render the same `photos` array, just at different index/zoom levels.
- `photos[]` order defines both the hero grid order (first 5 tiles) and the
  Photo Tour scroll order, so reordering photos only requires editing this
  one array.
- Each `Photo` needs `room` (short label) and `caption` (amenity-style
  detail line) — both are shown in the Photo Tour and Lightbox footer.
- Prices are integers in the listing's local currency minor-unit-free form
  (e.g. `4521` means ₹4,521), formatted with `toLocaleString("en-IN")` at
  render time — don't pre-format strings in the data file.
- If you add a new section (e.g. "Things to know"), add its data here first
  with a clear TypeScript interface, then build the component against it.
