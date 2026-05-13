import React, { Suspense, useState, useEffect } from 'react';

// Lazy load Spline to avoid blocking the main thread during initial render
const Spline = React.lazy(() => import('@splinetool/react-spline'));

const Hero: React.FC = () => {
  const [isDesktop, setIsDesktop] = useState(false);
  const [shouldLoadSpline, setShouldLoadSpline] = useState(false);

  useEffect(() => {
    // Check initial window size
    const checkIsDesktop = () => {
      const isDesk = window.innerWidth >= 768;
      setIsDesktop(isDesk);
      if (isDesk) {
        // Delay loading spline slightly to prioritize UI paint
        setTimeout(() => setShouldLoadSpline(true), 1500);
      }
    };

    checkIsDesktop();

    const handleResize = () => {
      const isDesk = window.innerWidth >= 768;
      setIsDesktop(isDesk);
      if (isDesk && !shouldLoadSpline) {
        setShouldLoadSpline(true);
      }
    };

    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, [shouldLoadSpline]);

  return (
    <section id="home" className="relative min-h-screen w-full flex flex-col justify-end bg-black overflow-hidden pb-8 md:pb-16 lg:pb-24">
      {/* 
        3D BACKGROUND LAYER
        Optimized for visibility and performance. 
        Using the updated smoother Spline scene URL provided.
        Added pointer-events-none to prevent scroll hijacking by the 3D canvas.
      */}
      <div className="absolute inset-0 z-0 pointer-events-none will-change-transform">
        {/* Subtle overlay to ensure UI elements are legible without muddying the 3D experience */}
        <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-transparent to-black/80 z-10"></div>

        {/* 
          The Spline component is potentially heavy, so we lazy load it.
          Only rendered on desktop to optimize mobile performance.
        */}
        {isDesktop && shouldLoadSpline && (
          <Suspense fallback={<div className="w-full h-full bg-black/20" />}>
            <div className="w-full h-full">
              <Spline
                scene="https://prod.spline.design/psSbk61-j8Moi5eb/scene.splinecode"
                className="w-full h-full"
              />
            </div>
          </Suspense>
        )}
      </div>

      <div className="relative z-20 w-full max-w-[1600px] mx-auto px-5 md:px-8 lg:px-16 pointer-events-none">
        <div className="grid grid-cols-1 lg:grid-cols-12 items-end gap-8 md:gap-12 lg:gap-8 pointer-events-auto">
          <div className="lg:col-span-7 space-y-8 md:space-y-12 animate-fade-up">
            <h1 className="text-[clamp(2.5rem,8vw,3.5rem)] md:text-[clamp(3.5rem,6vw,4.5rem)] lg:text-[clamp(4.5rem,5.5vw,6.5rem)] leading-[0.95] font-bold text-white tracking-tighter mix-blend-screen drop-shadow-[0_10px_30px_rgba(0,0,0,0.5)]">
              The Operating System<br />for AI-First Companies
            </h1>
            <div className="flex flex-wrap items-center gap-x-4 md:gap-x-6 gap-y-3 text-[10px] font-black tracking-[0.3em] md:tracking-[0.4em] text-zinc-400 uppercase">
              <a href="#services" className="text-white hover:text-zinc-300 transition-colors">SERVICES</a> \
              <a href="#portfolio" className="hover:text-white transition-colors">PORTFOLIO</a> \
              <a href="#contact" className="hover:text-white transition-colors">CONTACT US</a>
            </div>
          </div>

          <div className="lg:col-span-5 flex flex-col items-start lg:items-end space-y-8 md:space-y-12 animate-fade-up [animation-delay:200ms]">
            <p className="text-zinc-300 text-sm md:text-base max-w-[400px] leading-relaxed lg:text-right font-medium drop-shadow-[0_5px_15px_rgba(0,0,0,0.8)]">
              We engineer autonomous systems that replace manual workflows, letting your team focus on high-leverage strategy while we handle the execution.
            </p>
            <div className="flex flex-wrap items-center gap-4 md:gap-6 w-full sm:w-auto">
              <a
                href="https://calendly.com/prajwalofficial14/new-meeting"
                target="_blank"
                rel="noopener noreferrer"
                className="w-full sm:w-auto text-center px-8 md:px-12 py-4 border border-white/10 bg-black/40 backdrop-blur-md rounded-full text-[11px] font-bold tracking-[0.2em] uppercase hover:bg-white hover:text-black hover:border-white transition-all active:scale-95 duration-300"
              >
                Book a Demo Call
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom fade for smooth transition to the next section */}
      <div className="absolute bottom-0 left-0 w-full h-32 bg-gradient-to-t from-black via-black/90 to-transparent pointer-events-none z-[15]"></div>
    </section>
  );
};

export default Hero;