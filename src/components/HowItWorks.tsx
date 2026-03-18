"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { useContent } from "@/lib/ContentContext";
import AnimatedSection from "./AnimatedSection";

const componentVisuals = [
  { color: "#C67D5B", bg: "#C67D5B15", shape: "rect" },
  { color: "#8BA888", bg: "#8BA88815", shape: "panel" },
  { color: "#7BABC4", bg: "#7BABC415", shape: "circle" },
  { color: "#D4A854", bg: "#D4A85415", shape: "arch" },
];

function ComponentVisual({ shape, color }: { shape: string; color: string }) {
  return (
    <div className="w-14 h-14 flex items-center justify-center">
      <svg viewBox="0 0 56 56" className="w-full h-full">
        {shape === "rect" && <rect x="8" y="8" width="40" height="40" rx="8" fill={color} opacity="0.7" />}
        {shape === "panel" && <rect x="4" y="18" width="48" height="20" rx="6" fill={color} opacity="0.7" />}
        {shape === "circle" && <><circle cx="28" cy="28" r="16" fill={color} opacity="0.2" /><circle cx="28" cy="28" r="8" fill={color} opacity="0.8" /></>}
        {shape === "arch" && <path d="M12 48 L12 26 Q12 8 28 8 Q44 8 44 26 L44 48" fill="none" stroke={color} strokeWidth="4" strokeLinecap="round" opacity="0.7" />}
      </svg>
    </div>
  );
}

function TransformationDiagram() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  return (
    <div ref={ref} className="relative w-full py-8 md:py-12">
      <svg viewBox="0 0 800 280" className="w-full" fill="none">
        {/* Components */}
        <motion.g initial={{ opacity: 0, x: -20 }} animate={isInView ? { opacity: 1, x: 0 } : {}} transition={{ duration: 0.6, delay: 0.2 }}>
          <rect x="40" y="50" width="60" height="60" rx="10" fill="#C67D5B" opacity="0.5" />
          <rect x="40" y="130" width="60" height="24" rx="6" fill="#8BA888" opacity="0.5" />
          <circle cx="70" cy="190" r="12" fill="#7BABC4" opacity="0.2" /><circle cx="70" cy="190" r="6" fill="#7BABC4" opacity="0.7" />
          <path d="M50 240 L50 225 Q50 215 70 215 Q90 215 90 225 L90 240" fill="none" stroke="#D4A854" strokeWidth="3" strokeLinecap="round" opacity="0.6" />
        </motion.g>

        {/* Arrow */}
        <motion.g initial={{ opacity: 0 }} animate={isInView ? { opacity: 1 } : {}} transition={{ duration: 0.6, delay: 0.5 }}>
          <line x1="140" y1="140" x2="250" y2="140" stroke="#E2DCD4" strokeWidth="1.5" strokeDasharray="6 4" />
          <polygon points="250,136 260,140 250,144" fill="#E2DCD4" />
          <text x="200" y="130" textAnchor="middle" fill="#9B9590" fontSize="10" fontFamily="system-ui">combine</text>
        </motion.g>

        {/* Assembly */}
        <motion.g initial={{ opacity: 0, scale: 0.9 }} animate={isInView ? { opacity: 1, scale: 1 } : {}} transition={{ duration: 0.6, delay: 0.7 }}>
          <rect x="280" y="60" width="240" height="180" rx="16" fill="#F3EEE7" />
          <rect x="320" y="120" width="50" height="50" rx="8" fill="#C67D5B" opacity="0.4" />
          <rect x="375" y="100" width="55" height="24" rx="6" fill="#8BA888" opacity="0.4" />
          <circle cx="430" cy="165" r="6" fill="#7BABC4" opacity="0.6" />
          <rect x="380" y="140" width="50" height="50" rx="8" fill="#C67D5B" opacity="0.25" />
          <path d="M445 200 L445 175 Q445 162 462 162 Q479 162 479 175 L479 200" fill="none" stroke="#D4A854" strokeWidth="2.5" strokeLinecap="round" opacity="0.5" />
          <circle cx="370" cy="135" r="3.5" fill="#7BABC4" /><circle cx="375" cy="160" r="3.5" fill="#7BABC4" />
        </motion.g>

        {/* Arrow */}
        <motion.g initial={{ opacity: 0 }} animate={isInView ? { opacity: 1 } : {}} transition={{ duration: 0.6, delay: 1.0 }}>
          <line x1="550" y1="140" x2="620" y2="80" stroke="#E2DCD4" strokeWidth="1.5" strokeDasharray="6 4" />
          <line x1="550" y1="140" x2="620" y2="140" stroke="#E2DCD4" strokeWidth="1.5" strokeDasharray="6 4" />
          <line x1="550" y1="140" x2="620" y2="200" stroke="#E2DCD4" strokeWidth="1.5" strokeDasharray="6 4" />
        </motion.g>

        {/* Configurations */}
        <motion.g initial={{ opacity: 0, x: 20 }} animate={isInView ? { opacity: 1, x: 0 } : {}} transition={{ duration: 0.6, delay: 1.2 }}>
          <g transform="translate(640, 40)">
            <rect x="0" y="18" width="40" height="5" rx="2" fill="#C67D5B" opacity="0.5" />
            <rect x="30" y="0" width="5" height="38" rx="2" fill="#C67D5B" opacity="0.6" />
            <rect x="0" y="23" width="5" height="15" rx="1" fill="#8BA888" opacity="0.5" />
            <rect x="35" y="23" width="5" height="15" rx="1" fill="#8BA888" opacity="0.5" />
            <text x="20" y="52" textAnchor="middle" fill="#9B9590" fontSize="9" fontFamily="system-ui">chair</text>
          </g>
          <g transform="translate(640, 105)">
            <rect x="0" y="5" width="40" height="35" rx="6" fill="none" stroke="#7BABC4" strokeWidth="2" opacity="0.5" />
            <rect x="14" y="25" width="12" height="15" rx="3" fill="#7BABC4" opacity="0.25" />
            <text x="20" y="55" textAnchor="middle" fill="#9B9590" fontSize="9" fontFamily="system-ui">fort</text>
          </g>
          <g transform="translate(640, 170)">
            <path d="M0 38 L0 18 Q0 0 20 0 Q40 0 40 18 L40 38" fill="none" stroke="#D4A854" strokeWidth="2" opacity="0.5" />
            <text x="20" y="52" textAnchor="middle" fill="#9B9590" fontSize="9" fontFamily="system-ui">tunnel</text>
          </g>
        </motion.g>
      </svg>
    </div>
  );
}

