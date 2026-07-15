"use client";

import Image from "next/image";
import { Grid3x3 } from "lucide-react";
import { photos } from "@/data/listing";

export default function HeroGallery({ onOpen }: { onOpen: (index: number) => void }) {
  const main = photos[0];
  const rest = photos.slice(1, 5);

  return (
    <div className="relative rounded-xl overflow-hidden mb-8">
      <div className="grid grid-cols-4 grid-rows-2 gap-2 h-[280px] md:h-[420px]">
        <button
          type="button"
          onClick={() => onOpen(0)}
          className="hero-tile col-span-2 row-span-2 relative focus-visible:outline focus-visible:outline-2"
          aria-label={`View photo: ${main.room}`}
        >
          <Image src={main.src} alt={main.alt} fill sizes="50vw" className="object-cover" priority />
        </button>
        {rest.map((p, i) => (
          <button
            type="button"
            key={p.id}
            onClick={() => onOpen(i + 1)}
            className={`hero-tile relative focus-visible:outline focus-visible:outline-2 ${
              i === 1 ? "rounded-tr-xl overflow-hidden" : ""
            } ${i === 3 ? "rounded-br-xl overflow-hidden" : ""}`}
            aria-label={`View photo: ${p.room}`}
          >
            <Image src={p.src} alt={p.alt} fill sizes="25vw" className="object-cover" />
          </button>
        ))}
      </div>

      <button
        type="button"
        onClick={() => onOpen(0)}
        className="absolute bottom-4 right-4 bg-white text-sm font-medium px-3.5 py-2 rounded-lg shadow-md flex items-center gap-2 hover:bg-gray-50 transition-colors border border-black/20"
      >
        <Grid3x3 size={16} aria-hidden="true" />
        Show all photos
      </button>
    </div>
  );
}
