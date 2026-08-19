import { useState } from 'react';
import { ParticleBackground } from './components/ParticleBackground';
import { CustomCursor } from './components/CustomCursor';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { About } from './components/About';
import { Skills } from './components/Skills';
import { Experience } from './components/Experience';
import { Projects } from './components/Projects';
import { Certifications } from './components/Certifications';
import { Achievements } from './components/Achievements';
import { InteractiveTerminal } from './components/InteractiveTerminal';
import { Contact } from './components/Contact';
import { Footer } from './components/Footer';
import { CommandPalette } from './components/CommandPalette';
import { ProjectModal } from './components/ProjectModal';
import { ResumeModal } from './components/ResumeModal';
import { type Project, PROJECTS } from './data/portfolioData';
import { sounds } from './utils/audio';

export function App() {
  const [commandPaletteOpen, setCommandPaletteOpen] = useState(false);
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [resumeModalOpen, setResumeModalOpen] = useState(false);
  const [isMuted, setIsMuted] = useState(() => sounds.getMuted());

  const handleToggleMute = () => {
    const updated = sounds.toggleMute();
    setIsMuted(updated);
  };

  const handleOpenProjectById = (projectId: string) => {
    const found = PROJECTS.find((p) => p.id === projectId);
    if (found) {
      setSelectedProject(found);
    }
  };

  return (
    <div className="relative min-h-screen bg-[#030712] text-slate-100 selection:bg-cyan-500/30 selection:text-cyan-200 overflow-x-hidden font-sans">
      
      {/* Interactive Background Particle Constellation */}
      <ParticleBackground />

      {/* Smooth Magnetic Follower Cursor */}
      <CustomCursor />

      {/* Global Navigation Header */}
      <Navbar
        onOpenCommandPalette={() => setCommandPaletteOpen(true)}
        isMuted={isMuted}
        onToggleMute={handleToggleMute}
        onOpenResumeModal={() => setResumeModalOpen(true)}
      />

      {/* Main Content Flow */}
      <main className="relative z-10">
        <Hero
          onOpenResumeModal={() => setResumeModalOpen(true)}
          onOpenProjectDetails={handleOpenProjectById}
        />
        
        <About />

        <Skills onSelectProject={handleOpenProjectById} />

        <Experience />

        <Projects onOpenProjectModal={(p) => setSelectedProject(p)} />

        <Certifications />

        <Achievements />

        <InteractiveTerminal />

        <Contact />
      </main>

      {/* Global Footer */}
      <Footer />

      {/* Modals & Overlays */}
      <CommandPalette
        isOpen={commandPaletteOpen}
        onClose={() => setCommandPaletteOpen(false)}
        onSelectProject={handleOpenProjectById}
        isMuted={isMuted}
        onToggleMute={handleToggleMute}
      />

      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />

      <ResumeModal
        isOpen={resumeModalOpen}
        onClose={() => setResumeModalOpen(false)}
      />
    </div>
  );
}

export default App;
