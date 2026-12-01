import React, { useRef, useState, useEffect } from "react";
import {
  Play,
  ChevronLeft,
  ChevronRight,
  Sparkles,
  X,
  Clock,
  WandSparkles,
  ExternalLink,
} from "lucide-react";
import { useSettings } from "../Context/SettingsContext";
import Mind from "../assets/images/mind.jpeg";
import Hypnosis from "../assets/images/hypnosis.jpeg";
import Magic from "../assets/images/magic.jpeg";
import Hand from "../assets/images/hand.jpeg";
import Skill from "../assets/images/skill.jpeg";
// Optional: if you want to play your local .mp4 file, import it like this:
// import PromoVideo from "../assets/videos/magic.mp4";

const trainingVideos = [
  {
    id: 1,
    title: "Mind Relaxation Session",
    author: "Tutorial Guruji {Naju}",
    category: "Live Session",
    duration: "14:20",
    thumbnail: Mind,
    videoUrl: "https://youtu.be/nU6TQFZm9Xg?si=xtkkD0NmL71kXfgx", // Put PromoVideo or a YouTube URL here
    startTime: 38, // Optional: starts at 0:38 if using your combined promo video
  },
  {
    id: 2,
    title: "Live Hypnosis Class",
    author: "Tutorial Guruji {Naju}",
    category: "Masterclass",
    duration: "22:45",
    thumbnail: Hypnosis,
    videoUrl: "https://youtube.com/shorts/3j8_mcDSFpc?si=Yf6fnWrTIxcpnJOA",
    startTime: 18,
  },
  {
    id: 3,
    title: "Magic Show & Awards",
    author: "Tutorial Guruji {Naju}",
    category: "Stage Moment",
    duration: "09:15",
    thumbnail: Magic,
    videoUrl: "https://youtu.be/7GG24VJu8WE?si=gpxMctc1-PXqRfcm",
    startTime: 15,
  },
  {
    id: 3,
    title: "Slide of hand trick",
    author: "Tutorial Guruji {Naju}",
    category: "Stage Moment",
    duration: "09:15",
    thumbnail: Hand,
    videoUrl: "https://youtu.be/amfQ2AVtjvc?si=Pm-PEf9pSmZUZ2Zf",
    startTime: 15,
  },
  {
    id: 3,
    title: "No skill no groth",
    author: "Tutorial Guruji {Naju}",
    category: "Stage Moment",
    duration: "09:15",
    thumbnail: Skill,
    videoUrl: "https://youtu.be/jo7KuvaxkP4?si=AVUaavKt6z7_HE_B",
    startTime: 15,
  },
];

// Converts any YouTube link (watch, shorts, live, youtu.be, embed) into its 11-char ID
function getYouTubeId(url) {
  if (!url || typeof url !== "string") return null;
  const match = url.match(
    /(?:youtube\.com\/(?:watch\?(?:.*&)?v=|embed\/|shorts\/|live\/)|youtu\.be\/)([a-zA-Z0-9_-]{11})/
  );
  return match ? match[1] : null;
}

