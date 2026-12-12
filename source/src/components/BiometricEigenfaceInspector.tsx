import React, { useState, useRef, useMemo, useCallback } from 'react';
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion';
import { Sparkles, Cpu, Eye, Activity, Sliders, CheckCircle2, ChevronRight, Scan, Maximize2 } from 'lucide-react';
import { soundFX } from '../utils/audio';

interface EigenfaceItem {
  id: number;
  label: string;
  feature: string;
  detail: string;
  image: string;
  // Specific 3D landmark offsets for biometric realism
  landmarks: { x: number; y: number; z: number; label: string }[];
}

const EIGENFACES_DATA: EigenfaceItem[] = [
  {
    id: 1,
    label: 'Eigenface 01',
    
    feature: 'Illustrative eigenface component',
    detail: 'This artwork is illustrative; actual components depend on the trained dataset.',
    image: '/projects/eigenfaces/face_01.png',
    landmarks: [
      { x: 33, y: 38, z: 14, label: 'L_ORBIT' },
      { x: 67, y: 38, z: 14, label: 'R_ORBIT' },
      { x: 50, y: 54, z: 28, label: 'NASAL_APEX' },
      { x: 50, y: 76, z: 18, label: 'ORAL_COMMISSURE' },
      { x: 50, y: 92, z: 12, label: 'MENTALIS' },
    ],
  },
  {
    id: 2,
    label: 'Eigenface 02',
    feature: 'Illustrative eigenface component',
    detail: 'This artwork is illustrative; actual components depend on the trained dataset.',
    image: '/projects/eigenfaces/face_02.png',
    landmarks: [
      { x: 30, y: 40, z: 12, label: 'L_ZYGOMA' },
      { x: 70, y: 40, z: 12, label: 'R_ZYGOMA' },
      { x: 50, y: 52, z: 24, label: 'NASAL_DORSUM' },
      { x: 50, y: 74, z: 16, label: 'LABIAL_BORDER' },
      { x: 50, y: 94, z: 10, label: 'GNATHION' },
    ],
  },
  {
    id: 3,
    label: 'Eigenface 03',
    feature: 'Illustrative eigenface component',
    detail: 'This artwork is illustrative; actual components depend on the trained dataset.',
    image: '/projects/eigenfaces/face_03.png',
    landmarks: [
      { x: 34, y: 36, z: 26, label: 'L_OPTICAL' },
      { x: 66, y: 36, z: 26, label: 'R_OPTICAL' },
      { x: 50, y: 36, z: 22, label: 'BRIDGE' },
      { x: 50, y: 58, z: 20, label: 'PHILTRUM' },
      { x: 50, y: 88, z: 10, label: 'CHIN' },
    ],
  },
  {
    id: 4,
    label: 'Eigenface 04',
    feature: 'Illustrative eigenface component',
    detail: 'This artwork is illustrative; actual components depend on the trained dataset.',
    image: '/projects/eigenfaces/face_04.png',
    landmarks: [
      { x: 35, y: 42, z: 10, label: 'L_CANTHUS' },
      { x: 65, y: 42, z: 10, label: 'R_CANTHUS' },
      { x: 50, y: 56, z: 30, label: 'COLUMELLA' },
      { x: 50, y: 72, z: 16, label: 'TUBERCLE' },
      { x: 50, y: 90, z: 8, label: 'MENTAL' },
    ],
  },
  {
    id: 5,
    label: 'Eigenface 05',
    feature: 'Illustrative eigenface component',
    detail: 'This artwork is illustrative; actual components depend on the trained dataset.',
    image: '/projects/eigenfaces/face_05.png',
    landmarks: [
      { x: 28, y: 44, z: 16, label: 'L_GONION' },
      { x: 72, y: 44, z: 8, label: 'R_GONION' },
      { x: 50, y: 54, z: 22, label: 'NASION' },
      { x: 48, y: 76, z: 14, label: 'STOMION' },
      { x: 50, y: 92, z: 14, label: 'POGONION' },
    ],
  },
  {
    id: 6,
    label: 'Eigenface 06',
    feature: 'Illustrative eigenface component',
    detail: 'This artwork is illustrative; actual components depend on the trained dataset.',
    image: '/projects/eigenfaces/face_06.png',
    landmarks: [
      { x: 32, y: 40, z: 12, label: 'L_ORBIT' },
      { x: 68, y: 40, z: 12, label: 'R_ORBIT' },
      { x: 50, y: 52, z: 20, label: 'NOSE' },
      { x: 50, y: 70, z: 24, label: 'SMILE_ARC' },
      { x: 50, y: 90, z: 10, label: 'JAW' },
    ],
  },
  {
    id: 7,
    label: 'Eigenface 07',
    feature: 'Illustrative eigenface component',
    detail: 'This artwork is illustrative; actual components depend on the trained dataset.',
    image: '/projects/eigenfaces/face_07.png',
    landmarks: [
      { x: 36, y: 30, z: 18, label: 'L_SUPERCIL' },
      { x: 64, y: 30, z: 18, label: 'R_SUPERCIL' },
      { x: 50, y: 34, z: 22, label: 'GLABELLA' },
      { x: 50, y: 56, z: 16, label: 'NOSE' },
      { x: 50, y: 88, z: 8, label: 'CHIN' },
    ],
  },
  {
    id: 8,
    label: 'Eigenface 08',
    feature: 'Illustrative eigenface component',
    detail: 'This artwork is illustrative; actual components depend on the trained dataset.',
    image: '/projects/eigenfaces/face_08.png',
    landmarks: [
      { x: 35, y: 38, z: 20, label: 'L_PUPIL' },
      { x: 65, y: 38, z: 20, label: 'R_PUPIL' },
      { x: 50, y: 54, z: 18, label: 'RHINION' },
      { x: 50, y: 74, z: 12, label: 'LIPS' },
      { x: 50, y: 90, z: 8, label: 'CHIN' },
    ],
  },
  {
    id: 9,
    label: 'Eigenface 09',
    feature: 'Illustrative eigenface component',
    detail: 'This artwork is illustrative; actual components depend on the trained dataset.',
    image: '/projects/eigenfaces/face_09.png',
    landmarks: [
      { x: 26, y: 46, z: 8, label: 'L_TRAGUS' },
      { x: 74, y: 46, z: 8, label: 'R_TRAGUS' },
      { x: 50, y: 52, z: 24, label: 'NASAL' },
      { x: 50, y: 74, z: 14, label: 'MOUTH' },
      { x: 50, y: 92, z: 10, label: 'CHIN' },
    ],
  },
  {
    id: 10,
    label: 'Eigenface 10',
    feature: 'Illustrative eigenface component',
    detail: 'This artwork is illustrative; actual components depend on the trained dataset.',
    image: '/projects/eigenfaces/face_10.png',
    landmarks: [
      { x: 34, y: 38, z: 14, label: 'RESIDUAL_L' },
      { x: 66, y: 38, z: 14, label: 'RESIDUAL_R' },
      { x: 50, y: 54, z: 26, label: 'RESIDUAL_N' },
      { x: 50, y: 74, z: 16, label: 'RESIDUAL_M' },
      { x: 50, y: 90, z: 10, label: 'RESIDUAL_C' },
    ],
  },
];

