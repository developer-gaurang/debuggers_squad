import React from 'react';
import { motion } from 'framer-motion';

const HackathonIcon = ({ isHovered }) => {
  return (
    <svg 
      width="32" 
      height="32" 
      viewBox="0 0 24 24" 
      fill="none" 
      stroke="currentColor" 
      strokeWidth="2" 
      strokeLinecap="round" 
      strokeLinejoin="round" 
      className="text-primary w-8 h-8"
      style={{ overflow: "visible" }}
    >
      {/* Back User */}
      <motion.g
        animate={isHovered ? {
          x: [0, 4, -4, 0],
        } : {
          x: 0,
        }}
        transition={{
          duration: 0.8,
          ease: "easeInOut",
        }}
      >
        <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
        <circle cx="9" cy="7" r="4" />
      </motion.g>

      {/* Front User */}
      <motion.g
        animate={isHovered ? {
          x: [0, -4, 4, 0],
        } : {
          x: 0,
        }}
        transition={{
          duration: 0.8,
          ease: "easeInOut",
        }}
      >
        <path d="M22 21v-2a4 4 0 0 0-3-3.87" />
        <path d="M16 3.13a4 4 0 0 1 0 7.75" />
      </motion.g>
    </svg>
  );
};

const LightbulbIcon = ({ isHovered }) => {
  return (
    <svg 
      width="32" 
      height="32" 
      viewBox="0 0 24 24" 
      fill="none" 
      stroke="currentColor" 
      strokeWidth="2.5" 
      strokeLinecap="round" 
      strokeLinejoin="round" 
      className="text-secondary w-8 h-8"
      style={{ overflow: "visible" }}
    >
      {/* Lightbulb body */}
      <motion.path 
        d="M15 14c.2-1 .7-1.7 1.5-2.5 1-.9 1.5-2.2 1.5-3.5A5 5 0 0 0 8 8c0 1 .3 2.2 1.5 3.5.7.7 1.3 1.5 1.5 2.5"
        animate={isHovered ? { 
          fill: "rgba(234, 179, 8, 0.35)",
          stroke: "rgb(234, 179, 8)",
          filter: "drop-shadow(0 0 8px rgba(234, 179, 8, 0.8))"
        } : { 
          fill: "rgba(234, 179, 8, 0)",
          stroke: "currentColor",
          filter: "drop-shadow(0 0 0px rgba(234, 179, 8, 0))"
        }}
        transition={{ duration: 0.3 }}
      />
      {/* Filament lines */}
      <motion.path 
        d="M9 18h6" 
        animate={isHovered ? { stroke: "rgb(234, 179, 8)" } : { stroke: "currentColor" }}
        transition={{ duration: 0.3 }}
      />
      <motion.path 
        d="M10 22h4" 
        animate={isHovered ? { stroke: "rgb(234, 179, 8)" } : { stroke: "currentColor" }}
        transition={{ duration: 0.3 }}
      />

      {/* Rays */}
      <motion.g
        style={{ transformOrigin: "12px 8px", transformBox: "view-box" }}
        animate={isHovered ? { 
          scale: [1, 1.25, 1.2],
          opacity: 1
        } : { 
          scale: 1,
          opacity: 0
        }}
        transition={{ 
          duration: 0.4,
          ease: "easeOut"
        }}
      >
        <motion.line 
          x1="12" y1="2.5" x2="12" y2="0.5" 
          animate={isHovered ? { stroke: "rgb(234, 179, 8)", strokeWidth: 2.5 } : { stroke: "currentColor" }}
        />
        <motion.line 
          x1="16.2" y1="3.8" x2="18.3" y2="1.7" 
          animate={isHovered ? { stroke: "rgb(234, 179, 8)", strokeWidth: 2.5 } : { stroke: "currentColor" }}
        />
        <motion.line 
          x1="17.5" y1="8" x2="19.5" y2="8" 
          animate={isHovered ? { stroke: "rgb(234, 179, 8)", strokeWidth: 2.5 } : { stroke: "currentColor" }}
        />
        <motion.line 
          x1="7.8" y1="3.8" x2="5.7" y2="1.7" 
          animate={isHovered ? { stroke: "rgb(234, 179, 8)", strokeWidth: 2.5 } : { stroke: "currentColor" }}
        />
        <motion.line 
          x1="6.5" y1="8" x2="4.5" y2="8" 
          animate={isHovered ? { stroke: "rgb(234, 179, 8)", strokeWidth: 2.5 } : { stroke: "currentColor" }}
        />
      </motion.g>
    </svg>
  );
};

