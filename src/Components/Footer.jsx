import React from "react";
import { useSettings } from "../Context/SettingsContext";

export default function Footer() {
  const { setting } = useSettings();
  const isDark = setting?.theme === "dark";

  return (
    <footer
      className={`${
        isDark ? "dark" : ""
      } relative overflow-hidden bg-gradient-to-b from-[#efe0be] via-[#f6ecd6] to-[#e4ce9f] dark:from-[#070a14] dark:via-[#0d1326] dark:to-[#060810] text-[#5c4030] dark:text-slate-300 py-14 border-t border-[#b8860b]/40 dark:border-amber-300/20 transition-colors duration-300`}
    >
      {/* Wizarding World Fonts */}
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Cinzel+Decorative:wght@700;900&family=Cinzel:wght@600;700;800;900&family=Cormorant+Garamond:ital,wght@0,500;0,600;0,700;1,600;1,700&display=swap');

        .hp-font-display {
          font-family: 'Cinzel Decorative', 'Cinzel', Georgia, serif;
        }
        .hp-font-title {
          font-family: 'Cinzel', Georgia, serif;
        }
        .hp-font-book {
          font-family: 'Cormorant Garamond', Georgia, serif;
        }
      `}</style>

      {/* Top Antique Brass Shimmer Line */}
      <div className="pointer-events-none absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-transparent via-[#b8860b] dark:via-amber-300/70 to-transparent" />

      {/* Subtle Candlelight Glow & Parchment/Starlight Grid */}
      <div className="pointer-events-none absolute -top-16 left-1/2 h-[260px] w-[620px] -translate-x-1/2 bg-[radial-gradient(ellipse_at_top,rgba(184,134,11,0.18),transparent_65%)] dark:bg-[radial-gradient(ellipse_at_top,rgba(251,191,36,0.12),transparent_65%)]" />
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(#2b1b12_0.75px,transparent_0.75px)] dark:bg-[radial-gradient(#fef3c7_0.75px,transparent_0.75px)] [background-size:28px_28px] opacity-[0.04] dark:opacity-[0.05]" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-2 md:grid-cols-4 gap-8">
        <div>
          <h3 className="hp-font-display text-xl font-black mb-4 bg-gradient-to-r from-[#740001] via-[#b8860b] to-[#740001] dark:from-amber-200 dark:via-amber-400 dark:to-amber-200 bg-clip-text text-transparent">
            naju
          </h3>
          <p className="hp-font-book text-[15px] font-semibold leading-relaxed text-[#5c4030] dark:text-slate-300">
            Curated everyday products, electronics, and wardrobe essentials designed for modern lifestyles.
          </p>
          <div className="mt-5">
            <p className="hp-font-title text-[10px] font-bold uppercase tracking-widest text-[#7a5a42] dark:text-amber-200/70 mb-2">
              Contact Us
            </p>
            <a
              href="tel:+918145578452"
              className="group inline-flex items-center gap-2 rounded-full border border-[#b8860b]/40 dark:border-amber-300/25 bg-[#fbf4e4]/85 dark:bg-white/5 px-3.5 py-2 text-xs font-bold text-[#2b1b12] dark:text-[#fdf5e6] hover:border-[#740001] hover:text-[#740001] dark:hover:border-amber-300 dark:hover:text-amber-300 transition-all shadow-sm"
            >
              <span className="flex h-5 w-5 items-center justify-center rounded-full bg-gradient-to-br from-[#740001] to-[#b8860b] text-[#fdf5e6]">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="w-3 h-3"
                >
                  <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
                </svg>
              </span>
              <span className="hp-font-title tracking-wide">+91 8145578452</span>
            </a>
          </div>
        </div>

        <div>
          <h4 className="hp-font-title text-[#740001] dark:text-amber-300 text-xs font-black uppercase tracking-[0.18em] mb-4 transition-colors">
            Shop
          </h4>
          <ul className="hp-font-book space-y-2.5 text-[15px] font-semibold">
            <li>
              <a
                href="#"
                className="hover:text-[#740001] dark:hover:text-amber-300 transition-colors"
              >
                Electronics
              </a>
            </li>
            <li>
              <a
                href="#"
                className="hover:text-[#740001] dark:hover:text-amber-300 transition-colors"
              >
                Clothing &amp; Accessories
              </a>
            </li>
            <li>
              <a
                href="#"
                className="hover:text-[#740001] dark:hover:text-amber-300 transition-colors"
              >
                Home Living
              </a>
            </li>
            <li>
              <a
                href="#"
                className="hover:text-[#740001] dark:hover:text-amber-300 transition-colors"
              >
                Discounts
              </a>
            </li>
          </ul>
        </div>

        <div>
          <h4 className="hp-font-title text-[#740001] dark:text-amber-300 text-xs font-black uppercase tracking-[0.18em] mb-4 transition-colors">
            Customer Service
          </h4>
          <ul className="hp-font-book space-y-2.5 text-[15px] font-semibold">
            <li>
              <a
                href="#"
                className="hover:text-[#740001] dark:hover:text-amber-300 transition-colors"
              >
                Shipping Policy
              </a>
            </li>
            <li>
              <a
                href="#"
                className="hover:text-[#740001] dark:hover:text-amber-300 transition-colors"
              >
                Returns &amp; Exchanges
              </a>
            </li>
            <li>
              <a
                href="#"
                className="hover:text-[#740001] dark:hover:text-amber-300 transition-colors"
              >
                Track Order
              </a>
            </li>
            <li>
              <a
                href="#"
                className="hover:text-[#740001] dark:hover:text-amber-300 transition-colors"
              >
                Help &amp; FAQs
              </a>
            </li>
          </ul>
        </div>

        <div>
          <h4 className="hp-font-title text-[#740001] dark:text-amber-300 text-xs font-black uppercase tracking-[0.18em] mb-4 transition-colors">
            Company
          </h4>
          <ul className="hp-font-book space-y-2.5 text-[15px] font-semibold">
            <li>
              <a
                href="#"
                className="hover:text-[#740001] dark:hover:text-amber-300 transition-colors"
              >
                About Us
              </a>
            </li>
            <li>
              <a
                href="#"
                className="hover:text-[#740001] dark:hover:text-amber-300 transition-colors"
              >
                Careers
              </a>
            </li>
            <li>
              <a
                href="#"
                className="hover:text-[#740001] dark:hover:text-amber-300 transition-colors"
              >
                Privacy Policy
              </a>
            </li>
            <li>
              <a
                href="#"
                className="hover:text-[#740001] dark:hover:text-amber-300 transition-colors"
              >
                Terms of Service
              </a>
            </li>
          </ul>
        </div>
      </div>

      {/* Bottom Copyright Strip */}
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-10 pt-6 border-t border-[#b8860b]/30 dark:border-amber-300/15 flex flex-wrap items-center justify-center gap-3 text-center transition-colors">
        <span className="text-[#b8860b] dark:text-amber-300/70 text-xs">✦</span>
        <p className="hp-font-title text-[11px] font-bold tracking-[0.14em] text-[#7a5a42] dark:text-amber-200/70">
          © {new Date().getFullYear()} Naju Inc. All rights reserved.
        </p>
        <span className="text-[#b8860b] dark:text-amber-300/70 text-xs">✦</span>
      </div>
    </footer>
  );
}