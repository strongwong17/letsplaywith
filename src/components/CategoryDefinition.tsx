"use client";

import { useContent } from "@/lib/ContentContext";
import AnimatedSection from "./AnimatedSection";

const pillarColors = ["#C67D5B", "#8BA888", "#7BABC4"];

export default function CategoryDefinition() {
  const { content } = useContent();
  const c = content.category;

  return (
    <section id="system" className="py-24 md:py-36">
      <div className="mx-auto max-w-[1440px] px-6 md:px-12 lg:px-20">
        <AnimatedSection>
          <div className="mb-16 md:mb-24">
            <span className="inline-flex items-center gap-2 text-[11px] font-semibold tracking-[0.2em] uppercase text-warm-gray-light">
              <span className="inline-block w-6 h-[2px] bg-terracotta rounded-full" />
              {c.label}
            </span>
          </div>
        </AnimatedSection>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-16 mb-20 md:mb-32">
          <AnimatedSection className="lg:col-span-7" delay={0.1}>
            <h2 className="font-serif text-[clamp(2rem,4vw,3.5rem)] leading-[1.1] tracking-tight">
              {c.headline.split("\n").map((line, i) => (
                <span key={i}>{line}<br /></span>
              ))}
              <span className="italic text-terracotta">{c.headlineAccent}</span>
            </h2>
          </AnimatedSection>
          <AnimatedSection className="lg:col-span-5 flex items-end" delay={0.2}>
            <p className="text-base md:text-lg leading-relaxed text-warm-gray max-w-md">{c.description}</p>
          </AnimatedSection>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 md:gap-6">
          {c.pillars.map((pillar, i) => {
            const color = pillarColors[i] || pillarColors[0];
            return (
              <AnimatedSection key={pillar.number} delay={0.1 * (i + 1)}>
                <div className="bg-cream rounded-2xl p-8 md:p-10 lg:p-12 group hover:shadow-lifted hover:-translate-y-1 transition-all duration-500 border border-transparent hover:border-border">
                  <span
                    className="inline-flex items-center justify-center w-10 h-10 rounded-xl text-[13px] font-bold text-white mb-6"
                    style={{ backgroundColor: color }}
                  >
                    {pillar.number}
                  </span>
                  <h3 className="font-serif text-2xl md:text-3xl mb-4 transition-colors duration-500" style={{ color: undefined }}>
                    {pillar.title}
                  </h3>
                  <p className="text-sm leading-relaxed text-warm-gray">{pillar.description}</p>
                </div>
              </AnimatedSection>
            );
          })}
        </div>
      </div>
    </section>
  );
}
