import React from 'react';
import { motion } from 'motion/react';
import { Send } from 'lucide-react';

export function Registration() {
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    alert("In a real app, this would register you via Supabase. We'll handle this in the next step!");
  };

  return (
    <section id="register" className="py-24 px-6 bg-yellow-400 text-black">
      <div className="max-w-4xl mx-auto">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div className="space-y-6">
            <h2 className="text-5xl font-black tracking-tighter leading-[0.9]">
              JOIN THE <br />
              CONVERSATION.
            </h2>
            <p className="text-black/70 text-lg">
              Registration is limited. Secure your place to get hands-on with the latest AI workflows in Nottingham.
            </p>
            <div className="pt-4 space-y-2">
              <div className="flex items-center gap-3">
                <div className="w-2 h-2 rounded-full bg-black" />
                <p className="font-bold">Wednesday 11th Feb</p>
              </div>
              <div className="flex items-center gap-3">
                <div className="w-2 h-2 rounded-full bg-black" />
                <p className="font-bold">10:00 AM — 5:30 PM</p>
              </div>
            </div>
          </div>

          <motion.form 
            onSubmit={handleSubmit}
            className="bg-black p-8 rounded-[2.5rem] space-y-4"
          >
            <div className="space-y-2">
              <label className="text-xs font-bold uppercase tracking-widest text-neutral-500 px-1">Full Name</label>
              <input 
                type="text" 
                required
                className="w-full bg-neutral-900 border-none rounded-2xl px-6 py-4 text-white placeholder:text-neutral-700 focus:ring-2 focus:ring-yellow-400 transition-all"
                placeholder="Jane Doe"
              />
            </div>
            <div className="space-y-2">
              <label className="text-xs font-bold uppercase tracking-widest text-neutral-500 px-1">Work Email</label>
              <input 
                type="email" 
                required
                className="w-full bg-neutral-900 border-none rounded-2xl px-6 py-4 text-white placeholder:text-neutral-700 focus:ring-2 focus:ring-yellow-400 transition-all"
                placeholder="jane@company.com"
              />
            </div>
            <div className="space-y-2">
              <label className="text-xs font-bold uppercase tracking-widest text-neutral-500 px-1">Role / Interest</label>
              <input 
                type="text" 
                className="w-full bg-neutral-900 border-none rounded-2xl px-6 py-4 text-white placeholder:text-neutral-700 focus:ring-2 focus:ring-yellow-400 transition-all"
                placeholder="e.g. Product Designer"
              />
            </div>
            <button 
              type="submit"
              className="w-full bg-yellow-400 hover:bg-white text-black font-black py-5 rounded-2xl flex items-center justify-center gap-3 transition-colors mt-4"
            >
              REGISTER NOW
              <Send className="w-5 h-5" />
            </button>
            <p className="text-[10px] text-center text-neutral-600 mt-4 leading-tight">
              By registering, you agree to receive event updates. Data is processed in accordance with our privacy policy.
            </p>
          </motion.form>
        </div>
      </div>
    </section>
  );
}
