import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FolderGit2, ExternalLink, CheckCircle2, Eye } from 'lucide-react';
import { PROJECTS, type Project } from '../data/portfolioData';
import { GithubIcon } from './Icons';
import { sounds } from '../utils/audio';

interface ProjectsProps {
  onOpenProjectModal: (project: Project) => void;
}

export const Projects: React.FC<ProjectsProps> = ({ onOpenProjectModal }) => {
  const [filter, setFilter] = useState<string>('all');

  const filterTabs = [
    { key: 'all', label: 'All Projects (7)' },
    { key: 'AI / ML', label: 'AI & Machine Learning' },
    { key: 'Frontend', label: 'Frontend Development' },
    { key: '3D & Systems', label: '3D & Systems' },
    { key: 'Full-Stack', label: 'Full-Stack' },
  ];

  const filteredProjects = filter === 'all'
    ? PROJECTS
    : PROJECTS.filter((p) => p.category === filter);

  return (
    <section id="projects" className="py-24 relative overflow-hidden">
      {/* Background ambient lighting */}
      <div className="absolute top-1/4 left-1/4 w-[500px] h-[500px] bg-cyan-600/10 rounded-full blur-[160px] pointer-events-none -z-10" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        
        {/* Section Header */}
        <div className="text-left mb-12">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full glass-panel border border-cyan-500/30 text-cyan-300 text-xs font-mono mb-3">
            <FolderGit2 className="w-3 h-3 text-cyan-400" />
            <span>04. FEATURED PROJECTS</span>
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-white tracking-tight font-display">
            Selected Work &amp; <br />
            <span className="gradient-text-cyan">Open-Source Repositories</span>.
          </h2>
          <p className="text-slate-300 text-sm sm:text-base max-w-2xl mt-3">
            Projects built across machine learning, full-stack web development, and 3D simulation. Sourced directly from my GitHub repositories.
          </p>
        </div>

        {/* Category Filters */}
        <div className="flex flex-wrap items-center gap-2 mb-12">
          {filterTabs.map((tab) => {
            const isSelected = filter === tab.key;
            return (
              <button
                key={tab.key}
                onClick={() => {
                  sounds.playClick();
                  setFilter(tab.key);
                }}
                className={`px-4 py-2 rounded-xl text-xs font-medium transition-all ${
                  isSelected
                    ? 'bg-cyan-500 text-slate-950 font-bold shadow-[0_0_20px_rgba(6,182,212,0.35)]'
                    : 'glass-panel text-slate-300 hover:text-white hover:border-cyan-500/30'
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>

        {/* Project Cards Grid */}
        <motion.div layout className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 items-stretch">
          <AnimatePresence>
            {filteredProjects.map((proj) => {
              return (
                <motion.div
                  layout
                  key={proj.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{ duration: 0.3 }}
                  className="flex flex-col justify-between rounded-3xl glass-card border border-white/10 hover:border-cyan-500/40 p-6 text-left transition-all duration-300 transform hover:-translate-y-1"
                  onMouseEnter={() => sounds.playHover()}
                >
                  {/* Top Badge & Category */}
                  <div>
                    <div className="flex items-center justify-between gap-2 mb-3">
                      <span className="px-2.5 py-0.5 rounded-full text-xs font-mono bg-cyan-950/80 text-cyan-300 border border-cyan-800/80">
                        {proj.category}
                      </span>
                      {proj.featured && (
                        <span className="text-[11px] font-medium text-amber-300 bg-amber-950/60 px-2 py-0.5 rounded border border-amber-800/60">
                          Featured
                        </span>
                      )}
                    </div>

                    {/* Title */}
                    <h3 className="text-xl font-bold text-white font-display group-hover:text-cyan-300 transition-colors mb-2">
                      {proj.title}
                    </h3>

                    {/* Short Description */}
                    <p className="text-xs sm:text-sm text-slate-300 leading-relaxed mb-5">
                      {proj.shortDescription}
                    </p>

                    {/* Feature Highlight Bullets */}
                    <div className="space-y-2 mb-6 text-xs text-slate-400">
                      {proj.features.slice(0, 2).map((feat, i) => (
                        <div key={i} className="flex items-start gap-2">
                          <CheckCircle2 className="w-3.5 h-3.5 text-cyan-400 shrink-0 mt-0.5" />
                          <span className="line-clamp-1">{feat}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Bottom Tech & Real Action Triggers */}
                  <div className="pt-4 border-t border-slate-800/80">
                    {/* Tech Chips */}
                    <div className="flex flex-wrap gap-1.5 mb-5">
                      {proj.techStack.slice(0, 4).map((tech) => (
                        <span
                          key={tech}
                          className="text-[11px] font-mono px-2 py-0.5 rounded bg-slate-900 text-slate-300 border border-slate-800"
                        >
                          {tech}
                        </span>
                      ))}
                      {proj.techStack.length > 4 && (
                        <span className="text-[11px] font-mono px-1.5 py-0.5 rounded bg-slate-900 text-slate-500 border border-slate-800">
                          +{proj.techStack.length - 4}
                        </span>
                      )}
                    </div>

                    {/* Actions: View Details / Live Demo / GitHub */}
                    <div className="flex items-center justify-between gap-2">
                      <button
                        onClick={() => {
                          sounds.playModalOpen();
                          onOpenProjectModal(proj);
                        }}
                        className="flex-1 flex items-center justify-center gap-1.5 py-2 px-3 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 hover:text-white border border-slate-700 text-xs font-semibold transition-all"
                      >
                        <Eye className="w-3.5 h-3.5 text-cyan-400" />
                        <span>Project Details</span>
                      </button>

                      {proj.liveUrl && (
                        <a
                          href={proj.liveUrl}
                          target="_blank"
                          rel="noreferrer"
                          onClick={() => sounds.playClick()}
                          className="flex items-center gap-1.5 py-2 px-3 rounded-xl bg-cyan-500/20 hover:bg-cyan-500/30 text-cyan-300 border border-cyan-500/40 text-xs font-semibold transition-all"
                        >
                          <span>Live Demo</span>
                          <ExternalLink className="w-3.5 h-3.5" />
                        </a>
                      )}

                      <a
                        href={proj.githubUrl}
                        target="_blank"
                        rel="noreferrer"
                        onClick={() => sounds.playClick()}
                        className="p-2 rounded-xl glass-panel text-slate-300 hover:text-white hover:border-cyan-500/40 transition-all shrink-0"
                        title="View GitHub Repository"
                      >
                        <GithubIcon className="w-4 h-4" />
                      </a>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
};
