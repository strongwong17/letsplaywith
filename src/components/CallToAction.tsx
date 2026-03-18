"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { useContent } from "@/lib/ContentContext";
import AnimatedSection from "./AnimatedSection";

export default function CallToAction() {
  const { content } = useContent();
  const c = content.cta;
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (email) setSubmitted(true);
  };

  return (
    <section id="waitlist" className="py-24 md:py-36">
      <div className="mx-auto max-w-[1440px] px-6 md:px-12 lg:px-20">
        <div className="max-w-3xl mx-auto text-center">
          <AnimatedSection>
            <span className="text-[11px] font-semibold tracking-[0.2em] uppercase text-warm-gray-light mb-8 block">{c.label}</span>
          </AnimatedSection>
          <AnimatedSection delay={0.1}>
            <h2 className="font-serif text-[clamp(2.2rem,5vw,4rem)] leading-[1.05] tracking-tight mb-6">
              {c.headline}<br /><span className="italic text-sand">{c.headlineAccent}</span>
            </h2>
          </AnimatedSection>
          <AnimatedSection delay={0.2}>
            <p className="text-base md:text-lg leading-relaxed text-warm-gray max-w-lg mx-auto mb-12">{c.description}</p>
          </AnimatedSection>
          <AnimatedSection delay={0.3}>
            {!submitted ? (
              <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto">
                <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="your@email.com" required className="flex-1 px-5 py-3.5 text-sm bg-transparent border border-border rounded-full placeholder:text-warm-gray-light focus:outline-none focus:border-sand focus:shadow-[0_0_0_3px_rgba(196,164,124,0.12)] transition-all duration-300" />
                <button type="submit" className="group px-7 py-3.5 bg-charcoal text-parchment text-sm font-semibold tracking-wide uppercase rounded-full hover:bg-charcoal-light hover:shadow-lifted hover:-translate-y-0.5 transition-all duration-300 flex items-center justify-center gap-2">
                  {c.buttonText}
                  <svg className="w-4 h-4 group-hover:translate-x-0.5 transition-transform duration-300" viewBox="0 0 16 16" fill="none">
                    <path d="M3 8H13M13 8L9 4M13 8L9 12" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </button>
              </form>
            ) : (
              <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="flex flex-col items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-sand/20 flex items-center justify-center">
                  <svg className="w-5 h-5 text-sand" viewBox="0 0 20 20" fill="none">
                    <path d="M5 10L9 14L15 6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </div>
                <p className="text-base font-medium text-charcoal">{c.successTitle}</p>
                <p className="text-sm text-warm-gray">{c.successSubtitle}</p>
              </motion.div>
            )}
          </AnimatedSection>
          <AnimatedSection delay={0.4}>
            <p className="text-[12px] text-warm-gray-light mt-6">{c.disclaimer}</p>
          </AnimatedSection>
        </div>
      </div>
    </section>
  );
}
