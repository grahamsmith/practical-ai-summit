import React from 'react';

export function Footer() {
  return (
    <footer className="py-12 px-6 bg-neutral-950 border-t border-neutral-900">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-8">
        <div className="text-lg font-black tracking-tighter">
          PRACTICAL <span className="text-yellow-400">AI</span>
        </div>
        
        <div className="flex gap-8 text-xs uppercase tracking-[0.2em] font-bold text-neutral-500">
          <a href="#" className="hover:text-white transition-colors">Privacy</a>
          <a href="#" className="hover:text-white transition-colors">Terms</a>
          <a href="#" className="hover:text-white transition-colors">Contact</a>
        </div>

        <div className="text-neutral-600 text-xs font-medium">
          © 2026 Practical AI Summit Nottingham. All rights reserved.
        </div>
      </div>
    </footer>
  );
}
