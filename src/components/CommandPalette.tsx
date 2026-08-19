import React, { useState, useEffect, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, FolderGit2, Briefcase, Sparkles, Award, Mail, ExternalLink, Volume2, VolumeX, Terminal, ArrowRight, X, Check } from 'lucide-react';
import { PROJECTS, PERSONAL_INFO } from '../data/portfolioData';
import { sounds } from '../utils/audio';

interface CommandPaletteProps {
  isOpen: boolean;
  onClose: () => void;
  onSelectProject?: (projectId: string) => void;
  isMuted: boolean;
  onToggleMute: () => void;
}

export const CommandPalette: React.FC<CommandPaletteProps> = ({
  isOpen,
  onClose,
  onSelectProject,
  isMuted,
  onToggleMute,
}) => {
  const [query, setQuery] = useState('');
  const [copied, setCopied] = useState(false);
  const [selectedIndex, setSelectedIndex] = useState(0);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        sounds.playClick();
        if (isOpen) onClose();
      }
      if (e.key === 'Escape' && isOpen) {
        onClose();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  useEffect(() => {
    if (isOpen) {
      setQuery('');
      setSelectedIndex(0);
      sounds.playModalOpen();
    }
  }, [isOpen]);

  const items = useMemo(() => {
    const navItems = [
      { id: 'sec-hero', title: 'Home / Hero', section: 'Navigation', icon: Sparkles, action: () => scrollToSection('hero') },
      { id: 'sec-about', title: 'About Shreya Kad', section: 'Navigation', icon: Briefcase, action: () => scrollToSection('about') },
      { id: 'sec-skills', title: 'Technical Skills Matrix', section: 'Navigation', icon: Sparkles, action: () => scrollToSection('skills') },
      { id: 'sec-experience', title: 'Experience & Internships (Saiket Systems)', section: 'Navigation', icon: Briefcase, action: () => scrollToSection('experience') },
      { id: 'sec-projects', title: 'Featured Projects Showcase', section: 'Navigation', icon: FolderGit2, action: () => scrollToSection('projects') },
      { id: 'sec-certs', title: 'Certifications & Credentials', section: 'Navigation', icon: Award, action: () => scrollToSection('certifications') },
      { id: 'sec-achievements', title: 'Achievements & Publications', section: 'Navigation', icon: Award, action: () => scrollToSection('achievements') },
      { id: 'sec-terminal', title: 'Interactive Portfolio CLI Terminal', section: 'Navigation', icon: Terminal, action: () => scrollToSection('terminal') },
      { id: 'sec-contact', title: 'Contact & Hire Shreya Kad', section: 'Navigation', icon: Mail, action: () => scrollToSection('contact') },
    ];

    const projectItems = PROJECTS.map((p) => ({
      id: `proj-${p.id}`,
      title: `${p.title} (${p.category})`,
      subtitle: p.shortDescription,
      section: 'Projects',
      icon: FolderGit2,
      action: () => {
        if (onSelectProject) onSelectProject(p.id);
        else scrollToSection('projects');
      },
    }));

    const actionItems = [
      {
        id: 'act-copy-email',
        title: 'Copy Email to Clipboard (shreyakad6@gmail.com)',
        section: 'Actions',
        icon: Mail,
        action: () => {
          navigator.clipboard.writeText(PERSONAL_INFO.email);
          sounds.playSuccess();
          setCopied(true);
          setTimeout(() => setCopied(false), 2000);
        },
      },
      {
        id: 'act-linkedin',
        title: 'Open LinkedIn Profile (shreya-kad-4a079328b)',
        section: 'Actions',
        icon: ExternalLink,
        action: () => window.open(PERSONAL_INFO.linkedin, '_blank'),
      },
      {
        id: 'act-github',
        title: 'Open GitHub Profile (shreyakad6)',
        section: 'Actions',
        icon: ExternalLink,
        action: () => window.open(PERSONAL_INFO.github, '_blank'),
      },
      {
        id: 'act-audio-toggle',
        title: isMuted ? 'Enable Futuristic Sound Effects (SFX: ON)' : 'Mute Sound Effects (SFX: OFF)',
        section: 'Actions',
        icon: isMuted ? VolumeX : Volume2,
        action: onToggleMute,
      },
    ];

    const all = [...navItems, ...projectItems, ...actionItems];

    if (!query.trim()) return all;

    const q = query.toLowerCase();
    return all.filter((item) => item.title.toLowerCase().includes(q) || item.section.toLowerCase().includes(q));
  }, [query, isMuted, onToggleMute, onSelectProject]);

  const scrollToSection = (id: string) => {
    sounds.playClick();
    onClose();
    setTimeout(() => {
      const el = document.getElementById(id);
      if (el) {
        el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    }, 100);
  };

  const handleKeyDownInList = (e: React.KeyboardEvent) => {
    if (e.key === 'ArrowDown') {
      e.preventDefault();
      sounds.playHover();
      setSelectedIndex((prev) => (prev + 1) % items.length);
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      sounds.playHover();
      setSelectedIndex((prev) => (prev - 1 + items.length) % items.length);
    } else if (e.key === 'Enter') {
      e.preventDefault();
      if (items[selectedIndex]) {
        items[selectedIndex].action();
        if (items[selectedIndex].id !== 'act-copy-email') {
          onClose();
        }
      }
    }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-start justify-center pt-20 px-4">
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/75 backdrop-blur-md"
          />

          {/* Dialog */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: -20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: -20 }}
            transition={{ type: 'spring', damping: 28, stiffness: 350 }}
            className="relative w-full max-w-2xl bg-slate-900/95 border border-cyan-500/30 rounded-2xl shadow-[0_0_50px_rgba(6,182,212,0.2)] overflow-hidden z-10"
          >
            {/* Header Search Input */}
            <div className="flex items-center px-4 py-3.5 border-b border-slate-800 bg-slate-950/60">
              <Search className="w-5 h-5 text-cyan-400 mr-3 shrink-0" />
              <input
                autoFocus
                type="text"
                placeholder="Type a command, project name, skill, or jump to section..."
                value={query}
                onChange={(e) => {
                  setQuery(e.target.value);
                  setSelectedIndex(0);
                }}
                onKeyDown={handleKeyDownInList}
                className="w-full bg-transparent text-slate-100 placeholder-slate-400 focus:outline-none text-base"
              />
              {query && (
                <button
                  onClick={() => setQuery('')}
                  className="text-slate-400 hover:text-slate-200 p-1 mr-1"
                >
                  <X className="w-4 h-4" />
                </button>
              )}
              <div className="hidden sm:flex items-center gap-1 text-xs text-slate-400 bg-slate-800/80 px-2 py-1 rounded border border-slate-700">
                <kbd>ESC</kbd>
              </div>
            </div>

            {/* Notification if copied */}
            {copied && (
              <div className="bg-emerald-950/80 border-b border-emerald-500/40 px-4 py-2 flex items-center text-xs text-emerald-300">
                <Check className="w-4 h-4 mr-2 text-emerald-400" />
                Email address copied to clipboard!
              </div>
            )}

            {/* List results */}
            <div className="max-h-[60vh] overflow-y-auto p-2 divide-y divide-slate-800/40">
              {items.length === 0 ? (
                <div className="text-center py-12 text-slate-400">
                  <Search className="w-8 h-8 mx-auto text-slate-500 mb-2 opacity-50" />
                  <p>No results found for &ldquo;{query}&rdquo;</p>
                  <p className="text-xs text-slate-500 mt-1">Try searching for &quot;AquaWatch&quot;, &quot;Skills&quot;, &quot;Experience&quot;, or &quot;LinkedIn&quot;</p>
                </div>
              ) : (
                items.map((item, idx) => {
                  const Icon = item.icon;
                  const isSelected = idx === selectedIndex;
                  return (
                    <div
                      key={item.id}
                      onMouseEnter={() => {
                        sounds.playHover();
                        setSelectedIndex(idx);
                      }}
                      onClick={() => {
                        item.action();
                        if (item.id !== 'act-copy-email') onClose();
                      }}
                      className={`flex items-center justify-between px-3.5 py-2.5 rounded-xl cursor-pointer transition-all ${
                        isSelected
                          ? 'bg-cyan-500/15 text-cyan-200 border border-cyan-500/30'
                          : 'text-slate-300 hover:bg-slate-800/50'
                      }`}
                    >
                      <div className="flex items-center gap-3 overflow-hidden">
                        <div
                          className={`p-2 rounded-lg ${
                            isSelected ? 'bg-cyan-500/20 text-cyan-300' : 'bg-slate-800 text-slate-400'
                          }`}
                        >
                          <Icon className="w-4 h-4" />
                        </div>
                        <div className="truncate">
                          <div className="text-sm font-medium text-slate-100 truncate">{item.title}</div>
                          {item.section && (
                            <div className="text-xs text-slate-400 capitalize">{item.section}</div>
                          )}
                        </div>
                      </div>

                      <div className="flex items-center gap-2 shrink-0 ml-2">
                        {isSelected && (
                          <span className="text-xs text-cyan-400 flex items-center gap-1 font-mono">
                            Press Enter <ArrowRight className="w-3 h-3" />
                          </span>
                        )}
                      </div>
                    </div>
                  );
                })
              )}
            </div>

            {/* Footer tips */}
            <div className="px-4 py-2.5 bg-slate-950/80 border-t border-slate-800 flex items-center justify-between text-xs text-slate-400">
              <div className="flex items-center gap-3">
                <span>Navigate <kbd className="bg-slate-800 px-1.5 py-0.5 rounded text-slate-300">↑</kbd> <kbd className="bg-slate-800 px-1.5 py-0.5 rounded text-slate-300">↓</kbd></span>
                <span>Select <kbd className="bg-slate-800 px-1.5 py-0.5 rounded text-slate-300">↵</kbd></span>
              </div>
              <div className="text-cyan-400/80 font-mono">Shreya Anand Kad Portfolio CLI</div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};
