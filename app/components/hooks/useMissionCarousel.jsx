"use client";

import { useState, useEffect, useCallback } from "react";
import useEmblaCarousel from "embla-carousel-react";

export function useMissionCarousel(sections) {
  const [selected, setSelected] = useState(sections[1].title); // Start with Mission
  const [emblaRef, emblaApi] = useEmblaCarousel({
    loop: true,
    align: "center",
    containScroll: "trimSnaps",
    startIndex: 1, // Start with Mission
  });

  const scrollToIndex = useCallback(
    (index) => {
      if (emblaApi) emblaApi.scrollTo(index);
    },
    [emblaApi],
  );

  // Sync desktop selection with mobile carousel
  useEffect(() => {
    if (!emblaApi) return;
    const index = sections.findIndex((section) => section.title === selected);
    if (index !== -1) {
      emblaApi.scrollTo(index);
    }
  }, [selected, sections, emblaApi]);

  // Sync mobile carousel with desktop selection
  useEffect(() => {
    if (!emblaApi) return;

    const onSelect = () => {
      const index = emblaApi.selectedScrollSnap();
      setSelected(sections[index].title);
    };

    emblaApi.on("select", onSelect);
    return () => emblaApi.off("select", onSelect);
  }, [emblaApi, sections]);

  return {
    selected,
    setSelected,
    emblaRef,
    scrollToIndex,
  };
}
