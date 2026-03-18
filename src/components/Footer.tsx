"use client";

export default function Footer() {
  return (
    <footer className="border-t border-border py-12 md:py-16">
      <div className="mx-auto max-w-[1440px] px-6 md:px-12 lg:px-20">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-12">
          {/* Brand */}
          <div className="md:col-span-4">
            <div className="flex items-center gap-2 mb-4">
              <svg viewBox="0 0 28 28" fill="none" className="w-6 h-6">
                <rect x="2" y="2" width="10" height="10" rx="2" fill="#1A1816" />
                <rect x="16" y="2" width="10" height="10" rx="2" fill="#C4A47C" />
                <rect x="2" y="16" width="10" height="10" rx="2" fill="#C4A47C" opacity="0.5" />
                <rect x="16" y="16" width="10" height="10" rx="2" fill="#1A1816" opacity="0.3" />
              </svg>
              <span className="text-sm font-semibold tracking-wide uppercase text-charcoal">
                Let&apos;s Play With
              </span>
            </div>
            <p className="text-sm text-warm-gray leading-relaxed max-w-xs">
              A modular play system designed at the intersection of
              architecture, childhood development, and industrial design.
            </p>
          </div>

          {/* Links */}
          <div className="md:col-span-2 md:col-start-6">
            <h4 className="text-[11px] font-semibold tracking-[0.2em] uppercase text-warm-gray-light mb-4">
              System
            </h4>
            <ul className="space-y-2.5">
              {["How It Works", "Components", "Configurations", "Safety"].map(
                (link) => (
                  <li key={link}>
                    <a
                      href="#"
                      className="text-sm text-warm-gray hover:text-charcoal transition-colors duration-300"
                    >
                      {link}
                    </a>
                  </li>
                )
              )}
            </ul>
          </div>

          <div className="md:col-span-2">
            <h4 className="text-[11px] font-semibold tracking-[0.2em] uppercase text-warm-gray-light mb-4">
              Company
            </h4>
            <ul className="space-y-2.5">
              {["About", "Philosophy", "Journal", "Contact"].map((link) => (
                <li key={link}>
                  <a
                    href="#"
                    className="text-sm text-warm-gray hover:text-charcoal transition-colors duration-300"
                  >
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-2">
            <h4 className="text-[11px] font-semibold tracking-[0.2em] uppercase text-warm-gray-light mb-4">
              Connect
            </h4>
            <ul className="space-y-2.5">
              {["Instagram", "Pinterest", "Newsletter"].map((link) => (
                <li key={link}>
                  <a
                    href="#"
                    className="text-sm text-warm-gray hover:text-charcoal transition-colors duration-300"
                  >
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-12 md:mt-16 pt-6 border-t border-border flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-[12px] text-warm-gray-light">
            &copy; 2026 Let&apos;s Play With. All rights reserved.
          </p>
          <div className="flex gap-6">
            {["Privacy", "Terms", "Cookies"].map((link) => (
              <a
                key={link}
                href="#"
                className="text-[12px] text-warm-gray-light hover:text-warm-gray transition-colors duration-300"
              >
                {link}
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
