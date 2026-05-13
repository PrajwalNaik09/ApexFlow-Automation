import React, { useState, Suspense, lazy } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';

// Lazy load below-the-fold components
const Services = lazy(() => import('./components/Services'));
const HowItWorks = lazy(() => import('./components/HowItWorks'));
const Portfolio = lazy(() => import('./components/Portfolio'));
const About = lazy(() => import('./components/About'));
const TechMarquee = lazy(() => import('./components/TechMarquee'));
const FAQ = lazy(() => import('./components/FAQ'));
const Contact = lazy(() => import('./components/Contact'));
const AIConsultant = lazy(() => import('./components/AIConsultant'));
const Footer = lazy(() => import('./components/Footer'));

const App: React.FC = () => {
  const [isConsultantOpen, setIsConsultantOpen] = useState(false);

  return (
    <div className="min-h-screen bg-black text-white selection:bg-white selection:text-black overflow-x-hidden">
      <Navbar onOpenConsultant={() => setIsConsultantOpen(true)} />

      <main>
        <Hero />
        <Suspense fallback={<div className="min-h-[50vh] flex items-center justify-center text-white/20">Loading...</div>}>
          <Services />
          <HowItWorks />
          <Portfolio />
          <About />
          <TechMarquee />
          <FAQ />
          <Contact />
        </Suspense>
      </main>

      <Suspense fallback={null}>
        <Footer />
      </Suspense>

      {isConsultantOpen && (
        <Suspense fallback={<div className="fixed inset-0 z-50 bg-black/50 backdrop-blur-sm" />}>
          <AIConsultant onClose={() => setIsConsultantOpen(false)} />
        </Suspense>
      )}
    </div>
  );
};

export default App;