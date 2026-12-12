import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  ChevronLeft, ChevronRight, Play, Pause, Sparkles, 
  Maximize2, X, Eye, EyeOff, ZoomIn
} from 'lucide-react';
import { soundFX } from '../../utils/audio';

interface JourneySlide {
  id: number;
  title: string;
  tag: string;
  category: string;
  summary: string;
  image: string;
  highlights: string[];
}

const JOURNEY_SLIDES: JourneySlide[] = [
  {
    id: 1,
    title: "What I'm Building Now",
    tag: "CSE Student (2024–2028)",
    category: "ACTIVE ROADMAP",
    summary: "Hands-on learning journey: building LLM applications, AI agents, and streaming projects.",
    image: "/creator-journey/journey_building_now.jpg",
    highlights: ["B.Tech CSE @ VIGNAN", "FastAPI + Docker + React", "Goal 2028: AI Engineer"],
  },
  {
    id: 2,
    title: "Professional Workstation & Deep Work",
    tag: "First-Principles Rigor",
    category: "ENGINEERING FOCUS",
    summary: "Exploring LLMs, computer vision, and full-stack development through practical projects.",
    image: "/creator-journey/kalyan_professional_portrait.jpg",
    highlights: ["Hands-on AI Projects", "Full-Stack Builds", "Public GitHub Repositories"],
  },
  {
    id: 3,
    title: "Creator Journey & Architecture Study",
    tag: "Build · Experiment · Learn · Iterate",
    category: "CORE CURRICULUM",
    summary: "Learning Generative AI, RAG, AI agents, FastAPI, and system design by building projects.",
    image: "/creator-journey/journey_creator_study.jpg",
    highlights: ["AI Agent Frameworks", "Multi-Head Attention", "System Design Patterns"],
  },
  {
    id: 4,
    title: "Public Speaking & Project Defense",
    tag: "Building in Public",
    category: "TECHNICAL LEADERSHIP",
    summary: "Sharing AI project work, architecture notes, and learning through public channels.",
    image: "/creator-journey/journey_stage_speaking.jpg",
    highlights: ["Project Walkthroughs", "GitHub & LinkedIn", "Technical Writing"],
  },
  {
    id: 5,
    title: "Applied AI Environmental Dashboard",
    tag: "Environmental Dashboard Concept",
    category: "PROJECT SHOWCASE",
    summary: "A project exploring environmental telemetry, risk visualization, and machine-learning concepts.",
    image: "/creator-journey/journey_learn_ai_dashboard.jpg",
    highlights: ["Air Quality AI (AQI)", "Real-time Telemetry", "Deployed on Cloud"],
  },
  {
    id: 6,
    title: "My Top Engineering Skills",
    tag: "Project Tools & Frameworks",
    category: "SKILLS COCKPIT",
    summary: "Proficiencies across Python, AI Agents, LLMs, RAG, FastAPI, React/TypeScript, Docker, and SQL databases.",
    image: "/creator-journey/kalyan_top_skills_hud.jpg",
    highlights: ["Python + FastAPI", "AI Agents & Tool Calling", "LLMs, RAG & Vector DBs"],
  },
];

