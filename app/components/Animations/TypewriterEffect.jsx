"use client";
import { motion, useAnimation } from "motion/react";
import { useEffect } from "react";
import { useInView } from "react-intersection-observer";

const TypewriterEffect = ({ text, tag: Tag = "span", className }) => {
  const words = text.split(" ");

  const container = {
    hidden: { opacity: 1 },
    visible: (i = 1) => ({
      opacity: 1,
      transition: { staggerChildren: 0.3, delayChildren: 0.04 * i },
    }),
  };

  const child = {
    visible: {
      opacity: 1,
      x: 0,
      transition: {
        type: "spring",
        damping: 12,
        stiffness: 100,
      },
    },
    hidden: {
      opacity: 0.5,
      x: 20,
      transition: {
        type: "spring",
        damping: 12,
        stiffness: 100,
      },
    },
  };

  const controls = useAnimation();
  const [ref, inView] = useInView({ triggerOnce: false });

  useEffect(() => {
    if (inView) {
      controls.start("visible");
    } else {
      controls.start("hidden");
    }
  }, [controls, inView]);

  return (
    <motion.div
      ref={ref}
      className="flex flex-col items-center justify-center"
      initial="hidden"
      animate={controls}
      variants={container}
    >
      <motion.div className={`flex flex-wrap justify-center ${className}`}>
        <Tag>
          {words.map((word, index) => (
            <motion.span
              variants={child}
              key={index}
              className="mr-1 inline-block"
            >
              {word}
            </motion.span>
          ))}
        </Tag>
      </motion.div>
    </motion.div>
  );
};

export default TypewriterEffect;
