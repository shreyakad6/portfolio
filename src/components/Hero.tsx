import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Mail, Download, CheckCircle2, MapPin } from 'lucide-react';
import { PERSONAL_INFO } from '../data/portfolioData';
import { GithubIcon, LinkedinIcon } from './Icons';
import { InteractivePortrait } from './InteractivePortrait';
import { sounds } from '../utils/audio';

interface HeroProps {
  onOpenResumeModal: () => void;
  onOpenProjectDetails: (projectId: string) => void;
}

export const Hero: React.FC<HeroProps> = ({ onOpenResumeModal }) => {
  const [copiedEmail, setCopiedEmail] = useState(false);

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(PERSONAL_INFO.email);
    sounds.playSuccess();
    setCopiedEmail(true);
    setTimeout(() => setCopiedEmail(false), 2500);
  };

  return (
    <section id="hero" className="relative min-h-screen pt-32 pb-20 flex flex-col justify-center overflow-hidden">
      {/* Background ambient lighting */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[550px] h-[550px] bg-cyan-500/10 rounded-full blur-[140px] pointer-events-none -z-10" />
      <div className="absolute top-1/3 right-10 w-[450px] h-[450px] bg-purple-600/10 rounded-full blur-[140px] pointer-events-none -z-10" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          
          {/* Left Column: Intro & Call to Actions */}
          <div className="lg:col-span-7 flex flex-col items-start text-left">
            
            {/* Status Pill Badge */}
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4 }}
              className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full glass-panel border border-cyan-500/30 text-cyan-300 text-xs font-medium tracking-wide mb-6 shadow-[0_0_20px_rgba(6,182,212,0.15)]"
            >
              <span className="w-2 h-2 rounded-full bg-emerald-400 pulse-beacon" />
              <span>Available for Software &amp; AI/ML Roles</span>
              <span className="text-slate-500">|</span>
              <span className="text-slate-300 flex items-center gap-1">
                <MapPin className="w-3 h-3 text-cyan-400" />
                Maharashtra, India
              </span>
            </motion.div>

            {/* Main Headline */}
            <motion.h1
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="text-4xl sm:text-5xl md:text-6xl font-extrabold tracking-tight text-white leading-[1.15] mb-5 font-display"
            >
              Hi, I&apos;m <span className="gradient-text-cyan">{PERSONAL_INFO.name}</span>.
              <br />
              <span className="text-2xl sm:text-3xl md:text-4xl font-semibold text-slate-200 block mt-2">
                Software &amp; AI/ML Developer
              </span>
            </motion.h1>

            {/* Clear, Human Description */}
            <motion.p
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="text-base sm:text-lg text-slate-300 leading-relaxed max-w-2xl mb-8"
            >
              I build web applications and machine learning systems. Experienced in developing full-stack projects with{' '}
              <span className="text-cyan-300 font-medium">React, TypeScript, Python, FastAPI</span>, and data science tools. Formerly a Front-End Development Intern at Saiket Systems.
            </motion.p>

            {/* Action Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.3 }}
              className="flex flex-wrap items-center gap-3.5 mb-10"
            >
              <a
                href="#projects"
                onClick={() => sounds.playClick()}
                className="btn-magnetic flex items-center gap-2 px-6 py-3 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-400 hover:to-blue-500 text-white font-semibold text-sm shadow-[0_0_25px_rgba(6,182,212,0.3)] transition-all transform hover:-translate-y-0.5"
              >
                <span>View Projects</span>
                <ArrowRight className="w-4 h-4" />
              </a>

              <button
                onClick={() => {
                  sounds.playModalOpen();
                  onOpenResumeModal();
                }}
                className="btn-magnetic flex items-center gap-2 px-5 py-3 rounded-xl glass-panel border border-white/10 hover:border-cyan-500/40 text-slate-200 hover:text-white font-semibold text-sm transition-all transform hover:-translate-y-0.5"
              >
                <Download className="w-4 h-4 text-cyan-400" />
                <span>Resume</span>
              </button>

              <a
                href="#contact"
                onClick={() => sounds.playClick()}
                className="btn-magnetic flex items-center gap-2 px-5 py-3 rounded-xl glass-panel border border-slate-700 hover:border-cyan-500/40 text-slate-300 hover:text-white font-semibold text-sm transition-all"
              >
                <Mail className="w-4 h-4 text-cyan-400" />
                <span>Contact Me</span>
              </a>
            </motion.div>

            {/* Direct Social Links */}
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.4 }}
              className="flex flex-wrap items-center gap-3 text-xs text-slate-400 pt-4 border-t border-slate-800/80 w-full"
            >
              <span className="text-slate-400 font-medium">Links:</span>
              
              <a
                href={PERSONAL_INFO.github}
                target="_blank"
                rel="noreferrer"
                onClick={() => sounds.playClick()}
                className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg glass-panel hover:border-cyan-500/40 hover:text-cyan-300 transition-all text-slate-300"
              >
                <GithubIcon className="w-3.5 h-3.5" />
                <span>GitHub (shreyakad6)</span>
              </a>

              <a
                href={PERSONAL_INFO.linkedin}
                target="_blank"
                rel="noreferrer"
                onClick={() => sounds.playClick()}
                className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg glass-panel hover:border-blue-500/40 hover:text-blue-300 transition-all text-slate-300"
              >
                <LinkedinIcon className="w-3.5 h-3.5 text-blue-400" />
                <span>LinkedIn</span>
              </a>

              <button
                onClick={handleCopyEmail}
                className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg glass-panel hover:border-emerald-500/40 hover:text-emerald-300 transition-all text-slate-300"
              >
                {copiedEmail ? (
                  <>
                    <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
                    <span className="text-emerald-400">Email Copied!</span>
                  </>
                ) : (
                  <>
                    <Mail className="w-3.5 h-3.5 text-emerald-400" />
                    <span>{PERSONAL_INFO.email}</span>
                  </>
                )}
              </button>
            </motion.div>
          </div>

          {/* Right Column: Interactive Animated Digital Portrait */}
          <div className="lg:col-span-5 w-full">
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 15 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
            >
              <InteractivePortrait />
            </motion.div>
          </div>
        </div>

        {/* Stats Strip Ticker */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.5 }}
          className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-4"
        >
          {PERSONAL_INFO.stats.map((stat, idx) => (
            <div
              key={idx}
              className="glass-card rounded-2xl p-5 text-left border border-white/10 hover:border-cyan-500/30 transition-all group"
            >
              <div className="text-xs uppercase tracking-wider text-cyan-400 font-medium mb-1">
                {stat.label}
              </div>
              <div className="text-2xl sm:text-3xl font-extrabold text-white font-display group-hover:text-cyan-300 transition-colors">
                {stat.value}
              </div>
              <div className="text-xs text-slate-400 mt-1">
                {stat.suffix}
              </div>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};
