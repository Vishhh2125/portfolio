import { useState } from 'react';
import { AnimatePresence } from 'framer-motion';

import Loader from './components/ui/Loader';
import CursorGlow from './components/ui/CursorGlow';
import Navbar from './components/ui/Navbar';
import LenisProvider from './components/ui/LenisProvider';

import HeroSection from './components/sections/HeroSection';
import AboutSection from './components/sections/AboutSection';
import TimelineSection from './components/sections/TimelineSection';
import ProjectsSection from './components/sections/ProjectsSection';
import TrophyRoom from './components/sections/TrophyRoom';
import ContactSection from './components/sections/ContactSection';

export default function App() {
  const [loaded, setLoaded] = useState(false);

  return (
    <LenisProvider>
      {/* Custom cursor */}
      <CursorGlow />

      {/* Cinematic loader */}
      <AnimatePresence mode="wait">
        {!loaded && <Loader key="loader" onComplete={() => setLoaded(true)} />}
      </AnimatePresence>

      {/* Main site */}
      {loaded && (
        <>
          <Navbar />
          <main>
            <HeroSection />
            <AboutSection />
            <TimelineSection />
            <ProjectsSection />
            <TrophyRoom />
            <ContactSection />
          </main>
        </>
      )}
    </LenisProvider>
  );
}
