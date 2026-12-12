import React, { useState } from 'react';
import { PROJECTS_DATA, Project } from '../data/projectsData';
import { Terminal, Github, ExternalLink, Network, ArrowUpRight, CheckCircle2, Sparkles } from 'lucide-react';
import { soundFX } from '../utils/audio';
import { ArchitectureModal } from './ArchitectureModal';

export const ProjectsSection: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [activeArchProject, setActiveArchProject] = useState<Project | null>(null);

  const categories = ['All', ...Array.from(new Set(PROJECTS_DATA.map((project) => project.category)))];

  const filteredProjects = selectedCategory === 'All'
    ? PROJECTS_DATA
    : PROJECTS_DATA.filter((p) => p.category === selectedCategory);

  return (
    <section id="projects" className="relative scroll-mt-24 py-28 bg-[#090203] border-t border-[#FF3333]/15 overflow-hidden">
      {/* Ambient background glow */}
      <div className="absolute top-1/3 right-0 w-96 h-96 bg-[#FF3333]/10 rounded-full blur-[140px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-14 space-y-4 md:space-y-0">
          <div className="space-y-3">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#180406] border border-[#FF3333]/30 text-xs font-mono text-[#FF3333]">
              <Terminal className="w-3.5 h-3.5" />
              <span>SELECTED PROJECTS</span>
            </div>
            <h2 className="text-3xl sm:text-5xl font-display font-black tracking-tight text-white">
              Featured <span className="text-[#FF3333]">AI &amp; GenAI</span> Applications.
            </h2>
            <p className="text-sm sm:text-base text-zinc-400 font-sans max-w-2xl">
              A few projects I&apos;ve built while learning applied AI, machine learning, and full-stack development.
            </p>
          </div>

          <a
            href="https://github.com/kalyan870"
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => soundFX.playClick()}
            onMouseEnter={() => soundFX.playHover()}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-[#140405] border border-white/10 hover:border-[#FF3333]/50 text-zinc-300 hover:text-white font-mono text-xs uppercase tracking-wider transition-all"
          >
            <Github className="w-4 h-4 text-[#FF3333]" />
            <span>Browse my GitHub</span>
            <ArrowUpRight className="w-3.5 h-3.5" />
          </a>
        </div>

        {/* Filter Pills */}
        <div className="flex flex-wrap gap-2 mb-10">
          {categories.map((cat) => {
            const isActive = selectedCategory === cat;
            return (
              <button
                key={cat}
                onClick={() => {
                  soundFX.playClick();
                  setSelectedCategory(cat);
                }}
                onMouseEnter={() => soundFX.playHover()}
                className={`px-4 py-1.5 rounded-full text-xs font-mono tracking-wider transition-all border ${
                  isActive
                    ? 'bg-[#FF3333] border-[#FF3333] text-white shadow-[0_0_15px_rgba(255,51,51,0.3)]'
                    : 'bg-[#120304] border-white/10 text-zinc-400 hover:text-white hover:border-[#FF3333]/40'
                }`}
              >
                {cat}
              </button>
            );
          })}
        </div>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
          {filteredProjects.map((project) => (
            <div
              key={project.id}
              className="glass-panel glass-panel-hover rounded-2xl p-6 sm:p-7 border border-[#FF3333]/20 flex flex-col justify-between relative group"
            >
              <div>
                {/* Top card bar */}
                <div className="flex items-center justify-between mb-4">
                  <span className="text-[10px] font-mono uppercase tracking-wider px-2.5 py-1 rounded bg-[#FF3333]/15 text-[#FF3333] border border-[#FF3333]/30">
                    {project.category}
                  </span>

                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => {
                        soundFX.playClick();
                        setActiveArchProject(project);
                      }}
                      onMouseEnter={() => soundFX.playHover()}
                      className="p-1.5 rounded-lg bg-white/5 hover:bg-[#FF3333]/20 text-zinc-400 hover:text-[#FF3333] transition-colors"
                      title="Inspect Architecture Diagram"
                    >
                      <Network className="w-4 h-4" />
                    </button>
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={() => soundFX.playClick()}
                      onMouseEnter={() => soundFX.playHover()}
                      className="p-1.5 rounded-lg bg-white/5 hover:bg-[#FF3333]/20 text-zinc-400 hover:text-white transition-colors"
                      title="Inspect GitHub Source"
                    >
                      <Github className="w-4 h-4" />
                    </a>
                  </div>
                </div>

                {/* Project Title & Tagline */}
                <h3 className="text-xl font-display font-bold text-white group-hover:text-[#FF3333] transition-colors mb-2">
                  {project.title}
                </h3>
                <p className="text-xs font-mono text-zinc-400 mb-4 line-clamp-2">
                  {project.tagline}
                </p>

                {/* Summary */}
                <p className="text-sm font-sans text-zinc-300 leading-relaxed mb-5">
                  {project.summary}
                </p>

                <p className="text-xs text-zinc-400 leading-relaxed mb-5"><Sparkles className="inline w-3.5 h-3.5 text-[#FF7777] mr-1" /><span className="text-zinc-300">AI/model approach:</span> {project.aiModel}</p>

                {/* Highlights List */}
                <div className="space-y-2 mb-6">
                  {project.technicalHighlights.slice(0, 2).map((highlight, idx) => (
                    <div key={idx} className="flex items-start gap-2 text-xs font-sans text-zinc-400">
                      <CheckCircle2 className="w-3.5 h-3.5 text-[#FF3333] shrink-0 mt-0.5" />
                      <span>{highlight}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Card Footer: Tech Stack Tags & Architecture Button */}
              <div>
                <div className="flex flex-wrap gap-1.5 mb-5">
                  {project.techStack.map((tech) => (
                    <span
                      key={tech}
                      className="text-[10px] font-mono px-2 py-0.5 rounded bg-[#0e0304] border border-white/5 text-zinc-400"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                <div className="pt-4 border-t border-white/10 flex items-center justify-between">
                  <button
                    onClick={() => {
                      soundFX.playClick();
                      setActiveArchProject(project);
                    }}
                    onMouseEnter={() => soundFX.playHover()}
                    className="text-xs font-mono text-[#FF3333] hover:text-white flex items-center gap-1.5 transition-colors"
                  >
                    <Network className="w-3.5 h-3.5" />
                    <span>View Architecture</span>
                  </button>

                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() => soundFX.playClick()}
                    className="text-xs font-mono text-zinc-400 hover:text-white flex items-center gap-1 transition-colors"
                  >
                    <span>Code</span>
                    <ExternalLink className="w-3 h-3" />
                  </a>
                </div>
              </div>

            </div>
          ))}
        </div>

      </div>

      {/* Architecture Deep Dive Modal */}
      <ArchitectureModal
        project={activeArchProject}
        onClose={() => setActiveArchProject(null)}
      />
    </section>
  );
};
