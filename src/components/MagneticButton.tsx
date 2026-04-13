"use client";

import { useRef } from "react";
import { motion } from "framer-motion";

interface MagneticButtonProps {
  children: React.ReactNode;
  className?: string;
  id?: string;
  href?: string;
}

export default function MagneticButton({
  children,
  className = "",
  id,
  href = "#",
}: MagneticButtonProps) {
  const btnRef = useRef<HTMLAnchorElement>(null);

  const handleMouseMove = (e: React.MouseEvent<HTMLAnchorElement>) => {
    const btn = btnRef.current;
    if (!btn) return;
    const rect = btn.getBoundingClientRect();
    const dx = e.clientX - (rect.left + rect.width / 2);
    const dy = e.clientY - (rect.top + rect.height / 2);
    btn.style.transform = `translate(${dx * 0.22}px, ${dy * 0.22}px)`;
  };

  const handleMouseLeave = () => {
    const btn = btnRef.current;
    if (!btn) return;
    btn.style.transform = "translate(0px, 0px)";
  };

  return (
    <motion.a
      ref={btnRef}
      id={id}
      href={href}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      whileTap={{ scale: 0.95 }}
      className={`inline-flex items-center gap-2 font-semibold transition-all duration-200 ${className}`}
      style={{ transition: "transform 0.18s cubic-bezier(.23,1,.32,1), box-shadow 0.2s" }}
    >
      {children}
    </motion.a>
  );
}
