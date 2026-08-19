import React, { useState, useEffect } from 'react';
import { ArrowUp, Mail } from 'lucide-react';
import { PERSONAL_INFO } from '../data/portfolioData';
import { GithubIcon, LinkedinIcon } from './Icons';
import { sounds } from '../utils/audio';

export const Footer: React.FC = () => {
  const [uptimeSeconds, setUptimeSeconds] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setUptimeSeconds((prev) => prev + 1);
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const formatUptime = (total: number) => {
    const mins = Math.floor(total / 60).toString().padStart(2, '0');
    const secs = (total % 60).toString().padStart(2, '0');
    return `00:${mins}:${secs}`;
  };

  const scrollToTop = () => {
    sounds.playClick();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="relative border-t border-slate-800/80 bg-[#02050e] pt-16 pb-12 overflow-hidden text-left">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 pb-12 border-b border-slate-800/60">
          
          {/* Col 1: Brand & Tagline */}
          <div className="md:col-span-5 space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-xl bg-gradient-to-tr from-cyan-500 to-blue-600 flex items-center justify-center font-bold text-white text-sm shadow-[0_0_15px_rgba(6,182,212,0.4)]">
                SK
              </div>
              <span className="text-lg font-bold text-white font-display">{PERSONAL_INFO.name}</span>
            </div>
            <p className="text-xs sm:text-sm text-slate-400 max-w-sm leading-relaxed">
              Software &amp; AI/ML Developer + Full-Stack Engineer. Building scalable, production-grade applications that unite algorithmic intelligence and modern frontend excellence.
            </p>
            <div className="flex items-center gap-2 text-xs font-mono text-cyan-400">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
              <span>Session Uptime: {formatUptime(uptimeSeconds)}</span>
            </div>
          </div>

          {/* Col 2: Navigation Links */}
          <div className="md:col-span-3 space-y-2.5">
            <div className="text-xs font-mono uppercase tracking-wider text-slate-300 font-bold mb-3">
              Quick Navigation
            </div>
            <div className="grid grid-cols-1 gap-1.5 text-xs text-slate-400">
              <a href="#about" onClick={() => sounds.playHover()} className="hover:text-cyan-300 transition-colors">01. About Shreya</a>
              <a href="#skills" onClick={() => sounds.playHover()} className="hover:text-cyan-300 transition-colors">02. Skills Matrix</a>
              <a href="#experience" onClick={() => sounds.playHover()} className="hover:text-cyan-300 transition-colors">03. Experience Timeline</a>
              <a href="#projects" onClick={() => sounds.playHover()} className="hover:text-cyan-300 transition-colors">04. Featured Projects</a>
              <a href="#certifications" onClick={() => sounds.playHover()} className="hover:text-cyan-300 transition-colors">05. Certifications</a>
              <a href="#terminal" onClick={() => sounds.playHover()} className="hover:text-cyan-300 transition-colors">06. Interactive CLI</a>
              <a href="#contact" onClick={() => sounds.playHover()} className="hover:text-cyan-300 transition-colors">07. Contact</a>
            </div>
          </div>

          {/* Col 3: Direct Links */}
          <div className="md:col-span-4 space-y-3">
            <div className="text-xs font-mono uppercase tracking-wider text-slate-300 font-bold mb-3">
              Connect Directly
            </div>
            <div className="space-y-2 text-xs text-slate-300">
              <a
                href={PERSONAL_INFO.github}
                target="_blank"
                rel="noreferrer"
                onClick={() => sounds.playClick()}
                className="flex items-center gap-2 hover:text-cyan-300 transition-colors"
              >
                <GithubIcon className="w-4 h-4 text-slate-400" />
                <span>github.com/shreyakad6</span>
              </a>

              <a
                href={PERSONAL_INFO.linkedin}
                target="_blank"
                rel="noreferrer"
                onClick={() => sounds.playClick()}
                className="flex items-center gap-2 hover:text-blue-300 transition-colors"
              >
                <LinkedinIcon className="w-4 h-4 text-blue-400" />
                <span>linkedin.com/in/shreya-kad-4a079328b</span>
              </a>

              <a
                href={`mailto:${PERSONAL_INFO.email}`}
                onClick={() => sounds.playClick()}
                className="flex items-center gap-2 hover:text-emerald-300 transition-colors"
              >
                <Mail className="w-4 h-4 text-emerald-400" />
                <span>{PERSONAL_INFO.email}</span>
              </a>
            </div>
          </div>
        </div>

        {/* Bottom Bar with Back to Top */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-400 font-mono">
          <div className="flex items-center gap-1.5">
            <span>© {new Date().getFullYear()} Shreya Anand Kad. All rights reserved.</span>
          </div>

          <div className="flex items-center gap-4">
            <span className="hidden sm:inline text-slate-400">React 19 • TypeScript • Tailwind CSS • Framer Motion</span>
            <button
              onClick={scrollToTop}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl glass-panel text-slate-300 hover:text-white hover:border-cyan-400 transition-all"
            >
              <span>Back to Top</span>
              <ArrowUp className="w-3.5 h-3.5 text-cyan-400" />
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
};
