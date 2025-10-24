"use client";

import Image from "next/image";
import { cn } from "@/lib/utils";
import { FaCheck } from "react-icons/fa";
import { usePrinciplesCarousel } from "../hooks/usePrinciplesCarousel";
import { motion, AnimatePresence } from "motion/react";
import AnimatedHeading from "../Animations/AnimatedHeading";

export function PrinciplesClient({ principles, h2 }) {
  const { selected, setSelected, emblaRef, scrollToIndex } =
    usePrinciplesCarousel(principles);

  return (
    <section className="font-lato transition-all duration-500">
      {/* Desktop Layout */}
      <section className="hidden px-4 py-16 lg:block xl:px-28">
        <section className="mx-auto grid grid-cols-2 gap-8">
          {/* Left Content */}
          <section className="max-w-sm space-y-16 xl:max-w-lg">
            {h2 && (
              <h2 className="text-h2 font-black text-orange-web">
                <AnimatedHeading>{h2}</AnimatedHeading>
              </h2>
            )}
            <AnimatePresence mode="wait">
              <motion.div
                key={selected.title}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.3 }}
              >
                <h3 className="mt-4 text-h3 font-black text-oxford-blue dark:text-white">
                  {selected.title}
                </h3>
                <p className="mt-4 text-h5 text-blue-gray">
                  {selected.description}
                </p>
                {selected.bullets && (
                  <ul className="space-y-4 pt-4">
                    {selected.bullets.map((bullet, index) => (
                      <li key={index} className="flex items-start gap-3">
                        <FaCheck className="mt-1 h-5 w-5 shrink-0 text-orange-web" />
                        <span className="text-h5 text-blue-gray">{bullet}</span>
                      </li>
                    ))}
                  </ul>
                )}
              </motion.div>
            </AnimatePresence>
          </section>

          {/* Right Grid */}
          <section className="pt-10">
            <section className="grid grid-cols-2 gap-4">
              {principles.map((principle) => {
                const isSelected = selected.title === principle.title;
                return (
                  <button
                    key={principle.title}
                    onClick={() => setSelected(principle)}
                    className={cn(
                      "relative aspect-[2] overflow-hidden rounded-lg",
                      isSelected
                        ? "border-4 border-blue-gray dark:border-orange-web"
                        : "hover:border-4 hover:border-blue-gray",
                    )}
                  >
                    <section className="absolute inset-0 flex h-full w-full items-center justify-center bg-orange-web p-4">
                      <span className="text-center text-h4 font-black text-oxford-blue">
                        {principle.title}
                      </span>
                    </section>
                    <AnimatePresence>
                      {isSelected && (
                        <motion.div
                          initial={{ opacity: 0 }}
                          animate={{ opacity: 1 }}
                          exit={{ opacity: 0 }}
                          transition={{ duration: 0.6, ease: "easeInOut" }}
                          className="absolute inset-0"
                        >
                          <Image
                            src={principle.image || "/placeholder.svg"}
                            alt={principle.title}
                            fill
                            priority={principle.title === "Keep Elevating"}
                            className="object-cover"
                            sizes="(max-width: 768px) 100vw, 50vw"
                          />
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </button>
                );
              })}
            </section>
          </section>
        </section>
      </section>

      {/* Mobile & Tablet Layout */}
      <section className="lg:hidden">
        <h2 className="text-center text-h3 font-black text-orange-web">
          <AnimatedHeading>{h2}</AnimatedHeading>
        </h2>
        <section className="mt-8 overflow-hidden" ref={emblaRef}>
          <section className="flex">
            {principles.map((principle) => (
              <section
                key={principle.title}
                className="relative min-w-full px-2"
              >
                <h3 className="text-center text-h4 font-bold text-oxford-blue dark:text-white">
                  {principle.title}
                </h3>
                <p className="mt-4 text-center text-h5 text-blue-gray">
                  {principle.description}
                </p>
                {selected.bullets && (
                  <ul className="space-y-4 pt-4">
                    {selected.bullets.map((bullet, index) => (
                      <li
                        key={index}
                        className="flex items-center justify-center gap-3 md:ml-2 md:justify-start"
                      >
                        <FaCheck className="mt-1 h-5 w-5 shrink-0 text-orange-web" />
                        <span className="text-h5 text-blue-gray">{bullet}</span>
                      </li>
                    ))}
                  </ul>
                )}
                <section className="mt-6 aspect-[1.5] overflow-hidden rounded-2xl">
                  <Image
                    src={principle.image || "/placeholder.svg"}
                    alt={principle.title}
                    width={600}
                    height={400}
                    priority={principle.title === "Keep Elevating"}
                    className="h-full w-full object-cover"
                    sizes="(max-width: 768px) 100vw, 50vw"
                  />
                </section>
              </section>
            ))}
          </section>
        </section>
        {/* Dots */}
        <section className="mt-6 flex justify-center gap-2">
          {principles.map((principle, index) => (
            <button
              key={index}
              onClick={() => scrollToIndex(index)}
              className={cn(
                "h-3 w-3 rounded-full",
                selected.title === principle.title
                  ? "w-5 bg-orange-web"
                  : "bg-blue-gray",
              )}
              aria-label={`Go to slide ${index + 1}`}
            />
          ))}
        </section>
      </section>
    </section>
  );
}
