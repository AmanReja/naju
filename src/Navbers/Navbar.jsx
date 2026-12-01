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

  const activePill =
    "bg-gradient-to-r from-[#b8860b] via-[#e0a82e] to-[#f0c24b] text-[#2a1238] shadow-md shadow-amber-600/30 dark:shadow-amber-400/20";
  const idlePill =
    "text-[#5a4668] dark:text-violet-200/80 hover:bg-[#2a1238]/5 dark:hover:bg-white/10 hover:text-[#9c1347] dark:hover:text-amber-300";

  return (
    <header className="sticky top-0 z-50 bg-[#fbf5ea]/90 dark:bg-[#0d0716]/90 backdrop-blur-xl transition-colors duration-300">
      {/* Gold hairline at the bottom */}
      <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[#b8860b]/60 dark:via-amber-300/40 to-transparent pointer-events-none" />

      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-10">
        <div className="flex items-center justify-between h-[76px]">
          {/* BRAND LOGO */}
          <button
            onClick={() => handleNavigation("/")}
            className="flex items-center gap-3 group text-left"
          >
            <div className="relative w-11 h-11 rounded-full p-[2px] bg-gradient-to-br from-[#e0a82e] via-[#c2185b] to-[#5b2a6e] dark:from-amber-300 dark:via-rose-500 dark:to-violet-700 shadow-lg shadow-purple-900/20 group-hover:rotate-12 transition-all duration-300">
              <div className="w-full h-full rounded-full bg-[#2a1238] dark:bg-[#140a24] flex items-center justify-center">
                <Sparkles className="w-5 h-5 text-amber-300" />
              </div>
              <span className="absolute -top-0.5 -right-0.5 w-3 h-3 bg-[#c2185b] rounded-full border-2 border-[#fbf5ea] dark:border-[#0d0716]" />
            </div>

            <div>
              <h1 className="text-2xl font-black font-serif italic tracking-tight leading-none bg-gradient-to-r from-[#2a1238] to-[#9c1347] dark:from-amber-200 dark:to-rose-300 bg-clip-text text-transparent">
                Naju
              </h1>
              {/* <p className="text-[10px] font-bold uppercase tracking-[0.24em] text-[#c2185b] mt-1.5">
                Academy
              </p> */}
            </div>
          </button>

          {/* DESKTOP NAVIGATION */}
          <nav className="hidden md:flex items-center gap-1.5 p-1.5 rounded-full bg-[#2a1238]/5 dark:bg-white/5 border border-[#b8860b]/25 dark:border-amber-300/15">
            {/* Home */}
            <button
              onClick={() => handleNavigation("/")}
              className={`px-5 py-2 rounded-full text-sm font-bold tracking-wide transition-all ${
                isActive("/") ? activePill : idlePill
              }`}
            >
              Home
            </button>

            {/* Courses */}
            <button
              onClick={() => handleNavigation("")}
              className={`px-5 py-2 rounded-full text-sm font-bold tracking-wide flex items-center gap-2 transition-all ${
                isActive("") ? activePill : idlePill
              }`}
            >
              <BookOpen
                className={`w-4 h-4 ${
                  isActive("")
                    ? "text-[#2a1238]"
                    : "text-[#c2185b] dark:text-rose-400"
                }`}
              />
              Courses
            </button>

            {/* Shop */}
            <a
              href="https://naju-phi.vercel.app"
              target="_blank"
              rel="noopener noreferrer"
              className={`px-5 py-2 rounded-full text-sm font-bold tracking-wide flex items-center gap-2 transition-all ${idlePill}`}
            >
              <ShoppingBag className="w-4 h-4 text-[#c2185b] dark:text-rose-400" />
              Shop
            </a>
          </nav>

          {/* RIGHT SIDE ACTIONS */}
          <div className="flex items-center gap-2.5 sm:gap-3">
            {/* THEME TOGGLE BUTTON */}
            <button
              onClick={toggleTheme}
              className="w-11 h-11 flex items-center justify-center rounded-full bg-white/70 dark:bg-white/5 border border-[#b8860b]/40 dark:border-amber-300/25 text-[#5b2a6e] dark:text-amber-300 hover:border-[#c2185b] dark:hover:border-rose-400 hover:shadow-lg hover:shadow-amber-500/20 transition-all active:scale-95"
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
              className="md:hidden w-11 h-11 flex items-center justify-center rounded-full bg-gradient-to-br from-[#2a1238] to-[#4a1d5e] dark:from-[#241238] dark:to-[#3a1550] text-amber-300 border border-amber-300/30 hover:brightness-110 transition-all active:scale-95"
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
        <div className="md:hidden border-t border-[#b8860b]/25 dark:border-amber-300/15 bg-[#fbf5ea] dark:bg-[#0d0716] px-5 py-5 transition-colors duration-300">
          <div className="max-w-7xl mx-auto space-y-2">
            {/* Home Link */}
            <button
              onClick={() => handleNavigation("/")}
              className={`w-full flex items-center justify-between px-5 py-4 rounded-2xl text-sm font-bold transition-all ${
                isActive("/")
                  ? activePill
                  : "bg-white/70 dark:bg-white/5 border border-[#b8860b]/20 dark:border-amber-300/10 text-[#2a1238] dark:text-violet-100 hover:border-[#c2185b]/50 dark:hover:border-rose-400/40"
              }`}
            >
              Home
              <ArrowRight className="w-4 h-4" />
            </button>

            {/* Courses Link */}
            <button
              onClick={() => handleNavigation("")}
              className={`w-full flex items-center justify-between px-5 py-4 rounded-2xl text-sm font-bold transition-all ${
                isActive("")
                  ? activePill
                  : "bg-white/70 dark:bg-white/5 border border-[#b8860b]/20 dark:border-amber-300/10 text-[#2a1238] dark:text-violet-100 hover:border-[#c2185b]/50 dark:hover:border-rose-400/40"
              }`}
            >
              <span className="flex items-center gap-3">
                <BookOpen className="w-4 h-4 text-[#c2185b] dark:text-rose-400" />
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
              className="w-full flex items-center justify-between px-5 py-4 rounded-2xl text-sm font-bold transition-all bg-white/70 dark:bg-white/5 border border-[#b8860b]/20 dark:border-amber-300/10 text-[#2a1238] dark:text-violet-100 hover:border-[#c2185b]/50 dark:hover:border-rose-400/40"
            >
              <span className="flex items-center gap-3">
                <ShoppingBag className="w-4 h-4 text-[#c2185b] dark:text-rose-400" />
                Shop
              </span>
              <ArrowRight className="w-4 h-4" />
            </a>

            {/* Theme Toggle */}
            <div className="pt-2">
              <button
                onClick={toggleTheme}
                className="w-full flex items-center justify-between px-5 py-4 rounded-2xl bg-gradient-to-br from-[#2a1238] to-[#4a1d5e] dark:from-[#241238] dark:to-[#3a1550] border border-amber-300/20 text-violet-100 text-sm font-bold shadow-md"
              >
                <span className="flex items-center gap-3">
                  {isDark ? (
                    <Sun className="w-4 h-4 text-amber-300" />
                  ) : (
                    <Moon className="w-4 h-4 text-amber-300" />
                  )}
                  <span>Appearance</span>
                </span>
                <span className="text-xs uppercase tracking-wider text-amber-200/80 font-semibold">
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