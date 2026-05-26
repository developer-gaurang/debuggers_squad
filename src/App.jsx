import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import LoadingScreen from './components/LoadingScreen';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Achievements from './components/Achievements';
import Projects from './components/Projects';
import TechStack from './components/TechStack';
import Team from './components/Team';
import Media from './components/Media';
import Gallery from './components/Gallery';
import Contact from './components/Contact';
import Footer from './components/Footer';
import CanvasBackground from './components/CanvasBackground';

function App() {
  const [isLoaded, setIsLoaded] = useState(false);
  const [isDarkMode, setIsDarkMode] = useState(true);

  useEffect(() => {
    // Theme toggle effect
    const root = document.documentElement;
    if (isDarkMode) {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
  }, [isDarkMode]);

  useEffect(() => {
    // Initialize Locomotive Scroll (v5)
    import('locomotive-scroll').then((LocomotiveScroll) => {
      const scroll = new LocomotiveScroll.default();
    });

    // Simulate loading time
    const timer = setTimeout(() => {
      setIsLoaded(true);
    }, 2500);

    return () => clearTimeout(timer);
  }, []);

  const toggleTheme = () => setIsDarkMode(!isDarkMode);

  return (
    <div className="min-h-screen bg-background text-foreground selection:bg-primary/30 relative transition-colors duration-500">
      <LoadingScreen isLoaded={isLoaded} />
      
      <CanvasBackground isDarkMode={isDarkMode} />
      <div className="noise-bg" />
      
      <AnimatePresence>
        {isLoaded && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1 }}
          >
            <Navbar isDarkMode={isDarkMode} toggleTheme={toggleTheme} />
            
            <main>
              <Hero />
              <div className="section-divider" />
              <About />
              <div className="section-divider" />
              <Achievements />
              <div className="section-divider" />
              <Projects />
              <div className="section-divider" />
              <TechStack />
              <div className="section-divider" />
              <Team />
              <div className="section-divider" />
              <Media />
              <div className="section-divider" />
              <Gallery />
              <div className="section-divider" />
              <Contact />
            </main>
            
            <Footer />
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export default App;
