import React from 'react';
import { Award, CheckCircle2, ShieldCheck, BookOpen } from 'lucide-react';
import { CERTIFICATIONS } from '../data/portfolioData';
import { sounds } from '../utils/audio';

export const Certifications: React.FC = () => {
  return (
    <section id="certifications" className="py-20 relative overflow-hidden">
      {/* Background ambient lighting */}
      <div className="absolute top-1/2 right-10 w-80 h-80 bg-cyan-600/10 rounded-full blur-[130px] pointer-events-none -z-10" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        
        {/* Section Header */}
        <div className="text-left mb-12">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full glass-panel border border-cyan-500/30 text-cyan-300 text-xs font-mono mb-3">
            <Award className="w-3 h-3 text-cyan-400" />
            <span>05. CERTIFICATIONS</span>
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-white tracking-tight font-display">
            Course Certifications &amp; <br />
            <span className="gradient-text-cyan">Technical Credentials</span>.
          </h2>
          <p className="text-slate-300 text-sm sm:text-base max-w-2xl mt-3">
            Certificates in Machine Learning, Full-Stack Development, and Database Management.
          </p>
        </div>

        {/* Certifications Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-stretch">
          {CERTIFICATIONS.map((cert, idx) => (
            <div
              key={idx}
              className="glass-card rounded-3xl p-6 border border-white/10 hover:border-cyan-500/40 transition-all text-left flex flex-col justify-between group"
              onMouseEnter={() => sounds.playHover()}
            >
              <div>
                <div className="flex items-center justify-between gap-2 mb-3">
                  <span className="px-3 py-0.5 rounded-full text-xs font-mono bg-cyan-950/80 text-cyan-300 border border-cyan-800/80">
                    {cert.badge}
                  </span>
                  <div className="flex items-center gap-1.5 text-xs text-emerald-400">
                    <ShieldCheck className="w-3.5 h-3.5" />
                    <span>{cert.date}</span>
                  </div>
                </div>

                <h3 className="text-lg sm:text-xl font-bold text-white font-display group-hover:text-cyan-300 transition-colors mb-1">
                  {cert.title}
                </h3>

                <p className="text-xs text-slate-400 mb-4 flex items-center gap-1.5">
                  <BookOpen className="w-3.5 h-3.5 text-cyan-400" />
                  <span>{cert.issuer}</span>
                </p>

                <div className="flex flex-wrap gap-1.5 pt-2">
                  {cert.skills.map((skill) => (
                    <span
                      key={skill}
                      className="text-xs font-mono px-2.5 py-1 rounded-lg bg-slate-900 text-slate-300 border border-slate-800"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>

              <div className="mt-5 pt-3 border-t border-slate-800/60 flex items-center justify-between text-xs text-slate-400">
                <span className="flex items-center gap-1 text-emerald-400">
                  <CheckCircle2 className="w-3.5 h-3.5" />
                  <span>Verified Completion</span>
                </span>
                <span className="text-slate-400 text-[11px]">Shreya Anand Kad</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
