import React from "react";
import { useNavigate } from "react-router-dom";
import {
  ArrowRight,
  CalendarDays,
  Clock,
  Video,
  Sparkles,
  CheckCircle2,
  Award,
  Smartphone,
  Users,
  Brain,
  Lightbulb,
  Flame,
  Ticket,
  WandSparkles,
  Star,
} from "lucide-react";

import { useSettings } from "../Context/SettingsContext";

const workshopTopics = [
  "Professional Magic Tricks",
  "Real Mind Reading Techniques",
  "Real Mentalism Techniques",
  "How to use Psychology",
  "How to impress your audience",
  "Stage & Social Performance Skills",
];

const workshopFeatures = [
  {
    icon: Users,
    title: "Live Training",
    description: "Interactive live workshop",
  },
  {
    icon: Award,
    title: "Certificate",
    description: "Certificate available",
  },
  {
    icon: Smartphone,
    title: "Academy App",
    description: "Access via Naju Magic Academy",
  },
];

const WorkshopFeature = () => {
  const navigate = useNavigate();
  const { setting } = useSettings();
  const isDark = setting?.theme === "dark";

  const handleRegister = () => {
    navigate("/register-workshop");
  };

  return (
    <section
      className={`${
        isDark ? "dark" : ""
      } relative overflow-hidden bg-gradient-to-b from-[#f6ecd6] via-[#eee0be] to-[#e4ce9f] dark:from-[#070a14] dark:via-[#0d1326] dark:to-[#070a14] px-5 py-16 md:py-24 transition-colors duration-300`}
    >
      {/* Wizarding World Google Fonts + Scoped Keyframes */}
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

        @keyframes robotFloat {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-12px); }
        }
        @keyframes shadowPulse {
          0%, 100% { transform: scale(1); opacity: 0.45; }
          50% { transform: scale(0.84); opacity: 0.25; }
        }
        @keyframes wandWave {
          0%, 100% { transform: rotate(-6deg); }
          50% { transform: rotate(9deg); }
        }
        @keyframes orbLevitate {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-12px); }
        }
        @keyframes wingFlapL {
          0%, 100% { transform: rotate(-16deg); }
          50% { transform: rotate(18deg); }
        }
        @keyframes wingFlapR {
          0%, 100% { transform: rotate(16deg); }
          50% { transform: rotate(-18deg); }
        }
        @keyframes ringSpin {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
        @keyframes ringSpinReverse {
          from { transform: rotate(360deg); }
          to { transform: rotate(0deg); }
        }
        @keyframes eyeBlink {
          0%, 90%, 100% { transform: scaleY(1); }
          95% { transform: scaleY(0.1); }
        }
        @keyframes sparkleTwinkle {
          0%, 100% { transform: scale(0.85); opacity: 0.55; }
          50% { transform: scale(1.22); opacity: 1; }
        }
        @keyframes candleFlicker {
          0%, 100% { transform: scaleY(1) scaleX(1); opacity: 0.9; }
          50% { transform: scaleY(1.16) scaleX(0.92); opacity: 1; }
        }
        @keyframes candleFloat {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-7px); }
        }
        .robot-float {
          animation: robotFloat 4s ease-in-out infinite;
        }
        .robot-shadow {
          transform-box: fill-box;
          transform-origin: center;
          animation: shadowPulse 4s ease-in-out infinite;
        }
        .robot-wand-arm {
          transform-box: view-box;
          transform-origin: 278px 245px;
          animation: wandWave 2.8s ease-in-out infinite;
        }
        .orb-levitate {
          transform-box: fill-box;
          transform-origin: center;
          animation: orbLevitate 3s ease-in-out infinite;
        }
        .wing-flap-l {
          transform-box: view-box;
          transform-origin: 72px 180px;
          animation: wingFlapL 0.35s ease-in-out infinite;
        }
        .wing-flap-r {
          transform-box: view-box;
          transform-origin: 96px 180px;
          animation: wingFlapR 0.35s ease-in-out infinite;
        }
        .robot-ring-outer {
          transform-box: view-box;
          transform-origin: 210px 235px;
          animation: ringSpin 30s linear infinite;
        }
        .robot-ring-inner {
          transform-box: view-box;
          transform-origin: 210px 235px;
          animation: ringSpinReverse 20s linear infinite;
        }
        .robot-eye {
          transform-box: fill-box;
          transform-origin: center;
          animation: eyeBlink 4.6s ease-in-out infinite;
        }
        .robot-sparkle-1 {
          transform-box: fill-box;
          transform-origin: center;
          animation: sparkleTwinkle 2.2s ease-in-out infinite;
        }
        .robot-sparkle-2 {
          transform-box: fill-box;
          transform-origin: center;
          animation: sparkleTwinkle 2.8s ease-in-out 0.6s infinite;
        }
        .robot-sparkle-3 {
          transform-box: fill-box;
          transform-origin: center;
          animation: sparkleTwinkle 2.5s ease-in-out 1.2s infinite;
        }
        .candle-float-a {
          animation: candleFloat 4.2s ease-in-out infinite;
        }
        .candle-float-b {
          animation: candleFloat 4.8s ease-in-out 0.8s infinite;
        }
        .candle-flame {
          transform-box: fill-box;
          transform-origin: bottom center;
          animation: candleFlicker 1.4s ease-in-out infinite;
        }
      `}</style>

      {/* Great Hall candlelight & starry ambient glows */}
      <div className="pointer-events-none absolute -top-24 left-1/2 h-[600px] w-[900px] -translate-x-1/2 bg-[radial-gradient(ellipse_at_top,rgba(184,134,11,0.22),transparent_65%)] dark:bg-[radial-gradient(ellipse_at_top,rgba(251,191,36,0.16),transparent_65%)]" />
      <div className="pointer-events-none absolute -right-24 bottom-0 h-[400px] w-[400px] rounded-full bg-[#740001]/10 dark:bg-[#740001]/25 blur-[120px]" />
      <div className="pointer-events-none absolute -left-24 top-1/3 h-[340px] w-[340px] rounded-full bg-[#1a472a]/10 dark:bg-indigo-600/20 blur-[110px]" />
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(#2b1b12_0.75px,transparent_0.75px)] dark:bg-[radial-gradient(#fef3c7_0.75px,transparent_0.75px)] [background-size:28px_28px] opacity-[0.04] dark:opacity-[0.06]" />

      {/* Subtle wizarding celestial symbols */}
      <span className="pointer-events-none absolute left-[6%] top-16 -rotate-12 select-none text-4xl text-[#9e741f]/25 dark:text-amber-300/15">
        ✦
      </span>
      <span className="pointer-events-none absolute right-[7%] top-24 rotate-12 select-none text-5xl text-[#740001]/20 dark:text-amber-200/15">
        ☽
      </span>
      <span className="pointer-events-none absolute bottom-20 left-[5%] rotate-[10deg] select-none text-4xl text-[#9e741f]/20 dark:text-amber-300/15">
        ✧
      </span>

      <div className="relative mx-auto max-w-7xl">
        {/* Section heading */}
        <div className="mb-14 text-center">
          {/* Crimson Wax-Seal Urgency Pill */}
          <div className="mb-6 inline-flex items-center gap-2.5 rounded-full border border-[#c99a2e]/60 dark:border-amber-400/35 bg-[#740001] dark:bg-[#740001]/90 px-5 py-2.5 shadow-lg shadow-[#740001]/25">
            <span className="relative flex h-2.5 w-2.5">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-amber-300 opacity-75" />
              <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-amber-300" />
            </span>
            <Flame size={16} className="text-amber-300" />
            <span className="hp-font-title text-[11px] font-bold tracking-[0.16em] text-[#fdf5e6] sm:text-xs">
              HURRY UP! OFFER LEFT FOR 60 USERS NOW
            </span>
          </div>

          <div className="mb-4 flex items-center justify-center gap-2 text-[#8a6208] dark:text-amber-300">
            <span className="h-px w-10 bg-gradient-to-r from-transparent to-[#9e741f] dark:to-amber-300" />
            <Sparkles size={17} />
            <span className="hp-font-title text-xs font-extrabold uppercase tracking-[0.26em]">
              Special Live Workshop
            </span>
            <Sparkles size={17} />
            <span className="h-px w-10 bg-gradient-to-l from-transparent to-[#9e741f] dark:to-amber-300" />
          </div>

          <h2 className="hp-font-display text-3xl font-black leading-tight tracking-wide text-[#2b1b12] dark:text-[#fdf5e6] sm:text-4xl lg:text-5xl">
            Experience the Art of
            <span className="mt-2 block bg-gradient-to-r from-[#740001] via-[#b8860b] to-[#740001] dark:from-amber-200 dark:via-amber-400 dark:to-amber-200 bg-clip-text text-transparent">
              Magic &amp; Mind Reading
            </span>
          </h2>

          <p className="hp-font-book mx-auto mt-5 max-w-2xl text-lg font-semibold leading-7 text-[#5c4030] dark:text-slate-300 sm:text-xl">
            Learn professional magic, mentalism and mind reading techniques
            from the experts at Naju Magic Academy.
          </p>
        </div>

        {/* Main Parchment / Starry Great Hall Card with Antique Brass Frame */}
        <div className="rounded-[34px] bg-gradient-to-br from-[#c99a2e] via-[#740001]/70 to-[#9e741f] dark:from-amber-400/50 dark:via-[#740001]/60 dark:to-amber-500/40 p-[2px] shadow-2xl shadow-[#3b2214]/20 dark:shadow-black/70">
          <div className="relative grid items-center gap-10 rounded-[32px] bg-[#fbf4e4]/95 dark:bg-[#0e1424]/95 backdrop-blur-xl p-5 sm:p-8 lg:grid-cols-[1.12fr_0.88fr] lg:gap-12 lg:p-11 transition-colors duration-300">
            {/* Subtle corner wizarding filigree accents */}
            <span className="pointer-events-none absolute left-5 top-5 text-sm text-[#b8860b]/50 dark:text-amber-400/35">
              ✦
            </span>
            <span className="pointer-events-none absolute right-5 top-5 text-sm text-[#b8860b]/50 dark:text-amber-400/35">
              ✦
            </span>
            <span className="pointer-events-none absolute bottom-5 left-5 text-sm text-[#b8860b]/50 dark:text-amber-400/35">
              ✦
            </span>
            <span className="pointer-events-none absolute bottom-5 right-5 text-sm text-[#b8860b]/50 dark:text-amber-400/35">
              ✦
            </span>

            {/* Left content */}
            <div>
              {/* Workshop badge */}
              <div className="hp-font-title mb-5 inline-flex items-center gap-2 rounded-full border border-[#b8860b]/45 dark:border-amber-300/30 bg-[#b8860b]/15 dark:bg-amber-400/10 px-4 py-2 text-xs font-extrabold uppercase tracking-wider text-[#7a5407] dark:text-amber-300">
                <WandSparkles size={15} />
                2 Day&apos;s Live Workshop
              </div>

              <h3 className="hp-font-display text-3xl font-black leading-tight tracking-wide text-[#2b1b12] dark:text-[#fdf5e6] sm:text-4xl lg:text-[40px]">
                Magic &amp; Mind Reading
                <span className="hp-font-book mt-1 block text-4xl font-bold italic bg-gradient-to-r from-[#740001] to-[#b8860b] dark:from-amber-300 dark:to-amber-500 bg-clip-text text-transparent sm:text-5xl">
                  Masterclass
                </span>
              </h3>

              {/* Host tag */}
              <div className="mt-5 inline-flex flex-wrap items-center gap-2.5 rounded-full border border-[#b8860b]/35 dark:border-amber-300/20 bg-[#f4e8cd] dark:bg-white/5 px-5 py-2.5">
                <span className="hp-font-title text-xs sm:text-sm font-black text-[#2b1b12] dark:text-white">
                  By Tutorial Guruji
                </span>
                <span className="h-1.5 w-1.5 rotate-45 bg-[#740001] dark:bg-amber-400" />
                <span className="hp-font-title text-xs font-bold text-[#740001] dark:text-amber-300">
                  Naju Magic Academy
                </span>
              </div>

              <p className="hp-font-book mt-5 text-lg font-semibold leading-7 text-[#5c4030] dark:text-slate-300 sm:text-[19px]">
                Yeh special webinar conduct kiya ja raha hai Tutorial Guruji ke
                Founder Naju Sir dwara, Naju Magic Academy ke madhyam se.
              </p>

              {/* Spellbook Scroll Callout */}
              <div className="mt-6 rounded-2xl border border-[#b8860b]/30 dark:border-amber-400/20 bg-gradient-to-br from-[#740001]/[0.07] via-[#b8860b]/[0.08] to-transparent dark:from-[#740001]/25 dark:via-amber-400/[0.06] dark:to-transparent p-5">
                <div className="space-y-2.5 border-l-4 border-[#740001] dark:border-amber-400 pl-4">
                  <p className="hp-font-book text-xl font-bold italic leading-7 text-[#2b1b12] dark:text-[#fdf5e6] sm:text-2xl">
                    Kya aap bhi chahte hain ki log aapki baaton par believe
                    karein?
                  </p>

                  <p className="hp-font-book text-lg font-semibold leading-7 text-[#5c4030] dark:text-slate-300">
                    Kya aap bhi seekhna chahte hain real Magic aur Mind Reading
                    ka science? Toh yeh Live Webinar sirf aapke liye hai! 💥
                  </p>
                </div>
              </div>

              {/* Date and platform tiles */}
              <div className="mt-7 grid gap-4 sm:grid-cols-2">
                <div className="group flex items-center gap-4 rounded-2xl border border-[#b8860b]/30 dark:border-amber-300/20 bg-[#f4e8cd]/75 dark:bg-white/[0.04] p-4 transition-all hover:border-[#740001]/50 dark:hover:border-amber-300/50">
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-[#740001] to-[#b8860b] text-[#fdf5e6] shadow-md shadow-[#740001]/25 transition-transform group-hover:scale-105">
                    <CalendarDays size={22} />
                  </div>

                  <div>
                    <p className="hp-font-title text-[11px] font-bold uppercase tracking-wider text-[#7a5a42] dark:text-amber-200/70">
                      Workshop Date
                    </p>
                    <p className="hp-font-title mt-0.5 text-sm font-black text-[#2b1b12] dark:text-white">
                      25th Aug 26
                    </p>
                    <p className="mt-1 flex items-center gap-1.5 text-xs font-medium text-[#7a5a42] dark:text-slate-400">
                      <Clock size={13} className="text-[#740001] dark:text-amber-400" />
                      8:30 PM - 9:30 PM
                    </p>
                  </div>
                </div>

                <div className="group flex items-center gap-4 rounded-2xl border border-[#b8860b]/30 dark:border-amber-300/20 bg-[#f4e8cd]/75 dark:bg-white/[0.04] p-4 transition-all hover:border-[#1a472a]/50 dark:hover:border-emerald-400/50">
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-[#1a472a] to-[#2a623d] text-[#fdf5e6] shadow-md shadow-[#1a472a]/25 transition-transform group-hover:scale-105">
                    <Video size={22} />
                  </div>

                  <div>
                    <p className="hp-font-title text-[11px] font-bold uppercase tracking-wider text-[#7a5a42] dark:text-amber-200/70">
                      Live Platform
                    </p>
                    <p className="hp-font-title mt-0.5 text-sm font-black text-[#2b1b12] dark:text-white">
                      Google Meet
                    </p>
                    <p className="mt-1 text-xs font-medium text-[#7a5a42] dark:text-slate-400">
                      Live Online Workshop
                    </p>
                  </div>
                </div>
              </div>

              {/* Learning topics */}
              <div className="mt-8">
                <h4 className="hp-font-title flex items-center gap-2.5 text-base sm:text-lg font-black text-[#2b1b12] dark:text-[#fdf5e6]">
                  <Brain size={21} className="text-[#740001] dark:text-amber-400" />
                  Is special training mein aap seekhenge:
                </h4>

                <div className="mt-4 grid gap-3 sm:grid-cols-2">
                  {workshopTopics.map((topic) => (
                    <div
                      key={topic}
                      className="flex items-center gap-3 rounded-full border border-[#b8860b]/25 dark:border-amber-300/15 bg-[#f4e8cd]/60 dark:bg-white/[0.04] px-4 py-2.5 transition-colors hover:border-[#740001]/45 dark:hover:border-amber-300/40"
                    >
                      <CheckCircle2
                        size={18}
                        className="shrink-0 text-[#740001] dark:text-amber-400"
                      />
                      <span className="hp-font-book text-base font-bold leading-5 text-[#2b1b12] dark:text-slate-200">
                        {topic}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Audience note */}
              <div className="mt-6 flex items-start gap-3 rounded-2xl border border-[#b8860b]/30 dark:border-amber-300/20 bg-[#f4e8cd]/70 dark:bg-white/[0.04] p-4">
                <Lightbulb
                  size={20}
                  className="mt-0.5 shrink-0 text-[#9e741f] dark:text-amber-400"
                />
                <p className="hp-font-book text-base font-semibold leading-6 text-[#5c4030] dark:text-slate-300 sm:text-lg">
                  Yeh webinar specially beginners aur serious learners ke liye
                  design kiya gaya hai.
                </p>
              </div>

              {/* Workshop features */}
              <div className="mt-6 grid gap-3 sm:grid-cols-3">
                {workshopFeatures.map((feature) => {
                  const Icon = feature.icon;

                  return (
                    <div
                      key={feature.title}
                      className="group rounded-2xl border border-[#b8860b]/30 dark:border-amber-300/20 bg-[#fdf8ed] dark:bg-white/[0.04] p-4 transition-all duration-300 hover:-translate-y-1 hover:border-[#740001]/50 dark:hover:border-amber-300/45 hover:shadow-lg hover:shadow-[#b8860b]/15 dark:hover:shadow-black/40"
                    >
                      <div className="flex h-10 w-10 items-center justify-center rounded-full bg-gradient-to-br from-[#740001] to-[#b8860b] text-[#fdf5e6] transition-transform group-hover:scale-110">
                        <Icon size={20} />
                      </div>

                      <h5 className="hp-font-title mt-3 text-sm font-black text-[#2b1b12] dark:text-white">
                        {feature.title}
                      </h5>

                      <p className="hp-font-book mt-1 text-sm font-semibold leading-5 text-[#7a5a42] dark:text-slate-400">
                        {feature.description}
                      </p>
                    </div>
                  );
                })}
              </div>

              {/* CTA */}
              <div className="mt-8 flex flex-col gap-4 sm:flex-row sm:items-center">
                <button
                  type="button"
                  onClick={handleRegister}
                  className="hp-font-title group flex items-center justify-center gap-3 rounded-full border border-[#e5c158] bg-gradient-to-r from-[#740001] via-[#9b111e] to-[#740001] dark:from-[#b8860b] dark:via-[#e0b23c] dark:to-[#b8860b] px-8 py-4 text-sm font-black tracking-wider text-[#fdf5e6] dark:text-[#1d1208] shadow-xl shadow-[#740001]/30 dark:shadow-amber-500/20 transition-all duration-300 hover:-translate-y-1 hover:brightness-110 active:scale-95"
                >
                  <Ticket size={19} className="text-amber-300 dark:text-[#1d1208]" />
                  Register Now
                  <ArrowRight
                    size={18}
                    className="transition-transform group-hover:translate-x-1"
                  />
                </button>

                <div className="flex items-center justify-center gap-2 sm:justify-start">
                  <Star size={16} className="fill-[#c99a2e] text-[#c99a2e]" />
                  <span className="hp-font-book text-sm font-bold italic text-[#740001] dark:text-amber-300">
                    Seats Limited – Abhi Register Karein! 🚀
                  </span>
                </div>
              </div>
            </div>

            {/* Right Hogwarts Gothic Arch & Animated Wizard Robot */}
            <div className="relative mx-auto w-full max-w-[500px] lg:ml-auto">
              {/* Warm candlelight aura behind arch */}
              <div className="pointer-events-none absolute -inset-3 rounded-[34px] bg-gradient-to-tr from-[#740001]/30 via-[#c99a2e]/25 to-[#0e1a40]/25 dark:from-[#740001]/35 dark:via-amber-400/20 dark:to-indigo-600/30 blur-2xl" />

              {/* Decorative arcane rings */}
              <div className="absolute -right-5 -top-5 h-32 w-32 rounded-full border-[3px] border-dashed border-[#b8860b]/55 dark:border-amber-300/30" />
              <div className="absolute -bottom-5 -left-5 h-36 w-36 rounded-full bg-gradient-to-br from-[#740001]/20 to-[#c99a2e]/20 blur-sm" />

              {/* Hogwarts Gothic Arch Frame */}
              <div className="group relative z-10 rounded-t-[180px] rounded-b-[28px] bg-gradient-to-b from-[#d4af37] via-[#740001] to-[#9e741f] dark:from-amber-300 dark:via-[#9e1b24] dark:to-amber-500 p-[3px] shadow-2xl shadow-[#2b1b12]/35 dark:shadow-black/80">
                <div className="relative flex h-[420px] w-full items-center justify-center overflow-hidden rounded-t-[177px] rounded-b-[25px] bg-gradient-to-b from-[#0b132b] via-[#121a36] to-[#070a14] sm:h-[540px]">
                  {/* Enchanted Starry Great Hall Ceiling */}
                  <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_40%,rgba(251,191,36,0.22),transparent_60%)]" />
                  <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(#fde68a_0.9px,transparent_0.9px)] [background-size:26px_26px] opacity-[0.14]" />

                  {/* Status badge */}
                  <div className="absolute right-6 top-14 z-10 inline-flex items-center gap-2 rounded-full border border-amber-300/30 bg-[#0b1020]/70 px-3 py-1.5 backdrop-blur-md sm:right-10">
                    <span className="h-2 w-2 animate-pulse rounded-full bg-amber-400" />
                    <span className="hp-font-title text-[10px] font-bold uppercase tracking-widest text-amber-200">
                      Wizard Bot • Live
                    </span>
                  </div>

                  {/* Animated Hogwarts Wizard Robot SVG */}
                  <svg
                    viewBox="0 0 420 460"
                    role="img"
                    aria-label="Animated Wizard Robot wearing a pointed hat, round glasses, and crimson-gold scarf casting magic"
                    className="h-full w-full max-w-[420px] select-none transition-transform duration-500 group-hover:scale-[1.03]"
                  >
                    <defs>
                      <linearGradient id="hpBodyGrad" x1="0" y1="0" x2="1" y2="1">
                        <stop offset="0%" stopColor="#26335c" />
                        <stop offset="55%" stopColor="#171f3b" />
                        <stop offset="100%" stopColor="#0d1224" />
                      </linearGradient>
                      <linearGradient id="hpArmorGrad" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="0%" stopColor="#fbf4e4" />
                        <stop offset="100%" stopColor="#dfd0ae" />
                      </linearGradient>
                      <linearGradient id="hpGoldGrad" x1="0" y1="0" x2="1" y2="1">
                        <stop offset="0%" stopColor="#fef08a" />
                        <stop offset="50%" stopColor="#d4af37" />
                        <stop offset="100%" stopColor="#9e741f" />
                      </linearGradient>
                      <linearGradient id="hpHatGrad" x1="0" y1="0" x2="1" y2="1">
                        <stop offset="0%" stopColor="#5c3a21" />
                        <stop offset="55%" stopColor="#3d2514" />
                        <stop offset="100%" stopColor="#24140a" />
                      </linearGradient>
                      <linearGradient id="hpWoodWand" x1="0" y1="0" x2="1" y2="1">
                        <stop offset="0%" stopColor="#8c5832" />
                        <stop offset="100%" stopColor="#3b2110" />
                      </linearGradient>
                      <radialGradient id="hpCoreGlow" cx="50%" cy="50%" r="50%">
                        <stop offset="0%" stopColor="#fde047" stopOpacity="0.9" />
                        <stop offset="55%" stopColor="#d4af37" stopOpacity="0.35" />
                        <stop offset="100%" stopColor="#d4af37" stopOpacity="0" />
                      </radialGradient>
                    </defs>

                    {/* Floating Great Hall Candles */}
                    <g className="candle-float-a">
                      <rect x="66" y="106" width="9" height="24" rx="2" fill="#fbf4e4" />
                      <ellipse cx="70.5" cy="98" rx="3.5" ry="7" fill="#fbbf24" className="candle-flame" />
                      <circle cx="70.5" cy="98" r="10" fill="url(#hpCoreGlow)" opacity="0.55" />
                    </g>
                    <g className="candle-float-b">
                      <rect x="342" y="92" width="9" height="26" rx="2" fill="#fbf4e4" />
                      <ellipse cx="346.5" cy="84" rx="3.5" ry="7" fill="#fbbf24" className="candle-flame" />
                      <circle cx="346.5" cy="84" r="10" fill="url(#hpCoreGlow)" opacity="0.55" />
                    </g>
                    <g className="candle-float-a">
                      <rect x="356" y="302" width="8" height="22" rx="2" fill="#fbf4e4" />
                      <ellipse cx="360" cy="295" rx="3" ry="6.5" fill="#fbbf24" className="candle-flame" />
                      <circle cx="360" cy="295" r="9" fill="url(#hpCoreGlow)" opacity="0.5" />
                    </g>

                    {/* Rotating Celestial Astronomy Rings */}
                    <g className="robot-ring-outer" opacity="0.45">
                      <circle
                        cx="210"
                        cy="235"
                        r="158"
                        fill="none"
                        stroke="#d4af37"
                        strokeWidth="1.2"
                        strokeDasharray="6 8"
                      />
                      <circle cx="210" cy="77" r="4" fill="#fde047" />
                      <circle cx="210" cy="393" r="4" fill="#d4af37" />
                      <circle cx="52" cy="235" r="4" fill="#fde047" />
                      <circle cx="368" cy="235" r="4" fill="#d4af37" />
                    </g>

                    <g className="robot-ring-inner" opacity="0.35">
                      <circle
                        cx="210"
                        cy="235"
                        r="122"
                        fill="none"
                        stroke="#9e1b24"
                        strokeWidth="1.5"
                        strokeDasharray="16 10 4 10"
                      />
                    </g>

                    {/* Ground Hover Shadow */}
                    <ellipse
                      cx="210"
                      cy="402"
                      rx="72"
                      ry="13"
                      fill="#000000"
                      className="robot-shadow"
                    />
                    <ellipse
                      cx="210"
                      cy="398"
                      rx="46"
                      ry="7"
                      fill="#d4af37"
                      opacity="0.28"
                      className="robot-shadow"
                    />

                    {/* Main Floating Wizard Robot */}
                    <g className="robot-float">
                      {/* Left Arm + Winged Golden Orb */}
                      <path
                        d="M144 245 C114 252, 98 272, 86 254"
                        fill="none"
                        stroke="url(#hpBodyGrad)"
                        strokeWidth="18"
                        strokeLinecap="round"
                      />
                      <circle
                        cx="84"
                        cy="252"
                        r="13"
                        fill="url(#hpGoldGrad)"
                        stroke="#2b1b12"
                        strokeWidth="2.5"
                      />

                      {/* Levitating Winged Golden Orb */}
                      <g className="orb-levitate">
                        <ellipse
                          cx="84"
                          cy="214"
                          rx="20"
                          ry="5.5"
                          fill="#fbbf24"
                          opacity="0.25"
                        />
                        {/* Left & Right Flapping Filigree Wings */}
                        <path
                          d="M72 180 C54 166, 36 168, 34 176 C44 179, 58 184, 72 183 Z"
                          fill="#fef3c7"
                          stroke="#d4af37"
                          strokeWidth="1.2"
                          className="wing-flap-l"
                        />
                        <path
                          d="M96 180 C114 166, 132 168, 134 176 C124 179, 110 184, 96 183 Z"
                          fill="#fef3c7"
                          stroke="#d4af37"
                          strokeWidth="1.2"
                          className="wing-flap-r"
                        />
                        {/* Golden Orb */}
                        <circle
                          cx="84"
                          cy="182"
                          r="13"
                          fill="url(#hpGoldGrad)"
                          stroke="#78510d"
                          strokeWidth="1.8"
                        />
                        <circle cx="80" cy="177" r="3.5" fill="#ffffff" opacity="0.7" />
                      </g>

                      {/* Right Arm + Carved Wooden Elder Wand */}
                      <g className="robot-wand-arm">
                        <path
                          d="M276 245 C304 250, 322 232, 330 210"
                          fill="none"
                          stroke="url(#hpBodyGrad)"
                          strokeWidth="18"
                          strokeLinecap="round"
                        />
                        <circle
                          cx="332"
                          cy="208"
                          r="13"
                          fill="url(#hpGoldGrad)"
                          stroke="#2b1b12"
                          strokeWidth="2.5"
                        />
                        {/* Carved Wooden Wand */}
                        <line
                          x1="329"
                          y1="211"
                          x2="367"
                          y2="142"
                          stroke="url(#hpWoodWand)"
                          strokeWidth="6"
                          strokeLinecap="round"
                        />
                        {/* Wand Elder Nodes */}
                        <circle cx="337" cy="196" r="3.6" fill="#5c3a21" />
                        <circle cx="346" cy="180" r="3.2" fill="#5c3a21" />
                        <circle cx="355" cy="164" r="2.8" fill="#5c3a21" />

                        {/* Wand Tip Phoenix Spell Burst */}
                        <circle cx="368" cy="139" r="18" fill="url(#hpCoreGlow)" />
                        <path
                          d="M368 123 L372 135 L384 139 L372 143 L368 155 L364 143 L352 139 L364 135 Z"
                          fill="#fef08a"
                          className="robot-sparkle-1"
                        />
                      </g>

                      {/* Lower Hover Thruster */}
                      <path
                        d="M180 326 L240 326 L228 348 L192 348 Z"
                        fill="#171f3b"
                        stroke="#d4af37"
                        strokeWidth="1.8"
                      />
                      <path
                        d="M196 348 L224 348 L210 374 Z"
                        fill="url(#hpGoldGrad)"
                        opacity="0.85"
                      />

                      {/* Robot Torso */}
                      <rect
                        x="146"
                        y="222"
                        width="128"
                        height="106"
                        rx="30"
                        fill="url(#hpArmorGrad)"
                        stroke="#4a311e"
                        strokeWidth="3"
                      />

                      {/* Robe / House Chest Emblem Panel */}
                      <rect
                        x="162"
                        y="236"
                        width="96"
                        height="76"
                        rx="20"
                        fill="#141a30"
                        stroke="#d4af37"
                        strokeWidth="1.5"
                      />

                      {/* Glowing Arcane Crest Core */}
                      <circle cx="210" cy="276" r="34" fill="url(#hpCoreGlow)" />
                      <circle
                        cx="210"
                        cy="276"
                        r="18"
                        fill="#740001"
                        stroke="url(#hpGoldGrad)"
                        strokeWidth="3"
                      />
                      {/* Star Emblem inside Core */}
                      <path
                        d="M210 264 L213.5 272.5 L222 276 L213.5 279.5 L210 288 L206.5 279.5 L198 276 L206.5 272.5 Z"
                        fill="#fef08a"
                      />

                      {/* Crimson & Gold Striped Scarf */}
                      <g>
                        {/* Scarf Tail Hanging Down */}
                        <rect
                          x="167"
                          y="218"
                          width="22"
                          height="50"
                          rx="5"
                          fill="#740001"
                          stroke="#3b0000"
                          strokeWidth="1.5"
                        />
                        <rect x="167" y="232" width="22" height="6" fill="#d4af37" />
                        <rect x="167" y="248" width="22" height="6" fill="#d4af37" />
                        {/* Scarf Collar */}
                        <rect
                          x="164"
                          y="204"
                          width="92"
                          height="20"
                          rx="9"
                          fill="#740001"
                          stroke="#3b0000"
                          strokeWidth="1.5"
                        />
                        <rect x="188" y="204" width="10" height="20" fill="#d4af37" />
                        <rect x="222" y="204" width="10" height="20" fill="#d4af37" />
                      </g>

                      {/* Ear Pods */}
                      <rect
                        x="130"
                        y="150"
                        width="16"
                        height="32"
                        rx="7"
                        fill="url(#hpGoldGrad)"
                      />
                      <rect
                        x="274"
                        y="150"
                        width="16"
                        height="32"
                        rx="7"
                        fill="url(#hpGoldGrad)"
                      />

                      {/* Robot Head */}
                      <rect
                        x="144"
                        y="116"
                        width="132"
                        height="92"
                        rx="28"
                        fill="url(#hpArmorGrad)"
                        stroke="#4a311e"
                        strokeWidth="3"
                      />

                      {/* Tiny Golden Lightning Spark on Forehead */}
                      <path
                        d="M214 120 L207 127 L212 127 L208 133 L216 125.5 L211 125.5 Z"
                        fill="#d4af37"
                      />

                      {/* Dark Glass Visor */}
                      <rect
                        x="157"
                        y="135"
                        width="106"
                        height="58"
                        rx="18"
                        fill="#0c1020"
                        stroke="#4a311e"
                        strokeWidth="2"
                      />

                      {/* Blinking Eyes */}
                      <g className="robot-eye">
                        <circle cx="186" cy="161" r="10" fill="url(#hpGoldGrad)" />
                        <circle cx="183" cy="157" r="3" fill="#ffffff" />
                      </g>
                      <g className="robot-eye">
                        <circle cx="234" cy="161" r="10" fill="url(#hpGoldGrad)" />
                        <circle cx="231" cy="157" r="3" fill="#ffffff" />
                      </g>

                      {/* Round Golden Glasses */}
                      <circle
                        cx="186"
                        cy="161"
                        r="16.5"
                        fill="none"
                        stroke="#e5c158"
                        strokeWidth="2.6"
                      />
                      <circle
                        cx="234"
                        cy="161"
                        r="16.5"
                        fill="none"
                        stroke="#e5c158"
                        strokeWidth="2.6"
                      />
                      <path
                        d="M202.5 161 Q210 156 217.5 161"
                        fill="none"
                        stroke="#e5c158"
                        strokeWidth="2.6"
                        strokeLinecap="round"
                      />

                      {/* Friendly Smile */}
                      <path
                        d="M199 182 Q210 189 221 182"
                        fill="none"
                        stroke="#fbbf24"
                        strokeWidth="2.4"
                        strokeLinecap="round"
                      />

                      {/* Crooked Pointed Wizard Hat */}
                      <g transform="rotate(-3 210 114)">
                        {/* Hat Cone */}
                        <path
                          d="M158 112 Q178 72 204 42 Q226 18 248 24 Q232 52 262 112 Z"
                          fill="url(#hpHatGrad)"
                          stroke="#24140a"
                          strokeWidth="2.2"
                        />
                        {/* Hat Fold Crease Lines */}
                        <path
                          d="M185 84 Q208 88 232 78"
                          fill="none"
                          stroke="#24140a"
                          strokeWidth="2"
                          strokeLinecap="round"
                        />
                        <path
                          d="M196 62 Q214 66 230 56"
                          fill="none"
                          stroke="#24140a"
                          strokeWidth="1.8"
                          strokeLinecap="round"
                        />
                        {/* Gold & Crimson Hat Band */}
                        <path
                          d="M162 101 Q210 106 258 101 L261 111 Q210 116 159 111 Z"
                          fill="#740001"
                          stroke="#d4af37"
                          strokeWidth="1.4"
                        />
                        {/* Hat Brim */}
                        <ellipse
                          cx="210"
                          cy="113"
                          rx="74"
                          ry="12"
                          fill="#3d2514"
                          stroke="#24140a"
                          strokeWidth="2.2"
                        />
                      </g>
                    </g>

                    {/* Ambient Spell Sparkles */}
                    <path
                      d="M124 88 L127 96 L135 99 L127 102 L124 110 L121 102 L113 99 L121 96 Z"
                      fill="#fde047"
                      className="robot-sparkle-2"
                    />
                    <path
                      d="M306 76 L308.5 82.5 L315 85 L308.5 87.5 L306 94 L303.5 87.5 L297 85 L303.5 82.5 Z"
                      fill="#d4af37"
                      className="robot-sparkle-3"
                    />
                    <circle
                      cx="346"
                      cy="260"
                      r="3.2"
                      fill="#fef08a"
                      className="robot-sparkle-2"
                    />
                    <circle
                      cx="74"
                      cy="132"
                      r="3"
                      fill="#fde047"
                      className="robot-sparkle-1"
                    />
                  </svg>
                </div>
              </div>

              {/* Top floating parchment card */}
              <div className="absolute -left-3 top-24 z-20 rounded-2xl border border-[#b8860b]/45 dark:border-amber-300/25 bg-[#fbf4e4]/95 dark:bg-[#11182c]/95 p-4 shadow-xl backdrop-blur-md dark:shadow-black/60 sm:-left-8">
                <div className="flex items-center gap-3">
                  <div className="flex h-11 w-11 items-center justify-center rounded-full bg-gradient-to-br from-[#740001] to-[#b8860b] text-[#fdf5e6]">
                    <Sparkles size={20} />
                  </div>

                  <div>
                    <p className="hp-font-title text-xs font-black text-[#2b1b12] dark:text-[#fdf5e6]">
                      Learn Real Magic
                    </p>
                    <p className="hp-font-book mt-1 text-xs font-bold text-[#7a5a42] dark:text-amber-200/75">
                      From Naju Magic Academy
                    </p>
                  </div>
                </div>
              </div>

              {/* Bottom floating spell card */}
              <div className="absolute -bottom-5 right-3 z-20 max-w-[230px] rounded-2xl border border-[#d4af37]/40 bg-gradient-to-br from-[#4a0404] via-[#740001] to-[#2b0505] dark:from-[#161f3b] dark:to-[#0c1122] p-4 text-[#fdf5e6] shadow-2xl dark:shadow-black/70 sm:-right-7">
                <div className="flex items-center gap-2">
                  <WandSparkles size={17} className="text-amber-300" />
                  <span className="hp-font-title text-[11px] font-black tracking-wide">
                    Think. Perform. Amaze.
                  </span>
                </div>

                <p className="hp-font-book mt-2 text-sm font-semibold leading-5 text-amber-100/85">
                  Discover the secrets of magic and mind reading.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Wizarding Strip */}
        <div className="hp-font-title mt-14 flex flex-wrap items-center justify-center gap-5 text-xs font-black uppercase tracking-[0.22em] text-[#2b1b12]/70 dark:text-amber-200/75 sm:gap-10">
          <span>Learn</span>
          <Sparkles size={15} className="text-[#9e741f] dark:text-amber-300" />
          <span>Practice</span>
          <Sparkles size={15} className="text-[#9e741f] dark:text-amber-300" />
          <span>Perform</span>
          <Sparkles size={15} className="text-[#9e741f] dark:text-amber-300" />
          <span>Believe in Magic</span>
        </div>
      </div>
    </section>
  );
};

export default WorkshopFeature;