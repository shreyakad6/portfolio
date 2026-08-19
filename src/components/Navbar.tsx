import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Sparkles, Command, Volume2, VolumeX, Menu, X, ArrowUpRight, FileText } from 'lucide-react';
import { sounds } from '../utils/audio';

interface NavbarProps {
  onOpenCommandPalette: () => void;
  isMuted: boolean;
  onToggleMute: () => void;
  onOpenResumeModal: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  onOpenCommandPalette,
  isMuted,
  onToggleMute,
  onOpenResumeModal,
}) => {
  const [activeSection, setActiveSection] = useState('hero');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navLinks = [
    { name: 'About', href: '#about' },
    { name: 'Skills', href: '#skills' },
    { name: 'Experience', href: '#experience' },
    { name: 'Projects', href: '#projects' },
    { name: 'Certifications', href: '#certifications' },
    { name: 'Terminal', href: '#terminal' },
    { name: 'Contact', href: '#contact' },
  ];

  useEffect(() => {
    const handleScroll = () => {
      const sections = ['hero', 'about', 'skills', 'experience', 'projects', 'certifications', 'achievements', 'terminal', 'contact'];
      for (const section of sections) {
        const el = document.getElementById(section);
        if (el) {
          const rect = el.getBoundingClientRect();
          if (rect.top <= 200 && rect.bottom >= 200) {
            setActiveSection(section);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleLinkClick = (href: string) => {
    sounds.playClick();
    setMobileMenuOpen(false);
    const targetId = href.replace('#', '');
    const element = document.getElementById(targetId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <header className="fixed top-0 left-0 right-0 z-40 px-4 sm:px-6 pt-4 pointer-events-none">
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        
        {/* Brand Logo */}
        <motion.a
          href="#hero"
          onClick={() => sounds.playClick()}
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          className="pointer-events-auto flex items-center gap-3 px-3.5 py-2 rounded-2xl glass-panel border border-cyan-500/20 shadow-lg hover:border-cyan-400/50 transition-all duration-300 group"
        >
          <div className="relative flex items-center justify-center w-8 h-8 rounded-xl bg-gradient-to-tr from-cyan-500 to-blue-600 text-white font-bold text-sm shadow-[0_0_15px_rgba(6,182,212,0.4)]">
            SK
            <span className="absolute -top-1 -right-1 w-2.5 h-2.5 bg-emerald-400 rounded-full border-2 border-slate-900 animate-pulse" />
          </div>
          <div className="flex flex-col text-left">
            <span className="text-sm font-bold tracking-tight text-white group-hover:text-cyan-300 transition-colors flex items-center gap-1.5 font-display">
              Shreya Kad
              <Sparkles className="w-3 h-3 text-cyan-400 opacity-80" />
            </span>
            <span className="text-[10px] uppercase font-mono tracking-wider text-cyan-400/80">
              AI/ML • Full-Stack
            </span>
          </div>
        </motion.a>

        {/* Desktop Navigation Links */}
        <motion.nav
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="pointer-events-auto hidden lg:flex items-center gap-1 px-3 py-1.5 rounded-full glass-panel border border-white/10 shadow-2xl backdrop-blur-xl"
        >
          {navLinks.map((link) => {
            const isActive = activeSection === link.href.replace('#', '');
            return (
              <a
                key={link.name}
                href={link.href}
                onClick={(e) => {
                  e.preventDefault();
                  handleLinkClick(link.href);
                }}
                onMouseEnter={() => sounds.playHover()}
                className={`relative px-3.5 py-1.5 text-xs font-medium rounded-full transition-all duration-300 ${
                  isActive
                    ? 'text-cyan-300 bg-cyan-500/15 border border-cyan-500/30 shadow-[0_0_15px_rgba(6,182,212,0.2)]'
                    : 'text-slate-300 hover:text-white hover:bg-white/5'
                }`}
              >
                {link.name}
              </a>
            );
          })}
        </motion.nav>

        {/* Right Actions: Command Palette, SFX Toggle, Resume & Hire Beacon */}
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          className="pointer-events-auto flex items-center gap-2"
        >
          {/* Sound Toggle */}
          <button
            onClick={() => {
              sounds.playClick();
              onToggleMute();
            }}
            title={isMuted ? 'Turn Sound ON' : 'Turn Sound OFF'}
            className="p-2.5 rounded-xl glass-panel border border-white/10 text-slate-300 hover:text-cyan-300 hover:border-cyan-500/40 transition-all duration-300 shadow-md"
          >
            {isMuted ? <VolumeX className="w-4 h-4 text-slate-400" /> : <Volume2 className="w-4 h-4 text-cyan-400" />}
          </button>

          {/* Command Palette Trigger */}
          <button
            onClick={() => {
              sounds.playClick();
              onOpenCommandPalette();
            }}
            className="hidden sm:flex items-center gap-2 px-3 py-2 rounded-xl glass-panel border border-white/10 text-slate-300 hover:text-cyan-300 hover:border-cyan-500/40 transition-all duration-300 text-xs font-mono shadow-md"
            title="Press Ctrl+K or Cmd+K"
          >
            <Command className="w-3.5 h-3.5 text-cyan-400" />
            <span className="hidden md:inline text-[11px] text-slate-400">Search</span>
            <kbd className="px-1.5 py-0.5 text-[10px] bg-slate-800 rounded border border-slate-700 text-cyan-300">⌘K</kbd>
          </button>

          {/* View Resume Button */}
          <button
            onClick={() => {
              sounds.playModalOpen();
              onOpenResumeModal();
            }}
            className="hidden md:flex items-center gap-1.5 px-3.5 py-2 rounded-xl glass-panel border border-cyan-500/30 text-cyan-200 hover:bg-cyan-500/20 transition-all duration-300 text-xs font-semibold shadow-[0_0_15px_rgba(6,182,212,0.15)]"
          >
            <FileText className="w-3.5 h-3.5 text-cyan-400" />
            <span>Resume</span>
          </button>

          {/* Hire Me / Available Beacon */}
          <a
            href="#contact"
            onClick={(e) => {
              e.preventDefault();
              handleLinkClick('#contact');
            }}
            className="flex items-center gap-2 px-3.5 py-2 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-400 hover:to-blue-500 text-white text-xs font-semibold shadow-[0_0_20px_rgba(6,182,212,0.35)] transition-all duration-300"
          >
            <span className="w-2 h-2 rounded-full bg-emerald-400 pulse-beacon" />
            <span className="hidden sm:inline">Let&apos;s Connect</span>
            <span className="sm:hidden">Connect</span>
            <ArrowUpRight className="w-3.5 h-3.5" />
          </a>

          {/* Mobile Hamburger Menu */}
          <button
            onClick={() => {
              sounds.playClick();
              setMobileMenuOpen(!mobileMenuOpen);
            }}
            className="lg:hidden p-2 rounded-xl glass-panel border border-white/10 text-slate-300 hover:text-white"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </motion.div>
      </div>

      {/* Mobile Slide-down Navigation Drawer */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="pointer-events-auto lg:hidden mt-3 max-w-md mx-auto rounded-2xl glass-panel-glow border border-cyan-500/30 p-4 shadow-2xl backdrop-blur-2xl"
          >
            <div className="grid grid-cols-2 gap-2">
              {navLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  onClick={(e) => {
                    e.preventDefault();
                    handleLinkClick(link.href);
                  }}
                  className="px-3 py-2.5 rounded-xl text-center text-xs font-medium text-slate-200 hover:text-cyan-300 hover:bg-cyan-500/10 border border-transparent hover:border-cyan-500/20 transition-all"
                >
                  {link.name}
                </a>
              ))}
            </div>

            <div className="mt-3 pt-3 border-t border-slate-800/80 flex items-center justify-between gap-2">
              <button
                onClick={() => {
                  setMobileMenuOpen(false);
                  onOpenCommandPalette();
                }}
                className="w-full flex items-center justify-center gap-2 py-2 rounded-lg bg-slate-800/80 text-xs text-cyan-300 border border-slate-700"
              >
                <Command className="w-3.5 h-3.5" /> Command Search
              </button>
              <button
                onClick={() => {
                  setMobileMenuOpen(false);
                  onOpenResumeModal();
                }}
                className="w-full flex items-center justify-center gap-2 py-2 rounded-lg bg-cyan-500/20 text-xs text-cyan-200 border border-cyan-500/40"
              >
                <FileText className="w-3.5 h-3.5" /> Resume Details
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};
