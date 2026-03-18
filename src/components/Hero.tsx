"use client";

import { motion } from "framer-motion";
import { useContent } from "@/lib/ContentContext";

function HeroVisual() {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 1.2, delay: 0.5, ease: [0.25, 0.1, 0.25, 1] }}
      className="relative w-full aspect-[4/3] md:aspect-[16/10]"
    >
      {/* Subtle dot grid behind the illustration */}
      <div className="absolute inset-0 bg-dot-grid-soft opacity-40 rounded-3xl" />
      <svg
        viewBox="0 0 800 500"
        fill="none"
        className="relative w-full h-full"
        aria-hidden="true"
      >
        <defs>
          <pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse">
            <path d="M 40 0 L 0 0 0 40" fill="none" stroke="#E2DCD4" strokeWidth="0.5" opacity="0.4" />
          </pattern>
        </defs>
        <rect width="800" height="500" fill="url(#grid)" />

        {/* Sage green large block */}
        <motion.rect initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, delay: 0.8 }}
          x="120" y="180" width="180" height="260" rx="12" fill="#8BA888" opacity="0.25" />

        {/* Terracotta tall block */}
        <motion.rect initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, delay: 0.9 }}
          x="250" y="90" width="120" height="350" rx="12" fill="#C67D5B" opacity="0.35" />

        {/* Sand mid block */}
        <motion.rect initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, delay: 0.95 }}
          x="160" y="240" width="100" height="100" rx="10" fill="#C4A47C" opacity="0.5" />

        {/* Sky blue arch */}
        <motion.path initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, delay: 1.0 }}
          d="M400 440 L400 220 Q400 130 490 130 Q580 130 580 220 L580 440Z" fill="#7BABC4" opacity="0.15" />

        {/* Ochre circle */}
        <motion.circle initial={{ opacity: 0, scale: 0 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.6, delay: 1.1 }}
          cx="490" cy="260" r="65" fill="#D4A854" opacity="0.3" />

        {/* Mauve square */}
        <motion.rect initial={{ opacity: 0, x: -10 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.6, delay: 1.2 }}
          x="600" y="260" width="90" height="90" rx="10" fill="#B89BB0" opacity="0.25" />

        {/* Small terracotta square */}
        <motion.rect initial={{ opacity: 0, x: -10 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.6, delay: 1.3 }}
          x="630" y="370" width="55" height="55" rx="8" fill="#C67D5B" opacity="0.2" />

        {/* Sage circle accent */}
        <motion.circle initial={{ opacity: 0, scale: 0 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.5, delay: 1.15 }}
          cx="370" cy="180" r="25" fill="#8BA888" opacity="0.35" />

        {/* Connector lines */}
        <motion.line initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ duration: 0.8, delay: 1.4 }}
          x1="340" y1="270" x2="425" y2="270" stroke="#1A1816" strokeWidth="1" opacity="0.12" strokeDasharray="4 4" />
        <motion.line initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ duration: 0.8, delay: 1.5 }}
          x1="555" y1="280" x2="600" y2="300" stroke="#1A1816" strokeWidth="1" opacity="0.12" strokeDasharray="4 4" />

        {/* Floating elements */}
        <motion.rect initial={{ opacity: 0 }} animate={{ opacity: 0.5 }} transition={{ duration: 2, delay: 1.6, repeat: Infinity, repeatType: "reverse" }}
          x="140" y="150" width="14" height="14" rx="4" fill="#D4A854" />
        <motion.circle initial={{ opacity: 0 }} animate={{ opacity: 0.4 }} transition={{ duration: 2.5, delay: 1.8, repeat: Infinity, repeatType: "reverse" }}
          cx="660" cy="220" r="7" fill="#7BABC4" />
        <motion.rect initial={{ opacity: 0 }} animate={{ opacity: 0.35 }} transition={{ duration: 3, delay: 2, repeat: Infinity, repeatType: "reverse" }}
          x="530" y="380" width="10" height="10" rx="3" fill="#8BA888" />
      </svg>
    </motion.div>
  );
}

export default function Hero() {
  const { content } = useContent();
  const c = content.hero;

  return (
    <section className="relative min-h-screen flex flex-col justify-center pt-20 md:pt-24">
      <div className="mx-auto max-w-[1440px] w-full px-6 md:px-12 lg:px-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          <div className="lg:col-span-5 order-2 lg:order-1">
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.6, delay: 0.1 }} className="mb-6">
              <span className="inline-flex items-center gap-2 text-[11px] font-semibold tracking-[0.2em] uppercase text-warm-gray">
                <span className="inline-block w-2 h-2 rounded-full bg-terracotta" />
                {c.badge}
              </span>
            </motion.div>
            <motion.h1 initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, delay: 0.2 }} className="font-serif text-[clamp(2.5rem,5vw,4.5rem)] leading-[1.05] tracking-tight text-charcoal mb-6">
              {c.headline.split("\n").map((line, i) => (
                <span key={i}>{line}<br /></span>
              ))}
              <span className="italic text-terracotta">{c.headlineAccent}</span>
            </motion.h1>
            <motion.p initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, delay: 0.35 }} className="text-base md:text-lg leading-relaxed text-warm-gray max-w-md mb-10">
              {c.subtext}
            </motion.p>
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, delay: 0.5 }} className="flex flex-col sm:flex-row gap-4">
              <a href="#system" className="group inline-flex items-center gap-3 px-7 py-3.5 bg-charcoal text-parchment text-sm font-semibold tracking-wide uppercase rounded-full hover:bg-charcoal-light hover:shadow-lifted hover:-translate-y-0.5 transition-all duration-300">
                {c.ctaPrimary}
                <svg className="w-4 h-4 group-hover:translate-x-1 transition-transform duration-300" viewBox="0 0 16 16" fill="none">
                  <path d="M3 8H13M13 8L9 4M13 8L9 12" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </a>
              <a href="#how-it-works" className="inline-flex items-center justify-center px-7 py-3.5 text-sm font-semibold tracking-wide uppercase border border-border rounded-full text-charcoal hover:bg-charcoal hover:text-parchment hover:-translate-y-0.5 transition-all duration-300">
                {c.ctaSecondary}
              </a>
            </motion.div>
          </div>
          <div className="lg:col-span-7 order-1 lg:order-2">
            <HeroVisual />
          </div>
        </div>
      </div>
      <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 2 }} className="absolute bottom-8 left-1/2 -translate-x-1/2 hidden md:flex flex-col items-center gap-2">
        <span className="text-[10px] tracking-[0.2em] uppercase text-warm-gray-light">Scroll</span>
        <motion.div animate={{ y: [0, 6, 0] }} transition={{ duration: 1.5, repeat: Infinity }} className="w-[1px] h-6 bg-border" />
      </motion.div>
    </section>
  );
}
