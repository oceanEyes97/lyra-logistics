"use client";

import { useState, useEffect, useCallback } from "react";
import useEmblaCarousel from "embla-carousel-react";

export function usePrinciplesCarousel(initialPrinciples) {
  const [selected, setSelected] = useState(initialPrinciples[0]);
  const [emblaRef, emblaApi] = useEmblaCarousel({
    loop: true,
    align: "center",
    containScroll: "trimSnaps",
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
    const index = initialPrinciples.findIndex(
      (principle) => principle.title === selected.title,
    );
    if (index !== -1) {
      emblaApi.scrollTo(index);
    }
  }, [selected, initialPrinciples, emblaApi]);

  // Sync mobile carousel with desktop selection
  useEffect(() => {
    if (!emblaApi) return;

    const onSelect = () => {
      const index = emblaApi.selectedScrollSnap();
      setSelected(initialPrinciples[index]);
    };

    emblaApi.on("select", onSelect);
    return () => emblaApi.off("select", onSelect);
  }, [emblaApi, initialPrinciples]);

  return {
    selected,
    setSelected,
    emblaRef,
    scrollToIndex,
  };
}
