import React, { useEffect, useState } from 'react';
import { ArrowDown, Github, Linkedin, FileText } from 'lucide-react';

export const Hero3DCharacter: React.FC = () => {
  const [motionAllowed, setMotionAllowed] = useState(false);
  useEffect(() => {
    const preference = window.matchMedia('(prefers-reduced-motion: reduce)');
    const update = () => setMotionAllowed(!preference.matches);
    update();
    preference.addEventListener('change', update);
    return () => preference.removeEventListener('change', update);
  }, []);
  return (
  <section className="relative isolate min-h-[92svh] flex items-center overflow-hidden bg-[#100204] pt-24 pb-12">
    <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_75%_45%,rgba(183,25,25,.42),transparent_55%),linear-gradient(115deg,#080102_8%,#1b0508_58%,#520b10)]" aria-hidden="true" />
    <div className="absolute inset-0 opacity-[.12] bg-[linear-gradient(rgba(255,255,255,.12)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,.12)_1px,transparent_1px)] bg-[size:48px_48px]" aria-hidden="true" />
    <div className="relative z-10 max-w-7xl w-full mx-auto px-5 sm:px-8 lg:px-10">
      <div className="grid lg:grid-cols-[1.05fr_.95fr] gap-8 lg:gap-12 items-center">
        <div className="order-2 lg:order-1 max-w-2xl">
          <p className="inline-flex items-center gap-2 rounded-full border border-[#FF6B6B]/30 bg-black/30 px-3 py-1.5 text-xs font-mono text-[#FFB4B4]"><span className="w-2 h-2 rounded-full bg-lime-300"/>B.TECH CSE STUDENT · CLASS OF 2028</p>
          <h1 className="mt-6 text-4xl sm:text-6xl xl:text-7xl font-display font-black leading-[1.02] tracking-tight text-white">Building useful<br/><span className="text-[#FF6969]">AI &amp; web</span> projects.</h1>
          <p className="mt-5 max-w-xl text-base sm:text-lg leading-relaxed text-zinc-300">I&apos;m Saragadam Kalyan, a computer science student exploring applied AI and full-stack development through hands-on projects.</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <a href="#projects" className="inline-flex items-center gap-2 rounded-full bg-white text-[#160406] px-5 py-3 text-sm font-bold hover:bg-zinc-200">Explore projects <ArrowDown className="w-4 h-4"/></a>
            <a href="/Saragadam_Kalyan_AI_Engineer_Resume.pdf" target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-black/20 px-5 py-3 text-sm font-semibold text-white hover:border-white/50"><FileText className="w-4 h-4"/>View résumé</a>
          </div>
          <div className="mt-6 flex gap-4 text-sm text-zinc-400">
            <a className="inline-flex items-center gap-2 hover:text-white" href="https://github.com/kalyan870" target="_blank" rel="noreferrer"><Github className="w-4 h-4"/>GitHub</a>
            <a className="inline-flex items-center gap-2 hover:text-white" href="https://www.linkedin.com/in/kalyan870/" target="_blank" rel="noreferrer"><Linkedin className="w-4 h-4"/>LinkedIn</a>
            <a className="hover:text-white" href="#contact">Contact</a>
          </div>
        </div>
        <div className="order-1 lg:order-2 relative mx-auto w-full max-w-[430px] h-[340px] sm:h-[480px] lg:h-[600px] rounded-[2rem] overflow-hidden border border-white/10 bg-[#090203] shadow-[0_30px_100px_rgba(0,0,0,.5)]">
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_50%_35%,rgba(183,25,25,.45),transparent_65%)]" aria-hidden="true"/>
          <img src="/kalyan-cutout-perfect.png" alt="Saragadam Kalyan wearing a black suit" className="absolute inset-0 w-full h-full object-contain object-bottom" fetchPriority="high" style={{ animation: motionAllowed ? 'hero-portrait-float 7s ease-in-out infinite' : undefined }} />
          <div className="absolute inset-x-0 bottom-0 p-5 bg-gradient-to-t from-black/90 via-black/30 to-transparent">
            <p className="text-xs font-mono uppercase tracking-[.2em] text-[#FFB4B4]">Learn · build · improve</p>
            <p className="mt-1 text-lg font-semibold text-white">Saragadam Kalyan</p>
          </div>
        </div>
      </div>
    </div>
  </section>
  );
};
