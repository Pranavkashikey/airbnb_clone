"use client";

import Image from "next/image";
import { listing } from "@/data/listing";

export default function WhereYoullSleep() {
  return (
    <section className="border-b border-[var(--color-border)] py-8">
      <h2 className="text-xl font-semibold mb-5">Where you&apos;ll sleep</h2>
      <div className="grid grid-cols-2 gap-4 max-w-lg">
        {listing.sleepingAreas.map((s) => (
          <figure key={s.room}>
            <div className="relative aspect-[4/3] rounded-xl overflow-hidden hero-tile">
              <Image src={s.src} alt={s.room} fill sizes="260px" className="object-cover" />
            </div>
            <figcaption className="mt-2">
              <p className="font-medium text-[15px]">{s.room}</p>
              <p className="text-sm text-[var(--color-muted)]">{s.detail}</p>
            </figcaption>
          </figure>
        ))}
      </div>
    </section>
  );
}
