import React from 'react';
import { Code, Monitor, Smartphone, Bot, Cpu, TrendingUp } from 'lucide-react';
import { FadeInSection } from './FadeInSection';
import { ServiceCard } from './ServiceCard';

export const Services = () => (
  <section id="services" className="py-32 relative z-10 border-t border-white/5 bg-white/[0.02]">
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <FadeInSection>
        <div className="text-center mb-20">
          <span className="uppercase tracking-[0.2em] text-cyan-500 text-sm font-bold mb-4 block flex items-center justify-center gap-2"><Code size={16}/> Our Expertise</span>
          <h2 className="text-4xl md:text-6xl font-black tracking-tighter text-white leading-[1.1]">
            High-performance <br className="hidden md:block"/> digital services.
          </h2>
        </div>
      </FadeInSection>
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        <FadeInSection delay="100">
          <ServiceCard 
            number="01"
            title="Website Development"
            description="Custom, high-conversion enterprise websites and secure online stores built with modern frameworks."
            features={['SEO Optimization', 'Secure Payment Gateways', 'Responsive UI/UX']}
            icon={Monitor}
            image="https://images.unsplash.com/photo-1547658719-da2b51169166?auto=format&fit=crop&q=80&w=800"
          />
        </FadeInSection>
        <FadeInSection delay="200">
          <ServiceCard 
            number="02"
            title="Mobile Applications"
            description="Native-feeling iOS and Android applications that engage users and drive business growth on the go."
            features={['Cross-Platform Support', 'Intuitive Interfaces', 'Real-time Sync']}
            icon={Smartphone}
            image="https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?auto=format&fit=crop&q=80&w=800"
          />
        </FadeInSection>
        <FadeInSection delay="300">
          <ServiceCard 
            number="03"
            title="AI Chatbots"
            description="Intelligent, 24/7 automated customer support bots that learn and adapt to your business needs."
            features={['Natural Language Processing', 'Seamless Integration', 'Automated Workflows']}
            icon={Bot}
            image="https://images.unsplash.com/photo-1677442136019-21780ecad995?auto=format&fit=crop&q=80&w=800"
          />
        </FadeInSection>
        <FadeInSection delay="400">
          <ServiceCard 
            number="04"
            title="Software Products"
            description="Complex dashboards, CRMs, and management tools designed to streamline your internal operations."
            features={['Scalable Architecture', 'Data Security', 'Custom Analytics']}
            icon={Cpu}
            image="https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&q=80&w=800"
          />
        </FadeInSection>
        <FadeInSection delay="500">
          <ServiceCard 
            number="05"
            title="Digital Marketing"
            description="Data-driven SEO, social media, and paid ad strategies to accelerate your online growth and visibility."
            features={['Targeted Ad Campaigns', 'Content Strategy', 'Performance Tracking']}
            icon={TrendingUp}
            image="https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&q=80&w=800"
          />
        </FadeInSection>
      </div>
    </div>
  </section>
);
