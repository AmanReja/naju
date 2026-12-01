import React from "react";
import { useSettings } from "../Context/SettingsContext";

export default function Footer() {
  const { setting } = useSettings();
  const isDark = setting?.theme === "dark";

  return (
    <footer
      className={`${
        isDark ? "dark" : ""
      } bg-[#faf8ff] dark:bg-[#07060f] text-slate-600 dark:text-slate-400 py-12 border-t border-violet-200/70 dark:border-white/10 transition-colors duration-300`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-2 md:grid-cols-4 gap-8">
        <div>
          <h3 className="text-[#141226] dark:text-white text-base font-bold mb-4 transition-colors">
            naju
          </h3>
          <p className="text-xs leading-relaxed text-slate-600 dark:text-slate-400">
            Curated everyday products, electronics, and wardrobe essentials designed for modern lifestyles.
          </p>
          <div className="mt-4">
            <p className="text-xs text-slate-500 dark:text-slate-500 mb-1">
              Contact Us
            </p>
            <a
              href="tel:+918145578452"
              className="inline-flex items-center gap-1.5 text-xs font-medium text-[#141226] dark:text-slate-200 hover:text-violet-700 dark:hover:text-amber-400 transition-colors"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="w-3.5 h-3.5 text-violet-600 dark:text-amber-400"
              >
                <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
              </svg>
              +91 8145578452
            </a>
          </div>
        </div>

        <div>
          <h4 className="text-[#141226] dark:text-white text-sm font-semibold mb-3 transition-colors">
            Shop
          </h4>
          <ul className="space-y-2 text-xs">
            <li>
              <a
                href="#"
                className="hover:text-violet-700 dark:hover:text-amber-400 transition-colors"
              >
                Electronics
              </a>
            </li>
            <li>
              <a
                href="#"
                className="hover:text-violet-700 dark:hover:text-amber-400 transition-colors"
              >
                Clothing &amp; Accessories
              </a>
            </li>
            <li>
              <a
                href="#"
                className="hover:text-violet-700 dark:hover:text-amber-400 transition-colors"
              >
                Home Living
              </a>
            </li>
            <li>
              <a
                href="#"
                className="hover:text-violet-700 dark:hover:text-amber-400 transition-colors"
              >
                Discounts
              </a>
            </li>
          </ul>
        </div>

        <div>
          <h4 className="text-[#141226] dark:text-white text-sm font-semibold mb-3 transition-colors">
            Customer Service
          </h4>
          <ul className="space-y-2 text-xs">
            <li>
              <a
                href="#"
                className="hover:text-violet-700 dark:hover:text-amber-400 transition-colors"
              >
                Shipping Policy
              </a>
            </li>
            <li>
              <a
                href="#"
                className="hover:text-violet-700 dark:hover:text-amber-400 transition-colors"
              >
                Returns &amp; Exchanges
              </a>
            </li>
            <li>
              <a
                href="#"
                className="hover:text-violet-700 dark:hover:text-amber-400 transition-colors"
              >
                Track Order
              </a>
            </li>
            <li>
              <a
                href="#"
                className="hover:text-violet-700 dark:hover:text-amber-400 transition-colors"
              >
                Help &amp; FAQs
              </a>
            </li>
          </ul>
        </div>

        <div>
          <h4 className="text-[#141226] dark:text-white text-sm font-semibold mb-3 transition-colors">
            Company
          </h4>
          <ul className="space-y-2 text-xs">
            <li>
              <a
                href="#"
                className="hover:text-violet-700 dark:hover:text-amber-400 transition-colors"
              >
                About Us
              </a>
            </li>
            <li>
              <a
                href="#"
                className="hover:text-violet-700 dark:hover:text-amber-400 transition-colors"
              >
                Careers
              </a>
            </li>
            <li>
              <a
                href="#"
                className="hover:text-violet-700 dark:hover:text-amber-400 transition-colors"
              >
                Privacy Policy
              </a>
            </li>
            <li>
              <a
                href="#"
                className="hover:text-violet-700 dark:hover:text-amber-400 transition-colors"
              >
                Terms of Service
              </a>
            </li>
          </ul>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-10 pt-6 border-t border-violet-200/70 dark:border-white/10 text-center text-xs text-slate-500 dark:text-slate-500 transition-colors">
        © {new Date().getFullYear()} Naju Inc. All rights reserved.
      </div>
    </footer>
  );
}