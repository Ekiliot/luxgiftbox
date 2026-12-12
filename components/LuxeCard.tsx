"use client";

import React, { MouseEvent } from "react";
import { motion, useMotionTemplate, useMotionValue } from "framer-motion";

interface LuxeCardProps {
  children: React.ReactNode;
  className?: string;
}

export function LuxeCard({ children, className = "" }: LuxeCardProps) {
  const mouseX = useMotionValue(-400);
  const mouseY = useMotionValue(-400);

  function handleMouseMove(e: MouseEvent<HTMLDivElement>) {
    const { left, top } = e.currentTarget.getBoundingClientRect();
    mouseX.set(e.clientX - left);
    mouseY.set(e.clientY - top);
  }

  function handleMouseLeave() {
    mouseX.set(-400);
    mouseY.set(-400);
  }

  const surfaceGlow = useMotionTemplate`radial-gradient(420px circle at ${mouseX}px ${mouseY}px, rgba(229, 193, 133, 0.065), transparent 70%)`;
  const borderGlow = useMotionTemplate`radial-gradient(280px circle at ${mouseX}px ${mouseY}px, rgba(229, 193, 133, 0.45), transparent 70%)`;

  return (
    <div
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className={`group/luxe relative overflow-hidden rounded-[26px] border border-white/[0.08] bg-[#151518] transition-colors duration-300 hover:border-[#E5C185]/25 ${className}`}
    >
      {/* 1px Champagne cursor border spotlight */}
      <motion.div
        aria-hidden="true"
        style={{
          background: borderGlow,
          mask: "linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0)",
          WebkitMask:
            "linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0)",
          maskComposite: "exclude",
          WebkitMaskComposite: "xor",
        }}
        className="pointer-events-none absolute -inset-px rounded-[26px] p-px opacity-0 transition-opacity duration-300 group-hover/luxe:opacity-100"
      />

      {/* Subtle warm top sheen */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#E5C185]/20 to-transparent"
      />

      {/* Surface spotlight */}
      <motion.div
        aria-hidden="true"
        style={{ background: surfaceGlow }}
        className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover/luxe:opacity-100"
      />

      <div className="relative z-10 h-full">{children}</div>
    </div>
  );
}
