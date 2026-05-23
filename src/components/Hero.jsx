import React from 'react';
import { Sparkles } from 'lucide-react';
import { FadeInSection } from './FadeInSection';
import { useTypewriter } from '../hooks/useTypewriter';
import { scrollToSection } from '../utils/scroll';

export const Hero = () => {
  const typedText = useTypewriter([
    "Digital Realities.", 
    "E-Commerce Stores.", 
    "Software Products.", 
    "Smart AI Chatbots."
  ]);

  return (
    <section id="hero" className="relative pt-40 pb-32 lg:pt-56 lg:pb-48 overflow-hidden text-white z-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        <div className="max-w-4xl">
          <FadeInSection>
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 border border-white/10 text-cyan-300 text-xs font-bold uppercase tracking-widest mb-8 backdrop-blur-md">
              <Sparkles size={14} />
              <span>Premium Tech Solutions</span>
            </div>
            <h1 className="text-5xl md:text-7xl lg:text-[5.5rem] font-black leading-[1.1] tracking-tighter mb-8">
              Transforming Ideas into <br className="hidden md:block"/>
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-cyan-300 pr-2">
                {typedText}
              </span>
              <span className="animate-pulse border-r-4 border-cyan-400 ml-1"></span>
            </h1>
            <p className="text-xl text-gray-400 max-w-2xl mb-12 font-light leading-relaxed">
              We're a fully dedicated software agency collaborating with brands all over the world. We build scalable platforms, apps, and AI solutions tailored to your growth.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <a href="#services" onClick={(e) => scrollToSection(e, 'services')} className="bg-gradient-to-r from-blue-600 to-cyan-500 text-white px-10 py-4 rounded-full font-bold uppercase tracking-widest text-sm text-center hover:scale-105 transition-all shadow-[0_0_30px_rgba(59,130,246,0.3)]">
                Explore Services
              </a>
              <a href="#contact" onClick={(e) => scrollToSection(e, 'contact')} className="bg-transparent border border-white/20 text-white px-10 py-4 rounded-full font-bold uppercase tracking-widest text-sm text-center hover:bg-white/10 transition-all backdrop-blur-sm">
                Contact Us
              </a>
            </div>
          </FadeInSection>
        </div>
      </div>
    </section>
  );
};
