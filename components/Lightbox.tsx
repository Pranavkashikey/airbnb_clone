"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { X, ChevronLeft, ChevronRight } from "lucide-react";
import { photos } from "@/data/listing";

export default function Lightbox({
  index,
  onClose,
  onIndexChange,
}: {
  index: number;
  onClose: () => void;
  onIndexChange: (i: number) => void;
}) {
  const closeRef = useRef<HTMLButtonElement>(null);
  const [renderIndex, setRenderIndex] = useState(index);

  const goPrev = () => {
    const next = (index - 1 + photos.length) % photos.length;
    onIndexChange(next);
  };
  const goNext = () => {
    const next = (index + 1) % photos.length;
    onIndexChange(next);
  };

  useEffect(() => {
    setRenderIndex(index);
  }, [index]);

  useEffect(() => {
    closeRef.current?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowLeft") goPrev();
      if (e.key === "ArrowRight") goNext();
    };
    document.addEventListener("keydown", onKey);
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = prevOverflow;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [index, onClose]);

  const photo = photos[renderIndex];

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={`Photo ${renderIndex + 1} of ${photos.length}: ${photo.room}`}
      className="fixed inset-0 z-[60] bg-black/95 overlay-anim flex flex-col"
    >
      <div className="flex items-center justify-between px-6 py-4">
        <button
          ref={closeRef}
          type="button"
          onClick={onClose}
          className="flex items-center justify-center w-10 h-10 rounded-full text-white hover:bg-white/10 transition-colors"
          aria-label="Close full screen photo"
        >
          <X size={22} aria-hidden="true" />
        </button>
        <p className="text-white text-sm" aria-live="polite">
          {renderIndex + 1} / {photos.length}
        </p>
      </div>

      <div className="relative flex-1 flex items-center justify-center px-4 pb-6">
        <button
          type="button"
          onClick={goPrev}
          className="absolute left-2 md:left-6 z-10 flex items-center justify-center w-10 h-10 rounded-full bg-white text-black hover:scale-105 transition-transform shadow-md"
          aria-label="Previous photo"
        >
          <ChevronLeft size={20} aria-hidden="true" />
        </button>

        <div key={photo.id} className="lightbox-img relative w-full max-w-4xl aspect-[4/3]">
          <Image src={photo.src} alt={photo.alt} fill sizes="900px" className="object-contain" />
        </div>

        <button
          type="button"
          onClick={goNext}
          className="absolute right-2 md:right-6 z-10 flex items-center justify-center w-10 h-10 rounded-full bg-white text-black hover:scale-105 transition-transform shadow-md"
          aria-label="Next photo"
        >
          <ChevronRight size={20} aria-hidden="true" />
        </button>
      </div>

      <p className="text-center text-white/80 text-sm pb-6">{photo.room} — {photo.caption}</p>
    </div>
  );
}
