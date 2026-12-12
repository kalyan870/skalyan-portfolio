import React from 'react';
import { motion } from 'framer-motion';

/**
 * 21st.dev Section-Specific Background Components
 * Each section receives its own authentic, theme-matched 21st.dev background effect.
 * Completely eliminates black voids in favor of rich, vibrant, interactive depth.
 */

// 1. ABOUT SECTION: 21st.dev Magic UI Dot Pattern & Aurora Light Orbs
export const AboutDotBackground: React.FC = React.memo(() => {
  return (
    <div className="absolute inset-0 pointer-events-none overflow-hidden z-0">
      {/* Dynamic Aurora Ambient Blooms */}
      <div 
        className="absolute top-1/4 -left-[10%] w-[500px] h-[500px] rounded-full blur-[120px] opacity-40 animate-pulse-slow"
        style={{ background: 'radial-gradient(circle, rgba(201, 243, 29, 0.35) 0%, rgba(16, 185, 129, 0.15) 50%, transparent 70%)' }}
      />
      <div 
        className="absolute bottom-1/4 -right-[10%] w-[600px] h-[600px] rounded-full blur-[140px] opacity-40 animate-pulse-slow"
        style={{ background: 'radial-gradient(circle, rgba(6, 182, 212, 0.35) 0%, rgba(99, 102, 241, 0.15) 50%, transparent 70%)' }}
      />

      {/* 21st.dev Geometric Dot Matrix (SVG Pattern) */}
      <svg className="absolute inset-0 w-full h-full opacity-35" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <pattern id="about-dot-matrix" width="24" height="24" patternUnits="userSpaceOnUse">
            <circle cx="2" cy="2" r="1.5" fill="#06b6d4" />
            <circle cx="14" cy="14" r="1.2" fill="#c9f31d" opacity="0.8" />
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill="url(#about-dot-matrix)" />
      </svg>
      {/* Radial Focus Vignette */}
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-slate-900/10 to-transparent" />
    </div>
  );
});
AboutDotBackground.displayName = 'AboutDotBackground';

// 2. EXPERIENCE SECTION: 21st.dev Circuit Timeline Grid & Pulse Beams
export const ExperienceCircuitBackground: React.FC = React.memo(() => {
  return (
    <div className="absolute inset-0 pointer-events-none overflow-hidden z-0">
      {/* Cyan & Indigo Ambient Glow */}
      <div 
        className="absolute top-1/3 right-0 w-[550px] h-[550px] rounded-full blur-[130px] opacity-35"
        style={{ background: 'radial-gradient(circle, rgba(6, 182, 212, 0.38) 0%, rgba(59, 130, 246, 0.18) 55%, transparent 75%)' }}
      />

      {/* Circuit Bus Grid */}
      <svg className="absolute inset-0 w-full h-full opacity-30" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <pattern id="experience-circuit-grid" width="80" height="80" patternUnits="userSpaceOnUse">
            <path d="M 80 0 L 0 0 0 80" fill="none" stroke="rgba(6, 182, 212, 0.3)" strokeWidth="0.8" />
            <circle cx="80" cy="0" r="2.5" fill="#c9f31d" />
            <circle cx="0" cy="80" r="2.5" fill="#06b6d4" />
            <path d="M 40 0 L 40 80 M 0 40 L 80 40" fill="none" stroke="rgba(201, 243, 29, 0.15)" strokeDasharray="3 3" strokeWidth="0.6" />
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill="url(#experience-circuit-grid)" />
      </svg>
    </div>
  );
});
ExperienceCircuitBackground.displayName = 'ExperienceCircuitBackground';

