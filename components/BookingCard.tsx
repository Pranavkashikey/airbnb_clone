"use client";

import { useState } from "react";
import { Tag, Flag, ChevronDown } from "lucide-react";
import { listing } from "@/data/listing";
import DatePickerCalendar from "@/components/DatePickerCalendar";

export default function BookingCard() {
  const [guests, setGuests] = useState(2);
  const [showCalendar, setShowCalendar] = useState(false);

  const total = listing.price + listing.serviceFee;

  return (
    <aside className="flex flex-col gap-4">
      <div className="border border-[var(--color-border)] rounded-xl p-4 flex items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <Tag size={18} className="text-[#2E7D32]" aria-hidden="true" />
          <div>
            <p className="text-sm font-medium leading-tight">{listing.discountNote}</p>
            <button type="button" className="text-sm underline underline-offset-2">
              Terms apply
            </button>
          </div>
        </div>
        <button
          type="button"
          className="bg-gray-100 hover:bg-gray-200 transition-colors rounded-lg px-4 py-2 text-sm font-medium whitespace-nowrap"
        >
          Claim
        </button>
      </div>

      <div className="book-card border border-[var(--color-border)] rounded-2xl p-6 sticky top-24 h-fit">
        <div className="flex items-baseline gap-2 mb-4">
          <span className="text-xl font-semibold underline decoration-1 underline-offset-4">
            {listing.currency}{listing.price.toLocaleString("en-IN")}
          </span>
          <span className="text-[15px] text-[var(--color-text)]">for {listing.nights} nights</span>
        </div>

        <div className="border border-[var(--color-border)] rounded-xl overflow-hidden mb-0 relative">
          <div className="grid grid-cols-2">
            <button
              type="button"
              onClick={() => setShowCalendar((s) => !s)}
              className="text-left border-r border-b border-[var(--color-border)] p-2.5 hover:bg-gray-50 transition-colors"
            >
              <span className="block text-[10px] font-semibold uppercase tracking-wide">Check-in</span>
              <span className="text-sm">{listing.checkInLabel}</span>
            </button>
            <button
              type="button"
              onClick={() => setShowCalendar((s) => !s)}
              className="text-left border-b border-[var(--color-border)] p-2.5 hover:bg-gray-50 transition-colors"
            >
              <span className="block text-[10px] font-semibold uppercase tracking-wide">Checkout</span>
              <span className="text-sm">{listing.checkOutLabel}</span>
            </button>
          </div>
          <div className="p-2.5 relative">
            <label htmlFor="guests" className="block text-[10px] font-semibold uppercase tracking-wide">
              Guests
            </label>
            <div className="flex items-center justify-between">
              <select
                id="guests"
                value={guests}
                onChange={(e) => setGuests(Number(e.target.value))}
                className="w-full text-sm outline-none bg-transparent appearance-none"
              >
                {[1, 2, 3].map((n) => (
                  <option key={n} value={n}>
                    {n} guest{n > 1 ? "s" : ""}
                  </option>
                ))}
              </select>
              <ChevronDown size={16} className="pointer-events-none text-[var(--color-muted)]" aria-hidden="true" />
            </div>
          </div>

          {showCalendar && (
            <div className="absolute left-0 right-0 top-full mt-2 z-20 bg-white border border-[var(--color-border)] rounded-xl shadow-lg p-4 modal-anim">
              <DatePickerCalendar />
              <button
                type="button"
                className="text-sm underline underline-offset-2 mt-2"
                onClick={() => setShowCalendar(false)}
              >
                Clear dates
              </button>
            </div>
          )}
        </div>

        <p className="bg-gray-100 text-center text-sm rounded-lg py-2.5 mt-4">
          Free cancellation before <span className="font-semibold">{listing.cancellationDate}</span>
        </p>

        <button
          type="button"
          className="w-full mt-4 bg-gradient-to-r from-[#E61E4D] to-[#D70466] text-white rounded-full py-3.5 font-semibold hover:opacity-90 transition-opacity"
        >
          Reserve
        </button>

        <p className="text-center text-sm text-[var(--color-muted)] mt-3">You won&apos;t be charged yet</p>
      </div>

      <button
        type="button"
        className="flex items-center gap-2 text-sm text-[var(--color-muted)] underline underline-offset-2 self-start"
      >
        <Flag size={14} aria-hidden="true" />
        Report this listing
      </button>
    </aside>
  );
}
