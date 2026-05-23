import React from 'react';
import { MapPin, Phone, ArrowRight } from 'lucide-react';
import { FadeInSection } from './FadeInSection';
import { Footer } from './Footer';

export const Contact = () => (
  <section id="contact" className="relative z-10 pt-32 pb-16 text-white border-t border-white/10 bg-[#0a0f1c]">
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 mb-24">
        <FadeInSection>
          <h2 className="text-5xl md:text-7xl font-black tracking-tighter mb-8 leading-[1.1]">
            Got a project <br/><span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-cyan-300">in mind?</span>
          </h2>
          <p className="text-xl text-gray-400 max-w-md font-light mb-8">
            Gearing your company through an innovative strategy. Let's discuss your custom project requirements.
          </p>
          
          <div className="space-y-6">
            <div className="flex items-center gap-4 bg-white/5 p-4 rounded-2xl border border-white/10 w-max pr-12">
              <div className="w-12 h-12 rounded-full bg-blue-600/20 flex items-center justify-center text-cyan-400"><MapPin size={20}/></div>
              <div>
                <p className="text-xs text-gray-400 font-bold uppercase tracking-widest">Location</p>
                <p className="font-medium text-white">Salt Lake Sector V, Kolkata</p>
              </div>
            </div>
            <div className="flex items-center gap-4 bg-white/5 p-4 rounded-2xl border border-white/10 w-max pr-12">
              <div className="w-12 h-12 rounded-full bg-blue-600/20 flex items-center justify-center text-cyan-400"><Phone size={20}/></div>
              <div>
                <p className="text-xs text-gray-400 font-bold uppercase tracking-widest">Direct Line</p>
                <p className="font-medium text-white">+91 8404821060</p>
              </div>
            </div>
          </div>
        </FadeInSection>
        
        <FadeInSection delay="200">
           <div className="bg-white/5 border border-white/10 p-10 rounded-3xl backdrop-blur-md relative overflow-hidden">
              {/* Subtle glow behind form */}
              <div className="absolute top-0 right-0 w-64 h-64 bg-cyan-500/10 rounded-full blur-[80px]"></div>
              
              <h3 className="text-2xl font-bold mb-8 relative z-10">Send a message</h3>
              <form className="space-y-6 relative z-10" onSubmit={(e) => e.preventDefault()}>
                 <div>
                   <input type="text" placeholder="Your Name" aria-label="Your Name" className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-4 text-white focus:outline-none focus:border-cyan-400 focus:bg-white/10 transition-all placeholder-gray-500" />
                 </div>
                 <div>
                   <input type="email" placeholder="Email Address" aria-label="Email Address" className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-4 text-white focus:outline-none focus:border-cyan-400 focus:bg-white/10 transition-all placeholder-gray-500" />
                 </div>
                 <div>
                   <textarea placeholder="Project Details" aria-label="Project Details" rows="4" className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-4 text-white focus:outline-none focus:border-cyan-400 focus:bg-white/10 transition-all placeholder-gray-500 resize-none"></textarea>
                 </div>
                 <button className="bg-gradient-to-r from-blue-600 to-cyan-500 text-white w-full py-4 rounded-xl font-bold uppercase tracking-widest text-sm hover:shadow-[0_0_20px_rgba(34,211,238,0.4)] transition-all mt-4 flex justify-center items-center gap-2">
                   Send Inquiry <ArrowRight size={18}/>
                 </button>
              </form>
           </div>
        </FadeInSection>
      </div>
      
      <Footer />
    </div>
  </section>
);
