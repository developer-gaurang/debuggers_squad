import React, { useRef } from 'react';
import { motion } from 'framer-motion';
import { ExternalLink, ChevronRight, Shield, Activity, Brain, Terminal } from 'lucide-react';

const ProjectCard = ({ project, index }) => {
  const cardRef = useRef(null);

  const handleMouseMove = (e) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    cardRef.current.style.setProperty('--mouse-x', `${x}px`);
    cardRef.current.style.setProperty('--mouse-y', `${y}px`);
  };

  return (
    <motion.div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.2 }}
      className="group relative glass-card overflow-hidden card-glow"
    >
      <div className="aspect-[16/10] sm:aspect-[16/10] overflow-hidden relative">
        <img 
          src={project.image} 
          alt={project.title} 
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-1000"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-background via-background/40 to-transparent"></div>
        
        {/* Project Tag */}
        <div className="absolute top-3 left-3 sm:top-4 sm:left-4 md:top-6 md:left-6 px-3 sm:px-4 py-1.5 sm:py-2 rounded-full bg-background/60 backdrop-blur-md border border-foreground/10 text-[8px] sm:text-[10px] font-black uppercase tracking-widest text-primary">
          {project.tagline}
        </div>
      </div>

      <div className="p-5 sm:p-6 md:p-8 lg:p-10 relative">
        <div className="flex items-center gap-4 mb-6">
          <div className={`w-10 h-10 sm:w-12 sm:h-12 md:w-14 md:h-14 rounded-xl sm:rounded-2xl flex items-center justify-center ${project.iconBg} border border-foreground/10 shadow-lg`}>
            {project.icon}
          </div>
          <h3 className="text-xl sm:text-2xl md:text-3xl lg:text-4xl font-black group-hover:text-primary transition-colors tracking-tighter text-foreground">{project.title}</h3>
        </div>
        
        <p className="text-foreground/60 mb-4 sm:mb-6 md:mb-8 leading-relaxed text-sm sm:text-base md:text-lg font-medium">
          {project.description}
        </p>

        <div className="flex flex-wrap gap-1.5 sm:gap-2 mb-5 sm:mb-8 md:mb-10">
          {project.features.map((feature, i) => (
            <span key={i} className="px-2.5 sm:px-3 md:px-4 py-1 sm:py-1.5 rounded-md sm:rounded-lg bg-foreground/5 border border-foreground/10 text-[8px] sm:text-[10px] font-bold uppercase tracking-wider text-foreground/70 group-hover:border-primary/30 transition-colors">
              {feature}
            </span>
          ))}
        </div>

        <div className="flex items-center justify-between pt-4 sm:pt-6 border-t border-foreground/10">
          <button className="flex items-center gap-2 text-[10px] sm:text-xs font-black uppercase tracking-widest text-foreground hover:text-primary transition-colors group/btn">
            View Case Study <ChevronRight className="w-4 h-4 group-hover/btn:translate-x-1 transition-transform" />
          </button>
          <div className="flex gap-4">
            <div className="w-10 h-10 rounded-xl bg-foreground/5 border border-foreground/10 flex items-center justify-center hover:bg-primary/20 hover:border-primary/50 cursor-pointer transition-all">
              <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="currentColor" className="text-foreground/40 hover:text-primary">
                <path d="M12 0C5.374 0 0 5.373 0 12c0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23A11.509 11.509 0 0 1 12 5.803c1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576C20.566 21.797 24 17.3 24 12c0-6.627-5.373-12-12-12z"/>
              </svg>
            </div>
            <div className="w-10 h-10 rounded-xl bg-foreground/5 border border-foreground/10 flex items-center justify-center hover:bg-primary/20 hover:border-primary/50 cursor-pointer transition-all">
              <ExternalLink size={18} className="text-foreground/40 hover:text-primary" />
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  );
};

const Projects = () => {
  const projects = [
    {
      title: "Argus",
      tagline: "AI + IoT Security",
      description: "An intelligent surveillance and threat-response system for ATMs and jewelry shops using AI video analytics and real-time alert systems.",
      image: "/assets/argus.png",
      icon: <Shield className="text-cyan-400 w-7 h-7" />,
      iconBg: "bg-cyan-500/20",
      features: ["Weapon Detection", "Risk Score", "GSM Alerts", "Door Control"],
    },
    {
      title: "NeuroPulse",
      tagline: "Bio-Signal Healthcare",
      description: "A low-cost healthcare and research platform for EEG, ECG, and EMG monitoring with real-time dashboards and AI-assisted clinical reports.",
      image: "/assets/neuropulse.png",
      icon: <Activity className="text-violet-400 w-7 h-7" />,
      iconBg: "bg-violet-500/20",
      features: ["EEG Analysis", "ECG Monitoring", "EMG Tracking", "AI Reports"],
    },
    {
      title: "BrainWave",
      tagline: "Cognitive Analysis",
      description: "A brain-signal analysis tool that processes EEG data using frequency band analysis to calculate focus, calmness, and cognitive load.",
      image: "/assets/hero.png",
      icon: <Brain className="text-accent w-7 h-7" />,
      iconBg: "bg-accent/20",
      features: ["Focus Score", "Stress Score", "Real-Time EEG", "Alpha/Beta/Delta"],
    },
    {
      title: "CodeScope",
      tagline: "AI Repository Analyzer",
      description: "An AI-powered repository analyzer that scans codebases, detects tech stacks, generates dependency graphs, and explains architecture.",
      image: "/assets/codescope.png",
      icon: <Terminal className="text-emerald-400 w-7 h-7" />,
      iconBg: "bg-emerald-500/20",
      features: ["Repo Scanning", "Dependency Graph", "AI Summary", "Tech Stack"],
    }
  ];

  return (
    <section id="projects" className="py-16 sm:py-20 md:py-24 lg:py-32 relative">
      <div className="container mx-auto px-6">
        <div className="max-w-3xl mb-20">
          <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-black mb-3 sm:mb-4 md:mb-6 tracking-tighter uppercase text-foreground">Flagship <span className="text-gradient">Projects</span></h2>
          <p className="text-foreground/60 text-sm sm:text-base md:text-lg lg:text-xl font-medium">Innovative prototypes pushing the boundaries of AI, IoT, and Signal Processing.</p>
        </div>

        <div className="grid md:grid-cols-2 gap-6 sm:gap-8 md:gap-10 lg:gap-12">
          {projects.map((project, index) => (
            <ProjectCard key={index} project={project} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;