export default function HowItWorks() {
  const { content } = useContent();
  const c = content.howItWorks;

  return (
    <section id="how-it-works" className="py-24 md:py-36 bg-cream">
      <div className="mx-auto max-w-[1440px] px-6 md:px-12 lg:px-20">
        <AnimatedSection>
          <div className="mb-16 md:mb-24">
            <span className="inline-flex items-center gap-2 text-[11px] font-semibold tracking-[0.2em] uppercase text-warm-gray-light">
              <span className="inline-block w-6 h-[2px] bg-sage rounded-full" />
              {c.label}
            </span>
          </div>
        </AnimatedSection>
        <AnimatedSection delay={0.1}>
          <h2 className="font-serif text-[clamp(2rem,4vw,3.5rem)] leading-[1.1] tracking-tight max-w-2xl mb-16 md:mb-24">
            {c.headline}<br /><span className="italic text-sage">{c.headlineAccent}</span>
          </h2>
        </AnimatedSection>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6 mb-16 md:mb-24">
          {c.components.map((comp, i) => {
            const visual = componentVisuals[i] || componentVisuals[0];
            return (
              <AnimatedSection key={comp.name} delay={0.1 * (i + 1)}>
                <div
                  className="rounded-2xl p-8 lg:p-10 group hover:shadow-lifted hover:-translate-y-1 transition-all duration-500 border border-transparent hover:border-border"
                  style={{ backgroundColor: visual.bg }}
                >
                  <ComponentVisual shape={visual.shape} color={visual.color} />
                  <h3 className="font-serif text-xl mt-6 mb-3 transition-colors duration-300" style={{ color: undefined }}>
                    {comp.name}
                  </h3>
                  <p className="text-sm leading-relaxed text-warm-gray">{comp.description}</p>
                </div>
              </AnimatedSection>
            );
          })}
        </div>

        <AnimatedSection delay={0.2}>
          <div className="border border-border rounded-2xl bg-parchment p-4 md:p-8 overflow-hidden">
            <div className="flex items-center gap-3 mb-4">
              <div className="flex gap-1.5">
                <div className="w-2 h-2 rounded-full bg-terracotta" />
                <div className="w-2 h-2 rounded-full bg-sage" />
                <div className="w-2 h-2 rounded-full bg-sky" />
              </div>
              <span className="text-[11px] font-semibold tracking-[0.2em] uppercase text-warm-gray-light">Transformation System</span>
            </div>
            <TransformationDiagram />
          </div>
        </AnimatedSection>

        <AnimatedSection delay={0.3} className="mt-12">
          <div className="flex flex-wrap gap-3">
            <span className="text-sm text-warm-gray mr-4">Becomes:</span>
            {c.configurations.map((config, i) => {
              const colors = ["#C67D5B", "#8BA888", "#7BABC4", "#D4A854", "#B89BB0", "#C4A47C"];
              const color = colors[i % colors.length];
              return (
                <span key={config} className="inline-flex items-center gap-2 px-4 py-2 text-[13px] font-medium border border-border rounded-full text-warm-gray hover:text-charcoal transition-colors duration-300 cursor-default group">
                  <span className="w-1.5 h-1.5 rounded-full transition-transform duration-300 group-hover:scale-150" style={{ backgroundColor: color }} />
                  {config}
                </span>
              );
            })}
          </div>
        </AnimatedSection>
      </div>
    </section>
  );
}
