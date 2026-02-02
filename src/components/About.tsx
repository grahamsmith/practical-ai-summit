import React from 'react';
import { motion } from 'motion/react';

export function About() {
  return (
    <section id="about" className="py-24 px-6 border-y border-neutral-900">
      <div className="max-w-4xl mx-auto space-y-12">
        <div className="grid md:grid-cols-[1fr_2fr] gap-12 items-start">
          <motion.h2 
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            className="text-4xl font-black tracking-tighter text-yellow-400"
          >
            REAL WORLD. <br />
            NOW.
          </motion.h2>
          <motion.div 
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            className="space-y-6 text-neutral-400 text-lg leading-relaxed"
          >
            <p>
              It’s becoming increasingly clear that the world around us is changing — and that the nature of the work we do is unlikely to ever look quite the same again. That’s a big shift, but it’s also a genuinely exciting one.
            </p>
            <p className="text-white font-medium">
              There’s a real opportunity here to work better and smarter, outsourcing grunt work to the machine whilst the human works on the stuff that only they can do. This session is about what's available, and how to do exactly that.
            </p>
            <p>
              The focus of the day will be very practical and grounded: real-world workflows, tools, and experiences. Most of us are already doing something with AI — the question is whether there’s a better way, a different approach, or something more suited to the work we actually do.
            </p>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
