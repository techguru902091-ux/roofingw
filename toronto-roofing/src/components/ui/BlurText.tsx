"use client";

import { motion } from "framer-motion";
import { useMemo } from "react";

interface BlurTextProps {
  text: string;
  className?: string;
  delay?: number;
  wordDelay?: number;
}

/**
 * React Bits-style BlurText — words blur & rise into place on scroll.
 */
export default function BlurText({
  text,
  className = "",
  delay = 0,
  wordDelay = 0.06,
}: BlurTextProps) {
  const words = useMemo(() => text.split(" "), [text]);

  return (
    <span className={className} aria-label={text} role="text">
      {words.map((word, i) => (
        <motion.span
          key={i}
          className="inline-block"
          aria-hidden="true"
          initial={{ opacity: 0, y: 14, filter: "blur(10px)" }}
          whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
          viewport={{ once: true, margin: "-40px" }}
          transition={{
            duration: 0.65,
            delay: delay + i * wordDelay,
            ease: [0.22, 1, 0.36, 1],
          }}
        >
          {word}
          {i < words.length - 1 ? "\u00A0" : ""}
        </motion.span>
      ))}
    </span>
  );
}
