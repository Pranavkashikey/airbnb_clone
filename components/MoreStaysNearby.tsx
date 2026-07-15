"use client";

import { useState } from "react";
import Image from "next/image";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { nearbyStays } from "@/data/listing";

export default function MoreStaysNearby() {
  const [page, setPage] = useState(1);

  return (
    <section className="py-8">
      <div className="flex items-center justify-between mb-5">
        <h2 className="text-xl font-semibold">More stays nearby</h2>
        <div className="flex items-center gap-3">
          <span className="text-sm text-[var(--color-muted)]">{page} / 2</span>
          <button
            type="button"
            onClick={() => setPage((p) => Math.max(1, p - 1))}
            aria-label="Previous stays"
            className="w-8 h-8 rounded-full border border-[var(--color-border)] flex items-center justify-center hover:bg-gray-100 transition-colors disabled:opacity-40"
            disabled={page === 1}
          >
            <ChevronLeft size={16} aria-hidden="true" />
          </button>
          <button
            type="button"
            onClick={() => setPage((p) => Math.min(2, p + 1))}
            aria-label="Next stays"
            className="w-8 h-8 rounded-full bg-black text-white flex items-center justify-center hover:bg-gray-800 transition-colors disabled:opacity-40"
            disabled={page === 2}
          >
            <ChevronRight size={16} aria-hidden="true" />
          </button>
        </div>
      </div>
      <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
        {nearbyStays.map((s) => (
          <div key={s.id} className="hero-tile relative aspect-square rounded-xl overflow-hidden">
            <Image src={s.src} alt="Nearby stay" fill sizes="220px" className="object-cover" />
          </div>
        ))}
      </div>
    </section>
  );
}
