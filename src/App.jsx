import React from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { Services } from './components/Services';
import { Industries } from './components/Industries';
import { Portfolio } from './components/Portfolio';
import { Contact } from './components/Contact';

export default function App() {
  return (
    <div className="min-h-screen font-sans bg-[#0a0f1c] text-white selection:bg-cyan-500 selection:text-black overflow-hidden scroll-smooth">
      
      {/* Global Background Effects for Dark Theme */}
      <div className="fixed inset-0 z-0 pointer-events-none">
        <div className="absolute top-[-10%] right-[-5%] w-[600px] h-[600px] bg-blue-600/10 rounded-full blur-[150px]"></div>
        <div className="absolute bottom-[-10%] left-[-10%] w-[600px] h-[600px] bg-cyan-500/10 rounded-full blur-[150px]"></div>
      </div>

      <Navbar />
      <Hero />
      <Services />
      <Industries />
      <Portfolio />
      <Contact />

    </div>
  );
}