import React, { useState, useEffect } from 'react';
import { Volume2, VolumeX, Menu, X, Terminal, ArrowUpRight, Sparkles } from 'lucide-react';
import { soundFX } from '../utils/audio';

interface NavbarProps {
  activeSection: string;
}

export const Navbar: React.FC<NavbarProps> = ({ activeSection }) => {
  const [isMuted, setIsMuted] = useState(soundFX.getMuted());
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 40);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleToggleSound = () => {
    const muted = soundFX.toggleMute();
    setIsMuted(muted);
  };

  const navItems = [
    { label: 'About', href: '#about' },
    { label: 'Skills', href: '#skills' },
    { label: 'Projects', href: '#projects' },
    { label: 'AI Lab', href: '#ai-lab', isLab: true },
    { label: 'Writing', href: '#writing' },
    { label: 'Contact', href: '#contact' },
  ];

  const handleLinkClick = () => {
    soundFX.playClick();
    setMobileMenuOpen(false);
  };

  return (
    <header
      className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${
        scrolled
          ? 'bg-[#080102]/85 backdrop-blur-md border-b border-[#FF3333]/15 py-3 shadow-[0_4px_30px_rgba(0,0,0,0.8)]'
          : 'bg-transparent py-5'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
        {/* Brand identity */}
        <a
          href="#"
          onClick={() => soundFX.playClick()}
          className="group flex items-center gap-3 cursor-pointer"
        >
          <div className="w-9 h-9 rounded-lg bg-gradient-to-br from-[#FF3333] to-[#B71919] p-[1px] shadow-[0_0_15px_rgba(255,51,51,0.3)] transition-transform duration-300 group-hover:scale-105">
            <div className="w-full h-full bg-[#0d0203] rounded-lg flex items-center justify-center">
              <Terminal className="w-4 h-4 text-[#FF3333] transition-transform duration-300 group-hover:rotate-6" />
            </div>
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className="font-display font-bold text-base sm:text-lg tracking-wider text-white group-hover:text-[#FF3333] transition-colors">
                KALYAN
              </span>
              <span className="text-[10px] font-mono tracking-widest text-[#FF3333] px-1.5 py-0.5 rounded bg-[#FF3333]/10 border border-[#FF3333]/20">
                GEN AI
              </span>
            </div>
            <p className="text-[11px] font-mono text-zinc-400 hidden sm:block">
              Saragadam Kalyan · AI &amp; Full-Stack Developer
            </p>
          </div>
        </a>

        {/* Desktop Navigation Links */}
        <nav className="hidden md:flex items-center gap-1 bg-[#140405]/70 border border-[#FF3333]/15 rounded-full px-4 py-1.5 backdrop-blur-md">
          {navItems.map((item) => {
            const isActive = activeSection === item.href.replace('#', '');
            return (
              <a
                key={item.label}
                href={item.href}
                onClick={handleLinkClick}
                onMouseEnter={() => soundFX.playHover()}
                className={`relative px-3.5 py-1 text-xs font-mono tracking-wider transition-all duration-200 rounded-full flex items-center gap-1.5 ${
                  isActive
                    ? 'text-white bg-[#FF3333]/20 border border-[#FF3333]/40'
                    : 'text-zinc-300 hover:text-white hover:bg-white/5'
                }`}
              >
                {item.isLab && <Sparkles className="w-3 h-3 text-[#FF3333] animate-pulse" />}
                {item.label}
              </a>
            );
          })}
        </nav>

        {/* Right HUD Actions */}
        <div className="flex items-center gap-3">
          {/* Sound FX Toggle */}
          <button
            onClick={handleToggleSound}
            title={isMuted ? 'Enable Sound FX' : 'Mute Sound FX'}
            className="w-9 h-9 rounded-full bg-[#160406] border border-[#FF3333]/25 flex items-center justify-center text-zinc-300 hover:text-white hover:border-[#FF3333] transition-all hover:scale-105"
            aria-label="Toggle Sound Effects"
          >
            {isMuted ? <VolumeX className="w-4 h-4 text-zinc-500" /> : <Volume2 className="w-4 h-4 text-[#FF3333]" />}
          </button>

          {/* Availability Status Pill */}
          <a
            href="#contact"
            onClick={handleLinkClick}
            onMouseEnter={() => soundFX.playHover()}
            className="hidden sm:inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-emerald-950/40 border border-emerald-500/30 text-emerald-400 text-xs font-mono hover:bg-emerald-900/30 transition-colors"
          >
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping" />
            <span className="relative flex h-2 w-2">
              <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
            </span>
            <span>Seeking AI / Software Internships</span>
          </a>

          {/* Resume / Connect Button */}
          <a
            href="https://www.linkedin.com/in/kalyan870/"
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => soundFX.playClick()}
            onMouseEnter={() => soundFX.playHover()}
            className="hidden lg:inline-flex items-center gap-1.5 px-4 py-1.5 text-xs font-mono tracking-wider font-semibold uppercase rounded-full bg-[#FF3333] hover:bg-[#ff4d4d] text-white shadow-[0_0_15px_rgba(255,51,51,0.4)] transition-all hover:scale-105"
          >
            <span>Connect</span>
            <ArrowUpRight className="w-3.5 h-3.5" />
          </a>

          {/* Mobile menu hamburger */}
          <button
            onClick={() => {
              soundFX.playClick();
              setMobileMenuOpen(!mobileMenuOpen);
            }}
            className="md:hidden w-9 h-9 rounded-lg bg-[#140405] border border-[#FF3333]/20 flex items-center justify-center text-zinc-200"
            aria-label="Toggle Mobile Menu"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer Menu */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-[#0a0203]/95 border-b border-[#FF3333]/20 backdrop-blur-xl px-6 py-6 space-y-4 animate-in slide-in-from-top-4 duration-200">
          <div className="flex flex-col space-y-2">
            {navItems.map((item) => (
              <a
                key={item.label}
                href={item.href}
                onClick={handleLinkClick}
                className="flex items-center justify-between text-base font-mono text-zinc-200 hover:text-[#FF3333] py-2 border-b border-white/5"
              >
                <span>{item.label}</span>
                {item.isLab && <Sparkles className="w-4 h-4 text-[#FF3333]" />}
              </a>
            ))}
          </div>

          <div className="pt-2 flex flex-col gap-3">
            <a
              href="https://www.linkedin.com/in/kalyan870/"
              target="_blank"
              rel="noopener noreferrer"
              className="w-full py-2.5 rounded-lg bg-[#FF3333] text-white text-center font-mono text-xs uppercase tracking-wider font-bold"
            >
              Connect on LinkedIn
            </a>
          </div>
        </div>
      )}
    </header>
  );
};
