"use client";

import { useState, useEffect, useRef } from "react";
import useEmblaCarousel from "embla-carousel-react";
import TestimonialCard from "./TestimonialCard";

export default function TestimonialCarouselClient({ testimonials }) {
  const [emblaRef, emblaApi] = useEmblaCarousel({ loop: true, align: "start" });
  const [currentIndex, setCurrentIndex] = useState(0);
  const autoSlideTimer = useRef(null);
  const [itemsPerSlide, setItemsPerSlide] = useState(4); // Default to 4 for desktop

  // ✅ Responsive Breakpoints
  useEffect(() => {
    const updateItemsPerSlide = () => {
      const screenWidth = window.innerWidth;
      setItemsPerSlide(screenWidth < 1024 ? 1 : 4); // Mobile = 1, Desktop = 4
    };

    updateItemsPerSlide();
    window.addEventListener("resize", updateItemsPerSlide);
    return () => window.removeEventListener("resize", updateItemsPerSlide);
  }, []);

  // ✅ Auto-slide (resets on manual interaction)
  const restartAutoSlide = () => {
    if (autoSlideTimer.current) clearInterval(autoSlideTimer.current);
    autoSlideTimer.current = setInterval(() => {
      emblaApi && emblaApi.scrollNext();
    }, 5000);
  };

  useEffect(() => {
    if (!emblaApi) return;
    restartAutoSlide();
    return () => clearInterval(autoSlideTimer.current);
  }, [emblaApi]);

  // ✅ Listen for slide changes & reset auto-slide timer
  useEffect(() => {
    if (!emblaApi) return;

    const onUserInteraction = () => restartAutoSlide();
    const onSelect = () => setCurrentIndex(emblaApi.selectedScrollSnap());

    emblaApi.on("select", onSelect);
    emblaApi.on("pointerDown", onUserInteraction);
    emblaApi.on("select", onUserInteraction);

    return () => {
      emblaApi.off("select", onSelect);
      emblaApi.off("pointerDown", onUserInteraction);
      emblaApi.off("select", onUserInteraction);
    };
  }, [emblaApi]);

  // ✅ Slice testimonials into groups based on `itemsPerSlide`
  const slides = [];
  for (let i = 0; i < testimonials.length; i += itemsPerSlide) {
    slides.push(testimonials.slice(i, i + itemsPerSlide));
  }

  return (
    <div className="relative mt-10 flex flex-col items-center">
      {/* Embla Carousel */}
      <div
        className="w-full max-w-[105rem] overflow-hidden py-8"
        ref={emblaRef}
      >
        <div className="flex space-x-6">
          {/* Ensures spacing between slides */}
          {slides.map((slide, index) => (
            <div
              key={index}
              className={`grid min-w-full gap-6 ${
                itemsPerSlide === 1 ? "grid-cols-1" : "grid-cols-4"
              }`}
            >
              {slide.map((testimonial, i) => (
                <TestimonialCard key={i} testimonial={testimonial} />
              ))}
            </div>
          ))}
        </div>
      </div>

      {/* Indicators (Clickable Dots) */}
      <div className="mt-6 flex space-x-2">
        {slides.map((_, index) => (
          <button
            key={index}
            aria-label="slide indicators"
            onClick={() => {
              emblaApi && emblaApi.scrollTo(index);
              restartAutoSlide(); // Reset timer when clicking a dot
            }}
            className={`h-3 w-3 rounded-full transition-all duration-300 lg:hidden ${
              currentIndex === index
                ? "w-5 bg-oxfordBlue"
                : "bg-blueGray hover:bg-skyBlue"
            }`}
          ></button>
        ))}
      </div>
    </div>
  );
}
