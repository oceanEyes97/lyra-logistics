"use client";

import { motion, AnimatePresence } from "motion/react";
import { useEffect, useState } from "react";
import { cn } from "@/lib/utils";
import { useMissionCarousel } from "../hooks/useMissionCarousel";

export function MissionVisionGoalClient({ sections }) {
  const { selected, setSelected, emblaRef, scrollToIndex } =
    useMissionCarousel(sections);

  // State to track spacing multiplier based on screen size
  const [spacing, setSpacing] = useState(300);

  useEffect(() => {
    // Function to update spacing based on screen size
    const updateSpacing = () => {
      if (window.innerWidth >= 1440) {
        setSpacing(500); // xl screens (1440px and above)
      } else if (window.innerWidth >= 1024) {
        setSpacing(400); // lg screens (1024px and above)
      } else {
        setSpacing(300); // Default for smaller screens
      }
    };

    // Initial check and event listener
    updateSpacing();
    window.addEventListener("resize", updateSpacing);

    // Cleanup function
    return () => window.removeEventListener("resize", updateSpacing);
  }, []);

  const getItemPosition = (currentTitle) => {
    // Define the circular order
    const order = ["Vision", "Mission", "Goal"];
    const selectedIndex = order.indexOf(selected);
    const currentIndex = order.indexOf(currentTitle);

    // Calculate relative position (-1 for left, 0 for center, 1 for right)
    let position = currentIndex - selectedIndex;

    // Adjust for circular wraparound
    if (position === 2) position = -1;
    if (position === -2) position = 1;

    return position;
  };

  return (
    <section className="transition-all duration-500">
      {/* Desktop & Tablet Layout */}
      <div className="hidden md:block">
        <div className="relative h-32">
          <div className="absolute left-0 right-0 flex items-center justify-center">
            {sections.map((section) => {
              const isSelected = selected === section.title;
              const position = getItemPosition(section.title);

              return (
                <motion.button
                  key={section.title}
                  onClick={() => setSelected(section.title)}
                  className={cn(
                    "absolute text-4xl font-bold",
                    isSelected
                      ? "text-oxford-blue hover:text-orange-web dark:text-orange-web dark:hover:text-blue-gray"
                      : "text-blue-gray hover:text-orange-web dark:text-blue-gray dark:hover:text-orange-web",
                  )}
                  animate={{
                    x: position * spacing, // Adjust this value to control spacing
                    scale: isSelected ? 1.5 : 0.7,
                    opacity: isSelected ? 1 : 0.7,
                  }}
                  transition={{
                    duration: 0.5,
                    ease: "easeInOut",
                  }}
                >
                  {section.title}
                </motion.button>
              );
            })}
          </div>
        </div>

        <div className="mt-4 text-center">
          <AnimatePresence mode="wait">
            <motion.p
              key={selected}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.5, ease: "easeOut" }}
              className="mx-auto max-w-md text-h4 text-oxford-blue dark:text-white"
            >
              {sections.find((s) => s.title === selected)?.text}
            </motion.p>
          </AnimatePresence>
        </div>
      </div>

      {/* Mobile Slider */}
      <div className="font-lato md:hidden">
        <div className="overflow-hidden" ref={emblaRef}>
          <div className="flex">
            {sections.map((section) => (
              <div
                key={section.title}
                className="relative flex min-w-full flex-col items-center px-4"
              >
                <h2 className="mb-4 text-h3 font-bold text-oxford-blue dark:text-orange-web">
                  {section.title}
                </h2>
                <p className="text-center text-lg text-oxford-blue dark:text-white">
                  {section.text}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Indicators */}
        <div className="mt-6 flex justify-center gap-2">
          {sections.map((section, index) => (
            <button
              key={index}
              onClick={() => scrollToIndex(index)}
              className={cn(
                "h-3 w-3 rounded-full transition-all duration-300",
                selected === section.title ? "w-5 bg-orange-web" : "bg-blue-gray",
              )}
              aria-label={`Go to slide ${index + 1}`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
