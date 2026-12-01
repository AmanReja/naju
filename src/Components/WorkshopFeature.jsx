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
  const { setting, toggleTheme } = useSettings();
  const isDark = setting?.theme === "dark";

  const handleRegister = () => {
    navigate("/register-workshop");
  };

  return (
    <section
      className={`${
        isDark ? "dark" : ""
      } relative overflow-hidden bg-[#f8f6f0] dark:bg-[#0c0c14] px-5 py-16 md:py-24 transition-colors duration-300`}
    >
      {/* Scoped keyframes for the animated Magic Robot */}
      <style>{`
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
        @keyframes cardLevitate {
          0%, 100% { transform: translateY(0px) rotate(-8deg); }
          50% { transform: translateY(-14px) rotate(-2deg); }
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
          50% { transform: scale(1.2); opacity: 1; }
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
        .robot-card-float {
          transform-box: fill-box;
          transform-origin: center;
          animation: cardLevitate 3.4s ease-in-out infinite;
        }
        .robot-ring-outer {
          transform-box: view-box;
          transform-origin: 210px 235px;
          animation: ringSpin 26s linear infinite;
        }
        .robot-ring-inner {
          transform-box: view-box;
          transform-origin: 210px 235px;
          animation: ringSpinReverse 18s linear infinite;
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
      `}</style>

      {/* Modern ambient background glows & subtle grid */}
      <div className="pointer-events-none absolute -right-24 -top-10 h-[440px] w-[440px] rounded-full bg-amber-300/20 dark:bg-amber-500/10 blur-[130px]" />
      <div className="pointer-events-none absolute -left-24 bottom-0 h-[380px] w-[380px] rounded-full bg-orange-300/20 dark:bg-[#d97735]/15 blur-[120px]" />
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(#17172b_0.75px,transparent_0.75px)] dark:bg-[radial-gradient(#ffffff_0.75px,transparent_0.75px)] [background-size:28px_28px] opacity-[0.03] dark:opacity-[0.04]" />

      <div className="relative mx-auto max-w-7xl">
        {/* Section heading */}
        <div className="mb-14 text-center">
          {/* Live urgency pill */}
          <div className="mb-6 inline-flex items-center gap-2.5 rounded-full border border-amber-200/80 dark:border-amber-400/25 bg-white/90 dark:bg-[#17172b]/90 backdrop-blur-md px-5 py-2.5 shadow-sm">
            <span className="relative flex h-2.5 w-2.5">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#d97735] opacity-75" />
              <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-[#d97735]" />
            </span>
            <Flame size={16} className="text-[#d97735] dark:text-amber-400" />
            <span className="text-xs font-black tracking-wide text-[#17172b] dark:text-white sm:text-sm">
              HURRY UP! OFFER LEFT FOR 60 USERS NOW
            </span>
          </div>

          <div className="mb-4 flex items-center justify-center gap-2 text-[#d97735] dark:text-amber-400">
            <Sparkles size={17} />
            <span className="text-xs font-black uppercase tracking-[0.24em]">
              Special Live Workshop
            </span>
            <Sparkles size={17} />
          </div>

          <h2 className="text-3xl font-black tracking-tight leading-tight text-[#17172b] dark:text-white sm:text-4xl lg:text-5xl">
            Experience the Art of
            <span className="mt-2 block font-serif italic bg-gradient-to-r from-[#d97735] via-amber-500 to-[#d97735] dark:from-amber-300 dark:via-amber-400 dark:to-orange-400 bg-clip-text text-transparent">
              Magic & Mind Reading
            </span>
          </h2>

          <p className="mx-auto mt-5 max-w-2xl text-sm leading-7 text-gray-600 dark:text-gray-300 sm:text-base">
            Learn professional magic, mentalism and mind reading techniques
            from the experts at Naju Magic Academy.
          </p>
        </div>

        {/* Main glassmorphic workshop card */}
        <div className="relative grid items-center gap-10 rounded-[32px] border border-[#eee7dc] dark:border-white/10 bg-white/95 dark:bg-[#131320]/95 backdrop-blur-xl p-5 shadow-2xl shadow-gray-900/[0.05] dark:shadow-black/40 sm:p-8 lg:grid-cols-[1.12fr_0.88fr] lg:gap-12 lg:p-11 transition-colors duration-300">
          {/* Left content */}
          <div>
            {/* Workshop badge */}
            <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-[#d97735]/20 dark:border-amber-400/20 bg-[#f8e9d8]/80 dark:bg-amber-400/10 px-4 py-2 text-xs font-black uppercase tracking-wider text-[#c56b30] dark:text-amber-400">
              <WandSparkles size={15} />
              2 Day&apos;s Live Workshop
            </div>

            <h3 className="text-3xl font-black tracking-tight leading-tight text-[#17172b] dark:text-white sm:text-4xl lg:text-[42px]">
              Magic & Mind Reading
              <span className="mt-1 block font-serif italic text-[#d97735] dark:text-amber-400">
                Masterclass
              </span>
            </h3>

            {/* Host tag */}
            <div className="mt-5 inline-flex flex-wrap items-center gap-2 rounded-2xl border border-[#eee7dc] dark:border-white/10 bg-[#f8f6f0]/80 dark:bg-[#1b1b2e] px-4 py-2.5">
              <span className="text-sm font-black text-[#17172b] dark:text-white">
                By Tutorial Guruji
              </span>
              <span className="h-1 w-1 rounded-full bg-[#d97735] dark:bg-amber-400" />
              <span className="text-xs font-bold text-[#d97735] dark:text-amber-400">
                Naju Magic Academy
              </span>
            </div>

            <p className="mt-5 text-sm leading-7 text-gray-600 dark:text-gray-300 sm:text-base">
              Yeh special webinar conduct kiya ja raha hai Tutorial Guruji ke
              Founder Naju Sir dwara, Naju Magic Academy ke madhyam se.
            </p>

            {/* Modern hook callout */}
            <div className="mt-6 rounded-2xl border border-[#d97735]/20 dark:border-amber-400/15 bg-gradient-to-br from-[#f8e9d8]/50 via-[#f8f6f0]/60 to-transparent dark:from-amber-400/[0.07] dark:via-[#1b1b2e]/80 dark:to-transparent p-5">
              <div className="space-y-2.5 border-l-4 border-[#d97735] dark:border-amber-400 pl-4">
                <p className="text-base font-bold leading-7 text-[#17172b] dark:text-white sm:text-lg">
                  Kya aap bhi chahte hain ki log aapki baaton par believe
                  karein?
                </p>

                <p className="text-sm leading-7 text-gray-600 dark:text-gray-300 sm:text-base">
                  Kya aap bhi seekhna chahte hain real Magic aur Mind Reading ka
                  science? Toh yeh Live Webinar sirf aapke liye hai! 💥
                </p>
              </div>
            </div>

            {/* Date and platform bento tiles */}
            <div className="mt-7 grid gap-4 sm:grid-cols-2">
              <div className="group flex items-center gap-4 rounded-2xl border border-[#eee7dc] dark:border-white/10 bg-[#f8f6f0]/90 dark:bg-[#1b1b2e]/90 p-4 transition-all hover:border-[#d97735]/40 dark:hover:border-amber-400/40">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#f8e7d6] dark:bg-amber-400/15 text-[#d97735] dark:text-amber-400 transition-transform group-hover:scale-105">
                  <CalendarDays size={22} />
                </div>

                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-gray-500 dark:text-gray-400">
                    Workshop Date
                  </p>
                  <p className="mt-0.5 font-black text-[#17172b] dark:text-white">
                    25th Aug 26
                  </p>
                  <p className="mt-1 flex items-center gap-1.5 text-xs text-gray-500 dark:text-gray-400">
                    <Clock size={13} className="text-[#d97735] dark:text-amber-400" />
                    8:30 PM - 9:30 PM
                  </p>
                </div>
              </div>

              <div className="group flex items-center gap-4 rounded-2xl border border-[#eee7dc] dark:border-white/10 bg-[#f8f6f0]/90 dark:bg-[#1b1b2e]/90 p-4 transition-all hover:border-emerald-400/40">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-emerald-100 dark:bg-emerald-500/15 text-emerald-700 dark:text-emerald-400 transition-transform group-hover:scale-105">
                  <Video size={22} />
                </div>

                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-gray-500 dark:text-gray-400">
                    Live Platform
                  </p>
                  <p className="mt-0.5 font-black text-[#17172b] dark:text-white">
                    Google Meet
                  </p>
                  <p className="mt-1 text-xs text-gray-500 dark:text-gray-400">
                    Live Online Workshop
                  </p>
                </div>
              </div>
            </div>

            {/* Learning topics */}
            <div className="mt-8">
              <h4 className="flex items-center gap-2.5 text-lg font-black text-[#17172b] dark:text-white">
                <Brain size={21} className="text-[#d97735] dark:text-amber-400" />
                Is special training mein aap seekhenge:
              </h4>

              <div className="mt-4 grid gap-3 sm:grid-cols-2">
                {workshopTopics.map((topic) => (
                  <div
                    key={topic}
                    className="flex items-center gap-3 rounded-xl border border-[#eee7dc]/80 dark:border-white/5 bg-[#f8f6f0]/60 dark:bg-white/[0.03] px-3.5 py-2.5 transition-colors hover:border-[#d97735]/30 dark:hover:border-amber-400/30"
                  >
                    <CheckCircle2
                      size={18}
                      className="shrink-0 text-[#d97735] dark:text-amber-400"
                    />
                    <span className="text-sm font-medium leading-5 text-gray-700 dark:text-gray-200">
                      {topic}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* Audience note */}
            <div className="mt-6 flex items-start gap-3 rounded-2xl border border-[#eee7dc] dark:border-white/10 bg-[#f8f6f0]/80 dark:bg-[#1b1b2e]/70 p-4">
              <Lightbulb
                size={20}
                className="mt-0.5 shrink-0 text-[#d97735] dark:text-amber-400"
              />
              <p className="text-sm leading-6 text-gray-600 dark:text-gray-300">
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
                    className="group rounded-2xl border border-[#eee7dc] dark:border-white/10 bg-white dark:bg-[#1b1b2e]/90 p-4 transition-all duration-300 hover:-translate-y-1 hover:border-amber-300 dark:hover:border-amber-400/40 hover:shadow-lg dark:hover:shadow-black/30"
                  >
                    <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#f8e7d6] dark:bg-amber-400/15 text-[#d97735] dark:text-amber-400 transition-transform group-hover:scale-110">
                      <Icon size={20} />
                    </div>

                    <h5 className="mt-3 text-sm font-black text-[#17172b] dark:text-white">
                      {feature.title}
                    </h5>

                    <p className="mt-1 text-xs leading-5 text-gray-500 dark:text-gray-400">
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
                className="group flex items-center justify-center gap-3 rounded-2xl bg-[#17172b] dark:bg-amber-400 px-8 py-4 text-sm font-black text-white dark:text-[#0c0c14] shadow-xl shadow-indigo-950/15 dark:shadow-amber-500/15 transition-all duration-300 hover:-translate-y-1 hover:bg-[#d97735] dark:hover:bg-[#d97735] dark:hover:text-white active:scale-95"
              >
                <Ticket
                  size={19}
                  className="text-amber-400 dark:text-[#0c0c14] dark:group-hover:text-amber-300 transition-colors"
                />
                Register Now
                <ArrowRight
                  size={18}
                  className="transition-transform group-hover:translate-x-1"
                />
              </button>

              <div className="flex items-center justify-center gap-2 sm:justify-start">
                <Star
                  size={16}
                  className="fill-amber-400 text-amber-400"
                />
                <span className="text-xs font-bold text-[#d97735] dark:text-amber-400">
                  Seats Limited – Abhi Register Karein! 🚀
                </span>
              </div>
            </div>
          </div>

          {/* Right Animated Magic Robot Stage */}
          <div className="relative mx-auto w-full max-w-[500px] lg:ml-auto">
            {/* Soft aura glow behind stage */}
            <div className="pointer-events-none absolute -inset-3 rounded-[34px] bg-gradient-to-tr from-[#d97735]/30 via-amber-400/20 to-indigo-500/20 dark:from-[#d97735]/25 dark:via-amber-400/15 dark:to-indigo-500/25 blur-2xl" />

            {/* Decorative shapes */}
            <div className="absolute -right-5 -top-5 h-32 w-32 rounded-full border-[14px] border-amber-200/60 dark:border-amber-400/15" />
            <div className="absolute -bottom-5 -left-5 h-36 w-36 rounded-full bg-[#d97735]/10 dark:bg-[#d97735]/20" />

            {/* Animated Robot Frame */}
            <div className="group relative z-10 overflow-hidden rounded-[28px] border border-[#eee7dc] dark:border-white/15 bg-white dark:bg-[#1b1b2e] p-2.5 shadow-2xl shadow-gray-900/15 dark:shadow-black/60">
              <div className="relative flex h-[420px] sm:h-[540px] w-full items-center justify-center overflow-hidden rounded-[22px] bg-gradient-to-b from-[#1a1834] via-[#131226] to-[#0a0a16]">
                {/* Cosmic background starlight */}
                <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_42%,rgba(251,191,36,0.18),transparent_58%)]" />
                <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(#ffffff_0.8px,transparent_0.8px)] [background-size:24px_24px] opacity-[0.07]" />

                {/* Top status pill inside robot stage */}
                <div className="absolute right-4 top-4 z-10 inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3 py-1.5 backdrop-blur-md">
                  <span className="h-2 w-2 rounded-full bg-emerald-400 animate-pulse" />
                  <span className="text-[10px] font-bold uppercase tracking-widest text-amber-300">
                    Magic Bot v2.0
                  </span>
                </div>

                {/* Custom SVG Animated Magic Robot */}
                <svg
                  viewBox="0 0 420 460"
                  role="img"
                  aria-label="Animated Magic Robot performing mind reading and magic tricks"
                  className="h-full w-full max-w-[420px] select-none transition-transform duration-500 group-hover:scale-[1.03]"
                >
                  <defs>
                    <linearGradient id="robotBodyGrad" x1="0" y1="0" x2="1" y2="1">
                      <stop offset="0%" stopColor="#35365c" />
                      <stop offset="55%" stopColor="#222342" />
                      <stop offset="100%" stopColor="#14152b" />
                    </linearGradient>
                    <linearGradient id="robotArmorGrad" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor="#f8f6f0" />
                      <stop offset="100%" stopColor="#d9d5cc" />
                    </linearGradient>
                    <linearGradient id="amberMagicGrad" x1="0" y1="0" x2="1" y2="1">
                      <stop offset="0%" stopColor="#fde047" />
                      <stop offset="50%" stopColor="#f59e0b" />
                      <stop offset="100%" stopColor="#d97735" />
                    </linearGradient>
                    <linearGradient id="hatGrad" x1="0" y1="0" x2="1" y2="1">
                      <stop offset="0%" stopColor="#262645" />
                      <stop offset="100%" stopColor="#0f0f1e" />
                    </linearGradient>
                    <radialGradient id="coreGlow" cx="50%" cy="50%" r="50%">
                      <stop offset="0%" stopColor="#fbbf24" stopOpacity="0.85" />
                      <stop offset="60%" stopColor="#d97735" stopOpacity="0.3" />
                      <stop offset="100%" stopColor="#d97735" stopOpacity="0" />
                    </radialGradient>
                  </defs>

                  {/* Rotating Arcane Magic Circles */}
                  <g className="robot-ring-outer" opacity="0.45">
                    <circle
                      cx="210"
                      cy="235"
                      r="160"
                      fill="none"
                      stroke="#fbbf24"
                      strokeWidth="1.2"
                      strokeDasharray="8 8"
                    />
                    <circle cx="210" cy="75" r="4" fill="#fbbf24" />
                    <circle cx="210" cy="395" r="4" fill="#d97735" />
                    <circle cx="50" cy="235" r="4" fill="#fbbf24" />
                    <circle cx="370" cy="235" r="4" fill="#d97735" />
                  </g>

                  <g className="robot-ring-inner" opacity="0.35">
                    <circle
                      cx="210"
                      cy="235"
                      r="122"
                      fill="none"
                      stroke="#d97735"
                      strokeWidth="1.5"
                      strokeDasharray="18 10 4 10"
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
                    fill="#f59e0b"
                    opacity="0.25"
                    className="robot-shadow"
                  />

                  {/* Main Floating Robot */}
                  <g className="robot-float">
                    {/* Left Arm holding Levitating Card */}
                    <path
                      d="M144 245 C114 252, 98 272, 86 254"
                      fill="none"
                      stroke="url(#robotBodyGrad)"
                      strokeWidth="18"
                      strokeLinecap="round"
                    />
                    <path
                      d="M144 245 C114 252, 98 272, 86 254"
                      fill="none"
                      stroke="#6366f1"
                      strokeOpacity="0.25"
                      strokeWidth="18"
                      strokeLinecap="round"
                    />
                    {/* Left Robot Hand */}
                    <circle
                      cx="84"
                      cy="252"
                      r="13"
                      fill="url(#amberMagicGrad)"
                      stroke="#17172b"
                      strokeWidth="2.5"
                    />

                    {/* Levitating Magic Card above Left Hand */}
                    <g className="robot-card-float">
                      <ellipse
                        cx="84"
                        cy="220"
                        rx="22"
                        ry="6"
                        fill="#fbbf24"
                        opacity="0.25"
                      />
                      <rect
                        x="63"
                        y="150"
                        width="42"
                        height="58"
                        rx="7"
                        fill="#f8f6f0"
                        stroke="#fbbf24"
                        strokeWidth="2.2"
                      />
                      <rect
                        x="68"
                        y="155"
                        width="32"
                        height="48"
                        rx="4"
                        fill="none"
                        stroke="#d97735"
                        strokeWidth="1"
                        strokeDasharray="3 2"
                      />
                      {/* Diamond Suit */}
                      <path
                        d="M84 168 L92 179 L84 190 L76 179 Z"
                        fill="#d97735"
                      />
                      <circle cx="73" cy="161" r="1.8" fill="#17172b" />
                      <circle cx="95" cy="197" r="1.8" fill="#17172b" />
                    </g>

                    {/* Right Arm with Waving Magic Wand */}
                    <g className="robot-wand-arm">
                      <path
                        d="M276 245 C304 250, 322 232, 330 210"
                        fill="none"
                        stroke="url(#robotBodyGrad)"
                        strokeWidth="18"
                        strokeLinecap="round"
                      />
                      <circle
                        cx="332"
                        cy="208"
                        r="13"
                        fill="url(#amberMagicGrad)"
                        stroke="#17172b"
                        strokeWidth="2.5"
                      />
                      {/* Magic Wand */}
                      <line
                        x1="330"
                        y1="210"
                        x2="365"
                        y2="145"
                        stroke="#111122"
                        strokeWidth="6.5"
                        strokeLinecap="round"
                      />
                      <line
                        x1="355"
                        y1="163"
                        x2="365"
                        y2="145"
                        stroke="#f8f6f0"
                        strokeWidth="6.5"
                        strokeLinecap="round"
                      />
                      {/* Glowing Wand Star */}
                      <circle
                        cx="367"
                        cy="141"
                        r="15"
                        fill="url(#coreGlow)"
                      />
                      <path
                        d="M367 126 L371 137 L382 141 L371 145 L367 156 L363 145 L352 141 L363 137 Z"
                        fill="#fde047"
                        className="robot-sparkle-1"
                      />
                    </g>

                    {/* Lower Hover Thruster */}
                    <path
                      d="M180 326 L240 326 L228 348 L192 348 Z"
                      fill="#1b1c36"
                      stroke="#4b4d7d"
                      strokeWidth="2"
                    />
                    <path
                      d="M196 348 L224 348 L210 374 Z"
                      fill="url(#amberMagicGrad)"
                      opacity="0.75"
                    />

                    {/* Robot Torso */}
                    <rect
                      x="146"
                      y="222"
                      width="128"
                      height="106"
                      rx="30"
                      fill="url(#robotArmorGrad)"
                      stroke="#34365c"
                      strokeWidth="3"
                    />
                    {/* Torso Inner Chest Panel */}
                    <rect
                      x="162"
                      y="236"
                      width="96"
                      height="76"
                      rx="20"
                      fill="#17172b"
                    />
                    {/* Glowing Mind-Reading Core */}
                    <circle cx="210" cy="274" r="34" fill="url(#coreGlow)" />
                    <circle
                      cx="210"
                      cy="274"
                      r="18"
                      fill="#1e1f38"
                      stroke="url(#amberMagicGrad)"
                      strokeWidth="3"
                    />
                    <path
                      d="M210 261 L213.5 270.5 L223 274 L213.5 277.5 L210 287 L206.5 277.5 L197 274 L206.5 270.5 Z"
                      fill="#fde047"
                    />

                    {/* Neck */}
                    <rect
                      x="194"
                      y="206"
                      width="32"
                      height="18"
                      rx="6"
                      fill="#2c2e52"
                    />

                    {/* Ear Antennas */}
                    <rect
                      x="130"
                      y="150"
                      width="16"
                      height="32"
                      rx="7"
                      fill="url(#amberMagicGrad)"
                    />
                    <rect
                      x="274"
                      y="150"
                      width="16"
                      height="32"
                      rx="7"
                      fill="url(#amberMagicGrad)"
                    />

                    {/* Robot Head */}
                    <rect
                      x="144"
                      y="118"
                      width="132"
                      height="90"
                      rx="28"
                      fill="url(#robotArmorGrad)"
                      stroke="#34365c"
                      strokeWidth="3"
                    />

                    {/* Dark Glass Visor */}
                    <rect
                      x="157"
                      y="134"
                      width="106"
                      height="58"
                      rx="18"
                      fill="#121324"
                      stroke="#2f325c"
                      strokeWidth="2"
                    />

                    {/* Glowing Blinking Eyes */}
                    <g className="robot-eye">
                      <rect
                        x="176"
                        y="149"
                        width="20"
                        height="24"
                        rx="10"
                        fill="url(#amberMagicGrad)"
                      />
                      <circle cx="183" cy="156" r="3.2" fill="#ffffff" />
                    </g>
                    <g className="robot-eye">
                      <rect
                        x="224"
                        y="149"
                        width="20"
                        height="24"
                        rx="10"
                        fill="url(#amberMagicGrad)"
                      />
                      <circle cx="231" cy="156" r="3.2" fill="#ffffff" />
                    </g>

                    {/* Friendly Digital Smile */}
                    <path
                      d="M198 179 Q210 187 222 179"
                      fill="none"
                      stroke="#fbbf24"
                      strokeWidth="2.8"
                      strokeLinecap="round"
                    />

                    {/* Magician Top Hat */}
                    <g transform="rotate(-4 210 116)">
                      {/* Crown */}
                      <path
                        d="M168 112 L176 52 C177 47, 243 47, 244 52 L252 112 Z"
                        fill="url(#hatGrad)"
                        stroke="#424472"
                        strokeWidth="2"
                      />
                      {/* Hat Ribbon */}
                      <path
                        d="M170 98 L250 98 L252 112 L168 112 Z"
                        fill="url(#amberMagicGrad)"
                      />
                      {/* Hat Emblem Star */}
                      <path
                        d="M210 99 L212 103.5 L217 104.5 L213 107.5 L214 112 L210 109.5 L206 112 L207 107.5 L203 104.5 L208 103.5 Z"
                        fill="#17172b"
                      />
                      {/* Hat Brim */}
                      <ellipse
                        cx="210"
                        cy="114"
                        rx="66"
                        ry="11"
                        fill="#191a32"
                        stroke="#4c4f82"
                        strokeWidth="2"
                      />
                    </g>
                  </g>

                  {/* Floating Ambient Magic Sparkles */}
                  <path
                    d="M120 92 L123 100 L131 103 L123 106 L120 114 L117 106 L109 103 L117 100 Z"
                    fill="#fbbf24"
                    className="robot-sparkle-2"
                  />
                  <path
                    d="M312 88 L314.5 94.5 L321 97 L314.5 99.5 L312 106 L309.5 99.5 L303 97 L309.5 94.5 Z"
                    fill="#d97735"
                    className="robot-sparkle-3"
                  />
                  <circle
                    cx="346"
                    cy="278"
                    r="3.5"
                    fill="#fde047"
                    className="robot-sparkle-2"
                  />
                  <circle
                    cx="78"
                    cy="118"
                    r="3"
                    fill="#fbbf24"
                    className="robot-sparkle-1"
                  />
                </svg>
              </div>
            </div>

            {/* Top floating glass card */}
            <div className="absolute -left-3 top-10 z-20 rounded-2xl border border-gray-100 dark:border-white/15 bg-white/90 dark:bg-[#17172b]/90 backdrop-blur-md p-4 shadow-xl dark:shadow-black/50 sm:-left-8">
              <div className="flex items-center gap-3">
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#f8e7d6] dark:bg-amber-400/15 text-[#d97735] dark:text-amber-400">
                  <Sparkles size={21} />
                </div>

                <div>
                  <p className="text-xs font-black text-[#17172b] dark:text-white">
                    Learn Real Magic
                  </p>
                  <p className="mt-1 text-[10px] font-medium text-gray-500 dark:text-gray-400">
                    From Naju Magic Academy
                  </p>
                </div>
              </div>
            </div>

            {/* Bottom floating card */}
            <div className="absolute -bottom-5 right-3 z-20 max-w-[220px] rounded-2xl border border-white/10 dark:border-amber-400/20 bg-[#17172b]/95 dark:bg-[#1b1b2e]/95 backdrop-blur-md p-4 text-white shadow-2xl dark:shadow-black/60 sm:-right-7">
              <div className="flex items-center gap-2">
                <WandSparkles size={17} className="text-amber-400" />
                <span className="text-xs font-black">
                  Think. Perform. Amaze.
                </span>
              </div>

              <p className="mt-2 text-[11px] leading-5 text-white/70 dark:text-gray-300">
                Discover the secrets of magic and mind reading.
              </p>
            </div>
          </div>
        </div>

        {/* Bottom strip */}
        <div className="mt-14 flex flex-wrap items-center justify-center gap-5 text-xs font-black uppercase tracking-[0.18em] text-[#17172b]/60 dark:text-gray-400 sm:gap-10">
          <span>Learn</span>
          <Sparkles size={15} className="text-[#d97735] dark:text-amber-400" />
          <span>Practice</span>
          <Sparkles size={15} className="text-[#d97735] dark:text-amber-400" />
          <span>Perform</span>
          <Sparkles size={15} className="text-[#d97735] dark:text-amber-400" />
          <span>Believe in Magic</span>
        </div>
      </div>
    </section>
  );
};

export default WorkshopFeature;