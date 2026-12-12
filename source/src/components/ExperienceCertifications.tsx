import React from 'react';
import { Award, GraduationCap } from 'lucide-react';

const certificates = [
  { title: 'Anthropic Claude', image: '/certificates/anthropic-claude.png' },
  { title: 'Generative AI Explorer', image: '/certificates/crio-genai-explorer.png' },
  { title: 'Generative AI Explorer Badge', image: '/certificates/crio-genai-explorer-badge.png' },
  { title: 'Deloitte Simulation', image: '/certificates/deloitte-simulation.png' },
  { title: 'Databricks Generative AI', image: '/certificates/databricks-genai.png' },
  { title: 'Generative AI Workshop', image: '/certificates/generative-ai-workshop.png' },
  { title: 'Generative AI Mastermind', image: '/certificates/genai-mastermind.png' },
  { title: 'Google Cloud Academy', image: '/certificates/google-cloud-academy.png' },
];

export const ExperienceCertifications: React.FC = () => (
  <section id="experience" className="relative scroll-mt-24 py-24 bg-[#090203] border-t border-[#FF3333]/15 overflow-hidden">
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="mb-10 space-y-3">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#180406] border border-[#FF3333]/30 text-xs font-mono text-[#FF7777]"><Award className="w-3.5 h-3.5"/>EDUCATION &amp; CERTIFICATES</div>
        <h2 className="text-3xl sm:text-5xl font-display font-black text-white">Learning, <span className="text-[#FF5555]">documented</span>.</h2>
      </div>
      <article className="rounded-2xl bg-white/[0.035] border border-white/10 p-6 sm:p-8 mb-8 flex gap-4">
        <GraduationCap className="w-6 h-6 text-[#FF7777] shrink-0"/>
        <div><h3 className="text-lg font-bold text-white">B.Tech, Computer Science &amp; Engineering</h3><p className="text-sm text-zinc-300 mt-1">Vignan&apos;s Institute of Information Technology</p><p className="text-sm text-zinc-400 mt-2">Student • Expected graduation 2028</p></div>
      </article>
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
        {certificates.map((certificate) => <figure key={certificate.image} className="rounded-xl overflow-hidden bg-white/[0.035] border border-white/10">
          <a href={certificate.image} target="_blank" rel="noreferrer" aria-label={`Open certificate image: ${certificate.title}`}><img src={certificate.image} loading="lazy" alt={`${certificate.title} certificate`} className="w-full aspect-[4/3] object-contain bg-white p-2"/></a>
          <figcaption className="px-3 py-2.5 text-xs text-zinc-300">{certificate.title}</figcaption>
        </figure>)}
      </div>
    </div>
  </section>
);
