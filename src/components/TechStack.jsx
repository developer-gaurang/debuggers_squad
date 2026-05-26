import React from 'react';
import { motion } from 'framer-motion';

const TechStack = () => {
  const techs = [
    { name: "Python", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/python/python-original.svg" },
    { name: "Java", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/java/java-original.svg" },
    { name: "Machine Learning", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/tensorflow/tensorflow-original.svg" },
    { name: "Computer Vision", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/pytorch/pytorch-original.svg" },
    { name: "OpenCV", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/opencv/opencv-original.svg" },
    { name: "FastAPI", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/fastapi/fastapi-original.svg" },
    { name: "Streamlit", icon: "https://cdn.simpleicons.org/streamlit/FF4B4B" },
    { name: "React", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/react/react-original.svg" },
    { name: "Next.js", icon: "https://cdn.simpleicons.org/nextdotjs/white" },
    { name: "Tailwind CSS", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/tailwindcss/tailwindcss-original.svg" },
    { name: "Arduino", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/arduino/arduino-original.svg" },
    { name: "ESP32", icon: "https://cdn.simpleicons.org/espressif/E7352C" },
    { name: "IoT", icon: "https://cdn.simpleicons.org/mqtt/660066" },
    { name: "Data Science", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/pandas/pandas-original.svg" },
    { name: "Signal Processing", icon: "https://cdn.simpleicons.org/scipy/0054A6" },
    { name: "Cybersecurity", icon: "https://cdn.simpleicons.org/kalilinux/557C94" }
  ];

  return (
    <section id="techstack" className="py-24 relative">
      <div className="container mx-auto px-6 mb-16">
        <div className="max-w-3xl mx-auto text-center">
          <h2 className="text-4xl font-bold mb-6">Our <span className="text-gradient">Tech Stack</span></h2>
          <p className="text-slate-400 text-lg">
            We leverage a wide array of modern technologies to build high-performance, 
            intelligent, and scalable solutions.
          </p>
        </div>
      </div>

      {/* Interactive Tech Stack Marquee */}
      <div className="w-full overflow-hidden relative py-16 group">
        <div className="absolute inset-0 bg-gradient-to-r from-background via-transparent to-background z-10 pointer-events-none w-full h-full"></div>
        
        {/* Pause animation on hover */}
        <div className="flex whitespace-nowrap animate-marquee group-hover:[animation-play-state:paused] w-max">
          {[...Array(2)].map((_, i) => (
            <div key={i} className="flex items-center gap-20 px-10 w-max justify-around">
              {techs.map((tech) => (
                <div key={tech.name} className="relative flex items-center justify-center group/item cursor-pointer">
                  {/* Normal state (Outline Text) */}
                  <span className="text-4xl md:text-6xl font-bold text-transparent opacity-30 transition-all duration-500 group-hover/item:opacity-0" style={{ WebkitTextStroke: '1px rgba(255,255,255,0.6)' }}>
                    {tech.name.toUpperCase()}
                  </span>
                  
                  {/* Hover state with Logo and glowing text */}
                  <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover/item:opacity-100 transition-all duration-500 scale-75 group-hover/item:scale-100 gap-6">
                    <img src={tech.icon} alt={tech.name} className="w-12 h-12 md:w-16 md:h-16 object-contain filter drop-shadow-[0_0_20px_rgba(6,182,212,0.6)]" />
                    <span className="text-4xl md:text-6xl font-bold text-gradient-cyan drop-shadow-[0_0_15px_rgba(6,182,212,0.4)]">
                      {tech.name.toUpperCase()}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TechStack;
