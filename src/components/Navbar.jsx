import React, { useState, useEffect } from 'react';
import { ChevronRight, Menu } from 'lucide-react';
import { scrollToSection } from '../utils/scroll';
// Aapki image import
import myLogo from '../assets/techCreaft .jpeg';

export const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleScrollTo = (e, id) => {
    scrollToSection(e, id, () => setMobileMenuOpen(false));
  };

  return (
    <nav className={`fixed w-full z-50 transition-all duration-500 border-b ${scrolled ? 'bg-[#0a0f1c]/90 backdrop-blur-xl border-white/10 py-4 shadow-2xl' : 'bg-transparent border-transparent py-6'}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center">
          
          {/* Logo Section Corrected (Only Image) */}
          <div 
            className="flex items-center cursor-pointer group" 
            onClick={(e) => handleScrollTo(e, 'hero')}
          >
            {/* Yahan Text hata kar sirf aapki image ko proper brand logo banaya gaya hai */}
            <img 
              src={myLogo} 
              alt="TechCraft Logo" 
              // Width aur Height thodi badha di hai kyunki ab sirf image hai
              className="h-12 md:h-14 w-auto object-contain rounded-lg group-hover:scale-105 transition-transform duration-300" 
            />
          </div>
          
          {/* Desktop Links */}
          <div className="hidden md:flex items-center gap-10 text-sm font-bold uppercase tracking-widest text-gray-300">
            <a href="#services" onClick={(e) => handleScrollTo(e, 'services')} className="hover:text-cyan-400 transition-colors">Services</a>
            <a href="#industries" onClick={(e) => handleScrollTo(e, 'industries')} className="hover:text-cyan-400 transition-colors">Industries</a>
            <a href="#portfolio" onClick={(e) => handleScrollTo(e, 'portfolio')} className="hover:text-cyan-400 transition-colors">Case Studies</a>
          </div>
          
          {/* CTA Button */}
          <div className="hidden md:flex">
            <a href="#contact" onClick={(e) => handleScrollTo(e, 'contact')} className="bg-white text-[#0a0f1c] px-8 py-3 rounded-full font-black text-sm uppercase tracking-widest hover:bg-cyan-400 hover:scale-105 transition-all shadow-[0_0_20px_rgba(255,255,255,0.1)] flex items-center gap-2">
              Get a Quote <ChevronRight size={16}/>
            </a>
          </div>
          
          {/* Mobile Menu Toggle */}
          <div className="md:hidden p-2 cursor-pointer text-white" onClick={() => setMobileMenuOpen(!mobileMenuOpen)}>
            <Menu size={28} />
          </div>
        </div>
      </div>

      {/* Mobile Menu Dropdown */}
      {mobileMenuOpen && (
        <div className="md:hidden absolute top-full left-0 w-full bg-[#0a0f1c]/95 backdrop-blur-xl border-b border-white/10 py-4 px-4 flex flex-col gap-4">
           <a href="#services" onClick={(e) => handleScrollTo(e, 'services')} className="text-white font-bold uppercase tracking-widest p-2 hover:bg-white/5 rounded-lg">Services</a>
           <a href="#industries" onClick={(e) => handleScrollTo(e, 'industries')} className="text-white font-bold uppercase tracking-widest p-2 hover:bg-white/5 rounded-lg">Industries</a>
           <a href="#portfolio" onClick={(e) => handleScrollTo(e, 'portfolio')} className="text-white font-bold uppercase tracking-widest p-2 hover:bg-white/5 rounded-lg">Case Studies</a>
           <a href="#contact" onClick={(e) => handleScrollTo(e, 'contact')} className="text-cyan-400 font-bold uppercase tracking-widest p-2 hover:bg-white/5 rounded-lg">Contact Us</a>
        </div>
      )}
    </nav>
  );
};