"use client";

import Image from "next/image";
import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import MagneticButton from "./MagneticButton";
import Counter from "./Counter";

export default function HeroSection() {
const containerRef = useRef<HTMLElement>(null);
const { scrollYProgress } = useScroll({
target: containerRef,
offset: ["start start", "end start"],
});

const y = useTransform(scrollYProgress, [0, 1], ["0%", "25%"]);
const scale = useTransform(scrollYProgress, [0, 1], [1, 1.1]);

  return (
    <section
      ref={containerRef}
      className="relative min-h-[140vh] flex flex-col pt-32 pb-20 overflow-hidden bg-navy"
    >
        {/* BACKGROUND WITH PARALLAX */}
        <motion.div style={{ y, scale }} className="absolute inset-0 z-0">
          <Image
            src="/bg.jpg"
            alt="Background"
            fill
            className="object-cover opacity-85"
            priority
          />
          <div className="absolute inset-0 bg-gradient-to-b from-navy/40 via-navy/60 to-navy" />
        </motion.div>


  <div className="relative z-10 max-w-7xl mx-auto px-6 md:px-12 w-full text-center mb-16">
    {/* TOP BADGE */}


    {/* HEADLINE */}
    <motion.h1
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8, delay: 0.2 }}
      className="text-5xl md:text-7xl lg:text-8xl font-extrabold text-luxury mb-8 max-w-5xl mx-auto"
    >
      Discover{" "}
      <span className="text-gradient-orange">high-growth</span> property
      investments
    </motion.h1>

    {/* SUBTEXT */}
    <motion.p
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8, delay: 0.4 }}
      className="text-white/60 text-lg md:text-xl max-w-2xl mx-auto mb-12 leading-relaxed"
    >
      Join the CEG Equity Token batch. Start building your portfolio with
      fractional ownership of global assets.
    </motion.p>

    {/* CTA */}
    <motion.div
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.8, delay: 0.6 }}
    >
      <motion.button
        whileHover={{ scale: 1.05, translateY: -4 }}
        whileTap={{ scale: 0.98 }}
        className="button-premium button-orange px-10 py-4 text-base shadow-[0_20px_40px_rgba(255,130,53,0.3)] !rounded-xl"
      >
        Start Earning Now <span className="ml-2">→</span>
      </motion.button>
    </motion.div>
  </div>

  {/* VISUAL & RIGHTS TABLE SECTION */}
  <div className="relative z-10 max-w-7xl mx-auto w-full px-6 flex flex-col lg:flex-row items-center lg:items-center gap-12 mt-6">
    {/* MAIN VISUAL */}
    <motion.div
      initial={{ opacity: 0, x: -50 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 1, delay: 0.8 }}
      className="relative flex-1 group w-full max-w-[900px] lg:max-w-none"
    >
      <div className="relative rounded-4xl overflow-hidden border border-white/5 shadow-2xl">
        <Image
          src="/frame1.jpg"
          alt="Feature Visual"
          width={1200}
          height={550}
          className="w-full grayscale-[20%] group-hover:grayscale-0 transition-all duration-700"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-navy/60 to-transparent" />
      </div>

      {/* PUZZLE PIECE */}
      <motion.div
        initial={{ opacity: 0, scale: 0.8, rotate: 15 }}
        animate={{ opacity: 1, scale: 1, rotate: -5 }}
        transition={{ duration: 1.2, delay: 1.2, ease: "easeOut" }}
        className="absolute top-[38%] left-[52%] w-[18%] z-20 animate-float-subtle"
      >
        <Image
          src="/jigsaw.png"
          alt="Jigsaw"
          width={300}
          height={300}
          className="w-full drop-shadow-[0_20px_60px_rgba(0,0,0,0.9)]"
        />
      </motion.div>

      {/* ARROW */}
      <motion.div
        initial={{ opacity: 0, x: -30 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 1, delay: 1.6 }}
        className="absolute top-[45%] -right-[6%] w-[22%] z-20 hidden lg:block"
      >
        <Image
          src="/arrow.png"
          alt="Arrow"
          width={200}
          height={100}
          className="w-full drop-shadow-xl"
        />
      </motion.div>
    </motion.div>

    {/* RIGHT PANEL */}
    <motion.div
      initial={{ opacity: 0, x: 50 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 1, delay: 1 }}
      className="lg:w-[380px] pb-6 text-center lg:text-left space-y-8"
    >
      <h2 className="text-4xl md:text-5xl font-black text-white leading-[1.1] max-w-[360px] lg:pl-[20px]">
        Access premium property ownership
        <br />
        <span className="text-orange">for $150</span>
      </h2>

      {/* RETURNS CARD */}
      <div className="glass-card rounded-[2rem] p-8 space-y-4">
        <div className="flex items-center gap-3">
          <div className="w-6 h-6 rounded-lg bg-orange/20 flex items-center justify-center">
            <div className="w-2 h-2 rounded-lg bg-orange" />
          </div>
          <span className="text-xs font-bold uppercase tracking-widest text-white/50">
            All Time Returns
          </span>
        </div>

        <div className="flex items-end justify-between">
          <div className="text-3xl font-black tracking-tighter">
            AED{" "}
            <Counter end={165000} duration={3000} separator="," />
          </div>
          <div className="px-3 py-1 rounded-full bg-green-500/10 text-green-500 text-[11px] font-black">
            +111%
          </div>
        </div>
      </div>
    </motion.div>
  </div>
</section>


);
}
