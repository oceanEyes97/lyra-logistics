"use client";

import { useState, useEffect } from "react";
import { Carousel } from "flowbite-react";
import ServicesCard from "./ServicesCard";
import ButtonCTAInverse from "../CTA/ButtonCTAInverse";

const customTheme = {
  root: {
    base: "relative h-full w-full",
    leftControl: "hidden",
    rightControl: "hidden",
  },
  indicators: {
    base: "h-4 w-4 rounded-full lg:hidden",
    active: { off: "bg-blueGray hover:bg-skyBlue", on: "bg-orangeWeb" },
    wrapper: "absolute bottom-6 left-1/2 flex -translate-x-1/2 space-x-3",
  },
  item: {
    base: "absolute left-1/2 top-1/2 block w-full -translate-x-1/2 -translate-y-1/2",
    wrapper: {
      off: "w-full flex-shrink-0 transform cursor-default snap-center",
      on: "w-full flex-shrink-0 transform snap-center cursor-grab lg:cursor-default",
    },
  },
  scrollContainer: {
    base: "flex h-full snap-mandatory overflow-y-hidden overflow-x-scroll scroll-smooth lg:cursor-default",
    snap: "snap-x",
  },
};

export default function ServicesCarousel({ services }) {
  const [itemsPerSlide, setItemsPerSlide] = useState(2); // Default to 2 for mobile

  useEffect(() => {
    const updateItemsPerSlide = () => {
      const screenWidth = window.innerWidth;
      if (screenWidth < 1023) {
        setItemsPerSlide(2); // 2 slides per view for mobile
      } else {
        setItemsPerSlide(4);
      }
    };

    updateItemsPerSlide();
    window.addEventListener("resize", updateItemsPerSlide);

    return () => {
      window.removeEventListener("resize", updateItemsPerSlide);
    };
  }, []);

  const slides = [];
  for (let i = 0; i < services.length; i += itemsPerSlide) {
    slides.push(services.slice(i, i + itemsPerSlide));
  }

  return (
    <section>
      <section className="h-screen max-h-[38rem]">
        <Carousel theme={customTheme} slide={false}>
          {slides.map((slide, index) => (
            <section
              key={index}
              className="grid grid-cols-1 gap-6 lg:grid-cols-4"
            >
              {slide.map((service, i) => (
                <ServicesCard key={i} service={service} />
              ))}
            </section>
          ))}
        </Carousel>
      </section>
      <section className="mx-auto mt-4 flex justify-center lg:-mt-4">
        <ButtonCTAInverse
          CTA={`Learn More`}
          link={`/services`}
          style={`dark:bg-orangeWeb`}
        />
      </section>
    </section>
  );
}
