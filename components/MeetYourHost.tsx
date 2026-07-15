"use client";

import Image from "next/image";
import { ShieldCheck, GraduationCap, User } from "lucide-react";
import { listing } from "@/data/listing";

export default function MeetYourHost() {
  return (
    <section className="border-b border-[var(--color-border)] py-8">
      <h2 className="text-xl font-semibold mb-5">Meet your host</h2>
      <div className="grid grid-cols-1 md:grid-cols-[280px_1fr] gap-10">
        <div className="border border-[var(--color-border)] rounded-2xl p-6 flex items-center gap-5 h-fit">
          <div className="relative">
            <Image
              src={listing.host.avatar}
              alt={listing.host.name}
              width={80}
              height={80}
              className="rounded-full"
            />
            <span className="absolute -bottom-1 -right-1 bg-[var(--color-rausch)] rounded-full p-1 border-2 border-white">
              <ShieldCheck size={12} className="text-white" aria-hidden="true" />
            </span>
          </div>
          <div>
            <p className="font-semibold text-lg leading-tight">{listing.host.name}</p>
            <p className="text-sm text-[var(--color-muted)] mb-3">Host</p>
            <div className="grid grid-cols-1 gap-1 text-sm">
              <p>
                <span className="font-semibold">{listing.host.totalReviews.toLocaleString("en-IN")}</span>{" "}
                <span className="text-[var(--color-muted)]">Reviews</span>
              </p>
              <p>
                <span className="font-semibold">{listing.host.hostRating}★</span>{" "}
                <span className="text-[var(--color-muted)]">Rating</span>
              </p>
              <p>
                <span className="font-semibold">{listing.host.yearsHosting}</span>{" "}
                <span className="text-[var(--color-muted)]">Years hosting</span>
              </p>
            </div>
          </div>
        </div>

        <div>
          <div className="flex flex-col gap-3 mb-6">
            {listing.host.bio.map((line, i) => (
              <p key={i} className="flex items-center gap-3 text-[15px]">
                {i === 0 ? (
                  <User size={20} aria-hidden="true" />
                ) : (
                  <GraduationCap size={20} aria-hidden="true" />
                )}
                {line}
              </p>
            ))}
          </div>

          <h3 className="font-semibold mb-3">Co-Hosts</h3>
          <div className="grid grid-cols-2 md:grid-cols-3 gap-4 mb-6">
            {listing.coHosts.map((c) => (
              <div key={c.name} className="flex items-center gap-2 text-sm">
                <span
                  className="w-8 h-8 rounded-full bg-gray-300 flex items-center justify-center text-xs font-medium text-gray-700 flex-shrink-0"
                  aria-hidden="true"
                >
                  {c.name[0]}
                </span>
                {c.name}
              </div>
            ))}
          </div>

          <h3 className="font-semibold mb-2">Host details</h3>
          <p className="text-[15px]">Response rate: {listing.host.responseRate}%</p>
          <p className="text-[15px] mb-4">Responds {listing.host.responseTime}</p>
          <button
            type="button"
            className="border border-[var(--color-text)] rounded-lg px-5 py-3 text-[15px] font-medium hover:bg-gray-100 transition-colors"
          >
            Message host
          </button>
        </div>
      </div>
    </section>
  );
}
