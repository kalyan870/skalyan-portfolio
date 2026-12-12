import React from 'react';
import { ArrowUp, Github, Linkedin } from 'lucide-react';

export const Footer: React.FC = () => (
  <footer className="bg-[#050102] border-t border-white/10 py-8 text-zinc-400 text-sm">
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-5">
      <div><p className="font-semibold text-white">Saragadam Kalyan</p><p className="text-xs mt-1">AI &amp; Full-Stack Developer · B.Tech CSE student</p></div>
      <div className="flex items-center gap-5">
        <a className="inline-flex items-center gap-1.5 hover:text-white" href="https://github.com/kalyan870" target="_blank" rel="noreferrer"><Github className="w-4 h-4"/>GitHub</a>
        <a className="inline-flex items-center gap-1.5 hover:text-white" href="https://www.linkedin.com/in/kalyan870/" target="_blank" rel="noreferrer"><Linkedin className="w-4 h-4"/>LinkedIn</a>
        <button onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })} className="inline-flex items-center gap-1.5 hover:text-white"><ArrowUp className="w-4 h-4"/>Top</button>
      </div>
      <p className="text-xs">© {new Date().getFullYear()} Saragadam Kalyan</p>
    </div>
  </footer>
);
