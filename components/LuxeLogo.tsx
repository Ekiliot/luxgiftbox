import React from "react";

interface LuxeLogoProps {
  className?: string;
}

export function LuxeLogo({ className = "h-9 w-9" }: LuxeLogoProps) {
  return (
    <svg
      viewBox="0 0 40 40"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      className={className}
    >
      <rect width="40" height="40" rx="11" fill="#151518" />
      <rect
        x="0.75"
        y="0.75"
        width="38.5"
        height="38.5"
        rx="10.25"
        stroke="#E5C185"
        strokeOpacity="0.35"
        strokeWidth="1.25"
      />
      <rect
        x="10.5"
        y="15.5"
        width="19"
        height="14"
        rx="2.5"
        stroke="#E5C185"
        strokeWidth="1.5"
      />
      <path
        d="M9 13.5C9 12.67 9.67 12 10.5 12H29.5C30.33 12 31 12.67 31 13.5V15.5H9V13.5Z"
        fill="#E5C185"
        fillOpacity="0.18"
        stroke="#E5C185"
        strokeWidth="1.4"
      />
      <path d="M20 12V29.5" stroke="#E5C185" strokeWidth="1.4" />
      <path
        d="M20 12C17.5 12 15.5 10.6 15.5 9.1C15.5 8 16.4 7.3 17.5 7.3C18.9 7.3 20 9.4 20 12Z"
        stroke="#E5C185"
        strokeWidth="1.35"
      />
      <path
        d="M20 12C22.5 12 24.5 10.6 24.5 9.1C24.5 8 23.6 7.3 22.5 7.3C21.1 7.3 20 9.4 20 12Z"
        stroke="#E5C185"
        strokeWidth="1.35"
      />
    </svg>
  );
}
