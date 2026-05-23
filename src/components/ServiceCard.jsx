import React from 'react';
import { Check } from 'lucide-react';

export const ServiceCard = ({ number, title, description, features, icon: Icon, image }) => (
  <div className="bg-white/5 border border-white/10 hover:border-blue-500/50 hover:bg-white/10 hover:shadow-[0_0_30px_rgba(59,130,246,0.15)] transition-all duration-500 group rounded-3xl relative overflow-hidden flex flex-col h-full backdrop-blur-sm">
    <div className="h-56 overflow-hidden relative">
      <div className="absolute inset-0 bg-[#0a0f1c]/60 group-hover:bg-transparent transition-colors duration-500 z-10"></div>
      <img src={image} alt={title} className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-700 opacity-80 group-hover:opacity-100" />
    </div>
    <div className="p-8 flex-grow flex flex-col">
      <div className="flex justify-between items-start mb-6 -mt-16 relative z-20">
        <div className="w-16 h-16 bg-gradient-to-br from-blue-600 to-cyan-400 text-white rounded-2xl flex items-center justify-center shadow-lg shadow-blue-900/50 group-hover:scale-110 transition-transform duration-500">
          <Icon size={32} />
        </div>
        <div className="text-white/10 font-black text-6xl group-hover:text-white/20 transition-colors duration-500">{number}</div>
      </div>
      
      <h3 className="text-2xl font-bold text-white mb-4 group-hover:text-cyan-400 transition-colors">{title}</h3>
      <p className="text-gray-400 mb-6 leading-relaxed flex-grow">{description}</p>
      
      <ul className="space-y-3 mb-8 border-t border-white/10 pt-6">
        {features.map((feature, idx) => (
          <li key={idx} className="flex items-center text-sm font-medium text-gray-300">
            <Check className="text-cyan-400 w-4 h-4 mr-3 font-bold" /> {feature}
          </li>
        ))}
      </ul>
    </div>
  </div>
);
