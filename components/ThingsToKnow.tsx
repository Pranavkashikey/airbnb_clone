"use client";

import { CalendarX, Search, ShieldCheck } from "lucide-react";
import { listing } from "@/data/listing";

export default function ThingsToKnow() {
  return (
    <section className="border-b border-[var(--color-border)] py-8">
      <h2 className="text-xl font-semibold mb-5">Things to know</h2>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        <div>
          <CalendarX size={22} aria-hidden="true" className="mb-3" />
          <p className="font-semibold mb-2">Cancellation policy</p>
          <p className="text-sm text-[var(--color-text)] mb-2">{listing.thingsToKnow.cancellation}</p>
          <button type="button" className="text-sm underline underline-offset-2">
            Learn more
          </button>
        </div>
        <div>
          <Search size={22} aria-hidden="true" className="mb-3" />
          <p className="font-semibold mb-2">House rules</p>
          <ul className="text-sm text-[var(--color-text)] mb-2 flex flex-col gap-1">
            {listing.thingsToKnow.houseRules.map((r) => (
              <li key={r}>{r}</li>
            ))}
          </ul>
          <button type="button" className="text-sm underline underline-offset-2">
            Learn more
          </button>
        </div>
        <div>
          <ShieldCheck size={22} aria-hidden="true" className="mb-3" />
          <p className="font-semibold mb-2">Safety &amp; property</p>
          <ul className="text-sm text-[var(--color-text)] mb-2 flex flex-col gap-1">
            {listing.thingsToKnow.safety.map((s) => (
              <li key={s}>{s}</li>
            ))}
          </ul>
          <button type="button" className="text-sm underline underline-offset-2">
            Learn more
          </button>
        </div>
      </div>
    </section>
  );
}