export const CreatorJourneyShowcase: React.FC = () => {
  const [currentIdx, setCurrentIdx] = useState(0);
  const [isPlaying, setIsPlaying] = useState(true);
  const [isHovered, setIsHovered] = useState(false);
  const [showCaption, setShowCaption] = useState(true);
  const [isLightboxOpen, setIsLightboxOpen] = useState(false);
  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null);

  const activeSlide = JOURNEY_SLIDES[currentIdx];

  // Auto-advancing loop (runs every 5.5s unless hovered or paused)
  useEffect(() => {
    if (!isPlaying || isHovered || isLightboxOpen) {
      if (timerRef.current) clearInterval(timerRef.current);
      return;
    }

    timerRef.current = setInterval(() => {
      setCurrentIdx((prev) => (prev + 1) % JOURNEY_SLIDES.length);
    }, 5500);

    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, [isPlaying, isHovered, isLightboxOpen]);

  // Handle keyboard navigation for Lightbox
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (!isLightboxOpen) return;
      if (e.key === 'Escape') setIsLightboxOpen(false);
      if (e.key === 'ArrowRight') handleNext();
      if (e.key === 'ArrowLeft') handlePrev();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isLightboxOpen]);

  const handleNext = () => {
    soundFX.playClick();
    setCurrentIdx((prev) => (prev + 1) % JOURNEY_SLIDES.length);
  };

  const handlePrev = () => {
    soundFX.playClick();
    setCurrentIdx((prev) => (prev - 1 + JOURNEY_SLIDES.length) % JOURNEY_SLIDES.length);
  };

  const handleSelect = (idx: number) => {
    soundFX.playClick();
    setCurrentIdx(idx);
  };

  const togglePlay = () => {
    soundFX.playClick();
    setIsPlaying(!isPlaying);
  };

  const toggleCaption = () => {
    soundFX.playClick();
    setShowCaption(!showCaption);
  };

  return (
    <>
      <div 
        className="card-matias overflow-hidden rounded-3xl border border-[#282828] bg-[#141410] shadow-2xl flex flex-col justify-between select-none relative group h-full min-h-[540px] sm:min-h-[580px]"
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
      >
        {/* Top Header Controls Bar */}
        <div className="px-4 sm:px-5 py-3 bg-[#1C1C1A] border-b border-[#282828] flex items-center justify-between gap-2 z-20">
          <div className="flex items-center gap-2 min-w-0">
            <span className="w-2 h-2 rounded-full bg-[#c9f31d] shrink-0 animate-pulse" />
            <span className="text-xs font-kanit uppercase font-bold tracking-wider text-white truncate">
              Creator Journey &bull; Photo Story
            </span>
            <span className="text-[10px] font-mono text-[#c9f31d] bg-[#c9f31d]/15 px-2 py-0.5 rounded border border-[#c9f31d]/30 font-bold hidden sm:inline-block truncate">
              {activeSlide.category}
            </span>
          </div>

          <div className="flex items-center gap-1.5 shrink-0">
            {/* Slide Index Counter */}
            <span className="text-xs font-mono text-stone-300 font-bold px-2 py-0.5 rounded bg-black/40 border border-white/5">
              0{activeSlide.id} <span className="text-stone-600">/</span> 0{JOURNEY_SLIDES.length}
            </span>

            {/* Toggle Caption Button (Allows 100% Unobstructed Photo View) */}
            <button
              type="button"
              onClick={toggleCaption}
              className={`w-7 h-7 rounded-lg flex items-center justify-center transition-colors cursor-pointer border ${
                showCaption 
                  ? 'bg-[#252522] text-[#c9f31d] border-[#c9f31d]/30 hover:bg-[#30302C]' 
                  : 'bg-[#c9f31d] text-black border-[#c9f31d]'
              }`}
              title={showCaption ? 'Hide Text Overlay (Pure Photo View)' : 'Show Text Overlay'}
            >
              {showCaption ? <Eye className="w-3.5 h-3.5" /> : <EyeOff className="w-3.5 h-3.5" />}
            </button>

            {/* Lightbox Zoom Button */}
            <button
              type="button"
              onClick={() => {
                soundFX.playClick();
                setIsLightboxOpen(true);
              }}
              className="w-7 h-7 rounded-lg bg-[#252522] hover:bg-[#30302C] text-stone-300 hover:text-white flex items-center justify-center transition-colors cursor-pointer border border-white/5"
              title="Inspect Full High-Res Photo"
            >
              <Maximize2 className="w-3.5 h-3.5" />
            </button>

            {/* Play/Pause Button */}
            <button
              type="button"
              onClick={togglePlay}
              className="w-7 h-7 rounded-lg bg-[#252522] hover:bg-[#30302C] text-stone-300 hover:text-white flex items-center justify-center transition-colors cursor-pointer border border-white/5"
              title={isPlaying ? 'Pause Auto-Loop' : 'Resume Auto-Loop'}
            >
              {isPlaying ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5 fill-current text-[#c9f31d]" />}
            </button>
          </div>
        </div>

        {/* Main Photo Viewport — Full Height, Zero Fog, 100% Crisp & Clear */}
        <div className="relative flex-1 w-full overflow-hidden bg-black flex items-center justify-center min-h-[440px]">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeSlide.id}
              initial={{ opacity: 0, scale: 1.02 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.35, ease: 'easeOut' }}
              className="absolute inset-0 w-full h-full cursor-zoom-in"
              onClick={() => {
                soundFX.playClick();
                setIsLightboxOpen(true);
              }}
            >
              {/* High-Resolution Photo: Intelligent Aspect Ratio (Full width uncropped for landscape, object-cover for portrait) */}
              {activeSlide.id === 6 ? (
                <div className="relative w-full h-full flex items-center justify-center bg-[#0d0d0b] overflow-hidden">
                  {/* Subtle Ambient Blurred Backdrop Glow */}
                  <img
                    src={activeSlide.image}
                    alt=""
                    className="absolute inset-0 w-full h-full object-cover filter blur-2xl opacity-20 scale-110 pointer-events-none"
                  />
                  {/* 100% Full Uncropped Image with both sides completely visible */}
                  <img
                    src={activeSlide.image}
                    alt={activeSlide.title}
                    className="relative max-h-full max-w-full object-contain z-10 p-2 filter brightness-100 contrast-[1.03]"
                    loading="lazy"
                  />
                </div>
              ) : (
                <img
                  src={activeSlide.image}
                  alt={activeSlide.title}
                  className="w-full h-full object-cover object-top filter brightness-100 contrast-[1.03]"
                  loading="lazy"
                />
              )}
            </motion.div>
          </AnimatePresence>

          {/* Minimal Bottom Vignette ONLY under the dock area — keeping 80% of upper photo completely clear */}
          {showCaption && (
            <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-black/85 via-black/40 to-transparent pointer-events-none" />
          )}

          {/* HUD Corner Reticles in Electric Lime */}
          <div className="absolute top-3 left-3 w-4 h-4 border-t-2 border-l-2 border-[#c9f31d] pointer-events-none z-10" />
          <div className="absolute top-3 right-3 w-4 h-4 border-t-2 border-r-2 border-[#c9f31d] pointer-events-none z-10" />

          {/* Floating Navigation Chevrons */}
          <button
            type="button"
            onClick={handlePrev}
            aria-label="Previous Photo"
            className="absolute left-3 top-1/2 -translate-y-1/2 w-9 h-9 rounded-full bg-black/60 hover:bg-[#c9f31d] text-white hover:text-black border border-white/20 hover:border-[#c9f31d] backdrop-blur-md flex items-center justify-center transition-all duration-200 cursor-pointer shadow-xl hover:scale-110 z-20"
          >
            <ChevronLeft className="w-5 h-5 stroke-[2.5]" />
          </button>

          <button
            type="button"
            onClick={handleNext}
            aria-label="Next Photo"
            className="absolute right-3 top-1/2 -translate-y-1/2 w-9 h-9 rounded-full bg-black/60 hover:bg-[#c9f31d] text-white hover:text-black border border-white/20 hover:border-[#c9f31d] backdrop-blur-md flex items-center justify-center transition-all duration-200 cursor-pointer shadow-xl hover:scale-110 z-20"
          >
            <ChevronRight className="w-5 h-5 stroke-[2.5]" />
          </button>

          {/* Click to Zoom Pill Indicator */}
          <button
            type="button"
            onClick={() => setIsLightboxOpen(true)}
            className="absolute top-3 inset-x-0 mx-auto w-fit px-3 py-1 rounded-full bg-black/60 hover:bg-black/85 backdrop-blur-md border border-white/10 text-[11px] font-mono text-stone-300 hover:text-[#c9f31d] transition-all z-10 flex items-center gap-1.5 cursor-pointer opacity-70 hover:opacity-100"
          >
            <ZoomIn className="w-3 h-3 text-[#c9f31d]" />
            <span>Click photo to inspect full size</span>
          </button>

          {/* BALANCED FLOATING GLASS DOCK: Both Photo AND Text are 100% visible */}
          <AnimatePresence>
            {showCaption && (
              <motion.div
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 15 }}
                transition={{ duration: 0.25 }}
                className="absolute bottom-3 inset-x-3 sm:bottom-4 sm:inset-x-4 p-3.5 sm:p-4 rounded-2xl bg-[#141410]/90 backdrop-blur-lg border border-[#282828] text-left shadow-[0_12px_40px_rgba(0,0,0,0.8)] z-10 space-y-2 pointer-events-auto"
              >
                {/* Tag & Category Strip */}
                <div className="flex items-center justify-between gap-2">
                  <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-[#1D1D1D] border border-[#c9f31d]/30 text-[#c9f31d] font-kanit text-[11px] font-bold">
                    <Sparkles className="w-3 h-3 text-[#c9f31d]" />
                    <span>{activeSlide.tag}</span>
                  </div>

                  <span className="text-[10px] font-mono text-[#8a8a84] font-medium hidden sm:inline-block">
                    Slide 0{activeSlide.id} of 0{JOURNEY_SLIDES.length}
                  </span>
                </div>

                {/* Main Heading */}
                <h4 className="text-base sm:text-lg font-kanit font-black text-white leading-tight">
                  {activeSlide.title}
                </h4>

                {/* Balanced Summary Text */}
                <p className="text-xs font-sans text-stone-200 leading-relaxed line-clamp-2">
                  {activeSlide.summary}
                </p>

                {/* Highlight Pill Badges */}
                <div className="flex flex-wrap items-center gap-1.5 pt-0.5">
                  {activeSlide.highlights.map((h, hIdx) => (
                    <span
                      key={hIdx}
                      className="text-[10px] font-mono px-2 py-0.5 rounded-md bg-[#1D1D1D] text-stone-300 border border-white/[0.08]"
                    >
                      &bull; {h}
                    </span>
                  ))}
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Progress Bar (Running Loop Indicator) */}
        <div className="px-4 sm:px-5 py-2.5 bg-[#1C1C1A] border-t border-[#282828] flex items-center justify-between gap-2 z-20">
          <div className="flex items-center gap-1.5 flex-1">
            {JOURNEY_SLIDES.map((slide, sIdx) => {
              const isActive = sIdx === currentIdx;
              return (
                <button
                  key={slide.id}
                  type="button"
                  onClick={() => handleSelect(sIdx)}
                  className={`h-1.5 rounded-full transition-all duration-300 cursor-pointer ${
                    isActive ? 'w-8 bg-[#c9f31d]' : 'w-2 bg-stone-700 hover:bg-stone-500'
                  }`}
                  title={slide.title}
                />
              );
            })}
          </div>

          <span className="text-[10px] font-mono text-stone-400 shrink-0">
            Auto-Loop {isPlaying ? 'Active (5.5s)' : 'Paused'} &bull; Hover to hold
          </span>
        </div>

        {/* Bottom 6 Direct Jump Thumbnail Pills */}
        <div className="px-3 sm:px-4 py-2 bg-[#141410] border-t border-[#282828] flex items-center gap-1.5 overflow-x-auto no-scrollbar z-20">
          {JOURNEY_SLIDES.map((slide, sIdx) => {
            const isActive = sIdx === currentIdx;
            return (
              <button
                key={slide.id}
                type="button"
                onClick={() => handleSelect(sIdx)}
                className={`px-2.5 py-1 rounded-lg text-[10px] font-kanit font-bold uppercase whitespace-nowrap transition-all duration-200 cursor-pointer flex items-center gap-1.5 shrink-0 ${
                  isActive
                    ? 'bg-[#c9f31d] text-black shadow-sm font-extrabold scale-[1.02]'
                    : 'bg-[#1D1D1D] text-stone-400 hover:text-white hover:bg-[#252525] border border-[#282828]'
                }`}
              >
                <span>0{slide.id}</span>
                <span>{slide.title.split(' ')[0]}</span>
              </button>
            );
          })}
        </div>

      </div>

      {/* FULLSCREEN LIGHTBOX MODAL: Inspect High-Resolution Raw Photo */}
      <AnimatePresence>
        {isLightboxOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[999] bg-black/95 backdrop-blur-xl flex flex-col justify-between p-4 sm:p-6"
            onClick={() => setIsLightboxOpen(false)}
          >
            {/* Modal Header */}
            <div className="flex items-center justify-between z-10 max-w-5xl mx-auto w-full" onClick={(e) => e.stopPropagation()}>
              <div className="flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-[#c9f31d]" />
                <span className="text-sm font-kanit font-bold text-white uppercase tracking-wider">
                  {activeSlide.title}
                </span>
                <span className="text-xs font-mono text-[#c9f31d] bg-[#c9f31d]/15 px-2 py-0.5 rounded border border-[#c9f31d]/30">
                  {activeSlide.category}
                </span>
              </div>

              <div className="flex items-center gap-2">
                <span className="text-xs font-mono text-stone-400">
                  0{activeSlide.id} / 0{JOURNEY_SLIDES.length}
                </span>
                <button
                  type="button"
                  onClick={() => setIsLightboxOpen(false)}
                  className="w-9 h-9 rounded-full bg-white/10 hover:bg-[#c9f31d] hover:text-black text-white flex items-center justify-center transition-colors cursor-pointer"
                  title="Close Fullscreen (Esc)"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
            </div>

            {/* Modal Image Viewport */}
            <div className="relative flex-1 flex items-center justify-center max-w-5xl mx-auto w-full my-4" onClick={(e) => e.stopPropagation()}>
              <img
                src={activeSlide.image}
                alt={activeSlide.title}
                className="max-h-[82vh] max-w-full object-contain rounded-xl shadow-2xl border border-white/10"
              />

              {/* Prev / Next Chevrons in Modal */}
              <button
                type="button"
                onClick={handlePrev}
                className="absolute left-2 sm:-left-6 top-1/2 -translate-y-1/2 w-11 h-11 rounded-full bg-black/70 hover:bg-[#c9f31d] text-white hover:text-black border border-white/20 flex items-center justify-center transition-all cursor-pointer shadow-2xl"
                title="Previous (Left Arrow)"
              >
                <ChevronLeft className="w-6 h-6" />
              </button>

              <button
                type="button"
                onClick={handleNext}
                className="absolute right-2 sm:-right-6 top-1/2 -translate-y-1/2 w-11 h-11 rounded-full bg-black/70 hover:bg-[#c9f31d] text-white hover:text-black border border-white/20 flex items-center justify-center transition-all cursor-pointer shadow-2xl"
                title="Next (Right Arrow)"
              >
                <ChevronRight className="w-6 h-6" />
              </button>
            </div>

            {/* Modal Bottom Caption */}
            <div className="max-w-3xl mx-auto w-full text-center space-y-1.5 z-10" onClick={(e) => e.stopPropagation()}>
              <p className="text-sm font-sans text-stone-300">
                {activeSlide.summary}
              </p>
              <div className="flex flex-wrap items-center justify-center gap-2 pt-1">
                {activeSlide.highlights.map((h, i) => (
                  <span key={i} className="text-xs font-mono text-[#c9f31d] bg-black/60 px-2.5 py-0.5 rounded border border-[#c9f31d]/30">
                    {h}
                  </span>
                ))}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};
