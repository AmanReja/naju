import React from "react";
import {
  ArrowRight,
  Sparkles,
  BookOpen,
  ShoppingBag,
  Star,
  Play,
  WandSparkles,
} from "lucide-react";
import { useNavigate } from "react-router-dom";
import Magicvideo from "../assets/videos/magic.mp4";
import { useSettings } from "../Context/SettingsContext";

export default function HeroSection() {
  const navigate = useNavigate();
  const { setting } = useSettings();
  const isDark = setting?.theme === "dark";

  return (
    <section
      className={`${
        isDark ? "dark" : ""
      } relative overflow-hidden bg-gradient-to-b from-[#f6ecd6] via-[#eee0be] to-[#e4ce9f] dark:from-[#070a14] dark:via-[#0d1326] dark:to-[#070a14] text-[#2b1b12] dark:text-[#fdf5e6] transition-colors duration-300`}
    >
      {/* Wizarding World Google Fonts & Animations */}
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

        @keyframes hpHeroFadeUp {
          from {
            opacity: 0;
            transform: translateY(20px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        @keyframes hpHeroFloatA {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-9px); }
        }
        @keyframes hpHeroFloatB {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(9px); }
        }
        @keyframes hpSpinSlow {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
        .hp-fade-up {
          opacity: 0;
          animation: hpHeroFadeUp 0.75s cubic-bezier(0.22, 1, 0.36, 1) forwards;
        }
        .hp-delay-1 { animation-delay: 0.08s; }
        .hp-delay-2 { animation-delay: 0.18s; }
        .hp-delay-3 { animation-delay: 0.28s; }
        .hp-delay-4 { animation-delay: 0.38s; }
        .hp-delay-5 { animation-delay: 0.48s; }

        .hp-float-a {
          animation: hpHeroFloatA 4.5s ease-in-out infinite;
        }
        .hp-float-b {
          animation: hpHeroFloatB 5.2s ease-in-out infinite;
        }
        .hp-spin-slow {
          animation: hpSpinSlow 28s linear infinite;
        }

        @media (prefers-reduced-motion: reduce) {
          .hp-fade-up {
            opacity: 1;
            animation: none;
          }
          .hp-float-a,
          .hp-float-b,
          .hp-spin-slow {
            animation: none;
          }
        }
      `}</style>

      {/* Candlelight & starry Great Hall glows */}
      <div className="pointer-events-none absolute -top-24 left-1/2 -translate-x-1/2 w-[900px] h-[600px] bg-[radial-gradient(ellipse_at_top,rgba(184,134,11,0.22),transparent_65%)] dark:bg-[radial-gradient(ellipse_at_top,rgba(251,191,36,0.16),transparent_65%)]" />
      <div className="pointer-events-none absolute bottom-0 right-0 w-[420px] h-[420px] bg-[#740001]/10 dark:bg-[#740001]/25 rounded-full blur-[120px]" />
      <div className="pointer-events-none absolute top-1/3 -left-24 w-[320px] h-[320px] bg-[#1a472a]/10 dark:bg-indigo-600/20 rounded-full blur-[110px]" />
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(#2b1b12_0.75px,transparent_0.75px)] dark:bg-[radial-gradient(#fef3c7_0.75px,transparent_0.75px)] [background-size:28px_28px] opacity-[0.04] dark:opacity-[0.06]" />

      {/* Floating celestial wizarding symbols */}
      <span className="pointer-events-none absolute top-14 left-[8%] text-4xl text-[#9e741f]/25 dark:text-amber-300/15 select-none -rotate-12">
        ✦
      </span>
      <span className="pointer-events-none absolute top-28 right-[10%] text-5xl text-[#740001]/20 dark:text-amber-200/15 select-none rotate-12">
        ☽
      </span>
      <span className="pointer-events-none absolute bottom-24 left-[12%] text-4xl text-[#9e741f]/20 dark:text-amber-300/15 select-none rotate-[10deg]">
        ✧
      </span>
      <span className="pointer-events-none absolute bottom-16 right-[6%] text-4xl text-[#740001]/20 dark:text-amber-200/15 select-none -rotate-6">
        ⋆
      </span>

      <div className="relative max-w-7xl mx-auto px-5 sm:px-8 lg:px-10 py-16 lg:py-24">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-14 lg:gap-16 items-center">
          {/* LEFT CONTENT */}
          <div className="relative z-10">
            {/* Top Wizarding Seal Badge */}
            <div className="hp-fade-up hp-delay-1 inline-flex items-center gap-2.5 bg-[#fbf4e4]/80 dark:bg-white/5 backdrop-blur-md border border-[#b8860b]/45 dark:border-amber-300/30 rounded-full px-4 py-2 mb-7 shadow-sm transition-colors">
              <Sparkles className="w-4 h-4 text-[#9e741f] dark:text-amber-300 animate-pulse" />
              <span className="hp-font-title text-[11px] sm:text-xs font-extrabold tracking-[0.2em] text-[#740001] dark:text-amber-200">
                INDIA&apos;S PREMIER MENTALISM ACADEMY
              </span>
            </div>

            {/* Heading */}
            <h1 className="hp-fade-up hp-delay-2 hp-font-display text-4xl sm:text-5xl lg:text-[62px] font-black leading-[1.1] tracking-wide">
              The Art of
              <span className="hp-font-book block mt-2 text-5xl sm:text-6xl lg:text-[74px] italic font-bold bg-gradient-to-r from-[#740001] via-[#b8860b] to-[#740001] dark:from-amber-200 dark:via-amber-400 dark:to-amber-200 bg-clip-text text-transparent">
                Impossible.
              </span>
              <span className="block text-[#2b1b12] dark:text-[#fdf5e6] mt-2 transition-colors">
                Learn Mentalism.
              </span>
            </h1>

            {/* Divider ornament */}
            <div className="hp-fade-up hp-delay-3 flex items-center gap-3 mt-6">
              <span className="h-px w-16 bg-gradient-to-r from-transparent to-[#9e741f] dark:to-amber-300" />
              <Sparkles className="w-4 h-4 text-[#9e741f] dark:text-amber-300" />
              <span className="h-px w-16 bg-gradient-to-l from-transparent to-[#9e741f] dark:to-amber-300" />
            </div>

            {/* Description */}
            <p className="hp-fade-up hp-delay-3 hp-font-book mt-6 text-lg sm:text-xl font-semibold text-[#5c4030] dark:text-slate-300 leading-8 max-w-xl transition-colors">
              Turn curiosity into extraordinary performances. Discover
              professional magic tricks, master illusion techniques, and learn
              from experienced magicians at NajuMagic Academy.
            </p>

            {/* Buttons */}
            <div className="hp-fade-up hp-delay-4 flex flex-col sm:flex-row gap-4 mt-9">
              <button
                type="button"
                // onClick={() => navigate("/courses")}
                className="hp-font-title group flex items-center justify-center gap-3 px-7 py-4 rounded-full border border-[#e5c158] bg-gradient-to-r from-[#740001] via-[#9b111e] to-[#740001] dark:from-[#b8860b] dark:via-[#e0b23c] dark:to-[#b8860b] text-[#fdf5e6] dark:text-[#1d1208] font-black text-xs sm:text-sm tracking-wider shadow-xl shadow-[#740001]/30 dark:shadow-amber-500/20 hover:brightness-110 hover:-translate-y-0.5 transition-all duration-300 active:scale-95"
              >
                <BookOpen className="w-5 h-5 text-amber-300 dark:text-[#1d1208]" />
                Explore Courses
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </button>

              <a
                href="https://naju-phi.vercel.app"
                target="_blank"
                rel="noopener noreferrer"
                className="hp-font-title flex items-center justify-center gap-3 px-7 py-4 rounded-full border-2 border-[#740001]/45 dark:border-amber-300/40 bg-[#fbf4e4]/70 dark:bg-white/5 text-[#740001] dark:text-amber-200 font-bold text-xs sm:text-sm tracking-wider hover:bg-[#740001] hover:text-[#fdf5e6] dark:hover:bg-amber-400/15 hover:border-[#740001] dark:hover:border-amber-300 hover:-translate-y-0.5 transition-all duration-300 active:scale-95"
              >
                <ShoppingBag className="w-5 h-5" />
                Shop Magic Props
              </a>
            </div>

            {/* Social proof */}
            <div className="hp-fade-up hp-delay-5 mt-12 pt-8 border-t border-[#b8860b]/35 dark:border-amber-300/20 transition-colors">
              <div className="flex flex-wrap items-center gap-8">
                <div>
                  <h3 className="hp-font-title text-2xl sm:text-3xl font-black text-[#2b1b12] dark:text-[#fdf5e6]">
                    12.5K
                    <span className="text-[#740001] dark:text-amber-400">+</span>
                  </h3>
                  <p className="hp-font-book text-sm font-bold tracking-wide text-[#7a5a42] dark:text-slate-400 mt-1">
                    Students Trained
                  </p>
                </div>

                <div className="w-px h-12 bg-[#b8860b]/35 dark:bg-amber-300/20" />

                <div>
                  <h3 className="hp-font-title text-2xl sm:text-3xl font-black text-[#2b1b12] dark:text-[#fdf5e6]">
                    80
                    <span className="text-[#740001] dark:text-amber-400">+</span>
                  </h3>
                  <p className="hp-font-book text-sm font-bold tracking-wide text-[#7a5a42] dark:text-slate-400 mt-1">
                    Magic Techniques
                  </p>
                </div>

                <div className="w-px h-12 bg-[#b8860b]/35 dark:bg-amber-300/20" />

                <div>
                  <div className="flex items-center gap-1.5">
                    <h3 className="hp-font-title text-2xl sm:text-3xl font-black text-[#2b1b12] dark:text-[#fdf5e6]">
                      4.9
                    </h3>
                    <Star className="w-5 h-5 fill-[#c99a2e] text-[#c99a2e]" />
                  </div>
                  <p className="hp-font-book text-sm font-bold tracking-wide text-[#7a5a42] dark:text-slate-400 mt-1">
                    Academy Rating
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* RIGHT MEDIA SECTION */}
          <div className="relative max-w-xl mx-auto w-full lg:ml-auto">
            {/* Decorative arcane shapes */}
            <div className="hp-spin-slow pointer-events-none absolute -top-8 -right-8 w-36 h-36 border-[3px] border-dashed border-[#b8860b]/55 dark:border-amber-300/30 rounded-full" />
            <div className="pointer-events-none absolute -bottom-8 -left-8 w-40 h-40 bg-gradient-to-br from-[#740001]/20 to-[#c99a2e]/20 dark:from-[#740001]/30 dark:to-amber-400/15 rounded-full blur-sm" />

            {/* Main video container — Hogwarts Gothic Arch Frame */}
            <div className="group relative z-10 rounded-t-[170px] rounded-b-[32px] p-[3px] bg-gradient-to-b from-[#d4af37] via-[#740001] to-[#9e741f] dark:from-amber-300 dark:via-[#9e1b24] dark:to-amber-500 shadow-2xl shadow-[#2b1b12]/35 dark:shadow-black/80">
              <div className="relative rounded-t-[167px] rounded-b-[29px] overflow-hidden bg-[#0b1020]">
                <video
                  autoPlay
                  loop
                  muted
                  playsInline
                  src={Magicvideo}
                  className="w-full h-[420px] sm:h-[540px] object-cover object-center transition-transform duration-700 group-hover:scale-105"
                />

                {/* Video overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-[#070a14]/95 via-[#0d1326]/35 to-transparent" />

                {/* Video text content */}
                <div className="absolute bottom-0 left-0 right-0 p-7 sm:p-9">
                  <div className="hp-font-title inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-gradient-to-r from-[#d4af37] to-[#f0c85a] text-[#1d1208] text-[10px] font-black uppercase tracking-widest mb-4 shadow-md">
                    <WandSparkles className="w-3.5 h-3.5" />
                    Discover the extraordinary
                  </div>

                  <h2 className="hp-font-display text-2xl sm:text-3xl font-black text-[#fdf5e6] leading-tight">
                    Every Great Magician
                    <span className="hp-font-book block text-3xl sm:text-4xl text-amber-300 italic font-bold mt-1">
                      Starts Somewhere.
                    </span>
                  </h2>

                  <p className="hp-font-book text-amber-100/85 text-base font-semibold mt-2 max-w-sm">
                    Your journey into the world of magic starts here.
                  </p>
                </div>
              </div>
            </div>

            {/* Floating masterclass parchment card */}
            <div className="hp-float-a absolute z-20 -left-5 sm:-left-10 top-24 bg-[#fbf4e4]/95 dark:bg-[#11182c]/95 backdrop-blur-md rounded-2xl p-4 shadow-xl border border-[#b8860b]/45 dark:border-amber-300/25 max-w-[210px] transition-colors">
              <div className="flex items-center gap-3">
                <div className="w-11 h-11 rounded-full bg-gradient-to-br from-[#740001] to-[#b8860b] flex items-center justify-center shrink-0">
                  <Play className="w-4 h-4 text-[#fdf5e6] fill-[#fdf5e6]" />
                </div>
                <div>
                  <p className="hp-font-title text-xs font-black text-[#2b1b12] dark:text-[#fdf5e6]">
                    Expert Classes
                  </p>
                  <p className="hp-font-book text-xs font-bold text-[#7a5a42] dark:text-amber-200/75 mt-1">
                    Learn from masters
                  </p>
                </div>
              </div>
            </div>

            {/* Floating bottom spell card */}
            <div className="hp-float-b absolute z-20 -right-3 sm:-right-7 bottom-20 bg-gradient-to-br from-[#4a0404] via-[#740001] to-[#2b0505] dark:from-[#161f3b] dark:to-[#0c1122] text-[#fdf5e6] rounded-2xl p-4 shadow-2xl border border-[#d4af37]/40 max-w-[205px] transition-colors">
              <div className="flex items-center gap-2 mb-2">
                <Sparkles className="w-4 h-4 text-amber-300" />
                <span className="hp-font-title text-[11px] font-black tracking-wide">
                  Magic Collection
                </span>
              </div>
              <p className="hp-font-book text-sm font-semibold text-amber-100/85 leading-5">
                Professional props, secret gimmicks and performance kits.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}