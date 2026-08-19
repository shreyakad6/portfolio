import React, { useState } from 'react';
import { Code2, Brain, Compass, Award, CheckCircle, Sparkles, MapPin } from 'lucide-react';
import { PERSONAL_INFO } from '../data/portfolioData';
import { GithubIcon, LinkedinIcon } from './Icons';
import { sounds } from '../utils/audio';

export const About: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'story' | 'approach'>('story');

  const principles = [
    {
      icon: Brain,
      title: 'Machine Learning & Data',
      description: 'Developing models with Python, Scikit-Learn, and Pandas to solve real problems—from satellite water quality analysis to pedestrian route risk estimation.',
    },
    {
      icon: Code2,
      title: 'Full-Stack Development',
      description: 'Building clean, maintainable web applications using React, TypeScript, and Tailwind CSS on the frontend, backed by FastAPI and Node.js REST APIs.',
    },
    {
      icon: Compass,
      title: 'Focus on Usability & Craft',
      description: 'Creating interfaces that are intuitive, responsive, fast, and accessible across mobile and desktop devices.',
    },
  ];

  return (
    <section id="about" className="py-24 relative overflow-hidden">
      {/* Background ambient lighting */}
      <div className="absolute top-1/2 left-0 w-96 h-96 bg-cyan-600/10 rounded-full blur-[140px] pointer-events-none -z-10" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        
        {/* Section Header */}
        <div className="text-left mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full glass-panel border border-cyan-500/30 text-cyan-400 text-xs font-mono mb-3">
            <Sparkles className="w-3 h-3" />
            <span>01. ABOUT ME</span>
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-white tracking-tight font-display">
            A developer who loves building <br />
            <span className="gradient-text-cyan">practical software</span> &amp; <span className="gradient-text-purple">intelligent systems</span>.
          </h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Left Column: Narrative Card */}
          <div className="lg:col-span-7">
            <div className="glass-card rounded-3xl p-6 sm:p-8 border border-white/10 text-left">
              
              {/* Tab Selector */}
              <div className="flex items-center gap-2 p-1.5 rounded-xl bg-slate-950/80 border border-slate-800 w-fit mb-6">
                <button
                  onClick={() => {
                    sounds.playHover();
                    setActiveTab('story');
                  }}
                  className={`px-4 py-2 rounded-lg text-xs font-semibold transition-all ${
                    activeTab === 'story'
                      ? 'bg-cyan-500 text-slate-950 font-bold shadow-md'
                      : 'text-slate-400 hover:text-slate-200'
                  }`}
                >
                  Background
                </button>
                <button
                  onClick={() => {
                    sounds.playHover();
                    setActiveTab('approach');
                  }}
                  className={`px-4 py-2 rounded-lg text-xs font-semibold transition-all ${
                    activeTab === 'approach'
                      ? 'bg-cyan-500 text-slate-950 font-bold shadow-md'
                      : 'text-slate-400 hover:text-slate-200'
                  }`}
                >
                  How I Work
                </button>
              </div>

              {/* Tab 1: Story */}
              {activeTab === 'story' && (
                <div className="space-y-4 text-slate-300 text-sm sm:text-base leading-relaxed">
                  <p>
                    I am a Software and AI/ML Developer from Maharashtra, India. My passion lies in creating reliable applications that bring together clean user interfaces and intelligent machine learning backends.
                  </p>
                  <p>
                    During my time as a <span className="text-cyan-300 font-medium">Front-End Development Intern at Saiket Systems</span>, I worked on building responsive components with React, optimizing page load times, and integrating REST APIs.
                  </p>
                  <p>
                    In addition to frontend engineering, I enjoy building data-driven platforms like <span className="text-cyan-300 font-medium">AquaWatch ML</span> (water quality monitoring using satellite data) and machine learning tools in Python using Scikit-Learn, Pandas, and FastAPI.
                  </p>
                </div>
              )}

              {/* Tab 2: Approach */}
              {activeTab === 'approach' && (
                <div className="space-y-4">
                  {principles.map((p, idx) => {
                    const Icon = p.icon;
                    return (
                      <div key={idx} className="p-4 rounded-xl bg-slate-900/60 border border-slate-800 flex items-start gap-4">
                        <div className="p-2.5 rounded-lg bg-cyan-500/15 text-cyan-300 shrink-0">
                          <Icon className="w-5 h-5" />
                        </div>
                        <div>
                          <h4 className="text-sm font-semibold text-white mb-1 font-display">{p.title}</h4>
                          <p className="text-xs sm:text-sm text-slate-300 leading-normal">{p.description}</p>
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}

              {/* Quick Info Grid */}
              <div className="mt-8 pt-6 border-t border-slate-800/80 grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs font-medium text-slate-300">
                <div className="flex items-center gap-2">
                  <MapPin className="w-4 h-4 text-cyan-400" />
                  <span>Location: <strong className="text-white">Maharashtra, India</strong></span>
                </div>
                <div className="flex items-center gap-2">
                  <Award className="w-4 h-4 text-purple-400" />
                  <span>Experience: <strong className="text-white">Saiket Systems Intern</strong></span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle className="w-4 h-4 text-emerald-400" />
                  <span>Core Focus: <strong className="text-white">Software &amp; AI/ML</strong></span>
                </div>
                <div className="flex items-center gap-2">
                  <Sparkles className="w-4 h-4 text-amber-400" />
                  <span>Status: <strong className="text-emerald-400">Available for Opportunities</strong></span>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Profile Card & Quick Stats */}
          <div className="lg:col-span-5 space-y-6">
            
            {/* Identity Card */}
            <div className="glass-card rounded-3xl p-6 border border-cyan-500/20 text-left relative overflow-hidden">
              <div className="flex items-center gap-4 mb-5">
                <img
                  src={PERSONAL_INFO.avatar}
                  alt={PERSONAL_INFO.name}
                  className="w-16 h-16 rounded-2xl object-cover border-2 border-cyan-400/40 shadow-lg"
                />
                <div>
                  <h3 className="text-lg font-bold text-white font-display">{PERSONAL_INFO.name}</h3>
                  <p className="text-xs text-cyan-300 font-medium">Software &amp; AI/ML Developer</p>
                  <p className="text-[11px] text-slate-400 mt-0.5">github.com/shreyakad6</p>
                </div>
              </div>

              <div className="space-y-2.5 text-xs text-slate-300 mb-6">
                <div className="flex items-center justify-between p-2 rounded-lg bg-slate-900/60 border border-slate-800">
                  <span className="text-slate-400">GitHub:</span>
                  <span className="text-cyan-300 font-medium">7+ Public Repositories</span>
                </div>
                <div className="flex items-center justify-between p-2 rounded-lg bg-slate-900/60 border border-slate-800">
                  <span className="text-slate-400">Languages:</span>
                  <span className="text-purple-300 font-medium">Python, TypeScript, JavaScript, SQL</span>
                </div>
                <div className="flex items-center justify-between p-2 rounded-lg bg-slate-900/60 border border-slate-800">
                  <span className="text-slate-400">Frameworks:</span>
                  <span className="text-emerald-300 font-medium">React, FastAPI, Tailwind CSS, Scikit-Learn</span>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <a
                  href={PERSONAL_INFO.linkedin}
                  target="_blank"
                  rel="noreferrer"
                  onClick={() => sounds.playClick()}
                  className="flex-1 flex items-center justify-center gap-2 py-2.5 rounded-xl bg-blue-600/20 hover:bg-blue-600/30 text-blue-300 border border-blue-500/30 text-xs font-semibold transition-all"
                >
                  <LinkedinIcon className="w-4 h-4" />
                  <span>LinkedIn</span>
                </a>
                <a
                  href={PERSONAL_INFO.github}
                  target="_blank"
                  rel="noreferrer"
                  onClick={() => sounds.playClick()}
                  className="flex-1 flex items-center justify-center gap-2 py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-700 text-xs font-semibold transition-all"
                >
                  <GithubIcon className="w-4 h-4" />
                  <span>GitHub</span>
                </a>
              </div>
            </div>

            {/* Practical Summary */}
            <div className="glass-panel rounded-2xl p-5 border border-slate-800 text-left bg-slate-900/40">
              <h4 className="text-sm font-bold text-white font-display mb-1.5">
                Ready to Contribute
              </h4>
              <p className="text-xs text-slate-300 leading-relaxed">
                Looking for opportunities to write clean, maintainable code in an active engineering team, whether working on frontend applications or machine learning pipelines.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
