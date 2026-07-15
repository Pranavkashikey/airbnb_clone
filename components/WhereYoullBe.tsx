"use client";

import { Search, Plus, Minus, Home } from "lucide-react";
import { listing } from "@/data/listing";

export default function WhereYoullBe() {
  return (
    <section className="border-b border-[var(--color-border)] py-8">
      <h2 className="text-xl font-semibold mb-2">Where you&apos;ll be</h2>
      <p className="text-[15px] mb-5">{listing.location}</p>
      <div className="relative rounded-xl overflow-hidden h-[380px] bg-[#E8EDE4]">
        <svg viewBox="0 0 800 400" className="absolute inset-0 w-full h-full" preserveAspectRatio="none" aria-hidden="true">
          <polygon points="0,0 380,0 0,400" fill="#BEE0F0" />
          <rect width="800" height="400" fill="none" stroke="#D8DED2" strokeWidth="1" />
          {Array.from({ length: 9 }, (_, i) => (
            <line key={`v${i}`} x1={i * 89} y1="0" x2={i * 89} y2="400" stroke="#D8DED2" />
          ))}
          {Array.from({ length: 5 }, (_, i) => (
            <line key={`h${i}`} x1="0" y1={i * 89} x2="800" y2={i * 89} stroke="#D8DED2" />
          ))}
          <circle cx="230" cy="180" r="60" fill="#C7DFC1" />
          <circle cx="560" cy="260" r="80" fill="#C7DFC1" />
        </svg>
        <button
          type="button"
          aria-label="Search this area"
          className="absolute top-4 left-4 bg-white w-10 h-10 rounded-full shadow-md flex items-center justify-center hover:bg-gray-50"
        >
          <Search size={16} aria-hidden="true" />
        </button>
        <div className="absolute top-4 right-4 flex flex-col gap-2">
          <button
            type="button"
            aria-label="Zoom in"
            className="bg-white w-10 h-10 rounded-lg shadow-md flex items-center justify-center hover:bg-gray-50"
          >
            <Plus size={16} aria-hidden="true" />
          </button>
          <button
            type="button"
            aria-label="Zoom out"
            className="bg-white w-10 h-10 rounded-lg shadow-md flex items-center justify-center hover:bg-gray-50"
          >
            <Minus size={16} aria-hidden="true" />
          </button>
        </div>
        <span className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 bg-black text-white w-9 h-9 rounded-full flex items-center justify-center shadow-lg border-2 border-white">
          <Home size={16} aria-hidden="true" />
        </span>
      </div>
      <p className="text-sm text-[var(--color-muted)] mt-3">
        Exact location will be provided after booking.
      </p>
    </section>
  );
}
