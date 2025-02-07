"use client";
import { motion } from "motion/react";

const FadeInText = ({ text, tag: Tag = "span", className }) => {
  return (
    <motion.div
      className={`relative flex flex-col items-center ${className}`}
      initial={{ opacity: 0, y: 10 }} // Starts slightly lower and faded out
      animate={{ opacity: 1, y: 0 }} // Fades in and moves up slightly
      transition={{ duration: 0.8, ease: "easeOut" }}
    >
      {/* Text Fade-in */}
      <Tag className="relative z-10 break-words px-2 text-center">{text}</Tag>
    </motion.div>
  );
};

export default FadeInText;
