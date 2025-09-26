'use client'
import { AnimatePresence,motion } from 'framer-motion';
import { useEffect, useState } from 'react';
import { LoadingScreen } from './components/Loading/Loading';
import { AnimatedBackground } from './components/AnimatedBackground/AnimatedBackground';
import { ParticlesBackground } from './components/Particles/Particles';
import { FloatingElements } from './components/FloatingElements/FloatingElements';
import { CursorTrail } from './components/Cursor/Cursor';
import { ScrollProgress } from './components/ScrollProgress/ScrollProgress';
import { Navigation } from './components/Navigation/Navigation';
import { HeroSection } from './components/Hero/Hero';
import { AboutSection } from './components/About/About';
import { SkillsSection } from './components/Skills/Skills';
import { StatsSection } from './components/Stats/Stats';
import { ProjectsSection } from './components/ProjectSection/ProjectSection';
import { TestimonialsSection } from './components/Testimonials/Testimonials';
import { ContactSection } from './components/Contact/Contact';
import { Footer } from './components/Footer/Footer';


export default function Home() {
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    // Set dark theme by default
    document.documentElement.classList.add('dark');
    
    // Smooth scrolling for the entire page
    document.documentElement.style.scrollBehavior = 'smooth';
    
    return () => {
      document.documentElement.style.scrollBehavior = 'auto';
    };
  }, []);

  const handleLoadingComplete = () => {
    setIsLoading(false);
  };

  return (
    <div className="min-h-screen bg-background text-foreground overflow-x-hidden">
      <AnimatePresence mode="wait">
        {isLoading ? (
          <LoadingScreen key="loading" onLoadingComplete={handleLoadingComplete} />
        ) : (
          <motion.div
            key="content"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5 }}
            className="relative"
          >
            {/* Background elements */}
            <AnimatedBackground />
            <ParticlesBackground />
            <FloatingElements />
            <CursorTrail />
            
            {/* Progress indicators */}
            <ScrollProgress />
            
            {/* Main content */}
            <div className="relative z-10">
              <Navigation />
              <main>
                <HeroSection />
                <AboutSection />
                <SkillsSection />
                <StatsSection />
                <ProjectsSection />
                <TestimonialsSection />
                <ContactSection />
              </main>
              <Footer />
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}