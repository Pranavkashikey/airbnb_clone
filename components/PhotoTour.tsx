"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import { X } from "lucide-react";
import { photos } from "@/data/listing";

export default function PhotoTour({
  onClose,
  onOpenLightbox,
}: {
  onClose: () => void;
  onOpenLightbox: (index: number) => void;
}) {
  const closeRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    closeRef.current?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    document.addEventListener("keydown", onKey);
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = prevOverflow;
    };
  }, [onClose]);

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Photo tour"
      className="fixed inset-0 z-50 bg-white overlay-anim overflow-y-auto"
    >
      <div className="sticky top-0 bg-white z-10 border-b border-[var(--color-border)]">
        <div className="max-w-4xl mx-auto px-6 py-4">
          <button
            ref={closeRef}
            type="button"
            onClick={onClose}
            className="flex items-center justify-center w-10 h-10 rounded-full hover:bg-gray-100 transition-colors"
            aria-label="Close photo tour"
          >
            <X size={20} aria-hidden="true" />
          </button>
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-6 pb-16 modal-anim">
        <div className="flex flex-col gap-10 pt-4">
          {photos.map((p, i) => (
            <figure key={p.id}>
              <button
                type="button"
                onClick={() => onOpenLightbox(i)}
                className="relative w-full aspect-[4/3] rounded-xl overflow-hidden block focus-visible:outline focus-visible:outline-2"
                aria-label={`Open ${p.room} in full screen`}
              >
                <Image src={p.src} alt={p.alt} fill sizes="800px" className="object-cover hover:scale-[1.02] transition-transform duration-300" />
              </button>
              <figcaption className="mt-3">
                <p className="font-medium text-[15px]">{p.room}</p>
                <p className="text-sm text-[var(--color-muted)]">{p.caption}</p>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </div>
  );
}
