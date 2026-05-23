import React from 'react';

export const IndustryCard = ({ title, image, icon: Icon }) => (
  <div className="group relative h-72 md:h-80 rounded-3xl overflow-hidden cursor-pointer border border-white/10 hover:border-blue-500/50 transition-all duration-500">
    <img src={image} alt={title} className="absolute inset-0 w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-700 opacity-60 group-hover:opacity-100" />
    <div className="absolute inset-0 bg-gradient-to-t from-[#0a0f1c] via-[#0a0f1c]/60 to-transparent transition-opacity duration-300"></div>
    
    <div className="absolute inset-0 p-6 flex flex-col justify-end">
      <div className="translate-y-4 group-hover:translate-y-0 transition-transform duration-300">
        <div className="w-12 h-12 bg-white/10 backdrop-blur-md rounded-2xl border border-white/20 flex items-center justify-center text-white mb-4 group-hover:scale-110 group-hover:bg-blue-600 transition-all duration-300">
          <Icon size={24} />
        </div>
        <h3 className="text-2xl font-bold text-white mb-2">{title}</h3>
        <div className="w-10 h-1 bg-cyan-400 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-300 delay-100 shadow-[0_0_10px_rgba(34,211,238,0.5)]"></div>
      </div>
    </div>
  </div>
);
