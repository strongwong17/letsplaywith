"use client";

import { useContent } from "@/lib/ContentContext";
import AnimatedSection from "./AnimatedSection";

export default function Philosophy() {
  const { content } = useContent();
  const c = content.philosophy;

  return (
    <section id="philosophy" className="py-24 md:py-36">
      <div className="mx-auto max-w-[1440px] px-6 md:px-12 lg:px-20">
        <AnimatedSection>
          <div className="mb-16 md:mb-24">
            <span className="text-[11px] font-semibold tracking-[0.2em] uppercase text-warm-gray-light">{c.label}</span>
          </div>
        </AnimatedSection>
        <AnimatedSection delay={0.1}>
          <div className="max-w-4xl mb-20 md:mb-32">
            <h2 className="font-serif text-[clamp(2rem,4vw,3.5rem)] leading-[1.1] tracking-tight mb-8">
              {c.headline.split("\n").map((line, i) => {
                // Italicize lines containing "industrial design" or "parent's intention"
                if (line.includes("industrial design") || line.includes("parent")) {
                  return <span key={i}>{line.split(/(industrial design|a parent.*)/i).map((part, j) =>
                    /industrial design|a parent/i.test(part) ? <span key={j} className="italic text-sand">{part}</span> : part
                  )}<br /></span>;
                }
                return <span key={i}>{line}<br /></span>;
              })}
            </h2>
            <p className="text-base md:text-lg leading-relaxed text-warm-gray max-w-xl">{c.description}</p>
          </div>
        </AnimatedSection>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-px bg-border">
          {c.inspirations.map((item, i) => (
            <AnimatedSection key={item.source} delay={0.15 * (i + 1)}>
              <div className="bg-parchment p-8 md:p-10 lg:p-12 h-full flex flex-col group hover:bg-surface transition-colors duration-500">
                <span className="text-[11px] font-semibold tracking-[0.2em] uppercase text-sand mb-8">{item.source}</span>
                <blockquote className="font-serif text-xl md:text-2xl leading-snug mb-6 italic group-hover:text-sand transition-colors duration-300">
                  &ldquo;{item.quote}&rdquo;
                </blockquote>
                <p className="text-sm leading-relaxed text-warm-gray mt-auto">{item.detail}</p>
              </div>
            </AnimatedSection>
          ))}
        </div>
        <AnimatedSection delay={0.4} className="mt-16 md:mt-24">
          <div className="flex flex-wrap gap-x-12 gap-y-6">
            {c.principles.map((principle) => (
              <div key={principle} className="flex items-center gap-3">
                <div className="w-1.5 h-1.5 rounded-full bg-sand" />
                <span className="text-sm text-warm-gray">{principle}</span>
              </div>
            ))}
          </div>
        </AnimatedSection>
      </div>
    </section>
  );
}
