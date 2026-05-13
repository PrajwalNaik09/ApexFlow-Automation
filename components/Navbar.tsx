import React, { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';

interface NavbarProps {
  onOpenConsultant: () => void;
}

const NAV_LINKS = [
  { href: '#home', label: 'Home', id: 'home' },
  { href: '#services', label: 'Services', id: 'services' },
  { href: '#portfolio', label: 'Portfolio', id: 'portfolio' },
  { href: '#contact', label: 'Contact Us', id: 'contact' },
];

const Navbar: React.FC<NavbarProps> = ({ onOpenConsultant }) => {
  const [activeSection, setActiveSection] = useState('home');
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        });
      },
      {
        rootMargin: '-50% 0px -50% 0px'
      }
    );

    const sectionIds = ['home', 'services', 'portfolio', 'contact'];
    sectionIds.forEach((id) => {
      const element = document.getElementById(id);
      if (element) observer.observe(element);
    });

    return () => observer.disconnect();
  }, []);

  // Track scroll for glass background effect
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Lock body scroll when mobile menu is open
  useEffect(() => {
    if (isMobileMenuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => { document.body.style.overflow = ''; };
  }, [isMobileMenuOpen]);

  const handleMobileNavClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    setIsMobileMenuOpen(false);
  };

  return (
    <>
      <nav className={`fixed top-0 left-0 right-0 z-[100] py-5 md:py-8 lg:py-12 pointer-events-none transition-all duration-500 ${
        isScrolled ? 'bg-black/60 backdrop-blur-xl border-b border-white/5' : ''
      }`}>
        <div className="max-w-[1600px] mx-auto px-5 md:px-8 lg:px-16 flex justify-between items-center pointer-events-auto">
          {/* Left: Logo and Navigation Links */}
          <div className="flex items-center gap-8 lg:gap-14">
            <a href="#home" className="text-base md:text-lg font-bold tracking-wider text-white uppercase mr-0 lg:mr-8 flex items-center">
              Apex Flow<span className="normal-case text-zinc-400 ml-1 tracking-normal font-semibold">Ai</span>
            </a>
            {/* Desktop Navigation Links */}
            {NAV_LINKS.map((link) => (
              <a 
                key={link.id}
                href={link.href} 
                className={`hidden lg:block text-[11px] font-bold tracking-[0.2em] uppercase transition-colors ${
                  activeSection === link.id ? 'text-white' : 'text-zinc-600 hover:text-white'
                }`}
              >
                {link.label}
              </a>
            ))}
          </div>
          
          {/* Right: Utility and CTA */}
          <div className="flex items-center gap-4 md:gap-6">
            <a 
              href="https://calendly.com/prajwalofficial14/new-meeting"
              target="_blank" 
              rel="noopener noreferrer"
              className="hidden lg:block px-10 py-3.5 bg-transparent border border-white/10 rounded-full text-[11px] font-bold tracking-[0.2em] uppercase hover:bg-white hover:text-black transition-all"
            >
              Let's Talk
            </a>

            {/* Mobile Hamburger Button */}
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="lg:hidden relative w-10 h-10 flex items-center justify-center rounded-full border border-white/10 hover:border-white/30 transition-colors"
              aria-label="Toggle mobile menu"
            >
              {isMobileMenuOpen ? (
                <X className="w-5 h-5 text-white" />
              ) : (
                <Menu className="w-5 h-5 text-white" />
              )}
            </button>
          </div>
        </div>
      </nav>

      {/* Mobile Full-Screen Overlay Menu */}
      <div 
        className={`fixed inset-0 z-[99] lg:hidden transition-all duration-500 ${
          isMobileMenuOpen 
            ? 'opacity-100 pointer-events-auto' 
            : 'opacity-0 pointer-events-none'
        }`}
      >
        {/* Backdrop */}
        <div 
          className="absolute inset-0 bg-black/95 backdrop-blur-2xl"
          onClick={() => setIsMobileMenuOpen(false)}
        />

        {/* Menu Content */}
        <div className={`relative z-10 flex flex-col items-center justify-center h-full gap-8 transition-all duration-500 ${
          isMobileMenuOpen ? 'translate-y-0 opacity-100' : '-translate-y-8 opacity-0'
        }`}>
          {NAV_LINKS.map((link, index) => (
            <a
              key={link.id}
              href={link.href}
              onClick={handleMobileNavClick}
              className={`text-3xl md:text-4xl font-bold tracking-tight transition-all duration-300 ${
                activeSection === link.id ? 'text-white' : 'text-zinc-600 hover:text-white'
              }`}
              style={{ transitionDelay: isMobileMenuOpen ? `${index * 75}ms` : '0ms' }}
            >
              {link.label}
            </a>
          ))}

          <div className="mt-8 flex flex-col items-center gap-4">
            <a
              href="https://calendly.com/prajwalofficial14/new-meeting"
              target="_blank"
              rel="noopener noreferrer"
              onClick={handleMobileNavClick}
              className="px-10 py-4 bg-white text-black rounded-full text-sm font-bold tracking-[0.15em] uppercase hover:bg-zinc-200 transition-all"
            >
              Let's Talk
            </a>
          </div>
        </div>
      </div>
    </>
  );
};

export default Navbar;