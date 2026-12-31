"use client";

/**
 * React Bits-style ShinyText — animated gold sheen sweep.
 */
export default function ShinyText({
  text,
  className = "",
}: {
  text: string;
  className?: string;
}) {
  return <span className={`shine-text ${className}`}>{text}</span>;
}
