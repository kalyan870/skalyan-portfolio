import React from 'react';
import { Github, ArrowUpRight } from 'lucide-react';

export const GitHubActivity: React.FC = () => (
  <section id="github" className="relative scroll-mt-24 py-16 bg-[#080102] border-t border-[#FF3333]/15">
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-5 rounded-3xl bg-gradient-to-br from-[#1a080a] to-black border border-[#FF3333]/20 p-6 sm:p-8">
        <div className="flex items-start gap-4"><Github className="w-6 h-6 text-[#FF7777] mt-1"/><div><h2 className="text-xl sm:text-2xl font-bold text-white">Explore the source</h2><p className="text-sm text-zinc-400 mt-2 max-w-2xl">Browse the repositories, project history, and current implementation on GitHub.</p></div></div>
        <a href="https://github.com/kalyan870" target="_blank" rel="noopener noreferrer" className="inline-flex items-center justify-center gap-2 rounded-full bg-white text-black px-5 py-3 text-sm font-semibold hover:bg-zinc-200">GitHub profile <ArrowUpRight className="w-4 h-4"/></a>
      </div>
    </div>
  </section>
);
