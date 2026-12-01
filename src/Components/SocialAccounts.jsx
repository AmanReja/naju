import React from "react";
import { ArrowUpRight, Sparkles, Smartphone } from "lucide-react";
import { useSettings } from "../Context/SettingsContext";

const socialGroups = [
  {
    category: "YouTube Channels",
    items: [
      {
        name: "Tutorial Guruji",
        subtitle: "3M+ Subscribers • Magic & Tutorials",
        href: "https://www.youtube.com/@Tutorialguruji1",
        platform: "youtube",
      },
      {
        name: "Naju Mind Science",
        subtitle: "Mentalism & Mind Reading Shows",
        href: "https://www.youtube.com/@NajuMindScience",
        platform: "youtube",
      },
    ],
  },
  {
    category: "Facebook Pages",
    items: [
      {
        name: "Tutorial Guruji",
        subtitle: "Official Facebook Community",
        href: "https://www.facebook.com/thetutorialguruji",
        platform: "facebook",
      },
      {
        name: "Naju Mind Science",
        subtitle: "Mind Science Updates & Reels",
        href: "https://www.facebook.com/share/1HYqtJRTpN/",
        platform: "facebook",
      },
    ],
  },
  {
    category: "Instagram",
    items: [
      {
        name: "Tutorial Guruji",
        subtitle: "@tutorialguruji_naju",
        href: "https://www.instagram.com/tutorialguruji_naju",
        platform: "instagram",
      },
    ],
  },
  {
    category: "Mobile App",
    items: [
      {
        name: "Naju Magic Academy",
        subtitle: "Download on Google Play Store",
        href: "https://play.google.com/store/apps/details?id=co.jorah.okper",
        platform: "app",
      },
    ],
  },
];

function PlatformBadge({ platform }) {
  if (platform === "youtube") {
    return (
      <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-red-600 text-white shadow-md shadow-red-600/25">
        <svg viewBox="0 0 24 24" fill="currentColor" className="h-5 w-5">
          <path d="M23.5 6.2a3 3 0 0 0-2.1-2.1C19.5 3.5 12 3.5 12 3.5s-7.5 0-9.4.6A3 3 0 0 0 .5 6.2 31.4 31.4 0 0 0 0 12a31.4 31.4 0 0 0 .5 5.8 3 3 0 0 0 2.1 2.1c1.9.6 9.4.6 9.4.6s7.5 0 9.4-.6a3 3 0 0 0 2.1-2.1A31.4 31.4 0 0 0 24 12a31.4 31.4 0 0 0-.5-5.8zM9.6 15.6V8.4l6.3 3.6-6.3 3.6z" />
        </svg>
      </div>
    );
  }

  if (platform === "facebook") {
    return (
      <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#1877F2] text-white shadow-md shadow-blue-600/25">
        <svg viewBox="0 0 24 24" fill="currentColor" className="h-5 w-5">
          <path d="M13.5 22v-8h2.7l.4-3h-3.1V9.1c0-.9.3-1.5 1.6-1.5h1.7V4.9c-.3 0-1.3-.1-2.4-.1-2.4 0-4 1.4-4 4.1V11H7.7v3h2.7v8h3.1z" />
        </svg>
      </div>
    );
  }

  if (platform === "instagram") {
    return (
      <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-gradient-to-tr from-[#f58529] via-[#dd2a7b] to-[#8134af] text-white shadow-md shadow-pink-600/25">
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          className="h-5 w-5"
        >
          <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
          <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
          <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
        </svg>
      </div>
    );
  }

  return (
    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-[#740001] to-[#b8860b] text-[#fdf5e6] shadow-md shadow-amber-700/25">
      <Smartphone className="h-5 w-5" />
    </div>
  );
}

export default function SocialAccounts() {
  const { setting } = useSettings();
  const isDark = setting?.theme === "dark";

  return (
    <section
      className={`${
        isDark ? "dark" : ""
      } relative overflow-hidden bg-gradient-to-b from-[#e4ce9f] via-[#eee0be] to-[#f6ecd6] dark:from-[#070a14] dark:via-[#0d1326] dark:to-[#070a14] px-5 py-16 md:py-20 transition-colors duration-300`}
    >
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Cinzel+Decorative:wght@700;900&family=Cinzel:wght@600;700;800;900&family=Cormorant+Garamond:ital,wght@0,500;0,600;0,700;1,600;1,700&display=swap');
        .hp-font-display { font-family: 'Cinzel Decorative', 'Cinzel', Georgia, serif; }
        .hp-font-title { font-family: 'Cinzel', Georgia, serif; }
        .hp-font-book { font-family: 'Cormorant Garamond', Georgia, serif; }
      `}</style>

      <div className="relative mx-auto max-w-7xl">
        {/* Heading */}
        <div className="mb-12 text-center">
          <div className="mb-3 inline-flex items-center gap-2 text-[#8a6208] dark:text-amber-300">
            <Sparkles className="h-4 w-4" />
            <span className="hp-font-title text-xs font-extrabold uppercase tracking-[0.25em]">
              Connect With Naju Sir
            </span>
            <Sparkles className="h-4 w-4" />
          </div>

          <h2 className="hp-font-display text-3xl font-black text-[#2b1b12] dark:text-[#fdf5e6] sm:text-4xl">
            Official Social Media{" "}
            <span className="bg-gradient-to-r from-[#740001] to-[#b8860b] dark:from-amber-200 dark:to-amber-400 bg-clip-text text-transparent">
              Accounts
            </span>
          </h2>
        </div>

        {/* Links Grid */}
        <div className="grid gap-6 md:grid-cols-2">
          {socialGroups.map((group) => (
            <div
              key={group.category}
              className="rounded-3xl border border-[#b8860b]/35 dark:border-amber-300/20 bg-[#fbf4e4]/95 dark:bg-[#0e1424]/95 p-6 shadow-lg shadow-[#3b2214]/10 dark:shadow-black/50 backdrop-blur-md"
            >
              <h3 className="hp-font-title mb-4 text-sm font-black uppercase tracking-widest text-[#740001] dark:text-amber-300">
                {group.category}
              </h3>

              <div className="space-y-3">
                {group.items.map((item) => (
                  <a
                    key={item.href}
                    href={item.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group flex items-center justify-between gap-4 rounded-2xl border border-[#b8860b]/25 dark:border-white/10 bg-[#f4e8cd]/70 dark:bg-white/[0.04] p-3.5 transition-all duration-300 hover:-translate-y-0.5 hover:border-[#740001]/50 dark:hover:border-amber-300/50 hover:shadow-md"
                  >
                    <div className="flex items-center gap-3.5">
                      <PlatformBadge platform={item.platform} />
                      <div>
                        <p className="hp-font-title text-sm font-black text-[#2b1b12] dark:text-[#fdf5e6]">
                          {item.name}
                        </p>
                        <p className="hp-font-book text-sm font-semibold text-[#5c4030] dark:text-slate-300">
                          {item.subtitle}
                        </p>
                      </div>
                    </div>

                    <ArrowUpRight className="h-5 w-5 shrink-0 text-[#740001] dark:text-amber-300 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </a>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}