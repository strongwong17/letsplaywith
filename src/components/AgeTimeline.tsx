"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { useContent } from "@/lib/ContentContext";
import AnimatedSection from "./AnimatedSection";

const milestoneColors = ["#D4A854", "#8BA888", "#C67D5B", "#7BABC4", "#B89BB0"];

function TimelineBar() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  return (
    <div ref={ref} className="hidden md:block absolute left-0 top-0 bottom-0 w-px">
      <motion.div initial={{ scaleY: 0 }} animate={isInView ? { scaleY: 1 } : { scaleY: 0 }} transition={{ duration: 1.2, ease: [0.25, 0.1, 0.25, 1] }} className="w-full h-full bg-border origin-top" />
    </div>
  );
}

export default function AgeTimeline() {
  const { content } = useContent();
  const c = content.ageTimeline;

  return (
    <section className="py-24 md:py-36 bg-cream">
      <div className="mx-auto max-w-[1440px] px-6 md:px-12 lg:px-20">
        <AnimatedSection>
          <div className="mb-16 md:mb-24">
            <span className="inline-flex items-center gap-2 text-[11px] font-semibold tracking-[0.2em] uppercase text-warm-gray-light">
              <span className="inline-block w-6 h-[2px] bg-sky rounded-full" />
              {c.label}
            </span>
          </div>
        </AnimatedSection>
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-20 mb-16 md:mb-24">
          <AnimatedSection className="lg:col-span-5" delay={0.1}>
            <h2 className="font-serif text-[clamp(2rem,4vw,3.5rem)] leading-[1.1] tracking-tight">
              {c.headline}<br /><span className="italic text-sky">{c.headlineAccent}</span>
            </h2>
          </AnimatedSection>
          <AnimatedSection className="lg:col-span-5 lg:col-start-8 flex items-end" delay={0.2}>
            <p className="text-base md:text-lg leading-relaxed text-warm-gray">{c.description}</p>
          </AnimatedSection>
        </div>
        <div className="relative md:pl-12">
          <TimelineBar />
          <div className="space-y-0">
            {c.milestones.map((milestone, i) => {
              const color = milestoneColors[i] || milestoneColors[0];
              return (
                <AnimatedSection key={milestone.age} delay={0.1 * (i + 1)} direction="left">
                  <div className="group relative grid grid-cols-1 md:grid-cols-12 gap-4 md:gap-8 py-8 md:py-10 border-b border-border last:border-0 hover:bg-parchment/50 transition-colors duration-500 -mx-4 px-4 md:-mx-6 md:px-6 rounded-lg">
                    <div className="md:col-span-2 flex items-start gap-4">
                      <div className="hidden md:block w-3.5 h-3.5 rounded-full mt-1.5 -ml-[1.95rem] ring-4 ring-cream group-hover:ring-parchment/50 transition-all duration-300 group-hover:scale-125" style={{ backgroundColor: color }} />
                      <div>
                        <span className="font-serif text-3xl md:text-4xl text-charcoal">{milestone.age}</span>
                        <span className="block text-[11px] font-semibold tracking-[0.15em] uppercase text-warm-gray-light mt-1">years</span>
                      </div>
                    </div>
                    <div className="md:col-span-2 flex items-start">
                      <span className="inline-block px-3 py-1 text-[11px] font-semibold tracking-[0.1em] uppercase rounded-full text-white" style={{ backgroundColor: color }}>
                        {milestone.label}
                      </span>
                    </div>
                    <div className="md:col-span-5">
                      <p className="text-sm md:text-base leading-relaxed text-warm-gray">{milestone.description}</p>
                    </div>
                    <div className="md:col-span-3 flex items-start md:justify-end">
                      <span className="text-[12px] font-medium text-warm-gray-light">{milestone.playType}</span>
                    </div>
                  </div>
                </AnimatedSection>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
