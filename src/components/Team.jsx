import React from 'react';
import { motion } from 'framer-motion';


const Team = () => {
  const members = [
    {
      name: "Aditya Kumar Singh",
      role: "Founder / AI + IoT Developer",
      bio: "Passionate about AI, IoT, healthcare technology, cybersecurity, signal processing, and building hackathon-winning real-world solutions.",
      image: "/assets/aditya-kumar-singh.png",
      links: { github: "https://github.com/adityakumarsingh", linkedin: "https://www.linkedin.com/company/debuggers-squad/" }
    },
    {
      name: "Prakriti Jaiswal",
      role: "Lead Developer / Researcher",
      bio: "Focusing on AI-driven signal processing and hardware integration. Expertise in embedded systems and data analytics.",
      image: "/assets/Prakrti Jaiswal.png",
      links: { github: "#", linkedin: "https://www.linkedin.com/company/debuggers-squad/" }
    },
    {
      name: "Gaurang Verma",
      role: "UI/UX & Frontend Lead",
      bio: "Creating immersive digital experiences with modern web technologies. Passionate about futuristic UI and smooth animations.",
      image: "/assets/gaurang-verma.png",
      links: { github: "#", linkedin: "https://www.linkedin.com/company/debuggers-squad/" }
    },
    {
      name: "Manas Tandon",
      role: "System Architect / Developer",
      bio: "Specializing in cloud integration, repository analysis, and building scalable backends for intelligent systems.",
      image: "/assets/manas-tandon.png",
      links: { github: "#", linkedin: "https://www.linkedin.com/company/debuggers-squad/" }
    }
  ];

  return (
    <section id="team" className="py-24 bg-background/40 relative">
      {/* Decorative Glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-primary/10 blur-[120px] rounded-full pointer-events-none"></div>

      <div className="container mx-auto px-6">
        <div className="mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4 text-foreground">Meet the <span className="text-gradient">Squad</span></h2>
          <p className="text-foreground/60">The brilliant minds behind Debuggers Squad's innovative solutions.</p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {members.map((member, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              whileHover={{ y: -10 }}
              className="glass-card group overflow-hidden hover:border-primary/50 hover:shadow-[0_0_30px_rgba(0,210,255,0.15)]"
            >
              <div className="aspect-square bg-foreground/5 relative overflow-hidden">
                <img 
                  src={member.image} 
                  alt={member.name} 
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
              </div>
              <div className="p-6">
                <h3 className="text-xl font-bold mb-1 group-hover:text-primary transition-colors text-foreground">{member.name}</h3>
                <p className="text-primary text-sm font-medium mb-3">{member.role}</p>
                <p className="text-foreground/60 text-sm leading-relaxed line-clamp-3 mb-4">
                  {member.bio}
                </p>
                <a
                  href={member.links.linkedin}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center justify-center w-9 h-9 rounded-lg bg-foreground/10 hover:bg-[#0077b5] transition-colors duration-300 text-foreground hover:text-white"
                >
                  <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 0 1-2.063-2.065 2.064 2.064 0 1 1 2.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
                  </svg>
                </a>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Team;
