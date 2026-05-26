import React from 'react';
import { Heart } from 'lucide-react';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="py-12 border-t border-white/5 relative z-10 bg-[#020617]">
      <div className="container mx-auto px-6">
        <div className="flex flex-col md:flex-row justify-between items-center gap-8 mb-12">
          <div className="flex items-center gap-3">
            <img src="/assets/logo1.png" alt="Debuggers Squad Logo" className="w-8 h-8 object-contain" />
            <div className="flex flex-col">
              <span className="text-lg font-black tracking-tighter text-white leading-none">DEBUGGERS</span>
              <span className="text-[10px] font-bold tracking-[0.2em] text-primary">SQUAD</span>
            </div>
          </div>

          <div className="flex flex-wrap justify-center gap-8 text-xs uppercase tracking-widest font-bold text-slate-500">
            <a href="#home" className="hover:text-primary transition-colors">Home</a>
            <a href="#about" className="hover:text-primary transition-colors">About</a>
            <a href="#achievements" className="hover:text-primary transition-colors">Achievements</a>
            <a href="#projects" className="hover:text-primary transition-colors">Projects</a>
            <a href="#team" className="hover:text-primary transition-colors">Team</a>
            <a href="#contact" className="hover:text-primary transition-colors">Contact</a>
          </div>
        </div>

        <div className="flex flex-col md:flex-row justify-between items-center gap-4 pt-8 border-t border-white/5 text-slate-500 text-[10px] uppercase tracking-[0.2em] font-bold">
          <p>© {currentYear} Debuggers Squad. Built for Innovation.</p>
          <p className="flex items-center gap-2">
            Built with <Heart size={10} className="text-primary fill-primary animate-pulse" /> by Gaurang Verma
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
