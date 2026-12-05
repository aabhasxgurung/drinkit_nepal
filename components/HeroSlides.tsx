"use client";

import { useEffect, useState } from "react";
import Image from "next/image";

interface HeroSlidesProps {
  images: string[];
  intervalMs?: number;
}

/* Auto-sliding background for the home hero. Slides move right-to-left
   and wrap around; dots at the bottom right show and pick the slide. */
export default function HeroSlides({
  images,
  intervalMs = 5000,
}: HeroSlidesProps) {
  const [active, setActive] = useState(0);

  useEffect(() => {
    if (images.length < 2) return;
    const id = setInterval(
      () => setActive((i) => (i + 1) % images.length),
      intervalMs,
    );
    return () => clearInterval(id);
  }, [images.length, intervalMs, active]);

  return (
    <>
      <div className="absolute inset-0 overflow-hidden">
        <div
          className="flex h-full transition-transform duration-[1200ms] ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none"
          style={{ transform: `translateX(-${active * 100}%)` }}
        >
          {images.map((src, i) => (
            <div key={src} className="relative h-full w-full shrink-0">
              <Image
                src={src}
                fill
                alt="Premium spirits background"
                className="object-cover"
                sizes="100vw"
                priority={i === 0}
              />
            </div>
          ))}
        </div>
      </div>

      {images.length > 1 && (
        <div className="absolute bottom-8 right-8 sm:right-14 md:right-20 lg:right-28 z-20 flex gap-2">
          {images.map((src, i) => (
            <button
              key={src}
              type="button"
              aria-label={`Show slide ${i + 1}`}
              aria-current={i === active}
              onClick={() => setActive(i)}
              className={`h-[3px] rounded-full transition-all duration-500 ${
                i === active ? "w-8 bg-[#F5F0E8]" : "w-4 bg-[#F5F0E8]/40"
              }`}
            />
          ))}
        </div>
      )}
    </>
  );
}