export default function VideoSlider() {
  const { setting } = useSettings();
  const isDark = setting?.theme === "dark";

  const sliderRef = useRef(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const [selectedVideo, setSelectedVideo] = useState(null);

  // Sync active dot indicator on manual scroll / swipe
  const handleScroll = () => {
    const container = sliderRef.current;
    if (!container || !container.firstElementChild) return;
    const cardWidth = container.firstElementChild.offsetWidth + 24;
    const index = Math.round(container.scrollLeft / cardWidth);
    setActiveIndex(Math.min(Math.max(index, 0), trainingVideos.length - 1));
  };

  const scrollToSlide = (index) => {
    const container = sliderRef.current;
    if (!container || !container.firstElementChild) return;
    const clamped = Math.min(Math.max(index, 0), trainingVideos.length - 1);
    const cardWidth = container.firstElementChild.offsetWidth + 24;
    container.scrollTo({
      left: clamped * cardWidth,
      behavior: "smooth",
    });
    setActiveIndex(clamped);
  };

  // Close video modal on Escape key
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === "Escape") setSelectedVideo(null);
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  const selectedYtId = selectedVideo
    ? getYouTubeId(selectedVideo.videoUrl)
    : null;

  return (
    <section
      className={`${
        isDark ? "dark" : ""
      } relative overflow-hidden bg-gradient-to-b from-[#f6ecd6] via-[#eee0be] to-[#e4ce9f] dark:from-[#070a14] dark:via-[#0d1326] dark:to-[#070a14] px-5 py-16 md:py-24 transition-colors duration-300`}
    >
      {/* Harry Potter / Wizarding Fonts */}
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

      {/* Ambient glows & subtle parchment/star grid */}
      <div className="pointer-events-none absolute -top-20 left-1/2 h-[420px] w-[780px] -translate-x-1/2 bg-[radial-gradient(ellipse_at_top,rgba(184,134,11,0.2),transparent_65%)] dark:bg-[radial-gradient(ellipse_at_top,rgba(251,191,36,0.14),transparent_65%)]" />
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(#2b1b12_0.75px,transparent_0.75px)] dark:bg-[radial-gradient(#fef3c7_0.75px,transparent_0.75px)] [background-size:28px_28px] opacity-[0.04] dark:opacity-[0.05]" />

      <div className="relative mx-auto max-w-7xl">
        {/* Header Row + Slider Controls */}
        <div className="mb-10 flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div>
            <div className="mb-3 inline-flex items-center gap-2 text-[#740001] dark:text-amber-300">
              <Sparkles className="h-4 w-4" />
              <span className="hp-font-title text-xs font-extrabold uppercase tracking-[0.22em]">
                TRAINING KA REAL PROCESS AUR REAL CLASS MOMENTS
              </span>
            </div>

            <h2 className="hp-font-display text-3xl font-black leading-tight text-[#2b1b12] dark:text-[#fdf5e6] sm:text-4xl lg:text-[42px]">
              Live Classes &amp;{" "}
              <span className="bg-gradient-to-r from-[#740001] via-[#b8860b] to-[#740001] dark:from-amber-200 dark:via-amber-400 dark:to-amber-200 bg-clip-text text-transparent">
                Practice Videos
              </span>
            </h2>
          </div>

          {/* Prev / Next Buttons */}
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => scrollToSlide(activeIndex - 1)}
              disabled={activeIndex === 0}
              aria-label="Previous video"
              className="flex h-12 w-12 items-center justify-center rounded-full border border-[#b8860b]/50 dark:border-amber-300/30 bg-[#fbf4e4] dark:bg-[#11182c] text-[#2b1b12] dark:text-amber-200 shadow-md transition-all hover:border-[#740001] hover:bg-[#740001] hover:text-[#fdf5e6] dark:hover:bg-amber-400 dark:hover:text-[#1d1208] disabled:cursor-not-allowed disabled:opacity-40"
            >
              <ChevronLeft className="h-5 w-5" />
            </button>

            <button
              type="button"
              onClick={() => scrollToSlide(activeIndex + 1)}
              disabled={activeIndex === trainingVideos.length - 1}
              aria-label="Next video"
              className="flex h-12 w-12 items-center justify-center rounded-full border border-[#b8860b]/50 dark:border-amber-300/30 bg-[#fbf4e4] dark:bg-[#11182c] text-[#2b1b12] dark:text-amber-200 shadow-md transition-all hover:border-[#740001] hover:bg-[#740001] hover:text-[#fdf5e6] dark:hover:bg-amber-400 dark:hover:text-[#1d1208] disabled:cursor-not-allowed disabled:opacity-40"
            >
              <ChevronRight className="h-5 w-5" />
            </button>
          </div>
        </div>

        {/* Horizontal Snap Video Slider */}
        <div
          ref={sliderRef}
          onScroll={handleScroll}
          className="flex gap-6 overflow-x-auto scroll-smooth snap-x snap-mandatory pb-4 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
        >
          {trainingVideos.map((video) => (
            <article
              key={video.id}
              onClick={() => setSelectedVideo(video)}
              className="group relative w-[86%] shrink-0 snap-start cursor-pointer sm:w-[48%] lg:w-[32%]"
            >
              {/* Gold / Crimson Gradient Border */}
              <div className="h-full rounded-[28px] bg-gradient-to-br from-[#c99a2e]/70 via-[#740001]/40 to-[#9e741f]/70 dark:from-amber-400/40 dark:via-[#740001]/50 dark:to-amber-500/30 p-[1.5px] shadow-xl shadow-[#3b2214]/15 dark:shadow-black/60 transition-all duration-300 group-hover:-translate-y-1.5 group-hover:shadow-2xl">
                <div className="flex h-full flex-col rounded-[26.5px] bg-[#fbf4e4]/95 dark:bg-[#0e1424]/95 p-4 backdrop-blur-md transition-colors">
                  {/* Video Thumbnail Frame */}
                  <div className="relative aspect-video w-full overflow-hidden rounded-2xl border border-[#b8860b]/30 dark:border-amber-300/20 bg-gradient-to-br from-[#161e38] via-[#1c1026] to-[#0a0d1a]">
                    {video.thumbnail ? (
                      <img
                        src={video.thumbnail}
                        alt={video.title}
                        className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                      />
                    ) : (
                      <div className="flex h-full w-full flex-col items-center justify-center bg-[radial-gradient(circle_at_center,rgba(212,175,55,0.22),transparent_70%)] p-4 text-center">
                        <WandSparkles className="mb-2 h-8 w-8 text-amber-300/80 transition-transform duration-300 group-hover:scale-110 group-hover:rotate-6" />
                        <span className="hp-font-title text-[11px] uppercase tracking-[0.2em] text-amber-200/75">
                          Naju Magic Academy
                        </span>
                      </div>
                    )}

                    {/* Dark Cinematic Overlay */}
                    <div className="absolute inset-0 bg-gradient-to-t from-[#070a14]/85 via-black/20 to-transparent transition-opacity group-hover:opacity-90" />

                    {/* Category Pill */}
                    <span className="hp-font-title absolute left-3 top-3 rounded-full border border-amber-300/30 bg-[#0b1020]/75 px-3 py-1 text-[10px] font-bold uppercase tracking-wider text-amber-200 backdrop-blur-md">
                      {video.category}
                    </span>

                    {/* Duration Pill */}
                    <span className="absolute right-3 top-3 inline-flex items-center gap-1 rounded-full bg-black/65 px-2.5 py-1 text-[10px] font-bold text-white/90 backdrop-blur-md">
                      <Clock className="h-3 w-3 text-amber-300" />
                      {video.duration}
                    </span>

                    {/* Center Pulsing Play Medallion */}
                    <div className="absolute inset-0 flex items-center justify-center">
                      <span className="relative flex h-14 w-14 items-center justify-center">
                        <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-amber-300/40 opacity-75" />
                        <span className="relative flex h-14 w-14 items-center justify-center rounded-full border-2 border-[#f3d479] bg-gradient-to-br from-[#740001] via-[#9e1b24] to-[#b8860b] text-[#fdf5e6] shadow-xl transition-transform duration-300 group-hover:scale-110">
                          <Play className="ml-0.5 h-5 w-5 fill-current" />
                        </span>
                      </span>
                    </div>
                  </div>

                  {/* Video Card Info */}
                  <div className="mt-4 flex flex-1 flex-col justify-between px-1 pb-1 text-center">
                    <div>
                      <h3 className="hp-font-title text-base font-black tracking-wide text-[#2b1b12] dark:text-[#fdf5e6] transition-colors group-hover:text-[#740001] dark:group-hover:text-amber-300 sm:text-lg">
                        {video.title}
                      </h3>

                      <p className="hp-font-book mt-1 text-base font-semibold italic text-[#7a5a42] dark:text-slate-400">
                        {video.author}
                      </p>
                    </div>

                    <div className="mt-4 flex items-center justify-center gap-2 border-t border-[#b8860b]/20 dark:border-white/10 pt-3">
                      <span className="hp-font-title text-[11px] font-bold uppercase tracking-widest text-[#740001] dark:text-amber-300">
                        Watch Session
                      </span>
                      <ChevronRight className="h-4 w-4 text-[#740001] dark:text-amber-300 transition-transform group-hover:translate-x-1" />
                    </div>
                  </div>
                </div>
              </div>
            </article>
          ))}
        </div>

        {/* Interactive Pagination Dots */}
        <div className="mt-6 flex items-center justify-center gap-2.5">
          {trainingVideos.map((video, idx) => (
            <button
              key={video.id}
              type="button"
              onClick={() => scrollToSlide(idx)}
              aria-label={`Go to ${video.title}`}
              className={`h-2.5 rounded-full transition-all duration-300 ${
                activeIndex === idx
                  ? "w-8 bg-gradient-to-r from-[#740001] to-[#b8860b] dark:from-amber-300 dark:to-amber-500"
                  : "w-2.5 bg-[#b8860b]/35 dark:bg-white/20 hover:bg-[#b8860b]/60"
              }`}
            />
          ))}
        </div>
      </div>

      {/* Video Player Modal */}
      {selectedVideo && (
        <div
          onClick={() => setSelectedVideo(null)}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-md"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-3xl overflow-hidden rounded-3xl border border-[#d4af37]/50 bg-[#0e1424] shadow-2xl"
          >
            {/* Modal Header */}
            <div className="flex items-center justify-between gap-4 border-b border-white/10 px-6 py-4">
              <div>
                <h3 className="hp-font-title text-base sm:text-lg font-black text-[#fdf5e6]">
                  {selectedVideo.title}
                </h3>
                <p className="hp-font-book text-sm italic text-amber-300/80">
                  {selectedVideo.author} • {selectedVideo.category}
                </p>
              </div>

              <div className="flex items-center gap-2">
                {selectedYtId && (
                  <a
                    href={`https://www.youtube.com/watch?v=${selectedYtId}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-full border border-amber-300/30 bg-white/5 px-3 py-1.5 text-xs font-bold text-amber-200 transition hover:bg-amber-400 hover:text-[#1d1208]"
                  >
                    YouTube
                    <ExternalLink className="h-3.5 w-3.5" />
                  </a>
                )}

                <button
                  type="button"
                  onClick={() => setSelectedVideo(null)}
                  aria-label="Close video player"
                  className="flex h-9 w-9 items-center justify-center rounded-full border border-white/15 bg-white/5 text-white transition hover:bg-[#740001]"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
            </div>

            {/* Video Container */}
            <div className="aspect-video w-full bg-black">
              {selectedVideo.videoUrl ? (
                selectedYtId ? (
                  <iframe
                    src={`https://www.youtube.com/embed/${selectedYtId}?autoplay=1&rel=0${
                      selectedVideo.startTime
                        ? `&start=${selectedVideo.startTime}`
                        : ""
                    }`}
                    title={selectedVideo.title}
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                    referrerPolicy="strict-origin-when-cross-origin"
                    allowFullScreen
                    className="h-full w-full border-0"
                  />
                ) : (
                  <video
                    src={selectedVideo.videoUrl}
                    controls
                    autoPlay
                    playsInline
                    onLoadedMetadata={(e) => {
                      if (selectedVideo.startTime) {
                        e.currentTarget.currentTime = selectedVideo.startTime;
                      }
                    }}
                    className="h-full w-full"
                  />
                )
              ) : (
                <div className="flex h-full w-full flex-col items-center justify-center p-6 text-center text-amber-100">
                  <WandSparkles className="mb-3 h-10 w-10 text-amber-300" />
                  <p className="hp-font-title text-sm font-bold">
                    Add your video URL or .mp4 import to play
                  </p>
                  <p className="hp-font-book mt-1 text-base text-slate-300">
                    Set <code className="text-amber-300">videoUrl</code> in{" "}
                    <code className="text-amber-300">trainingVideos</code> (e.g.{" "}
                    <code className="text-amber-300">PromoVideo</code> or a YouTube link)
                  </p>
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </section>
  );
}