export const BiometricEigenfaceInspector: React.FC = () => {
  const [selectedIdx, setSelectedIdx] = useState(0);
  const [viewMode, setViewMode] = useState<'inspector' | 'grid'>('inspector');
  const [showMesh, setShowMesh] = useState(true);

  const containerRef = useRef<HTMLDivElement>(null);

  // Smooth Hardware-Accelerated 3D Mouse Spring Physics (Zero Thread Lag)
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const rotateX = useSpring(useTransform(mouseY, [-0.5, 0.5], [14, -14]), { stiffness: 260, damping: 25 });
  const rotateY = useSpring(useTransform(mouseX, [-0.5, 0.5], [-14, 14]), { stiffness: 260, damping: 25 });

  const handleMouseMove = useCallback((e: React.MouseEvent<HTMLDivElement>) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    mouseX.set(x);
    mouseY.set(y);
  }, [mouseX, mouseY]);

  const handleMouseLeave = useCallback(() => {
    mouseX.set(0);
    mouseY.set(0);
  }, [mouseX, mouseY]);

  const activeFace = EIGENFACES_DATA[selectedIdx];

  return (
    <div className="w-full flex flex-col bg-slate-900/60 backdrop-blur-xl border border-white/10 rounded-2xl overflow-hidden text-white select-none shadow-2xl">
      
      {/* Top Biometric Status Header */}
      <div className="px-4 py-3 bg-slate-950/60 backdrop-blur-md border-b border-white/10 flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2.5">
          <div className="w-2.5 h-2.5 rounded-full bg-[#c9f31d] shadow-[0_0_10px_#c9f31d] animate-pulse" />
          <span className="text-xs font-kanit font-bold text-white tracking-wide uppercase">
            Eigenface Component Preview
          </span>
          <span className="text-[10px] font-mono text-[#c9f31d] bg-[#c9f31d]/15 px-2.5 py-0.5 rounded-full border border-[#c9f31d]/40 font-bold">
            PCA + ANN learning project
          </span>
        </div>

        {/* Action Controls: 3D Wireframe Toggle + Mode Switcher */}
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => {
              soundFX.playClick();
              setShowMesh((prev) => !prev);
            }}
            className={`px-2.5 py-1 rounded-lg text-[10px] font-mono uppercase tracking-wider font-bold transition-all flex items-center gap-1.5 border ${
              showMesh
                ? 'bg-[#c9f31d]/20 text-[#c9f31d] border-[#c9f31d]/60 shadow-[0_0_10px_rgba(201,243,29,0.25)]'
                : 'bg-white/5 text-stone-400 border-white/10 hover:text-white'
            }`}
          >
            <Scan className="w-3 h-3" />
            <span>3D Mesh: {showMesh ? 'ON' : 'OFF'}</span>
          </button>

          <div className="flex items-center gap-1 bg-black/40 p-0.5 rounded-lg border border-white/10">
            <button
              type="button"
              onClick={() => {
                soundFX.playClick();
                setViewMode('inspector');
              }}
              className={`px-2.5 py-1 rounded-md text-[10px] font-kanit font-bold uppercase transition-all ${
                viewMode === 'inspector'
                  ? 'bg-[#c9f31d] text-black shadow-sm'
                  : 'text-stone-400 hover:text-white'
              }`}
            >
              3D Inspector
            </button>
            <button
              type="button"
              onClick={() => {
                soundFX.playClick();
                setViewMode('grid');
              }}
              className={`px-2.5 py-1 rounded-md text-[10px] font-kanit font-bold uppercase transition-all ${
                viewMode === 'grid'
                  ? 'bg-[#c9f31d] text-black shadow-sm'
                  : 'text-stone-400 hover:text-white'
              }`}
            >
              All 10 Basis
            </button>
          </div>
        </div>
      </div>

      {/* Main Body: Inspector Mode with True 3D Depth Viewport */}
      {viewMode === 'inspector' ? (
        <div className="p-4 sm:p-5 flex flex-col md:flex-row items-center md:items-start gap-6">
          
          {/* Active 3D Holographic Face Viewer (Left Panel) */}
          <div className="w-44 sm:w-48 shrink-0 flex flex-col items-center space-y-2.5">
            
            <div 
              ref={containerRef}
              onMouseMove={handleMouseMove}
              onMouseLeave={handleMouseLeave}
              style={{ perspective: 1000 }}
              className="relative w-44 h-44 sm:w-48 sm:h-48 cursor-grab active:cursor-grabbing"
            >
              <motion.div
                style={{
                  rotateX,
                  rotateY,
                  transformStyle: 'preserve-3d',
                }}
                className="w-full h-full rounded-2xl border-2 border-white/20 bg-slate-950 relative overflow-hidden shadow-[0_20px_50px_rgba(0,0,0,0.6)] group"
              >
                {/* 3D Layer 1 (Z: 0px) — Contrast Basis Intensity Map */}
                <img
                  src={activeFace.image}
                  alt={activeFace.label}
                  loading="lazy"
                  decoding="async"
                  className="w-full h-full object-cover filter contrast-125 brightness-95 opacity-90 transition-transform duration-300"
                  style={{ transform: 'translateZ(0px)' }}
                />

                {/* 3D Layer 2 (Z: 20px) — Holographic Laser Scanner Plane */}
                <div 
                  className="absolute inset-0 pointer-events-none overflow-hidden"
                  style={{ transform: 'translateZ(20px)' }}
                >
                  <motion.div
                    className="w-full h-1 bg-gradient-to-r from-transparent via-[#c9f31d] to-transparent shadow-[0_0_15px_#c9f31d]"
                    animate={{ y: [0, 190, 0] }}
                    transition={{ duration: 3.5, repeat: Infinity, ease: 'linear' }}
                  />
                </div>

                {/* 3D Layer 3 (Z: 30px) — 3D Biometric Polygonal Wireframe Mesh Overlay */}
                {showMesh && (
                  <svg
                    className="absolute inset-0 w-full h-full pointer-events-none opacity-85"
                    viewBox="0 0 100 100"
                    style={{ transform: 'translateZ(30px)' }}
                  >
                    <defs>
                      <linearGradient id="mesh-grad" x1="0%" y1="0%" x2="100%" y2="100%">
                        <stop offset="0%" stopColor="#06b6d4" stopOpacity="0.8" />
                        <stop offset="50%" stopColor="#c9f31d" stopOpacity="0.9" />
                        <stop offset="100%" stopColor="#10b981" stopOpacity="0.7" />
                      </linearGradient>
                    </defs>

                    {/* Facial Topography Contour Lines */}
                    <path
                      d="M 20 40 Q 50 15, 80 40 Q 85 70, 50 95 Q 15 70, 20 40 Z"
                      fill="none"
                      stroke="url(#mesh-grad)"
                      strokeWidth="0.8"
                      strokeDasharray="2 1"
                    />
                    <path
                      d="M 28 42 L 50 54 L 72 42 L 50 74 Z"
                      fill="none"
                      stroke="#06b6d4"
                      strokeWidth="0.6"
                      opacity="0.75"
                    />
                    <line x1="50" y1="20" x2="50" y2="92" stroke="rgba(201, 243, 29, 0.5)" strokeWidth="0.7" strokeDasharray="3 3" />
                    <line x1="20" y1="40" x2="80" y2="40" stroke="rgba(6, 182, 212, 0.45)" strokeWidth="0.6" />
                    <line x1="28" y1="74" x2="72" y2="74" stroke="rgba(6, 182, 212, 0.45)" strokeWidth="0.6" />

                    {/* Active Landmarks */}
                    {activeFace.landmarks.map((lm, idx) => (
                      <g key={idx}>
                        <circle cx={lm.x} cy={lm.y} r="2.2" fill="#c9f31d" />
                        <circle cx={lm.x} cy={lm.y} r="4.5" fill="none" stroke="#06b6d4" strokeWidth="0.7" opacity="0.8" />
                      </g>
                    ))}
                  </svg>
                )}

                {/* 3D Layer 4 (Z: 40px) — Corner HUD Precision Target Brackets */}
                <div 
                  className="absolute inset-0 pointer-events-none p-2 flex flex-col justify-between"
                  style={{ transform: 'translateZ(40px)' }}
                >
                  <div className="flex justify-between items-center text-[8px] font-mono text-[#c9f31d]">
                    <span className="border-t-2 border-l-2 border-[#c9f31d] w-3 h-3" />
                    <span className="bg-black/60 px-1.5 py-0.5 rounded backdrop-blur">3D MESH</span>
                    <span className="border-t-2 border-r-2 border-[#c9f31d] w-3 h-3" />
                  </div>
                  <div className="flex justify-between items-center text-[8px] font-mono text-cyan-400">
                    <span className="border-b-2 border-l-2 border-[#c9f31d] w-3 h-3" />
                    <span className="bg-black/60 px-1.5 py-0.5 rounded backdrop-blur">BASIS #{activeFace.id.toString().padStart(2, '0')}</span>
                    <span className="border-b-2 border-r-2 border-[#c9f31d] w-3 h-3" />
                  </div>
                </div>

              </motion.div>
            </div>

            {/* Active Face Metadata */}
            <div className="w-full space-y-1 text-left">
              <div className="font-kanit font-black text-base text-white">
                {activeFace.label}
              </div>
              <p className="text-xs font-sans text-[#c9f31d] font-bold">
                {activeFace.feature}
              </p>
              <p className="text-[11px] font-sans text-slate-300 leading-relaxed">
                {activeFace.detail}
              </p>
            </div>
          </div>

          {/* 10-Eigenfaces Interactive Selector Grid (Right Panel) */}
          <div className="flex-1 w-full flex flex-col justify-between space-y-2.5">
            <div className="flex items-center justify-between text-xs font-mono text-slate-400 uppercase tracking-wider font-semibold">
              <span>SELECT COMPONENT PREVIEW:</span>
              <span className="text-[#c9f31d] font-bold">ILLUSTRATIVE COMPONENTS</span>
            </div>

            {/* 5x2 Miniature Selector Grid */}
            <div className="grid grid-cols-5 gap-1.5">
              {EIGENFACES_DATA.map((face, fIdx) => {
                const isSelected = fIdx === selectedIdx;
                return (
                  <button
                    key={face.id}
                    type="button"
                    onClick={() => {
                      soundFX.playClick();
                      setSelectedIdx(fIdx);
                    }}
                    onMouseEnter={() => soundFX.playHover()}
                    className={`relative p-1 rounded-xl border transition-all duration-200 flex flex-col items-center cursor-pointer ${
                      isSelected
                        ? 'border-[#c9f31d] bg-[#c9f31d]/20 shadow-[0_0_12px_rgba(201,243,29,0.35)] scale-105'
                        : 'border-white/10 bg-slate-900/60 hover:border-white/30 hover:bg-slate-800/80'
                    }`}
                  >
                    <img
                      src={face.image}
                      alt={face.label}
                      loading="lazy"
                      decoding="async"
                      className="w-full aspect-square object-cover rounded filter contrast-125"
                    />
                    <span className={`text-[9px] font-mono pt-1 font-bold ${
                      isSelected ? 'text-[#c9f31d]' : 'text-slate-400'
                    }`}>
                      #{face.id}
                    </span>
                  </button>
                );
              })}
            </div>

            <p className="p-2.5 rounded-xl bg-slate-950/60 border border-white/10 text-[11px] text-slate-300 leading-relaxed">
              Illustrative component artwork. It does not show measured variance from a specific model run.
            </p>

          </div>

        </div>
      ) : (
        /* Full 10-Grid Overview Mode: Clean, Responsive, High Contrast */
        <div className="p-4 sm:p-5 grid grid-cols-2 sm:grid-cols-5 gap-3 max-h-[380px] overflow-y-auto">
          {EIGENFACES_DATA.map((face) => (
            <div
              key={face.id}
              className="p-2.5 rounded-xl bg-slate-950/60 border border-white/10 flex flex-col space-y-2 hover:border-[#c9f31d]/50 transition-colors shadow-lg"
            >
              <div className="relative aspect-square rounded-lg overflow-hidden border border-white/10 bg-black">
                <img
                  src={face.image}
                  alt={face.label}
                  loading="lazy"
                  decoding="async"
                  className="w-full h-full object-cover filter contrast-125"
                />
                <div className="absolute top-1 left-1 px-1.5 py-0.5 rounded bg-black/80 text-[9px] font-mono text-[#c9f31d] font-bold">
                  #{face.id}
                </div>
              </div>
              <div className="text-left space-y-0.5">
                <div className="text-xs font-kanit font-bold text-white">
                  {face.label}
                </div>
                <div className="text-[10px] font-sans text-slate-400 line-clamp-1">
                  {face.feature}
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

    </div>
  );
};
