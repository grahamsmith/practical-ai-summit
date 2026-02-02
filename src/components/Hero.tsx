import React from 'react';
import { motion } from 'motion/react';
import { Calendar, MapPin, ArrowRight } from 'lucide-react';
import { ImageWithFallback } from './figma/ImageWithFallback';

export function Hero() {
  return (
    <section className="relative min-h-[90vh] flex flex-col items-center justify-center pt-24 overflow-hidden px-6">
      {/* Background Decor */}
      <div className="absolute inset-0 z-0 opacity-20">
        <ImageWithFallback 
          src="https://images.unsplash.com/photo-1761740533449-b8d4385e60b0?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb2Rlcm4lMjBhcnRpZmljaWFsJTIwaW50ZWxsaWdlbmNlJTIwYWJzdHJhY3QlMjBuZXVyYWwlMjBuZXR3b3JrfGVufDF8fHx8MTc3MDA2NjkwM3ww&ixlib=rb-4.1.0&q=80&w=1080" 
          alt="Abstract AI Grid"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-linear-to-b from-neutral-950 via-transparent to-neutral-950" />
      </div>

      <div className="relative z-10 max-w-5xl text-center space-y-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <span className="inline-block px-4 py-1 rounded-full border border-neutral-700 bg-neutral-900/50 text-neutral-400 text-xs font-bold tracking-[0.2em] uppercase mb-6">
            The AI Event Nottingham
          </span>
          <h1 className="text-6xl md:text-8xl font-black tracking-tighter leading-[0.9]">
            PRACTICAL <br />
            <span className="text-yellow-400">AI SUMMIT</span>
          </h1>
        </motion.div>

        <motion.p 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="text-xl md:text-2xl text-neutral-400 max-w-2xl mx-auto font-light leading-relaxed"
        >
          No hype. No philosophy. Just real-world workflows, tools, and experiences to work better and smarter.
        </motion.p>

        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="flex flex-col md:flex-row items-center justify-center gap-6 pt-4"
        >
          <div className="flex items-center gap-3 bg-neutral-900/50 border border-neutral-800 px-6 py-4 rounded-2xl">
            <Calendar className="w-5 h-5 text-yellow-400" />
            <div className="text-left">
              <p className="text-xs uppercase tracking-widest text-neutral-500 font-bold">Date</p>
              <p className="font-medium">Wed 11th Feb, 10:00 - 5:30</p>
            </div>
          </div>
          <div className="flex items-center gap-3 bg-neutral-900/50 border border-neutral-800 px-6 py-4 rounded-2xl">
            <MapPin className="w-5 h-5 text-yellow-400" />
            <div className="text-left">
              <p className="text-xs uppercase tracking-widest text-neutral-500 font-bold">Venue</p>
              <p className="font-medium">Nottingham, UK</p>
            </div>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="pt-8"
        >
          <a 
            href="#register" 
            className="group relative inline-flex items-center gap-3 bg-white text-black px-10 py-5 rounded-full text-lg font-bold hover:bg-yellow-400 transition-all duration-300"
          >
            Secure Your Spot
            <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
          </a>
        </motion.div>
      </div>
    </section>
  );
}
