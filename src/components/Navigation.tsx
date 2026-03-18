"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";

const navLinks = [
  { label: "System", href: "#system" },
  { label: "How It Works", href: "#how-it-works" },
  { label: "Play", href: "#play" },
  { label: "Philosophy", href: "#philosophy" },
  { label: "Products", href: "#products" },
];

export default function Navigation() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <>
      <motion.nav
        initial={{ y: -20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6, delay: 0.2 }}
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          scrolled
            ? "bg-parchment/92 backdrop-blur-lg border-b border-border shadow-xs"
            : "bg-transparent"
        }`}
      >
        <div className="mx-auto max-w-[1440px] px-6 md:px-12 lg:px-20">
          <div className="flex items-center justify-between h-16 md:h-20">
            {/* Logo */}
            <a href="#" className="flex items-center gap-2 group">
              <div className="w-7 h-7 relative">
                <svg viewBox="0 0 28 28" fill="none" className="w-full h-full">
                  <rect
                    x="2"
                    y="2"
                    width="10"
                    height="10"
                    rx="2"
                    className="fill-charcoal group-hover:fill-sand transition-colors duration-300"
                  />
                  <rect
                    x="16"
                    y="2"
                    width="10"
                    height="10"
                    rx="2"
                    className="fill-sand group-hover:fill-charcoal transition-colors duration-300"
                  />
                  <rect
                    x="2"
                    y="16"
                    width="10"
                    height="10"
                    rx="2"
                    className="fill-sand/50 group-hover:fill-charcoal/50 transition-colors duration-300"
                  />
                  <rect
                    x="16"
                    y="16"
                    width="10"
                    height="10"
                    rx="2"
                    className="fill-charcoal/30 group-hover:fill-sand/60 transition-colors duration-300"
                  />
                </svg>
              </div>
              <span className="font-sans text-sm font-semibold tracking-wide uppercase text-charcoal">
                Let&apos;s Play With
              </span>
            </a>

            {/* Desktop Links */}
            <div className="hidden md:flex items-center gap-10">
              {navLinks.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  className="link-underline text-[13px] font-medium tracking-wide uppercase text-warm-gray hover:text-charcoal transition-colors duration-300"
                >
                  {link.label}
                </a>
              ))}
            </div>

            {/* CTA */}
            <div className="hidden md:block">
              <a
                href="#waitlist"
                className="inline-flex items-center px-5 py-2.5 text-[13px] font-semibold tracking-wide uppercase bg-charcoal text-parchment rounded-full hover:bg-charcoal-light hover:shadow-soft transition-all duration-300"
              >
                Join Waitlist
              </a>
            </div>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setMobileOpen(!mobileOpen)}
              className="md:hidden w-8 h-8 flex flex-col justify-center items-center gap-1.5"
              aria-label="Toggle menu"
            >
              <motion.span
                animate={
                  mobileOpen ? { rotate: 45, y: 5.5 } : { rotate: 0, y: 0 }
                }
                className="block w-5 h-[1.5px] bg-charcoal origin-center"
              />
              <motion.span
                animate={mobileOpen ? { opacity: 0 } : { opacity: 1 }}
                className="block w-5 h-[1.5px] bg-charcoal"
              />
              <motion.span
                animate={
                  mobileOpen ? { rotate: -45, y: -5.5 } : { rotate: 0, y: 0 }
                }
                className="block w-5 h-[1.5px] bg-charcoal origin-center"
              />
            </button>
          </div>
        </div>
      </motion.nav>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 z-40 bg-parchment/98 backdrop-blur-lg md:hidden"
          >
            <div className="flex flex-col items-center justify-center h-full gap-8">
              {navLinks.map((link, i) => (
                <motion.a
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 10 }}
                  transition={{ delay: i * 0.05 + 0.1 }}
                  className="text-2xl font-serif text-charcoal"
                >
                  {link.label}
                </motion.a>
              ))}
              <motion.a
                href="#waitlist"
                onClick={() => setMobileOpen(false)}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 10 }}
                transition={{ delay: 0.4 }}
                className="mt-4 inline-flex items-center px-8 py-3 text-sm font-semibold tracking-wide uppercase bg-charcoal text-parchment rounded-full"
              >
                Join Waitlist
              </motion.a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
