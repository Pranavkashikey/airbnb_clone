"use client";

import { useState } from "react";
import Header from "@/components/Header";
import ListingHeader from "@/components/ListingHeader";
import HeroGallery from "@/components/HeroGallery";
import Overview from "@/components/Overview";
import Amenities from "@/components/Amenities";
import WhereYoullSleep from "@/components/WhereYoullSleep";
import Reviews from "@/components/Reviews";
import WhereYoullBe from "@/components/WhereYoullBe";
import MeetYourHost from "@/components/MeetYourHost";
import ThingsToKnow from "@/components/ThingsToKnow";
import MoreStaysNearby from "@/components/MoreStaysNearby";
import BookingCard from "@/components/BookingCard";
import PhotoTour from "@/components/PhotoTour";
import Lightbox from "@/components/Lightbox";

export default function Home() {
  const [tourOpen, setTourOpen] = useState(false);
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  return (
    <>
      <Header />
      <main className="max-w-[1120px] mx-auto px-6 md:px-10 pt-6 pb-24">
        <ListingHeader />
        <HeroGallery onOpen={() => setTourOpen(true)} />

        <div className="grid grid-cols-1 md:grid-cols-3 gap-x-16">
          <div className="md:col-span-2">
            <Overview />
            <WhereYoullSleep />
            <Amenities />
          </div>
          <div className="md:col-span-1 mt-6 md:mt-0">
            <BookingCard />
          </div>
        </div>

        <Reviews />
        <WhereYoullBe />
        <MeetYourHost />
        <ThingsToKnow />
        <MoreStaysNearby />
      </main>

      {tourOpen && (
        <PhotoTour
          onClose={() => setTourOpen(false)}
          onOpenLightbox={(i) => {
            setLightboxIndex(i);
          }}
        />
      )}

      {lightboxIndex !== null && (
        <Lightbox
          index={lightboxIndex}
          onClose={() => setLightboxIndex(null)}
          onIndexChange={(i) => setLightboxIndex(i)}
        />
      )}
    </>
  );
}
