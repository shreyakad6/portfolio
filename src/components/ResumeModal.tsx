import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Printer, Copy, Check, FileText, Mail, MapPin } from 'lucide-react';
import { PERSONAL_INFO, EXPERIENCES, PROJECTS, SKILL_CATEGORIES, CERTIFICATIONS } from '../data/portfolioData';
import { GithubIcon, LinkedinIcon } from './Icons';
import { sounds } from '../utils/audio';

interface ResumeModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const ResumeModal: React.FC<ResumeModalProps> = ({ isOpen, onClose }) => {
  const [copied, setCopied] = useState(false);

  if (!isOpen) return null;

  const handleCopyText = () => {
    const resumeText = `
SHREYA ANAND KAD
Software & AI/ML Developer + Full-Stack Engineer
Location: ${PERSONAL_INFO.location}
Email: ${PERSONAL_INFO.email}
GitHub: ${PERSONAL_INFO.github}
LinkedIn: ${PERSONAL_INFO.linkedin}

PROFESSIONAL SUMMARY
${PERSONAL_INFO.summary}

WORK EXPERIENCE
${EXPERIENCES.map((e) => `${e.role} | ${e.company} (${e.period})\n- ${e.description.join('\n- ')}\nTech: ${e.techUsed.join(', ')}`).join('\n\n')}

FEATURED PROJECTS
${PROJECTS.map((p) => `${p.title} (${p.category})\n- ${p.shortDescription}\n- Tech: ${p.techStack.join(', ')}\n- GitHub: ${p.githubUrl}`).join('\n\n')}

TECHNICAL SKILLS
${SKILL_CATEGORIES.map((c) => `${c.title}: ${c.skills.map((s) => s.name).join(', ')}`).join('\n')}

CERTIFICATIONS
${CERTIFICATIONS.map((cert) => `${cert.title} - ${cert.issuer} (${cert.date})`).join('\n')}
    `.trim();

    navigator.clipboard.writeText(resumeText);
    sounds.playSuccess();
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handlePrint = () => {
    sounds.playClick();
    window.print();
  };

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 overflow-y-auto">
        {/* Backdrop */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 bg-black/85 backdrop-blur-md"
        />

        {/* Modal Container */}
        <motion.div
          initial={{ opacity: 0, scale: 0.94, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.94, y: 20 }}
          transition={{ type: 'spring', damping: 26, stiffness: 320 }}
          className="relative w-full max-w-4xl bg-slate-900 border border-cyan-500/40 rounded-3xl shadow-[0_0_60px_rgba(6,182,212,0.25)] overflow-hidden z-10 my-auto text-left max-h-[90vh] flex flex-col"
        >
          {/* Header Controls */}
          <div className="flex items-center justify-between px-6 py-4 border-b border-slate-800 bg-slate-950/90 shrink-0">
            <div className="flex items-center gap-3">
              <FileText className="w-5 h-5 text-cyan-400" />
              <div>
                <h3 className="text-sm font-bold text-white font-display">Shreya Anand Kad — Resume Blueprint</h3>
                <span className="text-[11px] font-mono text-cyan-300">Verified Credentials &amp; Repos</span>
              </div>
            </div>

            <div className="flex items-center gap-2">
              <button
                onClick={handleCopyText}
                className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl glass-panel text-xs text-slate-300 hover:text-white transition-all"
                title="Copy Clean Resume Text"
              >
                {copied ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
                <span className="hidden sm:inline">{copied ? 'Copied' : 'Copy Text'}</span>
              </button>

              <button
                onClick={handlePrint}
                className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-cyan-500/20 text-cyan-300 border border-cyan-500/30 hover:bg-cyan-500/30 text-xs transition-all"
                title="Print or Save as PDF"
              >
                <Printer className="w-3.5 h-3.5" />
                <span className="hidden sm:inline">Print / PDF</span>
              </button>

              <button
                onClick={() => {
                  sounds.playClick();
                  onClose();
                }}
                className="p-1.5 rounded-xl glass-panel text-slate-400 hover:text-white"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
          </div>

          {/* Printable Resume Content Document */}
          <div className="p-6 sm:p-10 overflow-y-auto space-y-8 bg-slate-950 text-slate-200 print:bg-white print:text-black">
            
            {/* Top Resume Header */}
            <div className="border-b border-slate-800 pb-6">
              <h1 className="text-2xl sm:text-3xl font-extrabold text-white font-display print:text-black">
                {PERSONAL_INFO.name}
              </h1>
              <p className="text-sm font-mono text-cyan-400 font-semibold mt-1 print:text-cyan-800">
                {PERSONAL_INFO.role}
              </p>
              
              <div className="flex flex-wrap gap-4 mt-3 text-xs text-slate-400 font-mono print:text-slate-700">
                <span className="flex items-center gap-1"><MapPin className="w-3.5 h-3.5 text-cyan-400" /> {PERSONAL_INFO.location}</span>
                <span className="flex items-center gap-1"><Mail className="w-3.5 h-3.5 text-cyan-400" /> {PERSONAL_INFO.email}</span>
                <span className="flex items-center gap-1"><GithubIcon className="w-3.5 h-3.5 text-cyan-400" /> github.com/shreyakad6</span>
                <span className="flex items-center gap-1"><LinkedinIcon className="w-3.5 h-3.5 text-cyan-400" /> linkedin.com/in/shreya-kad-4a079328b</span>
              </div>
            </div>

            {/* Summary */}
            <div>
              <h2 className="text-xs font-mono uppercase tracking-wider text-cyan-400 font-bold mb-2">
                Executive Profile
              </h2>
              <p className="text-xs sm:text-sm text-slate-300 leading-relaxed print:text-slate-800">
                {PERSONAL_INFO.summary}
              </p>
            </div>

            {/* Experience */}
            <div>
              <h2 className="text-xs font-mono uppercase tracking-wider text-cyan-400 font-bold mb-3">
                Experience &amp; Internships
              </h2>
              <div className="space-y-4">
                {EXPERIENCES.map((exp, idx) => (
                  <div key={idx} className="p-4 rounded-2xl bg-slate-900/60 border border-slate-800 print:bg-slate-50">
                    <div className="flex justify-between items-start mb-1">
                      <div>
                        <h3 className="text-sm font-bold text-white print:text-black">{exp.role}</h3>
                        <span className="text-xs text-cyan-300 font-semibold">{exp.company}</span>
                      </div>
                      <span className="text-xs font-mono text-slate-400">{exp.period}</span>
                    </div>
                    <ul className="list-disc list-inside space-y-1 mt-2 text-xs text-slate-300 print:text-slate-800">
                      {exp.description.map((bullet, bIdx) => (
                        <li key={bIdx}>{bullet}</li>
                      ))}
                    </ul>
                    <div className="mt-2 text-[11px] font-mono text-slate-400">
                      Technologies: {exp.techUsed.join(' • ')}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Featured Projects */}
            <div>
              <h2 className="text-xs font-mono uppercase tracking-wider text-cyan-400 font-bold mb-3">
                Key Technical Projects
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {PROJECTS.map((p) => (
                  <div key={p.id} className="p-3.5 rounded-xl bg-slate-900/60 border border-slate-800 print:bg-slate-50">
                    <div className="flex justify-between text-xs font-bold text-white print:text-black mb-1">
                      <span>{p.title}</span>
                      <span className="font-mono text-cyan-400">{p.category}</span>
                    </div>
                    <p className="text-[11px] text-slate-300 leading-normal mb-2 print:text-slate-800">{p.shortDescription}</p>
                    <div className="text-[10px] font-mono text-slate-400">
                      Stack: {p.techStack.slice(0, 4).join(', ')}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Skills & Certifications */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div>
                <h2 className="text-xs font-mono uppercase tracking-wider text-cyan-400 font-bold mb-2">
                  Technical Competencies
                </h2>
                <div className="space-y-1.5 text-xs text-slate-300 print:text-slate-800">
                  {SKILL_CATEGORIES.map((c) => (
                    <div key={c.categoryKey}>
                      <strong className="text-white print:text-black">{c.title}:</strong>{' '}
                      {c.skills.map((s) => s.name).join(', ')}
                    </div>
                  ))}
                </div>
              </div>

              <div>
                <h2 className="text-xs font-mono uppercase tracking-wider text-cyan-400 font-bold mb-2">
                  Certifications &amp; Accreditations
                </h2>
                <div className="space-y-1.5 text-xs text-slate-300 print:text-slate-800">
                  {CERTIFICATIONS.map((cert, idx) => (
                    <div key={idx}>
                      <span className="text-white font-medium print:text-black">• {cert.title}</span> ({cert.issuer})
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};
