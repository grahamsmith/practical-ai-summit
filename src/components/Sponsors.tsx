import React from 'react';
import logoSystemLoco from 'figma:asset/5da1f3b0412a87fea1146b1c9dd62a6adc214691.png';

export function Sponsors() {
  return (
    <section id="sponsor" className="py-32 px-6 border-t border-neutral-900">
      <div className="max-w-7xl mx-auto text-center">
        <h3 className="text-xs uppercase tracking-[0.4em] font-black text-neutral-500 mb-12">Proudly Sponsored By</h3>
        <div className="flex flex-col items-center justify-center space-y-8">
          <div className="bg-white p-12 rounded-[2rem] shadow-2xl shadow-yellow-400/5 group hover:scale-105 transition-transform duration-500">
            <img 
              src={logoSystemLoco} 
              alt="System Loco Logo" 
              className="h-16 md:h-24 object-contain"
            />
          </div>
          <p className="text-neutral-500 max-w-sm mx-auto text-sm">
            Driving innovation in logistics and technology through practical application of intelligent systems.
          </p>
        </div>
      </div>
    </section>
  );
}
