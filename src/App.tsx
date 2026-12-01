import React, { useCallback, useEffect, useRef, useState } from 'react';
import { Scene3D } from './components/Scene3D';
import { FOCUS_POINTS, SectionId } from './data/focusPoints';
import { Lang } from './data/resumeData';
import { WorkItem } from './data/works';
import { Navbar } from './ui/Navbar';
import { ResumeOverlay } from './ui/ResumeOverlay';
import { WorkModal } from './ui/WorkModal';

export const App: React.FC = () => {
  const [lang, setLang] = useState<Lang>('zh');
  const [activeSection, setActiveSection] = useState<SectionId>('hero');
  const [scrollProgress, setScrollProgress] = useState(0);
  const [selectedWork, setSelectedWork] = useState<WorkItem | null>(null);

  // Refs shared with R3F useFrame for 60fps zero-re-render camera & eye tracking
  const scrollProgressRef = useRef(0);
  const mouseRef = useRef({ x: 0, y: 0 });

  useEffect(() => {
    const handleScroll = () => {
      const doc = document.documentElement;
      const maxScroll = Math.max(doc.scrollHeight - window.innerHeight, 1);
      const progress = Math.min(Math.max(window.scrollY / maxScroll, 0), 1);
      scrollProgressRef.current = progress;
      setScrollProgress(progress);

      // Determine nearest section focus point
      let closest = FOCUS_POINTS[0];
      let minDist = Infinity;
      for (const fp of FOCUS_POINTS) {
        const d = Math.abs(fp.progress - progress);
        if (d < minDist) {
          minDist = d;
          closest = fp;
        }
      }
      setActiveSection(closest.id);
    };

    const handlePointerMove = (e: PointerEvent) => {
      const nx = (e.clientX / window.innerWidth) * 2 - 1;
      const ny = -((e.clientY / window.innerHeight) * 2 - 1);
      mouseRef.current.x = nx;
      mouseRef.current.y = ny;
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    window.addEventListener('pointermove', handlePointerMove, { passive: true });
    return () => {
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('pointermove', handlePointerMove);
    };
  }, []);

  const handleJumpTo = useCallback((id: SectionId) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }, []);

  return (
    <div className="app-root">
      {/* Fixed 3D WebGL Background Layer */}
      <Scene3D scrollProgressRef={scrollProgressRef} mouseRef={mouseRef} />

      {/* Floating Glass HUD Navigation */}
      <Navbar
        lang={lang}
        onToggleLang={() => setLang((prev) => (prev === 'zh' ? 'en' : 'zh'))}
        activeSection={activeSection}
        scrollProgress={scrollProgress}
        onJumpTo={handleJumpTo}
      />

      {/* Scrollable HTML Resume & Portfolio Layer */}
      <ResumeOverlay
        lang={lang}
        onSelectWork={setSelectedWork}
        onJumpTo={handleJumpTo}
      />

      {/* Project Case Study Modal */}
      <WorkModal
        work={selectedWork}
        lang={lang}
        onClose={() => setSelectedWork(null)}
      />
    </div>
  );
};

export default App;
