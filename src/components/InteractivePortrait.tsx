import React, { useState, useEffect, useRef } from 'react';
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion';
import { Camera, Cpu, Eye, CheckCircle2 } from 'lucide-react';
import { sounds } from '../utils/audio';

export const InteractivePortrait: React.FC = () => {
  const [mode, setMode] = useState<'animated' | 'studio'>('animated');
  const [isHovered, setIsHovered] = useState(false);
  const [isBlinking, setIsBlinking] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  // Mouse Coordinates for 3D Head/Parallax follow
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  // Smooth springs
  const springConfig = { damping: 20, stiffness: 180 };
  const smoothMouseX = useSpring(mouseX, springConfig);
  const smoothMouseY = useSpring(mouseY, springConfig);

  // 3D Rotations
  const rotateX = useTransform(smoothMouseY, [-0.5, 0.5], [6, -6]);
  const rotateY = useTransform(smoothMouseX, [-0.5, 0.5], [-8, 8]);
  const translateX = useTransform(smoothMouseX, [-0.5, 0.5], [-6, 6]);
  const translateY = useTransform(smoothMouseY, [-0.5, 0.5], [-4, 4]);

  // Subtle background depth shift
  const bgTranslateX = useTransform(smoothMouseX, [-0.5, 0.5], [10, -10]);
  const bgTranslateY = useTransform(smoothMouseY, [-0.5, 0.5], [8, -8]);

  // Natural blink simulation cycle
  useEffect(() => {
    let blinkTimer: ReturnType<typeof setTimeout>;
    const triggerBlink = () => {
      setIsBlinking(true);
      setTimeout(() => setIsBlinking(false), 140);
      const nextDelay = Math.random() * 3500 + 3000;
      blinkTimer = setTimeout(triggerBlink, nextDelay);
    };

    blinkTimer = setTimeout(triggerBlink, 3500);
    return () => clearTimeout(blinkTimer);
  }, []);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    mouseX.set(x);
    mouseY.set(y);
  };

  const handleMouseLeave = () => {
    mouseX.set(0);
    mouseY.set(0);
    setIsHovered(false);
  };

  const toggleMode = (newMode: 'animated' | 'studio') => {
    sounds.playClick();
    setMode(newMode);
  };

  return (
    <div className="relative w-full max-w-md mx-auto flex flex-col items-center select-none">
      
      {/* 3D Interactive Portrait Frame Container */}
      <motion.div
        ref={containerRef}
        onMouseMove={handleMouseMove}
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={handleMouseLeave}
        style={{
          perspective: 1200,
        }}
        className="relative w-full aspect-[3/4] sm:aspect-[4/5] rounded-[32px] p-2.5 glass-panel-glow border border-cyan-500/30 overflow-hidden shadow-[0_20px_60px_-15px_rgba(6,182,212,0.25)] group cursor-pointer"
      >
        {/* Ambient Backlight Rim Glow */}
        <motion.div
          style={{ x: bgTranslateX, y: bgTranslateY }}
          className="absolute -inset-10 bg-gradient-to-tr from-cyan-500/20 via-purple-600/15 to-blue-500/20 rounded-full blur-3xl pointer-events-none -z-10"
        />

        {/* 3D Tilting Card Surface */}
        <motion.div
          style={{
            rotateX,
            rotateY,
            x: translateX,
            y: translateY,
            transformStyle: 'preserve-3d',
          }}
          className="relative w-full h-full rounded-[26px] overflow-hidden bg-slate-950 border border-white/10"
        >
          {/* Studio Portrait Image */}
          <motion.img
            src="/shreya_portrait.jpg"
            alt="Shreya Anand Kad — Professional Portrait"
            initial={false}
            animate={{
              opacity: mode === 'studio' ? 1 : 0,
              scale: mode === 'studio' ? 1 : 1.04,
            }}
            transition={{ duration: 0.6, ease: 'easeInOut' }}
            className="absolute inset-0 w-full h-full object-cover object-top filter brightness-[0.98] contrast-[1.02]"
          />

          {/* Animated Digital Twin Image with Natural Idle Breathing */}
          <motion.div
            initial={false}
            animate={{
              opacity: mode === 'animated' ? 1 : 0,
              scale: mode === 'animated' ? [1, 1.012, 1] : 1.04,
              y: mode === 'animated' ? [0, -3, 0] : 0,
            }}
            transition={{
              opacity: { duration: 0.6, ease: 'easeInOut' },
              scale: { duration: 5, repeat: Infinity, ease: 'easeInOut' },
              y: { duration: 5, repeat: Infinity, ease: 'easeInOut' },
            }}
            className="absolute inset-0 w-full h-full"
          >
            <img
              src="/shreya_digital_twin.jpg"
              alt="Shreya Anand Kad — Digital Twin Version"
              className="w-full h-full object-cover object-top filter brightness-[1.02] contrast-[1.04]"
            />

            {/* Subtle Eyelid Blink Simulation Overlay */}
            {isBlinking && mode === 'animated' && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 0.25 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.08 }}
                className="absolute inset-0 bg-slate-950/30 pointer-events-none"
              />
            )}

            {/* Cyber Neural Grid & Light Stream Overlay */}
            <div className="absolute inset-0 bg-gradient-to-t from-[#030712] via-transparent to-cyan-500/10 pointer-events-none" />
          </motion.div>

          {/* Dynamic Light Scan Line (Triggered on Mode Switch or Hover) */}
          {mode === 'animated' && (
            <motion.div
              animate={{
                top: ['-10%', '110%'],
              }}
              transition={{
                duration: 4.5,
                repeat: Infinity,
                ease: 'linear',
                repeatDelay: 2,
              }}
              className="absolute left-0 right-0 h-[2px] bg-gradient-to-r from-transparent via-cyan-400/60 to-transparent pointer-events-none shadow-[0_0_12px_#22d3ee]"
            />
          )}

          {/* Top Status Indicators */}
          <div className="absolute top-3.5 left-3.5 right-3.5 flex items-center justify-between pointer-events-none z-10">
            <div className="flex items-center gap-2 px-3 py-1 rounded-full bg-slate-950/80 backdrop-blur-md border border-cyan-500/30 text-[11px] font-mono text-cyan-300 shadow-md">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
              <span>{mode === 'animated' ? 'Digital Model' : 'Studio Portrait'}</span>
            </div>

            <div className="flex items-center gap-1 text-[11px] font-mono px-2.5 py-1 rounded-full bg-slate-950/80 backdrop-blur-md border border-white/10 text-slate-300">
              <Eye className="w-3 h-3 text-cyan-400" />
              <span>Interactive</span>
            </div>
          </div>

          {/* Bottom Card Identity Strip */}
          <div className="absolute bottom-0 left-0 right-0 p-4 bg-gradient-to-t from-slate-950 via-slate-950/85 to-transparent backdrop-blur-[2px] border-t border-white/5 flex items-center justify-between z-10 text-left">
            <div>
              <div className="text-sm font-bold text-white font-display flex items-center gap-1.5">
                <span>Shreya Anand Kad</span>
                <CheckCircle2 className="w-3.5 h-3.5 text-cyan-400" />
              </div>
              <div className="text-xs text-cyan-300 font-mono">
                Software &amp; AI/ML Developer
              </div>
            </div>

            <div className="text-right">
              <span className="text-[10px] uppercase font-mono tracking-wider text-slate-400 block">
                Tracking
              </span>
              <span className="text-[11px] font-mono text-emerald-400 font-semibold">
                {isHovered ? 'Active' : 'Idle'}
              </span>
            </div>
          </div>
        </motion.div>
      </motion.div>

      {/* Dual Mode Switcher Controls */}
      <div className="mt-4 flex items-center gap-2 p-1.5 rounded-2xl glass-panel border border-cyan-500/30 bg-slate-950/80 shadow-lg">
        <button
          onClick={() => toggleMode('animated')}
          className={`flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-semibold transition-all ${
            mode === 'animated'
              ? 'bg-gradient-to-r from-cyan-500 to-blue-600 text-white shadow-[0_0_15px_rgba(6,182,212,0.35)]'
              : 'text-slate-400 hover:text-white'
          }`}
        >
          <Cpu className="w-3.5 h-3.5" />
          <span>Animated Character</span>
        </button>

        <button
          onClick={() => toggleMode('studio')}
          className={`flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-semibold transition-all ${
            mode === 'studio'
              ? 'bg-gradient-to-r from-cyan-500 to-blue-600 text-white shadow-[0_0_15px_rgba(6,182,212,0.35)]'
              : 'text-slate-400 hover:text-white'
          }`}
        >
          <Camera className="w-3.5 h-3.5" />
          <span>Studio Photo</span>
        </button>
      </div>

      <p className="text-[11px] text-slate-400 mt-2 text-center">
        Move your cursor across the portrait to experience realistic 3D parallax tracking.
      </p>
    </div>
  );
};
