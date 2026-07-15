"use client";

import { useState } from "react";
import { Share, Heart } from "lucide-react";
import { listing } from "@/data/listing";

export default function ListingHeader() {
  const [saved, setSaved] = useState(false);
  const [pulsing, setPulsing] = useState(false);

  function toggleSave() {
    setSaved((s) => !s);
    setPulsing(true);
    setTimeout(() => setPulsing(false), 350);
  }

  return (
    <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-3 mb-4">
      <h1 className="text-2xl md:text-[26px] font-semibold leading-tight">{listing.title}</h1>
      <div className="flex items-center gap-4">
        <button
          type="button"
          className="flex items-center gap-1.5 text-sm font-medium underline underline-offset-2 hover:bg-gray-100 rounded-lg px-2 py-1.5 transition-colors"
        >
          <Share size={16} aria-hidden="true" />
          Share
        </button>
        <button
          type="button"
          onClick={toggleSave}
          aria-pressed={saved}
          className="flex items-center gap-1.5 text-sm font-medium underline underline-offset-2 hover:bg-gray-100 rounded-lg px-2 py-1.5 transition-colors"
        >
          <Heart
            size={16}
            aria-hidden="true"
            className={`${pulsing ? "heart-pulse" : ""}`}
            fill={saved ? "var(--color-rausch)" : "none"}
            color={saved ? "var(--color-rausch)" : "currentColor"}
          />
          Save
        </button>
      </div>
    </div>
  );
}
