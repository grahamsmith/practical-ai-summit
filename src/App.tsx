import React from 'react';
import { Hero } from './components/Hero';
import { About } from './components/About';
import { FocusAreas } from './components/FocusAreas';
import { Sponsors } from './components/Sponsors';
import { Registration } from './components/Registration';
import { Footer } from './components/Footer';

export default function App() {
  return (
    <div className="min-h-screen bg-neutral-950 text-neutral-100 selection:bg-yellow-400 selection:text-black font-sans">
      <nav className="fixed top-0 left-0 right-0 z-50 bg-neutral-950/80 backdrop-blur-md border-b border-neutral-800">
        <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
          <div className="text-xl font-black tracking-tighter">
            PRACTICAL <span className="text-yellow-400">AI</span>
          </div>
          <div className="hidden md:flex gap-8 text-sm font-medium uppercase tracking-widest text-neutral-400">
            <a href="#about" className="hover:text-white transition-colors">About</a>
            <a href="#agenda" className="hover:text-white transition-colors">Agenda</a>
            <a href="#sponsor" className="hover:text-white transition-colors">Sponsor</a>
            <a href="#register" className="bg-yellow-400 text-black px-4 py-1.5 rounded-full hover:bg-yellow-300 transition-colors">Register</a>
          </div>
        </div>
      </nav>

      <main>
        <Hero />
        <About />
        <FocusAreas />
        <Sponsors />
        <Registration />
      </main>

      <Footer />
    </div>
  );
}
