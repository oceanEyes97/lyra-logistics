"use client";

import { useEffect, useState } from "react";
import { useInView } from "react-intersection-observer";

export default function AnimatedCounter({ value, duration = 2 }) {
  const [count, setCount] = useState(0);
  const { ref, inView } = useInView({ triggerOnce: true });

  useEffect(() => {
    if (inView) {
      let start = 0;
      const end = parseFloat(value.replace(/[^\d.]/g, "")); // Extracts numbers (handles floats)
      if (isNaN(end)) return;

      const totalDuration = duration * 1000; // Convert to ms
      const step = end / (totalDuration / 20); // Step speed (adjustable)

      const timer = setInterval(() => {
        start += step;
        if (start >= end) {
          setCount(end);
          clearInterval(timer);
        } else {
          setCount(start);
        }
      }, 15); // Smooth updates

      return () => clearInterval(timer);
    }
  }, [inView, value, duration]);

  return (
    <span
      ref={ref}
      className="font-lato text-h3 font-bold text-oxfordBlue dark:text-orangeWeb xl:text-h2"
    >
      {count.toLocaleString(undefined, {
        minimumFractionDigits: value.includes(".") ? 1 : 0,
        maximumFractionDigits: value.includes(".") ? 1 : 0,
      })}
      {value.includes("%") ? "%" : ""}
      {value.includes("+") ? "+" : ""}
    </span>
  );
}
