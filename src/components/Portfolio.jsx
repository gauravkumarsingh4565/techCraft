import React from 'react';
import { Sparkles } from 'lucide-react';
import { FadeInSection } from './FadeInSection';
import { PortfolioCard } from './PortfolioCard';

export const Portfolio = () => (
  <section id="portfolio" className="py-32 relative z-10 border-t border-white/5 bg-white/[0.02]">
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <FadeInSection>
        <div className="text-center mb-20">
          <span className="uppercase tracking-[0.2em] text-cyan-500 text-sm font-bold mb-4 block flex items-center justify-center gap-2">
            <Sparkles size={16}/> Our Work
          </span>
          <h2 className="text-4xl md:text-6xl font-black tracking-tighter text-white leading-[1.1]">
            Recent case studies.
          </h2>
        </div>
      </FadeInSection>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-16">
        <FadeInSection delay="100">
          <PortfolioCard 
            category="EdTech / Institute Platform" 
            title="Brightedge Vidhyarthi" 
            link="https://www.brightedgevidhyarthi.com/"
            image="https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&q=80&w=1200"
          />
        </FadeInSection>
        <FadeInSection delay="300">
          <div className="md:mt-24">
            <PortfolioCard 
              category="Education / Coaching Portal" 
              title="Vivekanand JEE Institute" 
              link="https://vjee.in/"
              image="https://images.unsplash.com/photo-1434030216411-0b793f4b4173?auto=format&fit=crop&q=80&w=1200"
            />
          </div>
        </FadeInSection>
      </div>
    </div>
  </section>
);
