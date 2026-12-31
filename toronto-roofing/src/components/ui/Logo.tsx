import type { SVGProps } from "react";

export function Logo({ className = "", ...props }: SVGProps<SVGSVGElement>) {
  return (
    <svg
      viewBox="0 0 40 40"
      className={className}
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      {...props}
    >
      <rect width="40" height="40" rx="11" fill="#0d0f12" stroke="#d99a26" strokeWidth="1.5" />
      {/* Alpha "A" roof mark */}
      <path d="M12 28 L20 10 L28 28 Z" stroke="#d99a26" strokeWidth="2.4" strokeLinejoin="round" fill="none" />
      <path d="M16.5 28 L20 20.5 L23.5 28" stroke="#f2cd85" strokeWidth="2.2" strokeLinejoin="round" fill="none" />
    </svg>
  );
}
