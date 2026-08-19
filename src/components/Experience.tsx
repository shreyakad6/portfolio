import React from 'react';
import { Calendar, MapPin, CheckCircle2, Building2 } from 'lucide-react';
import { EXPERIENCES } from '../data/portfolioData';
import { sounds } from '../utils/audio';

export const Experience: React.FC = () => {
  return (
    <section id="experience" className="py-24 relative overflow-hidden">
      {/* Background ambient lighting */}
      <div className="absolute top-1/2 left-10 w-96 h-96 bg-cyan-500/10 rounded-full blur-[140px] pointer-events-none -z-10" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        
        {/* Section Header */}
        <div className="text-left mb-14">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full glass-panel border border-cyan-500/30 text-cyan-300 text-xs font-mono mb-3">
            <Building2 className="w-3 h-3 text-cyan-400" />
            <span>03. INTERNSHIP EXPERIENCE</span>
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-white tracking-tight font-display">
            Work Experience &amp; <br />
            <span className="gradient-text-cyan">Frontend Development Internships</span>.
          </h2>
          <p className="text-slate-300 text-sm sm:text-base max-w-2xl mt-3">
            Hands-on experience building web user interfaces, collaborating with developers, and shipping functional features.
          </p>
        </div>

        {/* Experience Timeline */}
        <div className="relative border-l-2 border-slate-800 ml-4 sm:ml-8 pl-6 sm:pl-10 space-y-10 text-left">
          {EXPERIENCES.map((exp, idx) => (
            <div
              key={idx}
              className="relative group"
              onMouseEnter={() => sounds.playHover()}
            >
              {/* Timeline Node */}
              <div className="absolute -left-[35px] sm:-left-[51px] top-1.5 flex items-center justify-center w-7 h-7 sm:w-8 sm:h-8 rounded-full bg-slate-900 border-2 border-cyan-500 text-cyan-300 shadow-[0_0_15px_rgba(6,182,212,0.5)]">
                <span className="w-2.5 h-2.5 rounded-full bg-cyan-400" />
              </div>

              {/* Experience Card */}
              <div className="glass-card rounded-3xl p-6 sm:p-8 border border-white/10 group-hover:border-cyan-500/40 transition-all duration-300">
                
                {/* Header Information */}
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-4 pb-4 border-b border-slate-800/80">
                  <div>
                    <div className="flex items-center gap-2 mb-1">
                      <h3 className="text-xl sm:text-2xl font-bold text-white font-display group-hover:text-cyan-300 transition-colors">
                        {exp.role}
                      </h3>
                      <span className="px-2.5 py-0.5 rounded-full text-xs font-mono bg-cyan-950/80 text-cyan-300 border border-cyan-800/80">
                        {exp.type}
                      </span>
                    </div>
                    <div className="flex items-center gap-2 text-sm font-semibold text-slate-300">
                      <Building2 className="w-4 h-4 text-cyan-400" />
                      <span>{exp.company}</span>
                    </div>
                  </div>

                  <div className="flex flex-col sm:items-end gap-1 text-xs text-slate-400">
                    <div className="flex items-center gap-1.5 text-cyan-300 font-medium">
                      <Calendar className="w-3.5 h-3.5" />
                      <span>{exp.period}</span>
                    </div>
                    <div className="flex items-center gap-1.5">
                      <MapPin className="w-3.5 h-3.5 text-slate-400" />
                      <span>{exp.location}</span>
                    </div>
                  </div>
                </div>

                {/* Key Points */}
                <div className="space-y-2.5 mb-6">
                  {exp.description.map((item, i) => (
                    <div key={i} className="flex items-start gap-3 text-xs sm:text-sm text-slate-300 leading-relaxed">
                      <CheckCircle2 className="w-4 h-4 text-cyan-400 shrink-0 mt-0.5" />
                      <span>{item}</span>
                    </div>
                  ))}
                </div>

                {/* Technologies */}
                <div className="pt-4 border-t border-slate-800/60 flex flex-wrap items-center gap-2">
                  <span className="text-xs text-slate-400 mr-1">Tech Stack:</span>
                  {exp.techUsed.map((tech) => (
                    <span
                      key={tech}
                      className="text-xs font-mono px-2.5 py-0.5 rounded-lg bg-slate-900 text-slate-300 border border-slate-800"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
