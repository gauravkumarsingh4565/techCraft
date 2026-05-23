import React from 'react';
import { GraduationCap, Building, Dumbbell, Sparkles, Sofa, Stethoscope, Dog, ShoppingBag } from 'lucide-react';
import { FadeInSection } from './FadeInSection';
import { IndustryCard } from './IndustryCard';

export const Industries = () => (
  <section id="industries" className="py-32 relative z-10 border-t border-white/5 bg-[#0a0f1c]">
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <FadeInSection>
        <div className="text-center mb-20">
          <span className="uppercase tracking-[0.2em] text-cyan-500 text-sm font-bold mb-4 block">Industries We Serve</span>
          <h2 className="text-4xl md:text-6xl font-black tracking-tighter text-white leading-[1.1]">
            Solutions for every <br className="hidden md:block"/> business sector.
          </h2>
        </div>
      </FadeInSection>

      {/* 4 Column Grid on large screens, perfectly balanced for 8 items */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
       <FadeInSection delay="100">
          <IndustryCard title="Education & Institutes" icon={GraduationCap} image="https://images.unsplash.com/photo-1523240795612-9a054b0db644?auto=format&fit=crop&q=80&w=800" />
        </FadeInSection>
        <FadeInSection delay="200">
          <IndustryCard title="Real Estate & Housing" icon={Building} image="https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&q=80&w=800" />
        </FadeInSection>
        <FadeInSection delay="300">
          <IndustryCard title="Gym & Fitness" icon={Dumbbell} image="https://images.unsplash.com/photo-1534438327276-14e5300c3a48?auto=format&fit=crop&q=80&w=800" />
        </FadeInSection>
        <FadeInSection delay="400">
          <IndustryCard title="Beauty & Parlors" icon={Sparkles} image="https://images.unsplash.com/photo-1560066984-138dadb4c035?auto=format&fit=crop&q=80&w=800" />
        </FadeInSection>
        
        <FadeInSection delay="100">
          <IndustryCard title="Interior Designers" icon={Sofa} image="https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&q=80&w=800" />
        </FadeInSection>
        <FadeInSection delay="200">
          <IndustryCard title="Healthcare & Medical" icon={Stethoscope} image="https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?auto=format&fit=crop&q=80&w=800" />
        </FadeInSection>
        <FadeInSection delay="300">
          <IndustryCard title="Pet Grooming & Care" icon={Dog} image="https://images.unsplash.com/photo-1516734212186-a967f81ad0d7?auto=format&fit=crop&q=80&w=800" />
        </FadeInSection>
      <FadeInSection delay="400">
           <IndustryCard title="E-Commerce Brands" icon={ShoppingBag} image="https://images.unsplash.com/photo-1441984904996-e0b6ba687e04?auto=format&fit=crop&q=80&w=800" />
        </FadeInSection>
      </div>
    </div>
  </section>
);