// 3. SKILLS MATRIX SECTION: 21st.dev Hexagonal Cyber Mesh & Orbit Rings
export const SkillsHexBackground: React.FC = React.memo(() => {
  return (
    <div className="absolute inset-0 pointer-events-none overflow-hidden z-0">
      {/* High-Voltage Lime & Emerald Aurora */}
      <div 
        className="absolute -top-24 left-1/4 w-[650px] h-[650px] rounded-full blur-[140px] opacity-45"
        style={{ background: 'radial-gradient(circle, rgba(201, 243, 29, 0.38) 0%, rgba(16, 185, 129, 0.22) 50%, transparent 75%)' }}
      />
      
      {/* Concentric Tech Orbit Rings */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[900px] h-[900px] border border-cyan-500/10 rounded-full opacity-40 animate-spin-slow pointer-events-none" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[650px] h-[650px] border border-lime-400/15 rounded-full border-dashed opacity-50 pointer-events-none" />

      {/* Hexagonal / Isometric Tech Grid */}
      <svg className="absolute inset-0 w-full h-full opacity-35" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <pattern id="skills-tech-grid" width="48" height="48" patternUnits="userSpaceOnUse">
            <path d="M 48 0 L 0 0 0 48" fill="none" stroke="rgba(201, 243, 29, 0.25)" strokeWidth="0.8" />
            <path d="M 0 0 M -4 0 L 4 0 M 0 -4 L 0 4" fill="none" stroke="#c9f31d" strokeWidth="1.2" />
            <circle cx="24" cy="24" r="1.5" fill="#06b6d4" opacity="0.7" />
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill="url(#skills-tech-grid)" />
      </svg>
    </div>
  );
});
SkillsHexBackground.displayName = 'SkillsHexBackground';

// 4. PROJECTS SECTION: 21st.dev Magic UI "Retro Grid" (3D Animated Perspective Plane)
export const ProjectsRetroGridBackground: React.FC = React.memo(() => {
  return (
    <div className="absolute inset-0 pointer-events-none overflow-hidden z-0 [perspective:220px]">
      {/* Intense Glowing Horizon Aurora Beam */}
      <div 
        className="absolute top-[2%] left-1/2 -translate-x-1/2 w-[95vw] h-[280px] rounded-full blur-[100px] opacity-55"
        style={{
          background: 'radial-gradient(ellipse at center, rgba(6, 182, 212, 0.45) 0%, rgba(201, 243, 29, 0.35) 40%, rgba(99, 102, 241, 0.2) 70%, transparent 80%)',
        }}
      />

      {/* 3D Animated Perspective Grid Plane (Magic UI / 21st.dev) */}
      <div className="absolute inset-0 [transform:rotateX(62deg)] origin-top opacity-50">
        <div 
          className="absolute [inset:0%_0px] [margin-left:[-50%]] [height:350%] [width:200%] animate-grid"
          style={{
            backgroundImage: `
              linear-gradient(to right, rgba(6, 182, 212, 0.38) 1.5px, transparent 0),
              linear-gradient(to bottom, rgba(201, 243, 29, 0.35) 1.5px, transparent 0)
            `,
            backgroundRepeat: 'repeat',
            backgroundSize: '55px 55px',
          }}
        />
      </div>

      {/* Atmospheric Horizon Gradient Fade */}
      <div className="absolute inset-0 bg-gradient-to-t from-slate-950/60 via-transparent to-slate-950/30" />
    </div>
  );
});
ProjectsRetroGridBackground.displayName = 'ProjectsRetroGridBackground';

// 5. INTERACTIVE AI LAB: 21st.dev Neural Constellation & Synaptic Matrix
export const LabNeuralBackground: React.FC = React.memo(() => {
  return (
    <div className="absolute inset-0 pointer-events-none overflow-hidden z-0">
      {/* Cyan & Violet Synaptic Core Glow */}
      <div 
        className="absolute top-1/2 left-1/3 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[550px] rounded-full blur-[130px] opacity-45"
        style={{ background: 'radial-gradient(circle, rgba(6, 182, 212, 0.42) 0%, rgba(168, 85, 247, 0.25) 50%, transparent 75%)' }}
      />

      {/* Synaptic Network Vectors */}
      <svg className="absolute inset-0 w-full h-full opacity-40" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <pattern id="neural-matrix" width="70" height="70" patternUnits="userSpaceOnUse">
            <line x1="0" y1="0" x2="70" y2="70" stroke="rgba(6, 182, 212, 0.3)" strokeWidth="0.8" />
            <line x1="70" y1="0" x2="0" y2="70" stroke="rgba(201, 243, 29, 0.25)" strokeWidth="0.8" />
            <circle cx="35" cy="35" r="3" fill="#c9f31d" />
            <circle cx="0" cy="0" r="2.5" fill="#06b6d4" />
            <circle cx="70" cy="70" r="2.5" fill="#a855f7" />
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill="url(#neural-matrix)" />
      </svg>
    </div>
  );
});
LabNeuralBackground.displayName = 'LabNeuralBackground';

// 6. WRITING SECTION: 21st.dev Technical Harmonic Waveform Background
export const WritingWaveBackground: React.FC = React.memo(() => {
  return (
    <div className="absolute inset-0 pointer-events-none overflow-hidden z-0">
      {/* Soft Indigo & Emerald Atmospheric Light */}
      <div 
        className="absolute top-1/3 right-1/4 w-[600px] h-[500px] rounded-full blur-[120px] opacity-40"
        style={{ background: 'radial-gradient(circle, rgba(99, 102, 241, 0.35) 0%, rgba(16, 185, 129, 0.2) 50%, transparent 70%)' }}
      />

      {/* Harmonic Waveform Vector Paths */}
      <svg className="absolute inset-0 w-full h-full opacity-35" viewBox="0 0 1200 400" preserveAspectRatio="none">
        <path 
          d="M 0 150 Q 300 80, 600 160 T 1200 130" 
          fill="none" 
          stroke="#06b6d4" 
          strokeWidth="1.8" 
          strokeDasharray="6 4" 
        />
        <path 
          d="M 0 200 Q 300 280, 600 190 T 1200 240" 
          fill="none" 
          stroke="#c9f31d" 
          strokeWidth="1.6" 
        />
        <path 
          d="M 0 250 Q 300 170, 600 270 T 1200 210" 
          fill="none" 
          stroke="#a855f7" 
          strokeWidth="1.2" 
          strokeOpacity="0.7" 
        />
      </svg>
    </div>
  );
});
WritingWaveBackground.displayName = 'WritingWaveBackground';

// 7. GITHUB ACTIVITY SECTION: 21st.dev Git Matrix Grid & Pulse Clusters
export const GitHubMatrixBackground: React.FC = React.memo(() => {
  return (
    <div className="absolute inset-0 pointer-events-none overflow-hidden z-0">
      {/* Electric Lime & Emerald Commit Glow */}
      <div 
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[750px] h-[350px] rounded-full blur-[110px] opacity-45"
        style={{ background: 'radial-gradient(circle, rgba(201, 243, 29, 0.4) 0%, rgba(16, 185, 129, 0.25) 50%, transparent 75%)' }}
      />

      {/* Commit Node Grid */}
      <svg className="absolute inset-0 w-full h-full opacity-30" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <pattern id="git-node-matrix" width="36" height="36" patternUnits="userSpaceOnUse">
            <rect x="2" y="2" width="10" height="10" rx="2" fill="#c9f31d" opacity="0.35" />
            <rect x="20" y="2" width="10" height="10" rx="2" fill="#06b6d4" opacity="0.25" />
            <rect x="2" y="20" width="10" height="10" rx="2" fill="#10b981" opacity="0.4" />
            <rect x="20" y="20" width="10" height="10" rx="2" fill="#3b82f6" opacity="0.2" />
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill="url(#git-node-matrix)" />
      </svg>
    </div>
  );
});
GitHubMatrixBackground.displayName = 'GitHubMatrixBackground';

// 8. CREDENTIALS SECTION: 21st.dev Luminous Sunburst & Shield Accent
export const CredentialsSunburstBackground: React.FC = React.memo(() => {
  return (
    <div className="absolute inset-0 pointer-events-none overflow-hidden z-0">
      {/* Gold & Emerald Sunburst Bloom */}
      <div 
        className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[800px] h-[600px] rounded-full blur-[140px] opacity-50"
        style={{
          background: 'radial-gradient(circle, rgba(234, 179, 8, 0.42) 0%, rgba(16, 185, 129, 0.35) 45%, rgba(6, 182, 212, 0.2) 70%, transparent 80%)',
        }}
      />

      {/* Diamond / Award Pattern */}
      <svg className="absolute inset-0 w-full h-full opacity-35" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <pattern id="cert-award-pattern" width="50" height="50" patternUnits="userSpaceOnUse">
            <path d="M 25 0 L 50 25 L 25 50 L 0 25 Z" fill="none" stroke="rgba(234, 179, 8, 0.35)" strokeWidth="0.8" />
            <circle cx="25" cy="25" r="2" fill="#c9f31d" />
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill="url(#cert-award-pattern)" />
      </svg>
    </div>
  );
});
CredentialsSunburstBackground.displayName = 'CredentialsSunburstBackground';

// 9. CONTACT SECTION: 21st.dev Radar Sweep & Concentric Resonance Rings
export const ContactRadarBackground: React.FC = React.memo(() => {
  return (
    <div className="absolute inset-0 pointer-events-none overflow-hidden z-0">
      {/* Cyan & Lime Pulsing Gateway */}
      <div 
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[650px] h-[650px] rounded-full blur-[130px] opacity-50"
        style={{ background: 'radial-gradient(circle, rgba(6, 182, 212, 0.42) 0%, rgba(201, 243, 29, 0.28) 50%, transparent 75%)' }}
      />

      {/* Concentric Radar Rings */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] border border-cyan-400/20 rounded-full opacity-60" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[580px] h-[580px] border border-lime-400/25 rounded-full border-dashed opacity-70" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[360px] h-[360px] border border-cyan-400/30 rounded-full opacity-75" />

      {/* Rotating Radar Scanner Beam */}
      <div 
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] rounded-full pointer-events-none animate-radar opacity-30"
        style={{
          background: 'conic-gradient(from 0deg at 50% 50%, rgba(6, 182, 212, 0.4) 0deg, rgba(201, 243, 29, 0.2) 45deg, transparent 90deg)',
        }}
      />
    </div>
  );
});
// 10. HERO SECTION: 21st.dev Laser Coordinate Grid & Cyan/Lime Ambient Halo
export const HeroCyberGridBackground: React.FC = React.memo(() => {
  return (
    <div className="hero-background absolute inset-0 pointer-events-none overflow-hidden z-0" aria-hidden="true">
      <div className="hero-background__glow absolute inset-0" />
      <div className="hero-background__grid absolute inset-0" />
      <div className="hero-background__vignette absolute inset-0" />
    </div>
  );
});
HeroCyberGridBackground.displayName = 'HeroCyberGridBackground';

