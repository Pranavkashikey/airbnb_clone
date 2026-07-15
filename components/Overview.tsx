"use client";

import Image from "next/image";
import { Tent, Fan, DoorOpen } from "lucide-react";
import { listing } from "@/data/listing";

export default function Overview() {
  return (
    <div className="mb-6">
      <p className="text-lg font-medium">{listing.type}</p>
      <p className="text-[var(--color-muted)] text-[15px] mt-1">{listing.meta}</p>

      <div className="border border-[var(--color-border)] rounded-2xl flex items-center gap-4 px-5 py-4 mt-5">
        <span className="text-2xl" aria-hidden="true">🌿</span>
        <div className="flex-1">
          <p className="text-sm font-semibold">Guest favourite</p>
          <p className="text-sm text-[var(--color-muted)]">
            One of the most loved homes on Airbnb, according to guests
          </p>
        </div>
        <div className="w-px h-10 bg-[var(--color-border)]" aria-hidden="true" />
        <div className="text-center">
          <p className="font-semibold leading-none">{listing.rating}</p>
          <p className="text-xs mt-1" aria-hidden="true">★★★★★</p>
        </div>
        <div className="w-px h-10 bg-[var(--color-border)]" aria-hidden="true" />
        <div className="text-center">
          <p className="font-semibold leading-none">{listing.reviewCount}</p>
          <p className="text-xs text-[var(--color-muted)] mt-1">Reviews</p>
        </div>
      </div>

      <div className="flex items-center gap-3 mt-6 pb-6 border-b border-[var(--color-border)]">
        <Image
          src={listing.host.avatar}
          alt={`${listing.host.name}, host`}
          width={48}
          height={48}
          className="rounded-full"
        />
        <div>
          <p className="font-semibold text-[15px]">Hosted by {listing.host.name}</p>
          <p className="text-sm text-[var(--color-muted)]">{listing.host.yearsHosting} years hosting</p>
        </div>
      </div>

      <div className="flex flex-col gap-6 py-6 border-b border-[var(--color-border)]">
        {listing.highlights.map((h) => {
          const Icon = h.icon === "outdoor" ? Tent : h.icon === "cool" ? Fan : DoorOpen;
          return (
            <div key={h.title} className="flex items-start gap-4">
              <Icon size={26} className="mt-0.5 flex-shrink-0" aria-hidden="true" />
              <div>
                <p className="font-medium text-[15px]">{h.title}</p>
                <p className="text-sm text-[var(--color-muted)]">{h.text}</p>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
