import React from 'react';
import { motion } from 'motion/react';
import { Zap, Cpu, MessageSquare, ShieldCheck } from 'lucide-react';

const topics = [
  {
    icon: Zap,
    title: "Day-to-day Realities",
    desc: "What’s actually working in practice, and what's just hype? We cut through the noise to find real value."
  },
  {
    icon: Cpu,
    title: "Advanced Tooling",
    desc: "Skills, Rules, Agents, and Progressive Disclosure. Mastering the interfaces of modern AI systems."
  },
  {
    icon: MessageSquare,
    title: "Context & Tokens",
    desc: "How are people actually managing tokens and managing context in professional workflows?"
  },
  {
    icon: ShieldCheck,
    title: "Quality Control",
    desc: "How is output quality being assessed, maintained, and delivered at scale in the real world."
  }
];

export function FocusAreas() {
  return (
    <section id="agenda" className="py-24 px-6 bg-neutral-900/30">
      <div className="max-w-7xl mx-auto">
        <div className="mb-16">
          <h2 className="text-xs uppercase tracking-[0.3em] font-black text-neutral-500 mb-2">The Focus</h2>
          <p className="text-4xl md:text-5xl font-black tracking-tight">Firmly on product and delivery.</p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {topics.map((topic, i) => (
            <motion.div
              key={topic.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
              className="group p-8 bg-neutral-950 border border-neutral-800 rounded-3xl hover:border-yellow-400/50 transition-colors"
            >
              <div className="w-12 h-12 rounded-2xl bg-yellow-400/10 flex items-center justify-center mb-6 group-hover:bg-yellow-400 transition-colors">
                <topic.icon className="w-6 h-6 text-yellow-400 group-hover:text-black transition-colors" />
              </div>
              <h3 className="text-xl font-bold mb-3">{topic.title}</h3>
              <p className="text-neutral-500 text-sm leading-relaxed">{topic.desc}</p>
            </motion.div>
          ))}
        </div>

        <div className="mt-16 p-8 border border-neutral-800 rounded-3xl bg-neutral-950/50 text-center">
          <p className="text-neutral-400 italic">
            "While there are plenty of interesting philosophical questions still worth discussing, this isn’t that meeting. This one is about what we can apply, now."
          </p>
        </div>
      </div>
    </section>
  );
}
