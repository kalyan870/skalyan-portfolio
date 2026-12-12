import React from 'react';
import { GraduationCap, BrainCircuit, Code2, Sparkles } from 'lucide-react';

export const AboutSection: React.FC = () => (
  <section id="about" className="relative scroll-mt-24 py-24 bg-[#090203] border-t border-[#FF3333]/15 overflow-hidden">
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="mb-12 space-y-3">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#180406] border border-[#FF3333]/30 text-xs font-mono text-[#FF7777]"><Sparkles className="w-3.5 h-3.5" />ABOUT</div>
        <h2 className="text-3xl sm:text-5xl font-display font-black tracking-tight text-white">I learn by <span className="text-[#FF5555]">building and iterating</span>.</h2>
      </div>
      <div className="grid lg:grid-cols-2 gap-8 items-stretch">
        <div className="rounded-3xl bg-white/[0.035] border border-white/10 p-6 sm:p-8">
          <p className="text-base sm:text-lg text-zinc-200 leading-relaxed">I&apos;m Saragadam Kalyan, a B.Tech Computer Science student interested in applied AI and full-stack development. I build projects to understand how models, APIs, data, and interfaces fit together—and document what works as I go.</p>
          <p className="mt-5 text-sm text-zinc-400 leading-relaxed">My portfolio includes an interview-practice application, a speech-enabled assistant prototype, and a computer-vision learning project. Each project links to its source so you can review the implementation and current state.</p>
          <div className="mt-7 flex flex-wrap gap-2 text-xs text-zinc-300">
            {['B.Tech CSE student', 'AI application development', 'Full-stack projects'].map((label) => <span key={label} className="rounded-full border border-white/10 bg-black/30 px-3 py-1.5">{label}</span>)}
          </div>
        </div>
        <div className="grid sm:grid-cols-2 gap-4">
          <article className="rounded-2xl bg-[#160506] border border-[#FF3333]/20 p-5"><GraduationCap className="w-5 h-5 text-[#FF7777] mb-4"/><h3 className="font-bold text-white mb-2">Learning foundations</h3><p className="text-sm text-zinc-400 leading-relaxed">Computer science coursework paired with small, source-linked implementations.</p></article>
          <article className="rounded-2xl bg-[#160506] border border-[#FF3333]/20 p-5"><BrainCircuit className="w-5 h-5 text-[#FF7777] mb-4"/><h3 className="font-bold text-white mb-2">Applied AI</h3><p className="text-sm text-zinc-400 leading-relaxed">Exploring model integrations, speech workflows, and classical machine learning.</p></article>
          <article className="sm:col-span-2 rounded-2xl bg-[#160506] border border-[#FF3333]/20 p-5"><Code2 className="w-5 h-5 text-[#FF7777] mb-4"/><h3 className="font-bold text-white mb-2">What I value</h3><p className="text-sm text-zinc-400 leading-relaxed">Clear explanations, honest project status, and testing the user-facing flow—not just getting a build to pass.</p></article>
        </div>
      </div>
    </div>
  </section>
);
