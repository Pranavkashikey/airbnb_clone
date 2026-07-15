"use client";

import { useState } from "react";
import { Star, Sparkles, CheckCircle2, Search, MessageSquare, Map, Tag, X } from "lucide-react";
import { listing, reviews, featuredReviews } from "@/data/listing";

const rowIcons = {
  cleanliness: Sparkles,
  accuracy: CheckCircle2,
  checkin: Search,
  communication: MessageSquare,
  location: Map,
  value: Tag,
};

function ReviewCard({ r }: { r: (typeof reviews)[number] }) {
  return (
    <div>
      <div className="flex items-center gap-3 mb-2">
        <div
          className="w-10 h-10 rounded-full bg-gray-300 flex items-center justify-center text-sm font-medium text-gray-700"
          aria-hidden="true"
        >
          {r.name[0]}
        </div>
        <div>
          <p className="font-medium text-sm leading-none">{r.name}</p>
          <p className="text-xs text-[var(--color-muted)] mt-1">{r.meta}</p>
        </div>
      </div>
      <p className="text-xs text-[var(--color-muted)] mb-1" aria-hidden="true">
        {"★".repeat(r.rating)} · {r.date}
      </p>
      <p className="text-[15px] text-[var(--color-text)] leading-snug">{r.text}</p>
    </div>
  );
}

export default function Reviews() {
  const [open, setOpen] = useState(false);
  const b = listing.ratingBreakdown;
  const histogram = b.overallHistogram;
  const maxCount = Math.max(...histogram);

  return (
    <section className="border-b border-[var(--color-border)] py-8">
      <h2 className="text-xl font-semibold mb-1 flex items-center gap-2">
        <Star size={18} fill="currentColor" aria-hidden="true" />
        {listing.rating} · {listing.reviewCount} reviews
      </h2>

      <div className="text-center my-8">
        <p className="text-[15px] mb-2">
          This home is a guest favourite based on ratings, reviews and reliability
        </p>
        <button type="button" className="text-sm underline underline-offset-2">
          How reviews work
        </button>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-7 gap-4 mb-8">
        <div>
          <p className="text-sm font-medium mb-2">Overall rating</p>
          <div className="flex flex-col gap-1">
            {[5, 4, 3, 2, 1].map((star, idx) => (
              <div key={star} className="flex items-center gap-2 text-xs text-[var(--color-muted)]">
                <span className="w-2">{star}</span>
                <div className="flex-1 h-1 bg-gray-200 rounded-full overflow-hidden">
                  <div
                    className="h-full bg-black"
                    style={{ width: `${(histogram[5 - star] / maxCount) * 100}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
        {(Object.keys(rowIcons) as (keyof typeof rowIcons)[]).map((key) => {
          const Icon = rowIcons[key];
          const label =
            key === "checkin" ? "Check-in" : key.charAt(0).toUpperCase() + key.slice(1);
          return (
            <div key={key}>
              <p className="text-sm font-medium mb-1">{label}</p>
              <p className="text-lg font-medium mb-1">{b[key].toFixed(1)}</p>
              <Icon size={18} aria-hidden="true" />
            </div>
          );
        })}
      </div>

      <div className="flex gap-3 overflow-x-auto pb-4 mb-6 -mx-1 px-1">
        {listing.reviewTags.map((t) => (
          <span
            key={t.label}
            className="flex items-center gap-2 border border-[var(--color-border)] rounded-full px-4 py-2 text-sm whitespace-nowrap"
          >
            {t.label} <span className="text-[var(--color-muted)]">{t.count}</span>
          </span>
        ))}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-6">
        {featuredReviews.map((r) => (
          <ReviewCard key={r.id} r={r} />
        ))}
        {reviews.map((r) => (
          <ReviewCard key={r.id} r={r} />
        ))}
      </div>

      <button
        type="button"
        onClick={() => setOpen(true)}
        className="border border-[var(--color-text)] rounded-lg px-5 py-3 text-[15px] font-medium hover:bg-gray-100 transition-colors"
      >
        Show all {listing.reviewCount} reviews
      </button>

      {open && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`All ${listing.reviewCount} reviews`}
          className="fixed inset-0 z-50 bg-black/50 overlay-anim flex items-center justify-center p-4"
          onClick={() => setOpen(false)}
        >
          <div
            className="bg-white rounded-xl max-w-2xl w-full max-h-[80vh] overflow-y-auto modal-anim book-card"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between px-6 py-4 border-b border-[var(--color-border)] sticky top-0 bg-white">
              <h3 className="font-semibold">{listing.reviewCount} reviews</h3>
              <button
                type="button"
                onClick={() => setOpen(false)}
                className="w-9 h-9 rounded-full hover:bg-gray-100 flex items-center justify-center"
                aria-label="Close reviews dialog"
              >
                <X size={18} aria-hidden="true" />
              </button>
            </div>
            <div className="p-6 grid grid-cols-1 md:grid-cols-2 gap-8">
              {featuredReviews.map((r) => (
                <ReviewCard key={r.id} r={r} />
              ))}
              {reviews.map((r) => (
                <ReviewCard key={r.id} r={r} />
              ))}
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
