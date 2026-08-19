import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Brain, Layout, Server, Database, Sparkles, CheckCircle2, ArrowRight } from 'lucide-react';
import { SKILL_CATEGORIES, PROJECTS } from '../data/portfolioData';
import { sounds } from '../utils/audio';

interface SkillsProps {
  onSelectProject?: (projectId: string) => void;
}

export const Skills: React.FC<SkillsProps> = ({ onSelectProject }) => {
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [selectedSkill, setSelectedSkill] = useState<string>('Python');

  const categories = [
    { key: 'all', name: 'All Skills', icon: Sparkles },
    { key: 'ai-ml', name: 'AI & Machine Learning', icon: Brain },
    { key: 'frontend', name: 'Frontend', icon: Layout },
    { key: 'backend', name: 'Backend & APIs', icon: Server },
    { key: 'tools', name: 'Databases & Tools', icon: Database },
  ];

  const displayedSkills = selectedCategory === 'all'
    ? SKILL_CATEGORIES.flatMap((c) => c.skills)
    : SKILL_CATEGORIES.find((c) => c.categoryKey === selectedCategory)?.skills || [];

  // Find projects that use the selected skill
  const relatedProjects = PROJECTS.filter((p) =>
    p.techStack.some((t) => t.toLowerCase().includes(selectedSkill.toLowerCase()) || selectedSkill.toLowerCase().includes(t.toLowerCase()))
  );

  return (
    <section id="skills" className="py-24 relative overflow-hidden">
      {/* Ambient background glows */}
      <div className="absolute top-1/3 right-0 w-96 h-96 bg-purple-600/10 rounded-full blur-[140px] pointer-events-none -z-10" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        
        {/* Section Header */}
        <div className="text-left mb-12">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full glass-panel border border-purple-500/30 text-purple-300 text-xs font-mono mb-3">
            <Sparkles className="w-3 h-3 text-purple-400" />
            <span>02. TECHNICAL SKILLS</span>
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-white tracking-tight font-display">
            Tools &amp; Technologies <br />
            <span className="gradient-text-purple">I Use to Build Software</span>.
          </h2>
          <p className="text-slate-300 text-sm sm:text-base max-w-2xl mt-3">
            Technologies I have worked with across frontend development, machine learning pipelines, and backend APIs.
          </p>
        </div>

        {/* Category Filters */}
        <div className="flex flex-wrap items-center gap-2 mb-10">
          {categories.map((cat) => {
            const Icon = cat.icon;
            const isSelected = selectedCategory === cat.key;
            return (
              <button
                key={cat.key}
                onClick={() => {
                  sounds.playClick();
                  setSelectedCategory(cat.key);
                }}
                className={`flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-semibold transition-all ${
                  isSelected
                    ? 'bg-purple-600 text-white shadow-[0_0_20px_rgba(168,85,247,0.35)]'
                    : 'glass-panel text-slate-300 hover:text-white hover:border-purple-500/30'
                }`}
              >
                <Icon className="w-3.5 h-3.5" />
                <span>{cat.name}</span>
              </button>
            );
          })}
        </div>

        {/* Main Grid: Skills Matrix + Skill Projects */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Skills Grid */}
          <div className="lg:col-span-8">
            <motion.div layout className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3.5">
              <AnimatePresence>
                {displayedSkills.map((skill) => {
                  const isSelected = selectedSkill === skill.name;
                  return (
                    <motion.div
                      layout
                      key={skill.name}
                      initial={{ opacity: 0, scale: 0.95 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0, scale: 0.95 }}
                      transition={{ duration: 0.2 }}
                      onClick={() => {
                        sounds.playClick();
                        setSelectedSkill(skill.name);
                      }}
                      className={`p-4 rounded-2xl cursor-pointer transition-all duration-300 text-left border relative overflow-hidden group ${
                        isSelected
                          ? 'glass-panel-glow border-cyan-400/60 bg-slate-900/90 shadow-[0_0_20px_rgba(6,182,212,0.2)]'
                          : 'glass-card border-white/5 hover:border-cyan-500/30'
                      }`}
                    >
                      <div className="flex items-center justify-between mb-2">
                        <span className="text-sm font-semibold text-white group-hover:text-cyan-300 transition-colors font-display">
                          {skill.name}
                        </span>
                        <span className="text-[11px] font-medium text-slate-400">
                          {skill.level}
                        </span>
                      </div>

                      {/* Bar */}
                      <div className="w-full bg-slate-800 rounded-full h-1.5 overflow-hidden mb-2">
                        <motion.div
                          initial={{ width: 0 }}
                          animate={{ width: `${skill.percentage}%` }}
                          transition={{ duration: 0.6, ease: 'easeOut' }}
                          className="h-full rounded-full bg-gradient-to-r from-cyan-500 to-blue-500"
                        />
                      </div>

                      <div className="flex items-center justify-between text-[11px] text-slate-400">
                        <span>Confidence</span>
                        <span className="font-mono text-cyan-400">{skill.percentage}%</span>
                      </div>
                    </motion.div>
                  );
                })}
              </AnimatePresence>
            </motion.div>
          </div>

          {/* Right Column: Projects using selected skill */}
          <div className="lg:col-span-4">
            <div className="glass-card rounded-3xl p-6 border border-cyan-500/30 text-left sticky top-28">
              <div className="flex items-center gap-2 text-cyan-400 text-xs font-mono mb-1.5">
                <Sparkles className="w-3.5 h-3.5" />
                <span>PROJECTS USING THIS SKILL</span>
              </div>

              <h3 className="text-xl font-bold text-white font-display mb-1">
                {selectedSkill}
              </h3>

              <p className="text-xs text-slate-300 leading-relaxed mb-4">
                Projects in this portfolio where {selectedSkill} is implemented:
              </p>

              {/* Related Projects List */}
              <div className="space-y-3">
                {relatedProjects.length > 0 ? (
                  relatedProjects.map((proj) => (
                    <div
                      key={proj.id}
                      onClick={() => {
                        sounds.playClick();
                        if (onSelectProject) onSelectProject(proj.id);
                      }}
                      className="p-3.5 rounded-xl bg-slate-950/70 border border-slate-800 hover:border-cyan-500/40 cursor-pointer transition-all group"
                    >
                      <div className="flex items-center justify-between mb-1">
                        <span className="text-xs font-semibold text-white group-hover:text-cyan-300 transition-colors">
                          {proj.title}
                        </span>
                        <span className="text-[10px] font-mono text-cyan-400 bg-cyan-950/60 px-1.5 py-0.5 rounded">
                          {proj.category}
                        </span>
                      </div>
                      <p className="text-[11px] text-slate-400 line-clamp-2 mb-2">{proj.shortDescription}</p>
                      
                      <div className="flex items-center justify-between text-[11px] text-slate-400">
                        <div className="flex items-center gap-1 text-emerald-400">
                          <CheckCircle2 className="w-3 h-3" />
                          <span>Codebase</span>
                        </div>
                        <span className="text-cyan-400 group-hover:underline flex items-center gap-0.5">
                          View details <ArrowRight className="w-3 h-3" />
                        </span>
                      </div>
                    </div>
                  ))
                ) : (
                  <div className="p-4 rounded-xl bg-slate-900/60 border border-slate-800 text-center text-xs text-slate-400">
                    <p>Core skill utilized across multiple scripts, algorithms, and full-stack modules.</p>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
