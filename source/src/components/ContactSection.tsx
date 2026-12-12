import React, { useState } from 'react';
import { Terminal, Mail, Send, Copy, Check, Linkedin, Github, BookOpen, Sparkles, AlertCircle } from 'lucide-react';
import confetti from 'canvas-confetti';
import { soundFX } from '../utils/audio';

export const ContactSection: React.FC = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    category: 'GenAI & LLM Architecture',
    subject: '',
    message: '',
  });

  const [copied, setCopied] = useState(false);
  const [status, setStatus] = useState<'idle' | 'sending' | 'success' | 'error'>('idle');
  const [statusMessage, setStatusMessage] = useState('');

  const emailAddress = 'saragadamkalyan870@gmail.com';

  const handleCopyEmail = () => {
    soundFX.playClick();
    navigator.clipboard.writeText(emailAddress);
    setCopied(true);
    confetti({
      particleCount: 45,
      spread: 60,
      origin: { y: 0.8 },
      colors: ['#FF3333', '#B71919', '#ffffff'],
    });
    setTimeout(() => setCopied(false), 2500);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    soundFX.playClick();

    if (!formData.name || !formData.email || !formData.message) {
      setStatus('error');
      setStatusMessage('Please fill in all required fields (Name, Email, Message).');
      return;
    }

    setStatus('sending');
    setStatusMessage('');

    try {
      // Post to Cloudflare Pages API function
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });

      if (res.ok) {
        setStatus('success');
        setStatusMessage('Your message was sent.');
        confetti({
          particleCount: 75,
          spread: 70,
          origin: { y: 0.6 },
          colors: ['#FF3333', '#FFFFFF', '#B71919'],
        });
        setFormData({
          name: '',
          email: '',
          category: 'GenAI & LLM Architecture',
          subject: '',
          message: '',
        });
      } else {
        setStatus('error');
        setStatusMessage('The form could not send your message. Please email ' + emailAddress + ' directly.');
      }
    } catch {
      setStatus('error');
      setStatusMessage('The form could not reach the contact service. Please email ' + emailAddress + ' directly.');
    }
  };

  return (
    <section id="contact" className="relative py-28 bg-[#080102] border-t border-[#FF3333]/15 overflow-hidden">
      {/* Background glow */}
      <div className="absolute top-1/2 right-1/4 w-[500px] h-[500px] bg-[#B71919]/15 rounded-full blur-[160px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="flex flex-col items-start mb-16 space-y-3">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#180406] border border-[#FF3333]/30 text-xs font-mono text-[#FF3333]">
            <Terminal className="w-3.5 h-3.5" />
            <span>08 // TRANSMISSION UPLINK</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-display font-black tracking-tight text-white">
            Initiate <span className="text-[#FF3333]">Contact</span> &amp; Collaboration.
          </h2>
          <p className="text-sm sm:text-base text-zinc-400 font-sans max-w-2xl">
            Whether you are discussing high-throughput GenAI systems, autonomous agent roles, or engineering partnerships, my inbox is open.
          </p>
        </div>

        {/* Two-Column Grid: Uplink Details & Terminal Form */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
          
          {/* LEFT: Direct Coordinates & Social Grid */}
          <div className="lg:col-span-5 space-y-6">
            
            {/* Quick Copy Email Card */}
            <div className="glass-panel p-6 sm:p-7 rounded-2xl border border-[#FF3333]/25 space-y-4">
              <div className="flex items-center gap-2.5 text-xs font-mono text-[#FF3333] uppercase tracking-wider">
                <Mail className="w-4 h-4" />
                <span>Direct Electronic Mail</span>
              </div>

              <div className="p-3.5 rounded-xl bg-[#0b0203] border border-white/10 flex items-center justify-between">
                <span className="font-mono text-xs sm:text-sm text-white select-all truncate mr-2">
                  {emailAddress}
                </span>
                <button
                  onClick={handleCopyEmail}
                  className="px-3 py-1.5 rounded-lg bg-[#FF3333] hover:bg-[#ff4d4d] text-white text-xs font-mono font-bold flex items-center gap-1.5 transition-transform hover:scale-105 shrink-0"
                >
                  {copied ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
                  <span>{copied ? 'Copied!' : 'Copy'}</span>
                </button>
              </div>

              <p className="text-xs font-sans text-zinc-400 leading-relaxed">
                Reach out about internships, project collaboration, or questions about my work.
              </p>
            </div>

            {/* Social Network Cards */}
            <div className="space-y-3">
              <a
                href="https://www.linkedin.com/in/kalyan870/"
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => soundFX.playClick()}
                onMouseEnter={() => soundFX.playHover()}
                className="glass-panel glass-panel-hover p-4 rounded-xl border border-[#FF3333]/20 flex items-center justify-between group"
              >
                <div className="flex items-center gap-3">
                  <div className="p-2.5 rounded-lg bg-[#0077B5]/20 text-[#0077B5] border border-[#0077B5]/30">
                    <Linkedin className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="font-display font-bold text-sm text-white group-hover:text-[#FF3333] transition-colors">
                      LinkedIn Network
                    </h4>
                    <p className="text-xs font-mono text-zinc-400">/in/kalyan870</p>
                  </div>
                </div>
                <Sparkles className="w-4 h-4 text-zinc-400 group-hover:text-[#FF3333] transition-colors" />
              </a>

              <a
                href="https://github.com/kalyan870"
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => soundFX.playClick()}
                onMouseEnter={() => soundFX.playHover()}
                className="glass-panel glass-panel-hover p-4 rounded-xl border border-[#FF3333]/20 flex items-center justify-between group"
              >
                <div className="flex items-center gap-3">
                  <div className="p-2.5 rounded-lg bg-white/10 text-white border border-white/20">
                    <Github className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="font-display font-bold text-sm text-white group-hover:text-[#FF3333] transition-colors">
                      GitHub Profile
                    </h4>
                    <p className="text-xs font-mono text-zinc-400">@kalyan870 · Projects and code</p>
                  </div>
                </div>
                <Sparkles className="w-4 h-4 text-zinc-400 group-hover:text-[#FF3333] transition-colors" />
              </a>

              <a
                href="https://saragadamkalyan.substack.com/"
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => soundFX.playClick()}
                onMouseEnter={() => soundFX.playHover()}
                className="glass-panel glass-panel-hover p-4 rounded-xl border border-[#FF3333]/20 flex items-center justify-between group"
              >
                <div className="flex items-center gap-3">
                  <div className="p-2.5 rounded-lg bg-[#FF6719]/20 text-[#FF6719] border border-[#FF6719]/30">
                    <BookOpen className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="font-display font-bold text-sm text-white group-hover:text-[#FF3333] transition-colors">
                      Substack Article
                    </h4>
                    <p className="text-xs font-mono text-zinc-400">saragadamkalyan.substack.com</p>
                  </div>
                </div>
                <Sparkles className="w-4 h-4 text-zinc-400 group-hover:text-[#FF3333] transition-colors" />
              </a>
            </div>

          </div>

          {/* RIGHT: Interactive Terminal Form */}
          <div className="lg:col-span-7">
            <div className="glass-panel rounded-2xl p-6 sm:p-8 border border-[#FF3333]/30 relative overflow-hidden">
              <div className="flex items-center justify-between border-b border-white/10 pb-4 mb-6">
                <div className="flex items-center gap-2">
                  <span className="w-2.5 h-2.5 rounded-full bg-[#FF3333]" />
                  <span className="w-2.5 h-2.5 rounded-full bg-yellow-500/80" />
                  <span className="w-2.5 h-2.5 rounded-full bg-emerald-500/80" />
                  <span className="text-xs font-mono text-zinc-400 ml-2">TERMINAL // UPLINK_V1</span>
                </div>
                <span className="text-[10px] font-mono text-[#FF3333] px-2 py-0.5 rounded bg-[#FF3333]/15">
                  STATUS: READY
                </span>
              </div>

              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="text-xs font-mono text-zinc-400 uppercase tracking-wider block mb-1.5">
                      Your Identity / Name *
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. Elena Rostova"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      className="w-full bg-[#0d0203] border border-white/10 focus:border-[#FF3333] rounded-xl px-4 py-2.5 text-xs sm:text-sm font-mono text-white placeholder-zinc-500 focus:outline-none transition-colors"
                    />
                  </div>

                  <div>
                    <label className="text-xs font-mono text-zinc-400 uppercase tracking-wider block mb-1.5">
                      Return Frequency / Email *
                    </label>
                    <input
                      type="email"
                      required
                      placeholder="elena@organization.ai"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      className="w-full bg-[#0d0203] border border-white/10 focus:border-[#FF3333] rounded-xl px-4 py-2.5 text-xs sm:text-sm font-mono text-white placeholder-zinc-500 focus:outline-none transition-colors"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="text-xs font-mono text-zinc-400 uppercase tracking-wider block mb-1.5">
                      Inquiry Category
                    </label>
                    <select
                      value={formData.category}
                      onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                      className="w-full bg-[#0d0203] border border-white/10 focus:border-[#FF3333] rounded-xl px-4 py-2.5 text-xs sm:text-sm font-mono text-white focus:outline-none transition-colors"
                    >
                      <option value="GenAI & LLM Architecture">GenAI &amp; LLM Architecture</option>
                      <option value="Multimodal & Voice Systems">Multimodal &amp; Voice Systems</option>
                      <option value="Autonomous Agent Workflows">Autonomous Agent Workflows</option>
                      <option value="Full-Stack AI Engineering">Full-Stack AI Engineering</option>
                      <option value="General Technical Inquiry">General Technical Inquiry</option>
                    </select>
                  </div>

                  <div>
                    <label className="text-xs font-mono text-zinc-400 uppercase tracking-wider block mb-1.5">
                      Transmission Subject
                    </label>
                    <input
                      type="text"
                      placeholder="AI Engineer Position / Project Spec"
                      value={formData.subject}
                      onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                      className="w-full bg-[#0d0203] border border-white/10 focus:border-[#FF3333] rounded-xl px-4 py-2.5 text-xs sm:text-sm font-mono text-white placeholder-zinc-500 focus:outline-none transition-colors"
                    />
                  </div>
                </div>

                <div>
                  <label className="text-xs font-mono text-zinc-400 uppercase tracking-wider block mb-1.5">
                    Message Body *
                  </label>
                  <textarea
                    required
                    rows={4}
                    placeholder="Details about the engineering challenge, technical stack, or timeline..."
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    className="w-full bg-[#0d0203] border border-white/10 focus:border-[#FF3333] rounded-xl p-4 text-xs sm:text-sm font-mono text-white placeholder-zinc-500 focus:outline-none transition-colors"
                  />
                </div>

                {status !== 'idle' && (
                  <div
                    className={`p-3.5 rounded-xl text-xs font-mono flex items-start gap-2.5 ${
                      status === 'success'
                        ? 'bg-emerald-950/50 border border-emerald-500/40 text-emerald-300'
                        : status === 'error'
                        ? 'bg-red-950/50 border border-red-500/40 text-red-300'
                        : 'bg-[#180406] border border-[#FF3333]/30 text-zinc-300'
                    }`}
                  >
                    <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
                    <span>{statusMessage || 'Transmitting payload...'}</span>
                  </div>
                )}

                <button
                  type="submit"
                  disabled={status === 'sending'}
                  onMouseEnter={() => soundFX.playHover()}
                  className="w-full py-3.5 rounded-xl bg-[#FF3333] hover:bg-[#ff4949] text-white text-xs font-mono uppercase tracking-wider font-bold flex items-center justify-center gap-2 shadow-[0_0_25px_rgba(255,51,51,0.35)] transition-all hover:scale-[1.01] disabled:opacity-50"
                >
                  <Send className="w-4 h-4" />
                  <span>{status === 'sending' ? 'Transmitting Signal...' : 'Transmit Message to Kalyan'}</span>
                </button>
              </form>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};
