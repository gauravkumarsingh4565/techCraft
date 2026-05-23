import React from 'react';
import { ArrowUpRight, Sparkles } from 'lucide-react';

export const PortfolioCard = ({ category, title, image, link }) => (
  <a href={link} target="_blank" rel="noopener noreferrer" className="group cursor-pointer block">
    <div className={`w-full h-80 md:h-[450px] rounded-3xl mb-6 overflow-hidden relative shadow-lg border border-white/10 group-hover:border-cyan-500/50 transition-all duration-500`}>
      <img src={image} alt={title} className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-1000 opacity-90 group-hover:opacity-100" />
      <div className="absolute inset-0 bg-gradient-to-t from-[#0a0f1c] via-[#0a0f1c]/40 to-transparent opacity-90 group-hover:opacity-70 transition-opacity duration-500"></div>
      
      <div className="absolute bottom-6 left-6 right-6 translate-y-8 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-500 bg-white/10 backdrop-blur-md border border-white/20 p-4 rounded-2xl flex justify-between items-center">
        <span className="font-bold text-white uppercase tracking-widest text-xs">Visit Live Website</span>
        <div className="w-10 h-10 bg-cyan-500 rounded-full flex items-center justify-center text-white transform group-hover:rotate-45 transition-transform duration-300 shadow-[0_0_15px_rgba(34,211,238,0.5)]">
            <ArrowUpRight size={20} />
        </div>
      </div>
    </div>
    <div className="px-2">
      <span className="text-cyan-400 font-bold text-xs uppercase tracking-[0.2em] mb-2 block flex items-center gap-2">
        <Sparkles size={12}/> {category}
      </span>
      <h3 className="text-3xl font-bold text-white group-hover:text-cyan-300 transition-colors">{title}</h3>
    </div>
  </a>
);
