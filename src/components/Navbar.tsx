"use client";

import { useState, useEffect } from "react";
import { motion } from "framer-motion";

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <motion.header
      initial={{ y: -100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
      className={`fixed top-0 left-0 right-0 z-[100] transition-all duration-300 ${
        isScrolled ? "py-4 glass-nav shadow-lg shadow-black/20" : "py-6 bg-transparent"
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 md:px-12 flex items-center justify-between gap-8 h-full">
        <div className="flex items-center gap-12">
          {/* LOGO */}
          <div className="flex items-center gap-2 group cursor-pointer">
            <img 
              src="/Untitled.png" 
              alt="Stake Logo" 
              className="h-9 w-auto object-contain transition-transform duration-300 group-hover:scale-105" 
            />
          </div>

          {/* NAV LINKS */}
          <nav className="hidden lg:flex items-center gap-8">
            {["Properties", "Digital Assets", "Stake & Earn"].map((link) => (
              <a
                key={link}
                href="#"
                className="text-[13px] font-semibold tracking-wide text-white/70 hover:text-white transition-colors relative group"
              >
                {link}
                <span className="absolute -bottom-1 left-0 w-0 h-[1.5px] bg-orange transition-all duration-300 group-hover:w-full" />
              </a>
            ))}
          </nav>
        </div>

        {/* ACTIONS */}
        <div className="flex items-center gap-6">
          <button className="text-[13px] font-bold text-white/80 hover:text-white transition-colors hidden sm:block">
            Login
          </button>
          <button className="button-premium button-orange text-[13px] !px-7 !py-2.5 !rounded-xl">
            Sign Up
          </button>
        </div>
      </div>
    </motion.header>
  );
}
