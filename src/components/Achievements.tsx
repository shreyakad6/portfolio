import React from 'react';
import { Trophy, Satellite, ShieldCheck, Code2, Sparkles } from 'lucide-react';
import { ACHIEVEMENTS } from '../data/portfolioData';
import { sounds } from '../utils/audio';

export const Achievements: React.FC = () => {
  const getIcon = (iconName: string) => {
    switch (iconName) {
      case 'Satellite':
        return Satellite;
      case 'ShieldCheck':
        return ShieldCheck;
      case 'Code2':
        return Code2;
      default:
        return Trophy;
    }
  };

  return (
    <section id="achievements" className="py-20 relative overflow-hidden">
      {/* Background ambient lighting */}
      <div className="absolute top-1/2 left-10 w-96 h-96 bg-purple-600/10 rounded-full blur-[140px] pointer-events-none -z-10" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        
        {/* Section Header */}
        <div className="text-left mb-12">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full glass-panel border border-purple-500/30 text-purple-300 text-xs font-mono mb-3">
            <Trophy className="w-3 h-3 text-purple-400" />
            <span>06. PROJECT HIGHLIGHTS &amp; ACHIEVEMENTS</span>
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-white tracking-tight font-display">
            Key Projects &amp; <br />
            <span className="gradient-text-purple">Technical Milestones</span>.
          </h2>
          <p className="text-slate-300 text-sm sm:text-base max-w-2xl mt-3">
            Selected engineering milestones including machine learning platforms, open-source work, and internship contributions.
          </p>
        </div>

        {/* Achievements Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-stretch">
          {ACHIEVEMENTS.map((item, idx) => {
            const Icon = getIcon(item.icon);
            return (
              <div
                key={idx}
                className="glass-card rounded-3xl p-6 sm:p-7 border border-white/10 hover:border-purple-500/40 transition-all text-left flex flex-col justify-between group"
                onMouseEnter={() => sounds.playHover()}
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-3">
                    <div className="p-2.5 rounded-xl bg-purple-500/15 text-purple-300 border border-purple-500/30">
                      <Icon className="w-5 h-5" />
                    </div>
                    <span className="px-3 py-0.5 rounded-full text-xs font-mono bg-purple-950/80 text-purple-300 border border-purple-800/80">
                      {item.category}
                    </span>
                  </div>

                  <h3 className="text-xl font-bold text-white font-display group-hover:text-purple-300 transition-colors mb-2">
                    {item.title}
                  </h3>

                  <p className="text-xs sm:text-sm text-slate-300 leading-relaxed mb-4">
                    {item.description}
                  </p>
                </div>

                <div className="mt-3 pt-3 border-t border-slate-800/80 flex items-start gap-2 text-xs text-cyan-300 bg-slate-900/60 p-3 rounded-xl">
                  <Sparkles className="w-4 h-4 text-cyan-400 shrink-0 mt-0.5" />
                  <span><strong>Summary:</strong> {item.impact}</span>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
