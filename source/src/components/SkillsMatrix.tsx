import React, { useState } from 'react';
import { SKILLS_DATA } from '../data/skillsData';
import { Terminal, Cpu, Eye, Layers, ArrowRight } from 'lucide-react';
import { soundFX } from '../utils/audio';

export const SkillsMatrix: React.FC = () => {
  const [activeCategoryId, setActiveCategoryId] = useState(SKILLS_DATA[0].id);
  const category = SKILLS_DATA.find((item) => item.id === activeCategoryId) ?? SKILLS_DATA[0];
  const icons = { genai: Cpu, ml_cv: Eye, fullstack: Layers };

  return (
    <section id="skills" className="relative scroll-mt-24 py-24 bg-[#080102] border-t border-[#FF3333]/15 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-10 space-y-3">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#180406] border border-[#FF3333]/30 text-xs font-mono text-[#FF6666]"><Terminal className="w-3.5 h-3.5" /><span>SKILLS IN MY PROJECTS</span></div>
          <h2 className="text-3xl sm:text-5xl font-display font-black tracking-tight text-white">Tools I&apos;ve <span className="text-[#FF5555]">used to build</span>.</h2>
          <p className="text-sm sm:text-base text-zinc-400 max-w-2xl">A focused list grounded in the selected repositories. No self-scored proficiency bars.</p>
        </div>
        <div className="flex flex-wrap gap-2 mb-8" role="tablist" aria-label="Skill categories">
          {SKILLS_DATA.map((item) => {
            const Icon = icons[item.id as keyof typeof icons] ?? Terminal;
            return <button key={item.id} role="tab" aria-selected={item.id === activeCategoryId} onClick={() => { soundFX.playClick(); setActiveCategoryId(item.id); }} className={`inline-flex items-center gap-2 px-4 py-2 rounded-xl text-sm border transition-colors ${item.id === activeCategoryId ? 'bg-[#B71919] text-white border-[#FF5555]' : 'bg-black/30 text-zinc-300 border-white/10 hover:border-[#FF5555]/50'}`}><Icon className="w-4 h-4" />{item.title}</button>;
          })}
        </div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4" role="tabpanel">
          {category.skills.map((skill) => <article key={skill.name} className="rounded-2xl bg-white/[0.035] border border-white/10 p-5">
            <h3 className="text-base font-bold text-white mb-2">{skill.name}</h3>
            <p className="text-sm text-zinc-400 leading-relaxed mb-4">{skill.focus}</p>
            <p className="text-xs text-[#FF9C9C] flex gap-2"><span aria-hidden="true">↳</span><span>{skill.highlight}</span></p>
          </article>)}
        </div>
        <a href="#projects" className="inline-flex items-center gap-2 mt-7 text-sm text-[#FF7777] hover:text-white">Explore the projects <ArrowRight className="w-4 h-4" /></a>
      </div>
    </section>
  );
};
