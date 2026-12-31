"use client";

import { motion } from "framer-motion";
import { useMemo } from "react";

interface SplitTextProps {
  text: string;
  className?: string;
  delay?: number;
  charDelay?: number;
}

/**
 * React Bits-style SplitText — animates text character-by-character
 * with a masked rise on scroll into view.
 */
export default function SplitText({
  text,
  className = "",
  delay = 0,
  charDelay = 0.028,
}: SplitTextProps) {
  const words = useMemo(() => text.split(" "), [text]);

  let charIndex = 0;

  return (
    <span className={className} aria-label={text} role="text">
      {words.map((word, wi) => (
        <span key={wi} className="inline-block whitespace-nowrap">
          {word.split("").map((char, ci) => {
            const i = charIndex++;
            return (
              <span
                key={ci}
                className="inline-block overflow-hidden align-bottom pb-[0.08em] -mb-[0.08em]"
                aria-hidden="true"
              >
                <motion.span
                  className="inline-block will-change-transform"
                  initial={{ y: "115%", rotate: 4 }}
                  whileInView={{ y: "0%", rotate: 0 }}
                  viewport={{ once: true, margin: "-40px" }}
                  transition={{
                    duration: 0.7,
                    delay: delay + i * charDelay,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                >
                  {char}
                </motion.span>
              </span>
            );
          })}
          {wi < words.length - 1 && <span aria-hidden="true">&nbsp;</span>}
        </span>
      ))}
    </span>
  );
}
