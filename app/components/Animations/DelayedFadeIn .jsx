"use client";
import { motion } from "motion/react";

const DelayedFadeIn = ({ text, tag: Tag = "span", delay = 0, className }) => {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 1, delay }}
    >
      <Tag>{text}</Tag>
    </motion.div>
  );
};

export default DelayedFadeIn;
