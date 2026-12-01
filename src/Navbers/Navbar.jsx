import React, { useState } from "react";
import {
  ShoppingBag,
  Menu,
  X,
  BookOpen,
  Sparkles,
  ArrowRight,
  Sun,
  Moon,
} from "lucide-react";
import { useNavigate, useLocation } from "react-router-dom";
import { useSettings } from "../Context/SettingsContext";

export default function Navbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  // Consume theme state & toggle handler from SettingsContext
  const { setting, toggleTheme } = useSettings();
  const isDark = setting?.theme === "dark";

  const navigate = useNavigate();
  const location = useLocation();

  const isActive = (path) => location.pathname === path;

  const handleNavigation = (path) => {
    navigate(path);
    setMobileMenuOpen(false);
  };

  return (
    <header className="sticky top-0 z-50 bg-[#f8f6f0]/95 dark:bg-[#0c0c14]/95 backdrop-blur-xl border-b border-[#17172b]/10 dark:border-white/10 transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-10">
        <div className="flex items-center justify-between h-[76px]">
          {/* BRAND LOGO */}
          <button
            onClick={() => handleNavigation("/")}
            className="flex items-center gap-3 group text-left"
          >
            <div className="relative w-11 h-11 rounded-xl bg-[#17172b] dark:bg-amber-400 text-amber-400 dark:text-[#17172b] flex items-center justify-center shadow-lg shadow-indigo-950/15 dark:shadow-amber-500/10 group-hover:rotate-6 transition-all duration-300">
              <Sparkles className="w-6 h-6" />
              <span className="absolute -top-1 -right-1 w-3 h-3 bg-[#d97735] rounded-full border-2 border-[#f8f6f0] dark:border-[#0c0c14]" />
            </div>

            <div>
              <h1 className="text-xl font-black tracking-tight text-[#17172b] dark:text-white leading-none transition-colors">
                Naju
              </h1>
              {/* <p className="text-[10px] font-bold uppercase tracking-[0.24em] text-[#d97735] mt-1.5">
                Academy
              </p> */}
            </div>
          </button>

          {/* DESKTOP NAVIGATION */}
          <nav className="hidden md:flex items-center gap-2">
            {/* Home */}
            <button
              onClick={() => handleNavigation("/")}
              className={`px-5 py-2.5 rounded-xl text-sm font-bold transition-all ${
                isActive("/")
                  ? "bg-[#17172b] text-white dark:bg-amber-400 dark:text-[#0c0c14] shadow-sm"
                  : "text-gray-600 dark:text-gray-300 hover:bg-white dark:hover:bg-[#17172b] hover:text-[#d97735] dark:hover:text-amber-400"
              }`}
            >
              Home
            </button>

            {/* Courses */}
            <button
              onClick={() => handleNavigation("")}
              className={`px-5 py-2.5 rounded-xl text-sm font-bold flex items-center gap-2 transition-all ${
                isActive("")
                  ? "bg-[#17172b] text-white dark:bg-amber-400 dark:text-[#0c0c14] shadow-sm"
                  : "text-gray-600 dark:text-gray-300 hover:bg-white dark:hover:bg-[#17172b] hover:text-[#d97735] dark:hover:text-amber-400"
              }`}
            >
              <BookOpen
                className={`w-4 h-4 ${
                  isActive("#")
                    ? "text-amber-400 dark:text-[#0c0c14]"
                    : "text-[#d97735]"
                }`}
              />
              Courses
            </button>

            {/* Shop */}
            <a
              href="https://naju-phi.vercel.app"
              target="_blank"
              rel="noopener noreferrer"
              className="px-5 py-2.5 rounded-xl text-sm font-bold flex items-center gap-2 transition-all text-gray-600 dark:text-gray-300 hover:bg-white dark:hover:bg-[#17172b] hover:text-[#d97735] dark:hover:text-amber-400"
            >
              <ShoppingBag className="w-4 h-4 text-[#d97735]" />
              Shop
            </a>
          </nav>

          {/* RIGHT SIDE ACTIONS */}
          <div className="flex items-center gap-2.5 sm:gap-3">
            {/* THEME TOGGLE BUTTON */}
            <button
              onClick={toggleTheme}
              className="w-11 h-11 flex items-center justify-center rounded-xl bg-white dark:bg-[#17172b] border border-gray-200 dark:border-white/10 text-gray-700 dark:text-amber-400 hover:border-amber-400 dark:hover:border-amber-400 transition-all active:scale-95 shadow-sm"
              aria-label="Toggle Theme"
              title={isDark ? "Switch to light mode" : "Switch to dark mode"}
            >
              {isDark ? (
                <Sun className="w-5 h-5 transition-transform hover:rotate-45" />
              ) : (
                <Moon className="w-5 h-5 transition-transform hover:-rotate-12" />
              )}
            </button>

            {/* MOBILE MENU TOGGLE */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="md:hidden w-11 h-11 flex items-center justify-center rounded-xl bg-white dark:bg-[#17172b] border border-gray-200 dark:border-white/10 text-[#17172b] dark:text-white hover:border-amber-400 transition-all"
              aria-label={mobileMenuOpen ? "Close menu" : "Open menu"}
              aria-expanded={mobileMenuOpen}
            >
              {mobileMenuOpen ? (
                <X className="w-5 h-5" />
              ) : (
                <Menu className="w-5 h-5" />
              )}
            </button>
          </div>
        </div>
      </div>

      {/* MOBILE NAVIGATION DRAWER */}
      {mobileMenuOpen && (
        <div className="md:hidden border-t border-gray-200 dark:border-white/10 bg-[#f8f6f0] dark:bg-[#0c0c14] px-5 py-5 transition-colors duration-300">
          <div className="max-w-7xl mx-auto space-y-2">
            {/* Home Link */}
            <button
              onClick={() => handleNavigation("/")}
              className={`w-full flex items-center justify-between px-5 py-4 rounded-xl text-sm font-bold transition-all ${
                isActive("/")
                  ? "bg-[#17172b] text-white dark:bg-amber-400 dark:text-[#0c0c14]"
                  : "bg-white dark:bg-[#17172b] text-gray-700 dark:text-gray-200 hover:bg-amber-50 dark:hover:bg-[#202038]"
              }`}
            >
              Home
              <ArrowRight className="w-4 h-4" />
            </button>

            {/* Courses Link */}
            <button
              onClick={() => handleNavigation("")}
              className={`w-full flex items-center justify-between px-5 py-4 rounded-xl text-sm font-bold transition-all ${
                isActive("")
                  ? "bg-[#17172b] text-white dark:bg-amber-400 dark:text-[#0c0c14]"
                  : "bg-white dark:bg-[#17172b] text-gray-700 dark:text-gray-200 hover:bg-amber-50 dark:hover:bg-[#202038]"
              }`}
            >
              <span className="flex items-center gap-3">
                <BookOpen className="w-4 h-4 text-[#d97735]" />
                Courses
              </span>
              <ArrowRight className="w-4 h-4" />
            </button>

            {/* Shop Link */}
            <a
              href="https://naju-phi.vercel.app"
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setMobileMenuOpen(false)}
              className="w-full flex items-center justify-between px-5 py-4 rounded-xl text-sm font-bold transition-all bg-white dark:bg-[#17172b] text-gray-700 dark:text-gray-200 hover:bg-amber-50 dark:hover:bg-[#202038]"
            >
              <span className="flex items-center gap-3">
                <ShoppingBag className="w-4 h-4 text-[#d97735]" />
                Shop
              </span>
              <ArrowRight className="w-4 h-4" />
            </a>

            {/* Theme Toggle */}
            <div className="pt-2">
              <button
                onClick={toggleTheme}
                className="w-full flex items-center justify-between px-5 py-4 rounded-xl bg-white dark:bg-[#17172b] border border-gray-200 dark:border-white/10 text-gray-700 dark:text-gray-200 text-sm font-bold shadow-sm"
              >
                <span className="flex items-center gap-3">
                  {isDark ? (
                    <Sun className="w-4 h-4 text-amber-400" />
                  ) : (
                    <Moon className="w-4 h-4 text-indigo-500" />
                  )}
                  <span>Appearance</span>
                </span>
                <span className="text-xs uppercase tracking-wider text-gray-500 dark:text-gray-400 font-semibold">
                  {isDark ? "Dark Mode" : "Light Mode"}
                </span>
              </button>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}