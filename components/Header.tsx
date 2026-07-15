"use client";

import { Search, Menu, CircleUserRound } from "lucide-react";

export default function Header() {
  return (
    <header className="sticky top-0 z-30 bg-white border-b border-[var(--color-border)]">
      <div className="max-w-[1760px] mx-auto flex items-center justify-between px-6 md:px-10 py-4">
        <a href="#" aria-label="Airbnb clone home" className="flex items-center gap-2 text-[var(--color-rausch)] font-bold text-2xl">
          <svg width="28" height="28" viewBox="0 0 32 32" fill="currentColor" aria-hidden="true">
            <path d="M16 1c-1.1 0-2 .9-2 2 0 3 4 8.7 4 8.7s4-5.7 4-8.7c0-1.1-.9-2-2-2s-2 .9-2 2c0-1.1-.9-2-2-2zM16 14.3S6 24.7 6 29.3c0 2.6 2.1 4.7 4.7 4.7 2.8 0 5.5-3 5.3-6.1.7 3.1 3.4 6.1 6.2 6.1 2.6 0 4.7-2.1 4.7-4.7C27 24.7 16 14.3 16 14.3z"/>
          </svg>
          airclone
        </a>

        <button
          type="button"
          className="hidden md:flex items-center gap-3 border border-[var(--color-border)] rounded-full py-2 pl-4 pr-2 shadow-sm hover:shadow-md transition-shadow"
        >
          <span className="text-sm font-medium border-r border-[var(--color-border)] pr-3">Anywhere</span>
          <span className="text-sm font-medium border-r border-[var(--color-border)] pr-3">Any week</span>
          <span className="text-sm text-[var(--color-muted)]">Add guests</span>
          <span className="bg-[var(--color-rausch)] text-white rounded-full p-2 ml-1">
            <Search size={14} aria-hidden="true" />
          </span>
        </button>

        <div className="flex items-center gap-3">
          <button type="button" className="hidden md:block text-sm font-medium px-4 py-3 rounded-full hover:bg-gray-100">
            Airclone your home
          </button>
          <button
            type="button"
            className="flex items-center gap-2 border border-[var(--color-border)] rounded-full pl-3 pr-1 py-1 hover:shadow-md transition-shadow"
            aria-label="Open menu"
          >
            <Menu size={16} aria-hidden="true" />
            <CircleUserRound size={28} aria-hidden="true" className="text-[var(--color-muted)]" />
          </button>
        </div>
      </div>
    </header>
  );
}
