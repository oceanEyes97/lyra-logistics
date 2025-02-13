"use client";
import { motion } from "motion/react";
import { useInView } from "react-intersection-observer";

const DelayedFadeIn = ({ text, tag: Tag = "span", delay = 0, className }) => {
  const [ref, inView] = useInView({ triggerOnce: false });

  return (
    <motion.div
      ref={ref}
      className={className}
      initial={{ opacity: 0 }}
      animate={inView ? { opacity: 1 } : { opacity: 0 }}
      transition={{ duration: 1, delay }}
    >
      <Tag>{text}</Tag>
    </motion.div>
  );
};

export default DelayedFadeIn;
