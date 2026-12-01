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
    <section className="relative overflow-hidden bg-[#f8f6f0] dark:bg-[#0c0c14] text-[#17172b] dark:text-white transition-colors duration-300">

      {/* Background decoration */}
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-amber-200/20 dark:bg-amber-500/10 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-[350px] h-[350px] bg-orange-200/20 dark:bg-orange-500/10 rounded-full blur-[100px] pointer-events-none" />

      <div className="relative max-w-7xl mx-auto px-5 sm:px-8 lg:px-10 py-16 lg:py-24">

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-14 lg:gap-16 items-center">

          {/* LEFT CONTENT */}
          <div className="relative z-10">

            {/* Top badge */}
            <div className="inline-flex items-center gap-2 bg-white dark:bg-[#17172b] border border-amber-200 dark:border-amber-400/20 rounded-full px-4 py-2 shadow-sm mb-7 transition-colors">
              <Sparkles className="w-4 h-4 text-amber-500" />
              <span className="text-xs sm:text-sm font-bold tracking-wide text-[#49445b] dark:text-amber-200/90">
                INDIA'S PREMIER MAGIC ACADEMY
              </span>
            </div>

            {/* Heading */}
            <h1 className="text-5xl sm:text-6xl lg:text-[68px] font-black leading-[1.08] tracking-tight">
              The Art of
              <span className="block text-[#d97735] italic font-serif mt-2">
                Impossible.
              </span>
              <span className="block text-[#17172b] dark:text-white mt-2 transition-colors">
                Learn Magic.
              </span>
            </h1>

            {/* Description */}
            <p className="mt-7 text-base sm:text-lg text-gray-600 dark:text-gray-300 leading-8 max-w-xl transition-colors">
              Turn curiosity into extraordinary performances. Discover
              professional magic tricks, master illusion techniques, and
              learn from experienced magicians at NajuMagic Academy.
            </p>

            {/* Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 mt-9">

              <button
                type="button"
                // onClick={() => navigate("/courses")}
                className="group flex items-center justify-center gap-3 px-7 py-4 rounded-xl bg-[#17172b] dark:bg-amber-400 text-white dark:text-[#0c0c14] font-bold text-sm shadow-xl shadow-indigo-950/15 dark:shadow-amber-500/10 hover:bg-[#292943] dark:hover:bg-amber-300 transition-all duration-300 active:scale-95"
              >
                <BookOpen className="w-5 h-5 text-amber-400 dark:text-[#0c0c14]" />
                Explore Courses
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </button>

              <a
                type="button"
                 href="https://naju-phi.vercel.app"
              target="_blank"
                className="flex items-center justify-center gap-3 px-7 py-4 rounded-xl border-2 border-[#17172b]/15 dark:border-white/20 text-[#17172b] dark:text-white font-bold text-sm hover:bg-white dark:hover:bg-white/10 hover:border-amber-500 dark:hover:border-amber-400 transition-all duration-300 active:scale-95"
              >
                <ShoppingBag className="w-5 h-5 text-[#d97735]" />
                Shop Magic Props
              </a>

            </div>

            {/* Social proof */}
            <div className="mt-12 pt-8 border-t border-gray-200 dark:border-white/10 transition-colors">

              <div className="flex flex-wrap items-center gap-8">

                <div>
                  <h3 className="text-3xl font-black text-[#17172b] dark:text-white">
                    12.5K<span className="text-[#d97735]">+</span>
                  </h3>
                  <p className="text-xs font-semibold text-gray-500 dark:text-gray-400 mt-1">
                    Students Trained
                  </p>
                </div>

                <div className="w-px h-12 bg-gray-200 dark:bg-white/10" />

                <div>
                  <h3 className="text-3xl font-black text-[#17172b] dark:text-white">
                    80<span className="text-[#d97735]">+</span>
                  </h3>
                  <p className="text-xs font-semibold text-gray-500 dark:text-gray-400 mt-1">
                    Magic Techniques
                  </p>
                </div>

                <div className="w-px h-12 bg-gray-200 dark:bg-white/10" />

                <div>
                  <div className="flex items-center gap-1">
                    <h3 className="text-3xl font-black text-[#17172b] dark:text-white">
                      4.9
                    </h3>
                    <Star className="w-5 h-5 fill-amber-400 text-amber-400" />
                  </div>
                  <p className="text-xs font-semibold text-gray-500 dark:text-gray-400 mt-1">
                    Academy Rating
                  </p>
                </div>

              </div>
            </div>
          </div>

          {/* RIGHT MEDIA SECTION */}
          <div className="relative max-w-xl mx-auto w-full lg:ml-auto">

            {/* Decorative background shape */}
            <div className="absolute -top-8 -right-8 w-36 h-36 border-[18px] border-amber-300/30 dark:border-amber-400/20 rounded-full" />
            <div className="absolute -bottom-8 -left-8 w-40 h-40 bg-[#d97735]/10 dark:bg-[#d97735]/20 rounded-full" />

            {/* Main video container */}
            <div className="relative z-10 rounded-[32px] overflow-hidden bg-[#17172b] shadow-2xl shadow-gray-900/20 dark:shadow-black/60 border border-transparent dark:border-white/10">

              <video
                autoPlay
                loop
                muted
                playsInline
                src={Magicvideo}
                className="w-full h-[420px] sm:h-[540px] object-cover object-center"
              />

              {/* Video overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-[#0c0c14]/95 via-[#111122]/40 to-transparent" />

              {/* Video text content */}
              <div className="absolute bottom-0 left-0 right-0 p-7 sm:p-9">

                <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-amber-400 text-[#17172b] text-[10px] font-black uppercase tracking-widest mb-4">
                  <WandSparkles className="w-3.5 h-3.5" />
                  Discover the extraordinary
                </div>

                <h2 className="text-3xl sm:text-4xl font-black text-white leading-tight">
                  Every Great Magician
                  <span className="block text-amber-400 font-serif italic">
                    Starts Somewhere.
                  </span>
                </h2>

                <p className="text-gray-300 text-sm mt-3 max-w-sm">
                  Your journey into the world of magic starts here.
                </p>

              </div>
            </div>

            {/* Floating masterclass card */}
            <div className="absolute z-20 -left-5 sm:-left-10 top-12 bg-white dark:bg-[#17172b] rounded-2xl p-4 shadow-xl border border-gray-100 dark:border-white/10 max-w-[205px] transition-colors">

              <div className="flex items-center gap-3">
                <div className="w-11 h-11 rounded-xl bg-amber-100 dark:bg-amber-400/10 flex items-center justify-center">
                  <Play className="w-5 h-5 text-[#d97735] fill-[#d97735]" />
                </div>

                <div>
                  <p className="text-xs font-black text-[#17172b] dark:text-white">
                    Expert Classes
                  </p>
                  <p className="text-[10px] text-gray-500 dark:text-gray-400 mt-1">
                    Learn from masters
                  </p>
                </div>
              </div>
            </div>

            {/* Floating bottom card */}
            <div className="absolute z-20 -right-3 sm:-right-7 bottom-20 bg-[#17172b] dark:bg-[#1f1f33] text-white rounded-2xl p-4 shadow-xl border border-white/5 dark:border-white/10 max-w-[190px] transition-colors">

              <div className="flex items-center gap-2 mb-2">
                <Sparkles className="w-4 h-4 text-amber-400" />
                <span className="text-xs font-bold">
                  Magic Collection
                </span>
              </div>

              <p className="text-[11px] text-gray-300 dark:text-gray-300 leading-5">
                Professional props, secret gimmicks and performance kits.
              </p>
            </div>

          </div>
        </div>
      </div>

      {/* Bottom decorative strip */}
      {/* <div className="relative bg-[#17172b] dark:bg-[#07070d] py-4 border-t border-transparent dark:border-white/5 overflow-hidden transition-colors">
        <div className="max-w-7xl mx-auto px-5 flex flex-wrap justify-center sm:justify-between items-center gap-4 text-white/80 text-xs font-bold uppercase tracking-[0.2em]">
          <span>Learn</span>
          <Sparkles className="w-4 h-4 text-amber-400" />
          <span>Practice</span>
          <Sparkles className="w-4 h-4 text-amber-400" />
          <span>Perform</span>
          <Sparkles className="w-4 h-4 text-amber-400" />
          <span>Believe in Magic</span>
        </div>
      </div> */}

    </section>
  );
}