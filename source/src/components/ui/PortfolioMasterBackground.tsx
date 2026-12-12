import React, { useEffect, useRef } from 'react';
import { motion } from 'framer-motion';

/**
 * High-Visibility 21st.dev Master Background
 * Sourced from Kokonut UI "Background Paths" + Aceternity "Aurora & Mesh Gradients"
 * 
 * Features:
 * 1. Zero flat pitch black — Vibrant Midnight Indigo/Slate base with continuous color radiance
 * 2. Kokonut UI FloatingPaths with multi-color laser neon gradients & SVG glow filters
 * 3. 4-Orb dynamic breathing Aurora Mesh (Lime, Cyan, Violet, Emerald)
 * 4. 21st.dev Precision Coordinate Crosshair Grid with illuminated cyan crosshairs
 * 5. Interactive Mouse-Follower Neon Spotlight Beam
 */

export const PortfolioMasterBackground: React.FC = React.memo(() => {
  const spotlightRef = useRef<HTMLDivElement>(null);
  // Keep the large ambient backdrop still; 3D motion remains on the hero and
  // interactive project cards, where it is useful and responds to the user.
  const motionEnabled = false;

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      if (spotlightRef.current && window.matchMedia('(min-width: 768px) and (pointer: fine)').matches) {
        spotlightRef.current.style.transform = `translate3d(${e.clientX}px, ${e.clientY}px, 0)`;
      }
    };

    window.addEventListener('mousemove', handleMouseMove, { passive: true });

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
    };
  }, []);

  // Dual sets of Kokonut UI flowing paths with rich neon colors
  const generatePaths = (position: number) => {
    return Array.from({ length: 12 }, (_, i) => {
      const palette = [
        'url(#grad-lime)',
        'url(#grad-cyan)',
        'url(#grad-violet)',
        'url(#grad-emerald)'
      ];
      return {
        id: `${position}-${i}`,
        d: `M-${380 - i * 7 * position} -${189 + i * 8}C-${380 - i * 7 * position} -${
          189 + i * 8
        } -${312 - i * 7 * position} ${216 - i * 8} ${152 - i * 7 * position} ${
          343 - i * 8
        }C${616 + i * 7 * position} ${470 - i * 8} ${684 + i * 7 * position} ${
          875 - i * 8
        } ${684 + i * 7 * position} ${875 - i * 8}`,
        stroke: palette[i % palette.length],
        width: 1.4 + i * 0.06,
        duration: 14 + (i % 6) * 2.5,
      };
    });
  };

  const paths1 = generatePaths(1);
  const paths2 = generatePaths(-1);

  return (
    <div 
      aria-hidden="true" 
      className="fixed inset-0 pointer-events-none z-0 overflow-hidden select-none"
    >
      {/* 1. Luminous Deep Indigo/Slate Base — Saturated with rich color, NEVER pitch black */}
      <div 
        className="absolute inset-0"
        style={{
          background: 'linear-gradient(160deg, #0c1a30 0%, #0d2137 25%, #111e38 50%, #091528 75%, #060e1c 100%)',
        }}
      />

      {/* 2. 21st.dev Radiant Aurora Gradient Mesh (4 Dynamic Flowing Orbs) */}
      <div className="absolute inset-0 overflow-hidden">
        {/* Top Electric Lime Aurora Orb */}
        <motion.div 
          className="absolute -top-[15%] left-[10%] w-[70vw] h-[60vh] rounded-full blur-3xl md:blur-[100px] opacity-70"
          style={{
            background: 'radial-gradient(circle, rgba(201, 243, 29, 0.45) 0%, rgba(16, 185, 129, 0.25) 45%, transparent 75%)',
          }}
          animate={motionEnabled ? {
            x: [-30, 40, -20, -30],
            y: [-20, 30, -10, -20],
            scale: [1, 1.15, 0.95, 1],
          } : undefined}
          transition={{ duration: 16, repeat: Infinity, ease: 'easeInOut' }}
        />

        {/* Right Cyber Cyan Aurora Orb */}
        <motion.div 
          className="absolute top-[30%] -right-[10%] w-[65vw] h-[65vh] rounded-full blur-3xl md:blur-[120px] opacity-75 max-md:hidden"
          style={{
            background: 'radial-gradient(circle, rgba(6, 182, 212, 0.48) 0%, rgba(59, 130, 246, 0.28) 45%, transparent 75%)',
          }}
          animate={motionEnabled ? {
            x: [30, -40, 20, 30],
            y: [20, -30, 15, 20],
            scale: [1, 1.18, 0.92, 1],
          } : undefined}
          transition={{ duration: 20, repeat: Infinity, ease: 'easeInOut' }}
        />

        {/* Left Electric Violet Aurora Orb */}
        <motion.div 
          className="absolute top-[60%] -left-[12%] w-[70vw] h-[65vh] rounded-full blur-3xl md:blur-[130px] opacity-70 max-md:hidden"
          style={{
            background: 'radial-gradient(circle, rgba(168, 85, 247, 0.42) 0%, rgba(99, 102, 241, 0.28) 45%, transparent 75%)',
          }}
          animate={motionEnabled ? {
            x: [-40, 30, -15, -40],
            y: [15, -25, 20, 15],
            scale: [0.95, 1.15, 1, 0.95],
          } : undefined}
          transition={{ duration: 18, repeat: Infinity, ease: 'easeInOut' }}
        />

        {/* Bottom Cyber Emerald Aurora Orb */}
        <motion.div 
          className="absolute bottom-[-10%] right-[15%] w-[60vw] h-[55vh] rounded-full blur-3xl md:blur-[110px] opacity-65 max-md:hidden"
          style={{
            background: 'radial-gradient(circle, rgba(16, 185, 129, 0.45) 0%, rgba(201, 243, 29, 0.22) 45%, transparent 75%)',
          }}
          animate={motionEnabled ? {
            x: [20, -30, 25, 20],
            y: [-15, 20, -10, -15],
            scale: [1, 1.12, 0.95, 1],
          } : undefined}
          transition={{ duration: 15, repeat: Infinity, ease: 'easeInOut' }}
        />
      </div>

      {/* 3. Kokonut UI "Background Paths" with Luminous Laser Neon Gradients */}
      <div className="hidden">
        <svg
          className="w-full h-full"
          viewBox="0 0 696 316"
          fill="none"
          preserveAspectRatio="xMidYMid slice"
        >
          <defs>
            <linearGradient id="grad-lime" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#c9f31d" stopOpacity="0.8" />
              <stop offset="100%" stopColor="#10b981" stopOpacity="0.2" />
            </linearGradient>
            <linearGradient id="grad-cyan" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#06b6d4" stopOpacity="0.8" />
              <stop offset="100%" stopColor="#3b82f6" stopOpacity="0.2" />
            </linearGradient>
            <linearGradient id="grad-violet" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#c084fc" stopOpacity="0.75" />
              <stop offset="100%" stopColor="#6366f1" stopOpacity="0.2" />
            </linearGradient>
            <linearGradient id="grad-emerald" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#34d399" stopOpacity="0.8" />
              <stop offset="100%" stopColor="#06b6d4" stopOpacity="0.2" />
            </linearGradient>
            <filter id="neon-glow" x="-20%" y="-20%" width="140%" height="140%">
              <feGaussianBlur stdDeviation="2.5" result="blur" />
              <feMerge>
                <feMergeNode in="blur" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>
          </defs>

          {[...paths1, ...paths2].map((path) => (
            <motion.path
              key={path.id}
              d={path.d}
              stroke={path.stroke}
              strokeWidth={path.width}
              filter="url(#neon-glow)"
              initial={{ pathLength: 0.2, opacity: 0.4 }}
              animate={motionEnabled ? {
                pathLength: [0.15, 0.95, 0.15],
                opacity: [0.35, 0.85, 0.35],
                pathOffset: [0, 1, 0],
              } : { pathLength: 0.55, opacity: 0.42, pathOffset: 0 }}
              transition={{
                duration: path.duration,
                repeat: Infinity,
                ease: "easeInOut",
              }}
            />
          ))}
        </svg>
      </div>

      {/* 4. 21st.dev Mathematical Coordinate Crosshair Grid with illuminated cyan crosshairs */}
      <svg 
        className="absolute inset-0 w-full h-full opacity-45"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          <pattern 
            id="master-cyber-grid-21st-vivid" 
            width="60" 
            height="60" 
            patternUnits="userSpaceOnUse"
          >
            {/* Fine grid lines */}
            <path 
              d="M 60 0 L 0 0 0 60" 
              fill="none" 
              stroke="rgba(6, 182, 212, 0.38)" 
              strokeWidth="0.8" 
            />
            {/* Precision crosshairs (+) at corners in bright Electric Lime */}
            <path 
              d="M 0 0 M -6 0 L 6 0 M 0 -6 L 0 6" 
              fill="none" 
              stroke="#c9f31d" 
              strokeWidth="1.6" 
              opacity="0.9"
            />
            {/* Center luminescent point */}
            <circle cx="30" cy="30" r="1.2" fill="#06b6d4" opacity="0.8" />
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill="url(#master-cyber-grid-21st-vivid)" />
      </svg>

      {/* 5. Interactive Cursor Spotlight Beam (Dual Lime & Cyan Halo) */}
      <div 
        ref={spotlightRef}
        className="absolute -top-[450px] -left-[450px] w-[900px] h-[900px] rounded-full pointer-events-none will-change-transform"
        style={{
          background: 'radial-gradient(circle closest-side, rgba(201, 243, 29, 0.30) 0%, rgba(6, 182, 212, 0.22) 45%, transparent 75%)',
         transform: 'translate3d(50vw, 30vh, 0)',
         transition: 'transform 180ms ease-out',
        }}
      />
    </div>
  );
});

PortfolioMasterBackground.displayName = 'PortfolioMasterBackground';
