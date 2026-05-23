import React from 'react';

export const Footer = () => (
  <div className="flex flex-col md:flex-row justify-between items-center pt-8 border-t border-white/10 text-gray-500 text-sm font-semibold tracking-wider gap-4">
    <p>© {new Date().getFullYear()} TECHCRAFT.</p>
    <p>PROUDLY DEVELOPED BY GAURAV.</p>
    <div className="flex gap-6">
       <a href="#" className="hover:text-cyan-400 transition-colors">LinkedIn</a>
       <a href="#" className="hover:text-cyan-400 transition-colors">Twitter</a>
    </div>
  </div>
);
