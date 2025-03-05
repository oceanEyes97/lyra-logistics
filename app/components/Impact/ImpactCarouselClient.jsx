"use client";

import { useState, useEffect, useRef } from "react";
import useEmblaCarousel from "embla-carousel-react";
import ImpactCard from "./ImpactCard";

export default function ImpactCarouselClient({ impactData }) {
  const [emblaRef, emblaApi] = useEmblaCarousel({ loop: true });
  const [currentIndex, setCurrentIndex] = useState(0);
  const autoSlideTimer = useRef(null); // ✅ Timer reference for auto-slide

  // Function to restart the auto-slide timer
  const restartAutoSlide = () => {
    if (autoSlideTimer.current) {
      clearInterval(autoSlideTimer.current);
    }
    autoSlideTimer.current = setInterval(() => {
      emblaApi && emblaApi.scrollNext();
    }, 4000);
  };

  // Auto-slide effect (resets on user interaction)
  useEffect(() => {
    if (!emblaApi) return;

    restartAutoSlide(); // Start auto-slide initially

    return () => {
      if (autoSlideTimer.current) clearInterval(autoSlideTimer.current);
    };
  }, [emblaApi]);

  // Listen for slide changes
  useEffect(() => {
    if (!emblaApi) return;

    const onSelect = () => {
      setCurrentIndex(emblaApi.selectedScrollSnap());
    };

    emblaApi.on("select", onSelect);
    onSelect();
  }, [emblaApi]);

  // ✅ Detect user interactions (dragging/sliding manually)
  useEffect(() => {
    if (!emblaApi) return;

    const onUserInteraction = () => {
      restartAutoSlide(); // Reset timer on user interaction
    };

    emblaApi.on("pointerDown", onUserInteraction); // Detect user touch/mouse down
    emblaApi.on("select", onUserInteraction); // Detect slide change

    return () => {
      emblaApi.off("pointerDown", onUserInteraction);
      emblaApi.off("select", onUserInteraction);
    };
  }, [emblaApi]);

  return (
    <div className="relative flex flex-col items-center">
      {/* Embla Carousel */}
      <div className="w-full max-w-md overflow-hidden" ref={emblaRef}>
        <div className="flex">
          {impactData.map((item, index) => (
            <div key={index} className="min-w-full flex-shrink-0">
              <ImpactCard value={item.value} description={item.description} />
            </div>
          ))}
        </div>
      </div>

      {/* Indicators (Dots) - Clickable */}
      <div className="mt-6 flex space-x-2">
        {impactData.map((_, index) => (
          <button
            key={index}
            aria-label="slide-indicator"
            onClick={() => {
              emblaApi && emblaApi.scrollTo(index);
              restartAutoSlide(); // ✅ Reset timer when user clicks dot
            }}
            className={`h-3 w-3 rounded-full transition-all duration-300 ${
              currentIndex === index
                ? "w-5 bg-orangeWeb"
                : "bg-blueGray hover:bg-skyBlue"
            }`}
          ></button>
        ))}
      </div>
    </div>
  );
}
