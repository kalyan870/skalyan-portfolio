import React from 'react';
import { ARTICLES_DATA } from '../data/articlesData';
import { Terminal, BookOpen, ExternalLink, ArrowUpRight, CheckCircle2, Bookmark } from 'lucide-react';
import { soundFX } from '../utils/audio';

export const WritingSection: React.FC = () => {
  return (
    <section id="writing" className="relative scroll-mt-24 py-28 bg-[#090203] border-t border-[#FF3333]/15 overflow-hidden">
      {/* Background glow */}
      <div className="absolute top-1/3 left-1/4 w-96 h-96 bg-[#FF3333]/10 rounded-full blur-[140px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-14 space-y-4 md:space-y-0">
          <div className="space-y-3">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#180406] border border-[#FF3333]/30 text-xs font-mono text-[#FF3333]">
              <BookOpen className="w-3.5 h-3.5" />
              <span>05 // RESEARCH &amp; PUBLICATIONS</span>
            </div>
            <h2 className="text-3xl sm:text-5xl font-display font-black tracking-tight text-white">
              Technical Writing &amp; <span className="text-[#FF3333]">Architectural Deconstructions</span>.
            </h2>
            <p className="text-sm sm:text-base text-zinc-400 font-sans max-w-2xl">
              One published article on transformer models and next-token generation.
            </p>
          </div>

          <a
            href="https://saragadamkalyan.substack.com/"
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => soundFX.playClick()}
            onMouseEnter={() => soundFX.playHover()}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-[#140405] border border-white/10 hover:border-[#FF3333]/50 text-zinc-300 hover:text-white font-mono text-xs uppercase tracking-wider transition-all"
          >
            <span>Visit Substack Publication</span>
            <ArrowUpRight className="w-3.5 h-3.5 text-[#FF3333]" />
          </a>
        </div>

        {/* Featured Main Article Card */}
        <div className="mb-10">
          {ARTICLES_DATA.slice(0, 1).map((article) => (
            <div
              key={article.id}
              className="glass-panel glass-panel-hover rounded-3xl p-6 sm:p-10 border border-[#FF3333]/30 relative overflow-hidden group"
            >
              <div className="absolute top-0 right-0 w-64 h-64 bg-[#B71919]/20 rounded-full blur-[80px] pointer-events-none" />

              <div className="flex flex-wrap items-center gap-3 mb-4">
                <span className="px-3 py-1 rounded-full bg-[#FF3333] text-white text-[11px] font-mono uppercase font-bold tracking-wider">
                  Featured Publication
                </span>
                <span className="text-xs font-mono text-zinc-400">
                  {article.publishDate}{article.publishDate && article.readTime ? ' • ' : ''}{article.readTime}
                </span>
              </div>

              <h3 className="text-2xl sm:text-4xl font-display font-black text-white group-hover:text-[#FF3333] transition-colors mb-4 leading-tight">
                {article.title}
              </h3>

              <p className="text-sm sm:text-base text-zinc-300 font-sans leading-relaxed mb-6 max-w-3xl">
                {article.summary}
              </p>

              {/* Key takeaways bullet points */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-8">
                {article.keyTakeaways.map((takeaway, idx) => (
                  <div key={idx} className="flex items-start gap-2.5 text-xs sm:text-sm font-sans text-zinc-400">
                    <CheckCircle2 className="w-4 h-4 text-[#FF3333] shrink-0 mt-0.5" />
                    <span>{takeaway}</span>
                  </div>
                ))}
              </div>

              {/* Action */}
              <div className="flex flex-wrap items-center justify-between gap-4 pt-6 border-t border-white/10">
                <div className="flex flex-wrap gap-2">
                  {article.tags.map((tag) => (
                    <span
                      key={tag}
                      className="text-xs font-mono px-3 py-1 rounded bg-[#100305] border border-white/5 text-zinc-400"
                    >
                      #{tag}
                    </span>
                  ))}
                </div>

                <a
                  href={article.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => soundFX.playClick()}
                  onMouseEnter={() => soundFX.playHover()}
                  className="px-6 py-2.5 rounded-full bg-[#FF3333] hover:bg-[#ff4d4d] text-white text-xs font-mono uppercase tracking-wider font-bold inline-flex items-center gap-2 shadow-[0_0_20px_rgba(255,51,51,0.35)] transition-all hover:scale-105"
                >
                  <span>Read Article on Substack</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              </div>
            </div>
          ))}
        </div>

        {/* Secondary Articles Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {ARTICLES_DATA.slice(1).map((article) => (
            <div
              key={article.id}
              className="glass-panel glass-panel-hover rounded-2xl p-6 border border-[#FF3333]/20 flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between mb-3">
                  <span className="text-xs font-mono text-zinc-400">
                    {article.publishDate}{article.publishDate && article.readTime ? ' • ' : ''}{article.readTime}
                  </span>
                  <Bookmark className="w-4 h-4 text-[#FF3333]" />
                </div>

                <h4 className="text-lg font-display font-bold text-white mb-3 hover:text-[#FF3333] transition-colors">
                  {article.title}
                </h4>

                <p className="text-xs sm:text-sm text-zinc-400 font-sans leading-relaxed mb-5">
                  {article.summary}
                </p>
              </div>

              <div className="pt-4 border-t border-white/10 flex items-center justify-between">
                <div className="flex gap-1.5">
                  {article.tags.slice(0, 2).map((t) => (
                    <span key={t} className="text-[10px] font-mono px-2 py-0.5 rounded bg-white/5 text-zinc-400">
                      {t}
                    </span>
                  ))}
                </div>

                <a
                  href={article.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => soundFX.playClick()}
                  className="text-xs font-mono text-[#FF3333] hover:text-white flex items-center gap-1 transition-colors"
                >
                  <span>Read Post</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </a>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};
