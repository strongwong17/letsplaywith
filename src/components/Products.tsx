"use client";

import { motion } from "framer-motion";
import { useContent } from "@/lib/ContentContext";
import AnimatedSection from "./AnimatedSection";

const productVisuals = [
  <svg key="starter" viewBox="0 0 320 240" fill="none" className="w-full h-full">
    <rect x="80" y="80" width="70" height="70" rx="8" fill="#C4A47C" opacity="0.5" />
    <rect x="160" y="100" width="50" height="50" rx="6" fill="#C4A47C" opacity="0.35" />
    <rect x="100" y="60" width="90" height="16" rx="4" fill="#E8DFD4" />
    <circle cx="145" cy="68" r="4" fill="#1A1816" opacity="0.15" />
    <rect x="120" y="160" width="40" height="40" rx="5" fill="#C4A47C" opacity="0.2" />
    <path d="M200 180 L200 160 Q200 148 215 148 Q230 148 230 160 L230 180" fill="none" stroke="#D4C4A8" strokeWidth="2.5" strokeLinecap="round" />
  </svg>,
  <svg key="extended" viewBox="0 0 320 240" fill="none" className="w-full h-full">
    <rect x="60" y="90" width="60" height="60" rx="7" fill="#C4A47C" opacity="0.45" />
    <rect x="130" y="70" width="60" height="80" rx="7" fill="#C4A47C" opacity="0.55" />
    <rect x="200" y="100" width="60" height="50" rx="6" fill="#C4A47C" opacity="0.35" />
    <rect x="80" y="55" width="140" height="14" rx="4" fill="#E8DFD4" />
    <rect x="100" y="160" width="120" height="14" rx="4" fill="#E8DFD4" opacity="0.7" />
    <circle cx="150" cy="62" r="4" fill="#1A1816" opacity="0.15" />
    <circle cx="200" cy="62" r="4" fill="#1A1816" opacity="0.15" />
    <path d="M90 200 L90 180 Q90 168 110 168 Q130 168 130 180 L130 200" fill="none" stroke="#D4C4A8" strokeWidth="2.5" strokeLinecap="round" />
    <path d="M180 200 L180 180 Q180 168 200 168 Q220 168 220 180 L220 200" fill="none" stroke="#D4C4A8" strokeWidth="2" strokeLinecap="round" opacity="0.6" />
  </svg>,
  <svg key="expansion" viewBox="0 0 320 240" fill="none" className="w-full h-full">
    <rect x="120" y="100" width="40" height="40" rx="5" fill="#C4A47C" opacity="0.4" />
    <rect x="170" y="110" width="40" height="30" rx="4" fill="#C4A47C" opacity="0.3" />
    <path d="M130 170 L130 155 Q130 145 145 145 Q160 145 160 155 L160 170" fill="none" stroke="#D4C4A8" strokeWidth="2.5" strokeLinecap="round" />
    <circle cx="195" cy="90" r="8" fill="#1A1816" opacity="0.08" />
    <circle cx="195" cy="90" r="4" fill="#1A1816" opacity="0.2" />
    <line x1="90" y1="120" x2="110" y2="120" stroke="#D9D2C9" strokeWidth="1.5" strokeLinecap="round" />
    <line x1="100" y1="110" x2="100" y2="130" stroke="#D9D2C9" strokeWidth="1.5" strokeLinecap="round" />
  </svg>,
];

export default function Products() {
  const { content } = useContent();
  const c = content.products;

  return (
    <section id="products" className="py-24 md:py-36 bg-cream">
      <div className="mx-auto max-w-[1440px] px-6 md:px-12 lg:px-20">
        <AnimatedSection>
          <div className="mb-16 md:mb-24">
            <span className="text-[11px] font-semibold tracking-[0.2em] uppercase text-warm-gray-light">{c.label}</span>
          </div>
        </AnimatedSection>
        <AnimatedSection delay={0.1}>
          <h2 className="font-serif text-[clamp(2rem,4vw,3.5rem)] leading-[1.1] tracking-tight max-w-2xl mb-16 md:mb-20">
            {c.headline}<br /><span className="italic text-sand">{c.headlineAccent}</span>
          </h2>
        </AnimatedSection>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8">
          {c.items.map((product, i) => (
            <AnimatedSection key={product.name} delay={0.15 * (i + 1)}>
              <motion.div whileHover={{ y: -4 }} transition={{ duration: 0.3 }} className="group bg-parchment rounded-2xl border border-border overflow-hidden hover:border-sand-light hover:shadow-lifted transition-all duration-500">
                <div className="aspect-[4/3] bg-surface/50 p-6 flex items-center justify-center group-hover:bg-oat transition-colors duration-500">
                  {productVisuals[i]}
                </div>
                <div className="p-6 md:p-8">
                  <div className="flex items-start justify-between mb-4">
                    <div>
                      <h3 className="font-serif text-xl md:text-2xl group-hover:text-sand transition-colors duration-300">{product.name}</h3>
                      <span className="text-[12px] font-medium text-warm-gray-light">{product.pieces}</span>
                    </div>
                    <span className="text-lg font-semibold text-charcoal">{product.price}</span>
                  </div>
                  <p className="text-sm leading-relaxed text-warm-gray mb-6">{product.description}</p>
                  <button className="w-full py-3 text-[13px] font-semibold tracking-wide uppercase border border-border rounded-full text-charcoal hover:bg-charcoal hover:text-parchment hover:-translate-y-0.5 transition-all duration-300">Coming Soon</button>
                </div>
              </motion.div>
            </AnimatedSection>
          ))}
        </div>
      </div>
    </section>
  );
}