const TargetTickIcon = ({ isHovered }) => {
  const [showTick, setShowTick] = React.useState(false);

  React.useEffect(() => {
    if (isHovered) {
      setShowTick(true);
      const timer = setTimeout(() => {
        setShowTick(false);
      }, 1500);
      return () => clearTimeout(timer);
    } else {
      setShowTick(false);
    }
  }, [isHovered]);

  return (
    <svg 
      width="32" 
      height="32" 
      viewBox="0 0 24 24" 
      fill="none" 
      stroke="currentColor" 
      strokeWidth="2" 
      strokeLinecap="round" 
      strokeLinejoin="round" 
      className="text-accent w-8 h-8"
    >
      {/* Outer Circle */}
      <motion.circle 
        cx="12" cy="12" r="10"
        animate={{
          scale: showTick ? 0 : 1,
          opacity: showTick ? 0 : 1,
          rotate: showTick ? -90 : 0
        }}
        transition={{ duration: 0.35, ease: "easeInOut" }}
      />
      {/* Middle Circle */}
      <motion.circle 
        cx="12" cy="12" r="6"
        animate={{
          scale: showTick ? 0 : 1,
          opacity: showTick ? 0 : 1,
          rotate: showTick ? -90 : 0
        }}
        transition={{ duration: 0.3, ease: "easeInOut" }}
      />
      {/* Inner Circle */}
      <motion.circle 
        cx="12" cy="12" r="2"
        animate={{
          scale: showTick ? 0 : 1,
          opacity: showTick ? 0 : 1,
          rotate: showTick ? -90 : 0
        }}
        transition={{ duration: 0.25, ease: "easeInOut" }}
      />

      {/* Tick Path */}
      <motion.path 
        d="M20 6 9 17 4 12"
        initial={{ pathLength: 0, opacity: 0 }}
        animate={{
          pathLength: showTick ? 1 : 0,
          opacity: showTick ? 1 : 0
        }}
        transition={{ 
          pathLength: { duration: 0.4, ease: "easeOut", delay: showTick ? 0.15 : 0 },
          opacity: { duration: 0.2, delay: showTick ? 0.15 : 0 }
        }}
      />
    </svg>
  );
};

const HighlightCard = ({ item, index }) => {
  const [isHovered, setIsHovered] = React.useState(false);

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.2 }}
      whileHover={{ y: -10 }}
      onHoverStart={() => setIsHovered(true)}
      onHoverEnd={() => setIsHovered(false)}
      className="glass-card p-5 sm:p-6 md:p-8 group"
    >
      <div className="w-12 h-12 sm:w-14 sm:h-14 md:w-16 md:h-16 rounded-xl sm:rounded-2xl bg-foreground/5 flex items-center justify-center mb-4 sm:mb-6 group-hover:scale-110 transition-transform duration-500">
        {index === 0 && <HackathonIcon isHovered={isHovered} />}
        {index === 1 && <LightbulbIcon isHovered={isHovered} />}
        {index === 2 && <TargetTickIcon isHovered={isHovered} />}
      </div>
      <h3 className="text-lg sm:text-xl md:text-2xl font-bold mb-2 sm:mb-4 text-foreground">{item.title}</h3>
      <p className="text-sm sm:text-base text-foreground/60 leading-relaxed font-medium">
        {item.desc}
      </p>
    </motion.div>
  );
};

const About = () => {
  const highlights = [
    {
      title: "Hackathon Builders",
      desc: "Frequent participants and winners in national-level hackathons across India."
    },
    {
      title: "AI + IoT Innovators",
      desc: "Blending artificial intelligence with embedded systems to create smart hardware."
    },
    {
      title: "Real-World Problem Solvers",
      desc: "Developing practical prototypes that solve security and healthcare challenges."
    }
  ];

  return (
    <section id="about" className="py-12 sm:py-16 md:py-20 lg:py-24 relative overflow-hidden">
      <div className="container mx-auto px-6">
        <div className="max-w-4xl mx-auto text-center mb-10 sm:mb-14 md:mb-20">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold mb-4 sm:mb-6 text-foreground"
          >
            Who <span className="text-gradient">We Are</span>
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-sm sm:text-base md:text-lg lg:text-xl text-foreground/60 leading-relaxed font-medium"
          >
            Debuggers Squad is a passionate student innovation team focused on building 
            practical and impactful technology solutions using Artificial Intelligence, 
            IoT, Computer Vision, Data Science, Embedded Systems, and Signal Processing. 
            We participate in national-level hackathons, develop real-world prototypes, 
            and work on projects that solve problems in security, healthcare, automation, 
            and intelligent systems.
          </motion.p>
        </div>

        <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-4 sm:gap-6 md:gap-8">
          {highlights.map((item, index) => (
            <HighlightCard key={index} item={item} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default About;
