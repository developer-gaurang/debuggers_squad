import React, { Suspense } from 'react';
import { motion } from 'framer-motion';
import { Shield, Activity, Zap, Code, ChevronDown } from 'lucide-react';

const Hero = () => {
  return (
    <section id="home" className="relative min-h-screen pt-24 sm:pt-28 md:pt-32 pb-12 sm:pb-16 md:pb-20 overflow-hidden flex items-center">
      {/* Background Effects */}
      <div className="bg-grid absolute inset-0 z-0 opacity-40"></div>
      <div className="glow-blob w-[300px] h-[300px] sm:w-[400px] sm:h-[400px] md:w-[500px] md:h-[500px] lg:w-[600px] lg:h-[600px] bg-primary/20 -top-20 -left-20"></div>
      <div className="glow-blob w-[300px] h-[300px] sm:w-[400px] sm:h-[400px] md:w-[500px] md:h-[500px] lg:w-[600px] lg:h-[600px] bg-secondary/20 -bottom-20 -right-20"></div>

      <div className="container mx-auto px-4 sm:px-6 relative z-10">
        <div className="grid lg:grid-cols-2 gap-8 md:gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
          >
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="inline-flex items-center gap-2 px-3 sm:px-4 py-1.5 sm:py-2 rounded-full bg-foreground/5 border border-foreground/10 text-[10px] sm:text-xs font-bold tracking-widest uppercase text-primary mb-4 sm:mb-6 md:mb-8"
            >
              <Zap className="w-3 h-3 fill-primary" />
              <span>World-Class Innovation Team</span>
            </motion.div>

            <h1 className="text-4xl xs:text-5xl sm:text-6xl md:text-7xl lg:text-8xl xl:text-9xl font-black tracking-tighter mb-3 sm:mb-4 md:mb-6 leading-[0.85] sm:leading-[0.8] text-foreground flex items-center gap-2 sm:gap-4 flex-wrap">
              DEBUGGERS
              <br className="hidden md:block" />
              <span className="text-gradient drop-shadow-[0_0_30px_rgba(0,210,255,0.3)]">SQUAD</span>
            </h1>

            <h2 className="text-lg sm:text-xl md:text-2xl lg:text-3xl font-bold mb-4 sm:mb-6 md:mb-8 text-foreground/80 tracking-tight">
              Building AI + IoT Solutions for Real-World Impact
            </h2>

            <p className="text-sm sm:text-base md:text-lg text-foreground/60 mb-6 sm:mb-8 md:mb-12 max-w-xl leading-relaxed font-medium">
              We are a student-led innovation team creating intelligent security systems,
              affordable healthcare technology, bio-signal analysis tools, and
              AI-powered developer solutions.
            </p>

            <div className="flex flex-wrap gap-3 sm:gap-4 md:gap-6">
              <a href="#projects" className="btn-primary group">
                <span className="relative z-10 flex items-center gap-2 text-white">
                  View Projects <Zap size={18} className="fill-white" />
                </span>
              </a>
              <a href="#contact" className="btn-secondary text-foreground">
                Contact Team
              </a>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 1, ease: "easeOut" }}
            className="relative"
            data-scroll
            data-scroll-speed="0.05"
          >
            {/* Main Visual */}
            <div className="relative z-10 w-full h-full flex justify-center items-center">
              <div className="absolute -inset-4 bg-gradient-to-r from-primary to-secondary blur-[100px] opacity-30 animate-pulse rounded-full pointer-events-none"></div>
              <motion.div
                animate={{ y: [-15, 15, -15] }}
                transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
                className="relative z-10 flex items-center justify-center"
                style={{
                  filter: 'drop-shadow(0 0 40px rgba(0,210,255,0.5)) drop-shadow(0 0 80px rgba(139,92,246,0.3))',
                }}
              >
                <img
                  src="/assets/logo1.png"
                  alt="Debuggers Squad Logo"
                  className="w-[220px] sm:w-[280px] md:w-[360px] lg:w-[440px]"
                />
              </motion.div>
            </div>


          </motion.div>
        </div>
      </div>

      <motion.div
        animate={{ y: [0, 10, 0] }}
        transition={{ duration: 2, repeat: Infinity }}
        className="absolute bottom-6 sm:bottom-8 md:bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-foreground/40 hidden sm:flex"
      >
        <span className="text-[10px] uppercase tracking-[0.3em] font-black">Scroll</span>
        <ChevronDown size={16} />
      </motion.div>
    </section>
  );
};

export default Hero;
