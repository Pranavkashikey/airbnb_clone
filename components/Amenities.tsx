"use client";

import { useState } from "react";
import {
  Wifi,
  Waves,
  Snowflake,
  Utensils,
  Car,
  Tv,
  Briefcase,
  Flame,
  X,
} from "lucide-react";
import { amenities } from "@/data/listing";

const iconMap: Record<string, React.ComponentType<{ size?: number; "aria-hidden"?: boolean }>> = {
  wifi: Wifi,
  waves: Waves,
  snowflake: Snowflake,
  utensils: Utensils,
  car: Car,
  tv: Tv,
  briefcase: Briefcase,
  flame: Flame,
};

export default function Amenities() {
  const [open, setOpen] = useState(false);

  return (
    <section className="border-b border-[var(--color-border)] py-8">
      <h2 className="text-xl font-semibold mb-5">What this place offers</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-y-4">
        {amenities.map((a) => {
          const Icon = iconMap[a.icon];
          return (
            <div key={a.label} className="flex items-center gap-4 text-[15px]">
              {Icon && <Icon size={22} aria-hidden={true} />}
              {a.label}
            </div>
          );
        })}
      </div>
      <button
        type="button"
        onClick={() => setOpen(true)}
        className="mt-6 border border-[var(--color-text)] rounded-lg px-5 py-3 text-[15px] font-medium hover:bg-gray-100 transition-colors"
      >
        Show all {amenities.length} amenities
      </button>

      {open && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="All amenities"
          className="fixed inset-0 z-50 bg-black/50 overlay-anim flex items-center justify-center p-4"
          onClick={() => setOpen(false)}
        >
          <div
            className="bg-white rounded-xl max-w-lg w-full max-h-[80vh] overflow-y-auto modal-anim book-card"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between px-6 py-4 border-b border-[var(--color-border)] sticky top-0 bg-white">
              <h3 className="font-semibold">What this place offers</h3>
              <button
                type="button"
                onClick={() => setOpen(false)}
                className="w-9 h-9 rounded-full hover:bg-gray-100 flex items-center justify-center"
                aria-label="Close amenities dialog"
              >
                <X size={18} aria-hidden="true" />
              </button>
            </div>
            <div className="p-6 flex flex-col gap-4">
              {amenities.map((a) => {
                const Icon = iconMap[a.icon];
                return (
                  <div key={a.label} className="flex items-center gap-4 text-[15px]">
                    {Icon && <Icon size={22} aria-hidden={true} />}
                    {a.label}
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
