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

export default function HeroSection() {
  const navigate = useNavigate();

  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-[#fbf5ea] via-[#f6ecdc] to-[#efe2cc] dark:from-[#0d0716] dark:via-[#140a24] dark:to-[#0a0512] text-[#2a1238] dark:text-[#f5ecff] transition-colors duration-300">

      {/* Spotlight beams */}
      <div className="absolute -top-24 left-1/2 -translate-x-1/2 w-[900px] h-[600px] bg-[radial-gradient(ellipse_at_top,rgba(212,160,23,0.25),transparent_65%)] dark:bg-[radial-gradient(ellipse_at_top,rgba(250,204,21,0.18),transparent_65%)] pointer-events-none" />
      <div className="absolute bottom-0 right-0 w-[420px] h-[420px] bg-rose-400/15 dark:bg-fuchsia-600/15 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute top-1/3 -left-24 w-[320px] h-[320px] bg-violet-400/15 dark:bg-violet-600/20 rounded-full blur-[110px] pointer-events-none" />

      {/* Floating card suits */}
      <span className="absolute top-14 left-[8%] text-5xl text-[#b8860b]/20 dark:text-amber-300/10 select-none pointer-events-none rotate-[-12deg]">♠</span>
      <span className="absolute top-28 right-[10%] text-6xl text-rose-700/20 dark:text-rose-400/10 select-none pointer-events-none rotate-[14deg]">♥</span>
      <span className="absolute bottom-24 left-[12%] text-6xl text-rose-700/15 dark:text-rose-400/10 select-none pointer-events-none rotate-[10deg]">♦</span>
      <span className="absolute bottom-16 right-[6%] text-5xl text-[#b8860b]/20 dark:text-amber-300/10 select-none pointer-events-none rotate-[-8deg]">♣</span>

      <div className="relative max-w-7xl mx-auto px-5 sm:px-8 lg:px-10 py-16 lg:py-24">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-14 lg:gap-16 items-center">

          {/* LEFT CONTENT */}
          <div className="relative z-10">

            {/* Top badge */}
            <div className="inline-flex items-center gap-2 bg-[#2a1238]/5 dark:bg-white/5 backdrop-blur border border-[#b8860b]/40 dark:border-amber-300/30 rounded-full px-4 py-2 mb-7 transition-colors">
              <Sparkles className="w-4 h-4 text-[#b8860b] dark:text-amber-300" />
              <span className="text-xs sm:text-sm font-bold tracking-[0.18em] text-[#5b2a6e] dark:text-amber-200">
                INDIA'S PREMIER MAGIC ACADEMY
              </span>
            </div>

            {/* Heading */}
            <h1 className="text-5xl sm:text-6xl lg:text-[68px] font-black leading-[1.08] tracking-tight font-serif">
              The Art of
              <span className="block mt-2 italic bg-gradient-to-r from-[#b8860b] via-[#e0a82e] to-[#c2185b] dark:from-amber-200 dark:via-amber-400 dark:to-rose-400 bg-clip-text text-transparent">
                Impossible.
              </span>
              <span className="block text-[#2a1238] dark:text-white mt-2 transition-colors">
                Learn Magic.
              </span>
            </h1>

            {/* Divider ornament */}
            <div className="flex items-center gap-3 mt-6">
              <span className="h-px w-16 bg-gradient-to-r from-transparent to-[#b8860b] dark:to-amber-300" />
              <Sparkles className="w-4 h-4 text-[#b8860b] dark:text-amber-300" />
              <span className="h-px w-16 bg-gradient-to-l from-transparent to-[#b8860b] dark:to-amber-300" />
            </div>

            {/* Description */}
            <p className="mt-6 text-base sm:text-lg text-[#5a4668] dark:text-violet-200/80 leading-8 max-w-xl transition-colors">
              Turn curiosity into extraordinary performances. Discover
              professional magic tricks, master illusion techniques, and
              learn from experienced magicians at NajuMagic Academy.
            </p>

            {/* Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 mt-9">

              <button
                type="button"
                // onClick={() => navigate("/courses")}
                className="group flex items-center justify-center gap-3 px-7 py-4 rounded-full bg-gradient-to-r from-[#b8860b] via-[#e0a82e] to-[#f0c24b] text-[#2a1238] font-bold text-sm shadow-xl shadow-amber-600/30 dark:shadow-amber-400/20 hover:brightness-110 hover:-translate-y-0.5 transition-all duration-300 active:scale-95"
              >
                <BookOpen className="w-5 h-5" />
                Explore Courses
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </button>

              <a
                href="https://naju-phi.vercel.app"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-3 px-7 py-4 rounded-full border-2 border-[#c2185b]/50 dark:border-rose-400/50 text-[#9c1347] dark:text-rose-200 font-bold text-sm hover:bg-[#c2185b] hover:text-white dark:hover:bg-rose-500/20 hover:border-[#c2185b] dark:hover:border-rose-400 transition-all duration-300 active:scale-95"
              >
                <ShoppingBag className="w-5 h-5" />
                Shop Magic Props
              </a>

            </div>

            {/* Social proof */}
            <div className="mt-12 pt-8 border-t border-[#b8860b]/30 dark:border-amber-300/15 transition-colors">
              <div className="flex flex-wrap items-center gap-8">

                <div>
                  <h3 className="text-3xl font-black font-serif text-[#2a1238] dark:text-white">
                    12.5K<span className="text-[#c2185b] dark:text-rose-400">+</span>
                  </h3>
                  <p className="text-xs font-semibold tracking-wide text-[#7a6688] dark:text-violet-300/70 mt-1">
                    Students Trained
                  </p>
                </div>

                <div className="w-px h-12 bg-[#b8860b]/30 dark:bg-amber-300/15" />

                <div>
                  <h3 className="text-3xl font-black font-serif text-[#2a1238] dark:text-white">
                    80<span className="text-[#c2185b] dark:text-rose-400">+</span>
                  </h3>
                  <p className="text-xs font-semibold tracking-wide text-[#7a6688] dark:text-violet-300/70 mt-1">
                    Magic Techniques
                  </p>
                </div>

                <div className="w-px h-12 bg-[#b8860b]/30 dark:bg-amber-300/15" />

                <div>
                  <div className="flex items-center gap-1">
                    <h3 className="text-3xl font-black font-serif text-[#2a1238] dark:text-white">
                      4.9
                    </h3>
                    <Star className="w-5 h-5 fill-[#e0a82e] text-[#e0a82e]" />
                  </div>
                  <p className="text-xs font-semibold tracking-wide text-[#7a6688] dark:text-violet-300/70 mt-1">
                    Academy Rating
                  </p>
                </div>

              </div>
            </div>
          </div>

          {/* RIGHT MEDIA SECTION */}
          <div className="relative max-w-xl mx-auto w-full lg:ml-auto">

            {/* Decorative shapes */}
            <div className="absolute -top-8 -right-8 w-36 h-36 border-[3px] border-dashed border-[#b8860b]/50 dark:border-amber-300/30 rounded-full" />
            <div className="absolute -bottom-8 -left-8 w-40 h-40 bg-gradient-to-br from-[#c2185b]/20 to-[#b8860b]/20 dark:from-fuchsia-500/20 dark:to-amber-400/10 rounded-full blur-sm" />

            {/* Main video container — arched "stage" frame */}
            <div className="relative z-10 rounded-t-[160px] rounded-b-[32px] p-[3px] bg-gradient-to-b from-[#e0a82e] via-[#c2185b] to-[#5b2a6e] dark:from-amber-300 dark:via-rose-500 dark:to-violet-700 shadow-2xl shadow-purple-900/30 dark:shadow-black/70">
              <div className="relative rounded-t-[157px] rounded-b-[29px] overflow-hidden bg-[#140a24]">

                <video
                  autoPlay
                  loop
                  muted
                  playsInline
                  src={Magicvideo}
                  className="w-full h-[420px] sm:h-[540px] object-cover object-center"
                />

                {/* Video overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-[#0d0716]/95 via-[#2a1238]/30 to-transparent" />

                {/* Video text content */}
                <div className="absolute bottom-0 left-0 right-0 p-7 sm:p-9">

                  <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-gradient-to-r from-[#e0a82e] to-[#f0c24b] text-[#2a1238] text-[10px] font-black uppercase tracking-widest mb-4">
                    <WandSparkles className="w-3.5 h-3.5" />
                    Discover the extraordinary
                  </div>

                  <h2 className="text-3xl sm:text-4xl font-black text-white leading-tight font-serif">
                    Every Great Magician
                    <span className="block text-amber-300 italic">
                      Starts Somewhere.
                    </span>
                  </h2>

                  <p className="text-violet-200/80 text-sm mt-3 max-w-sm">
                    Your journey into the world of magic starts here.
                  </p>

                </div>
              </div>
            </div>

            {/* Floating masterclass card */}
            <div className="absolute z-20 -left-5 sm:-left-10 top-24 bg-white/90 dark:bg-[#1c0f30]/90 backdrop-blur rounded-2xl p-4 shadow-xl border border-[#b8860b]/30 dark:border-amber-300/20 max-w-[205px] transition-colors">
              <div className="flex items-center gap-3">
                <div className="w-11 h-11 rounded-full bg-gradient-to-br from-[#e0a82e] to-[#c2185b] flex items-center justify-center">
                  <Play className="w-5 h-5 text-white fill-white" />
                </div>
                <div>
                  <p className="text-xs font-black text-[#2a1238] dark:text-white">
                    Expert Classes
                  </p>
                  <p className="text-[10px] text-[#7a6688] dark:text-violet-300/70 mt-1">
                    Learn from masters
                  </p>
                </div>
              </div>
            </div>

            {/* Floating bottom card */}
            <div className="absolute z-20 -right-3 sm:-right-7 bottom-20 bg-gradient-to-br from-[#2a1238] to-[#4a1d5e] dark:from-[#241238] dark:to-[#3a1550] text-white rounded-2xl p-4 shadow-xl border border-amber-300/20 max-w-[190px] transition-colors">
              <div className="flex items-center gap-2 mb-2">
                <Sparkles className="w-4 h-4 text-amber-300" />
                <span className="text-xs font-bold tracking-wide">
                  Magic Collection
                </span>
              </div>
              <p className="text-[11px] text-violet-200/80 leading-5">
                Professional props, secret gimmicks and performance kits.
              </p>
            </div>

          </div>
        </div>
      </div>

      {/* Bottom decorative strip */}
      {/* <div className="relative bg-[#2a1238] dark:bg-[#07030d] py-4 border-t border-amber-300/10 overflow-hidden">
        <div className="max-w-7xl mx-auto px-5 flex flex-wrap justify-center sm:justify-between items-center gap-4 text-amber-100/80 text-xs font-bold uppercase tracking-[0.2em]">
          <span>Learn</span>
          <Sparkles className="w-4 h-4 text-amber-300" />
          <span>Practice</span>
          <Sparkles className="w-4 h-4 text-amber-300" />
          <span>Perform</span>
          <Sparkles className="w-4 h-4 text-amber-300" />
          <span>Believe in Magic</span>
        </div>
      </div> */}

    </section>
  );
}