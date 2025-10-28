"use client";
import { motion } from "motion/react";
import { useInView } from "react-intersection-observer";

const FadeInText = ({ text, tag: Tag = "span", className }) => {
  const [ref, inView] = useInView({ triggerOnce: false });

  return (
    <motion.div
      ref={ref}
      className={`relative flex flex-col items-center ${className}`}
      initial={{ opacity: 0, y: 10 }}
      animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 10 }}
      transition={{ duration: 0.8, ease: "easeOut" }}
    >
      <Tag className="relative z-10 wrap-break-word px-2 text-center">{text}</Tag>
    </motion.div>
  );
};

export default FadeInText;
