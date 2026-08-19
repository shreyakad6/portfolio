import React, { useState, useRef, useEffect } from 'react';
import { Terminal as TerminalIcon, CornerDownLeft, RotateCcw } from 'lucide-react';
import { PERSONAL_INFO, PROJECTS, SKILL_CATEGORIES, EXPERIENCES } from '../data/portfolioData';
import { sounds } from '../utils/audio';

interface TerminalLine {
  id: string;
  type: 'input' | 'output' | 'system' | 'error' | 'success';
  content: string | React.ReactNode;
}

export const InteractiveTerminal: React.FC = () => {
  const [inputVal, setInputVal] = useState('');
  const [history, setHistory] = useState<TerminalLine[]>([
    {
      id: 'init-1',
      type: 'system',
      content: '⚡ Shreya Anand Kad Interactive Portfolio CLI [Version 2.4.0]',
    },
    {
      id: 'init-2',
      type: 'system',
      content: 'Type "help" to list available commands, or try "projects", "skills", "experience", "hire".',
    },
  ]);
  const [commandHistory, setCommandHistory] = useState<string[]>([]);
  const [historyIndex, setHistoryIndex] = useState<number>(-1);
  const bottomRef = useRef<HTMLDivElement | null>(null);
  const inputRef = useRef<HTMLInputElement | null>(null);

  const scrollToBottom = () => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [history]);

  const handleCommand = (cmdStr: string) => {
    const raw = cmdStr.trim();
    if (!raw) return;

    sounds.playClick();
    const cmd = raw.toLowerCase();
    setCommandHistory((prev) => [...prev, raw]);
    setHistoryIndex(-1);

    // Add user command line
    const userLine: TerminalLine = {
      id: `in-${Date.now()}`,
      type: 'input',
      content: raw,
    };

    let outputLine: TerminalLine;

    switch (cmd) {
      case 'help':
        outputLine = {
          id: `out-${Date.now()}`,
          type: 'output',
          content: (
            <div className="space-y-1 text-slate-300">
              <div className="text-cyan-400 font-bold mb-1">AVAILABLE COMMANDS:</div>
              <div><span className="text-yellow-300 font-mono">about</span>       - Print bio, engineering focus, and background</div>
              <div><span className="text-yellow-300 font-mono">skills</span>      - List core ML, Frontend, Backend &amp; DB competencies</div>
              <div><span className="text-yellow-300 font-mono">projects</span>    - Display all 7 verified GitHub codebases &amp; repos</div>
              <div><span className="text-yellow-300 font-mono">experience</span>  - View Saiket Systems Front-End Internship overview</div>
              <div><span className="text-yellow-300 font-mono">contact</span>     - Display verified LinkedIn, GitHub and Email</div>
              <div><span className="text-yellow-300 font-mono">hire</span>        - Check current job availability &amp; quick connect</div>
              <div><span className="text-yellow-300 font-mono">clear</span>       - Clear the terminal console screen</div>
            </div>
          ),
        };
        break;

      case 'about':
        outputLine = {
          id: `out-${Date.now()}`,
          type: 'output',
          content: (
            <div className="space-y-2 text-slate-300">
              <div className="text-white font-bold">{PERSONAL_INFO.name}</div>
              <div className="text-cyan-300">{PERSONAL_INFO.role}</div>
              <p className="text-slate-300 text-xs leading-relaxed">{PERSONAL_INFO.summary}</p>
            </div>
          ),
        };
        break;

      case 'skills':
        outputLine = {
          id: `out-${Date.now()}`,
          type: 'output',
          content: (
            <div className="space-y-2 text-slate-300">
              <div className="text-purple-400 font-bold">CORE SKILL MATRIX:</div>
              {SKILL_CATEGORIES.map((cat) => (
                <div key={cat.categoryKey} className="text-xs">
                  <span className="text-cyan-400 font-semibold">{cat.title}:</span>{' '}
                  <span className="text-slate-300">
                    {cat.skills.map((s) => s.name).join(', ')}
                  </span>
                </div>
              ))}
            </div>
          ),
        };
        break;

      case 'projects':
        outputLine = {
          id: `out-${Date.now()}`,
          type: 'output',
          content: (
            <div className="space-y-3 text-slate-300">
              <div className="text-cyan-400 font-bold">VERIFIED REPOSITORIES &amp; PROJECTS (7):</div>
              {PROJECTS.map((p, i) => (
                <div key={p.id} className="text-xs border-l-2 border-cyan-500/40 pl-2">
                  <div className="font-semibold text-white">
                    {i + 1}. {p.title} <span className="text-cyan-300">[{p.category}]</span>
                  </div>
                  <div className="text-slate-400">{p.shortDescription}</div>
                  <div className="text-slate-500 text-[11px]">Tech: {p.techStack.join(' • ')}</div>
                  <div className="text-cyan-400 text-[11px] underline">
                    <a href={p.githubUrl} target="_blank" rel="noreferrer">{p.githubUrl}</a>
                  </div>
                </div>
              ))}
            </div>
          ),
        };
        break;

      case 'experience':
        outputLine = {
          id: `out-${Date.now()}`,
          type: 'output',
          content: (
            <div className="space-y-3 text-slate-300">
              <div className="text-emerald-400 font-bold">PROFESSIONAL EXPERIENCE:</div>
              {EXPERIENCES.map((e, idx) => (
                <div key={idx} className="text-xs border-l-2 border-emerald-500/40 pl-2">
                  <div className="font-semibold text-white">{e.role} @ {e.company} ({e.period})</div>
                  <div className="text-slate-400">{e.location} • {e.type}</div>
                  <div className="text-slate-300 mt-1">{e.description[0]}</div>
                </div>
              ))}
            </div>
          ),
        };
        break;

      case 'contact':
        outputLine = {
          id: `out-${Date.now()}`,
          type: 'output',
          content: (
            <div className="space-y-1.5 text-xs text-slate-300">
              <div className="text-cyan-400 font-bold">VERIFIED CONTACT CHANNELS:</div>
              <div>• Email: <span className="text-emerald-400 font-mono">{PERSONAL_INFO.email}</span></div>
              <div>• LinkedIn: <a href={PERSONAL_INFO.linkedin} target="_blank" rel="noreferrer" className="text-cyan-300 underline font-mono">{PERSONAL_INFO.linkedin}</a></div>
              <div>• GitHub: <a href={PERSONAL_INFO.github} target="_blank" rel="noreferrer" className="text-cyan-300 underline font-mono">{PERSONAL_INFO.github}</a></div>
              <div>• Location: <span className="text-slate-300 font-mono">{PERSONAL_INFO.location}</span></div>
            </div>
          ),
        };
        break;

      case 'hire':
        outputLine = {
          id: `out-${Date.now()}`,
          type: 'success',
          content: (
            <div className="p-3 rounded-xl bg-emerald-950/60 border border-emerald-500/40 text-emerald-200 text-xs space-y-1.5">
              <div className="font-bold flex items-center gap-1.5 text-emerald-300">
                <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                STATUS: AVAILABLE FOR HIRE
              </div>
              <p>Looking for Software &amp; AI/ML Developer roles where I can contribute to production machine learning pipelines and high-craft web applications.</p>
              <div className="pt-1">
                Reach out directly: <strong className="text-white underline">{PERSONAL_INFO.email}</strong>
              </div>
            </div>
          ),
        };
        sounds.playSuccess();
        break;

      case 'clear':
        setHistory([]);
        setInputVal('');
        return;

      case 'sudo':
      case 'sudo rm -rf':
        outputLine = {
          id: `out-${Date.now()}`,
          type: 'error',
          content: 'Nice try! Superuser permission is reserved for Shreya Anand Kad. 😉',
        };
        break;

      default:
        outputLine = {
          id: `out-${Date.now()}`,
          type: 'error',
          content: `Command not recognized: "${raw}". Type "help" to see available commands.`,
        };
        break;
    }

    setHistory((prev) => [...prev, userLine, outputLine]);
    setInputVal('');
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter') {
      e.preventDefault();
      handleCommand(inputVal);
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      if (commandHistory.length === 0) return;
      const nextIdx = historyIndex + 1 < commandHistory.length ? historyIndex + 1 : historyIndex;
      setHistoryIndex(nextIdx);
      setInputVal(commandHistory[commandHistory.length - 1 - nextIdx]);
    } else if (e.key === 'ArrowDown') {
      e.preventDefault();
      if (historyIndex > 0) {
        const nextIdx = historyIndex - 1;
        setHistoryIndex(nextIdx);
        setInputVal(commandHistory[commandHistory.length - 1 - nextIdx]);
      } else if (historyIndex === 0) {
        setHistoryIndex(-1);
        setInputVal('');
      }
    }
  };

  return (
    <section id="terminal" className="py-20 relative overflow-hidden">
      {/* Background ambient lighting */}
      <div className="absolute top-1/2 left-1/3 w-[500px] h-[500px] bg-cyan-500/10 rounded-full blur-[160px] pointer-events-none -z-10" />

      <div className="max-w-5xl mx-auto px-4 sm:px-6">
        
        {/* Section Header */}
        <div className="text-left mb-10">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full glass-panel border border-cyan-500/30 text-cyan-300 text-xs font-mono mb-3">
            <TerminalIcon className="w-3 h-3 text-cyan-400" />
            <span>07. INTERACTIVE CLI SANDBOX</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight font-display">
            Interactive Portfolio <span className="gradient-text-cyan">Terminal CLI</span>.
          </h2>
          <p className="text-slate-300 text-xs sm:text-sm mt-2">
            Test commands, inspect data models, and verify codebase details directly in an authentic terminal environment.
          </p>
        </div>

        {/* Terminal Window Container */}
        <div className="rounded-3xl glass-panel-glow border border-cyan-500/40 shadow-[0_0_50px_rgba(6,182,212,0.2)] overflow-hidden text-left font-mono">
          
          {/* Terminal Window Top Titlebar */}
          <div className="flex items-center justify-between px-4 py-3 bg-slate-950/90 border-b border-slate-800">
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 rounded-full bg-rose-500/80" />
              <div className="w-3 h-3 rounded-full bg-amber-500/80" />
              <div className="w-3 h-3 rounded-full bg-emerald-500/80" />
              <span className="ml-2 text-xs text-slate-400 flex items-center gap-1">
                shreya@portfolio-cli: ~
              </span>
            </div>

            <div className="flex items-center gap-2">
              <button
                onClick={() => {
                  sounds.playBlip();
                  setHistory([]);
                }}
                className="text-xs text-slate-400 hover:text-white p-1 rounded hover:bg-slate-800 flex items-center gap-1"
                title="Clear Terminal"
              >
                <RotateCcw className="w-3 h-3" />
                <span className="hidden sm:inline">Clear</span>
              </button>
            </div>
          </div>

          {/* Terminal Console Scrollable Output */}
          <div
            onClick={() => inputRef.current?.focus()}
            className="p-4 sm:p-6 bg-[#030712]/95 min-h-[320px] max-h-[480px] overflow-y-auto space-y-3 text-xs sm:text-sm leading-relaxed"
          >
            {history.map((line) => {
              if (line.type === 'input') {
                return (
                  <div key={line.id} className="flex items-center gap-2 text-cyan-300">
                    <span className="text-emerald-400">shreya@portfolio:~$</span>
                    <span>{line.content}</span>
                  </div>
                );
              }
              if (line.type === 'system') {
                return (
                  <div key={line.id} className="text-slate-400 text-xs">
                    {line.content}
                  </div>
                );
              }
              if (line.type === 'error') {
                return (
                  <div key={line.id} className="text-rose-400 text-xs">
                    {line.content}
                  </div>
                );
              }
              return (
                <div key={line.id} className="text-slate-200">
                  {line.content}
                </div>
              );
            })}

            {/* Bottom Target for Auto-scroll */}
            <div ref={bottomRef} />
          </div>

          {/* Command Prompt Input Bar */}
          <form
            onSubmit={(e) => {
              e.preventDefault();
              handleCommand(inputVal);
            }}
            className="flex items-center px-4 py-3 bg-slate-950/90 border-t border-slate-800"
          >
            <span className="text-emerald-400 text-xs sm:text-sm mr-2 shrink-0">shreya@portfolio:~$</span>
            <input
              ref={inputRef}
              type="text"
              value={inputVal}
              onChange={(e) => setInputVal(e.target.value)}
              onKeyDown={handleKeyDown}
              placeholder="type 'help', 'projects', 'skills', 'hire'..."
              className="w-full bg-transparent text-slate-100 placeholder-slate-400 focus:outline-none text-xs sm:text-sm font-mono"
            />
            <button
              type="submit"
              className="p-1.5 rounded-lg bg-cyan-500/20 hover:bg-cyan-500/30 text-cyan-300 border border-cyan-500/40 text-xs shrink-0 ml-2"
            >
              <CornerDownLeft className="w-3.5 h-3.5" />
            </button>
          </form>
        </div>
      </div>
    </section>
  );
};
