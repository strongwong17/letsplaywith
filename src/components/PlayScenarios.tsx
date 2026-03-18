"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useContent } from "@/lib/ContentContext";
import AnimatedSection from "./AnimatedSection";

const scenarioStyles: Record<string, { accent: string; bgFrom: string; bgTo: string; elements: Array<{ type: string; x: number; y: number; w?: number; h?: number; r?: number; color: string; opacity: number }> }> = {
  solo: {
    accent: "#D4A854",
    bgFrom: "#D4A854",
    bgTo: "#F3EEE7",
    elements: [
      { type: "rect", x: 170, y: 110, w: 80, h: 80, color: "#D4A854", opacity: 0.5 },
      { type: "rect", x: 195, y: 75, w: 60, h: 35, color: "#C67D5B", opacity: 0.3 },
      { type: "circle", x: 235, y: 92, r: 8, color: "#8BA888", opacity: 0.4 },
    ],
  },
  parent: {
    accent: "#8BA888",
    bgFrom: "#8BA888",
    bgTo: "#F3EEE7",
    elements: [
      { type: "rect", x: 130, y: 100, w: 70, h: 70, color: "#8BA888", opacity: 0.45 },
      { type: "rect", x: 220, y: 105, w: 70, h: 70, color: "#C67D5B", opacity: 0.35 },
      { type: "rect", x: 170, y: 80, w: 90, h: 18, color: "#D4A854", opacity: 0.4 },
      { type: "circle", x: 200, y: 89, r: 5, color: "#7BABC4", opacity: 0.5 },
      { type: "circle", x: 225, y: 89, r: 5, color: "#7BABC4", opacity: 0.5 },
    ],
  },
  social: {
    accent: "#7BABC4",
    bgFrom: "#7BABC4",
    bgTo: "#F3EEE7",
    elements: [
      { type: "rect", x: 95, y: 110, w: 55, h: 55, color: "#7BABC4", opacity: 0.4 },
      { type: "rect", x: 170, y: 90, w: 60, h: 75, color: "#C67D5B", opacity: 0.35 },
      { type: "rect", x: 250, y: 100, w: 55, h: 55, color: "#D4A854", opacity: 0.4 },
      { type: "rect", x: 145, y: 72, w: 110, h: 16, color: "#8BA888", opacity: 0.4 },
      { type: "circle", x: 165, y: 80, r: 4, color: "#B89BB0", opacity: 0.5 },
      { type: "circle", x: 200, y: 80, r: 4, color: "#B89BB0", opacity: 0.5 },
      { type: "circle", x: 235, y: 80, r: 4, color: "#B89BB0", opacity: 0.5 },
    ],
  },
};

function ScenarioVisual({ id }: { id: string }) {
  const style = scenarioStyles[id] || scenarioStyles.solo;
  return (
    <svg viewBox="0 0 400 240" className="w-full h-full" fill="none">
      <defs>
        <radialGradient id={`glow-${id}`} cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor={style.bgFrom} stopOpacity="0.08" />
          <stop offset="100%" stopColor={style.bgTo} stopOpacity="0" />
        </radialGradient>
      </defs>
      <rect width="400" height="240" fill={`url(#glow-${id})`} />
      <line x1="60" y1="200" x2="340" y2="200" stroke="#E2DCD4" strokeWidth="1" />
      {style.elements.map((el, i) => (
        <motion.g key={i} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5, delay: i * 0.08 }}>
          {el.type === "rect" && <rect x={el.x} y={el.y} width={el.w} height={el.h} rx={8} fill={el.color} opacity={el.opacity} />}
          {el.type === "circle" && <circle cx={el.x} cy={el.y} r={el.r} fill={el.color} opacity={el.opacity} />}
        </motion.g>
      ))}
    </svg>
  );
}

export default function PlayScenarios() {
  const { content } = useContent();
  const c = content.playScenarios;
  const [active, setActive] = useState(c.scenarios[0]?.id || "solo");
  const activeScenario = c.scenarios.find((s) => s.id === active) || c.scenarios[0];
  const activeStyle = scenarioStyles[active] || scenarioStyles.solo;

  return (
    <section id="play" className="py-24 md:py-36">
      <div className="mx-auto max-w-[1440px] px-6 md:px-12 lg:px-20">
        <AnimatedSection>
          <div className="mb-16 md:mb-24">
            <span className="inline-flex items-center gap-2 text-[11px] font-semibold tracking-[0.2em] uppercase text-warm-gray-light">
              <span className="inline-block w-6 h-[2px] bg-ochre rounded-full" />
              {c.label}
            </span>
          </div>
        </AnimatedSection>
        <AnimatedSection delay={0.1}>
          <h2 className="font-serif text-[clamp(2rem,4vw,3.5rem)] leading-[1.1] tracking-tight max-w-2xl mb-16 md:mb-20">
            {c.headline}<br /><span className="italic" style={{ color: activeStyle.accent }}>{c.headlineAccent}</span>
          </h2>
        </AnimatedSection>
        <AnimatedSection delay={0.2}>
          <div className="flex gap-2 mb-12 md:mb-16">
            {c.scenarios.map((scenario) => {
              const style = scenarioStyles[scenario.id];
              return (
                <button key={scenario.id} onClick={() => setActive(scenario.id)} className={`px-5 py-2.5 text-[13px] font-medium tracking-wide rounded-full transition-all duration-300 ${active === scenario.id ? "text-white" : "border border-border text-warm-gray hover:border-charcoal hover:text-charcoal"}`}
                  style={active === scenario.id ? { backgroundColor: style?.accent || "#1A1816" } : undefined}
                >
                  {scenario.label}
                </button>
              );
            })}
          </div>
        </AnimatedSection>
        <AnimatePresence mode="wait">
          <motion.div key={active} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }} transition={{ duration: 0.4 }} className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20">
            <div className="bg-surface rounded-2xl p-8 aspect-[5/3] flex items-center justify-center overflow-hidden">
              <ScenarioVisual id={active} />
            </div>
            <div className="flex flex-col justify-center">
              <h3 className="font-serif text-3xl md:text-4xl mb-6 italic" style={{ color: activeStyle.accent }}>{activeScenario.title}</h3>
              <p className="text-base md:text-lg leading-relaxed text-warm-gray max-w-lg">{activeScenario.narrative}</p>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
}
