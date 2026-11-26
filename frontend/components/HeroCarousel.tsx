"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { slides } from "@/lib/data";

const AUTOPLAY_MS = 6000;

export default function HeroCarousel() {
  const trackRef = useRef<HTMLDivElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);

  function goTo(index: number) {
    const track = trackRef.current;
    if (!track) return;
    track.scrollTo({ left: index * track.clientWidth, behavior: "smooth" });
  }

  // Keep the dots in sync with swipes and button clicks.
  function handleScroll() {
    const track = trackRef.current;
    if (!track) return;
    setActiveIndex(Math.round(track.scrollLeft / track.clientWidth));
  }

  useEffect(() => {
    const reduceMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    if (reduceMotion) return;
    const timer = setInterval(
      () => goTo((activeIndex + 1) % slides.length),
      AUTOPLAY_MS,
    );
    return () => clearInterval(timer);
  }, [activeIndex]);

  return (
    <section
      aria-roledescription="carousel"
      aria-label="Promotions"
      className="relative min-w-0 flex-1"
    >
      {/* Native scroll-snap gives smooth, touch-friendly swiping with no extra library. */}
      <div
        ref={trackRef}
        onScroll={handleScroll}
        className="no-scrollbar flex snap-x snap-mandatory overflow-x-auto rounded-xl"
      >
        {slides.map((slide, index) => (
          <article
            key={slide.title}
            aria-roledescription="slide"
            aria-label={`${index + 1} of ${slides.length}`}
            className="relative min-h-[190px] w-full shrink-0 snap-center bg-primary md:min-h-[320px]"
          >
            <Image
              src={slide.image}
              alt=""
              fill
              priority={index === 0}
              sizes="(min-width: 1024px) 60vw, 100vw"
              className="object-cover object-right"
            />
          </article>
        ))}
      </div>

      <div className="absolute bottom-3 left-1/2 flex -translate-x-1/2 gap-2">
        {slides.map((slide, index) => (
          <button
            key={slide.title}
            onClick={() => goTo(index)}
            aria-label={`Go to slide ${index + 1}`}
            aria-current={index === activeIndex}
            className={`h-2 rounded-full bg-accent transition-all ${index === activeIndex ? "w-6" : "w-2 opacity-40"}`}
          />
        ))}
      </div>
    </section>
  );
}
