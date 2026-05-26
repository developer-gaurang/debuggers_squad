import React, { useState, useEffect } from 'react';
import { motion, useInView } from 'framer-motion';
import { Trophy, Award, Star, Medal, Newspaper } from 'lucide-react';

const AnimatedCounter = ({ value, duration = 2 }) => {
  const [count, setCount] = useState(0);
  const ref = React.useRef(null);
  const isInView = useInView(ref, { once: true });

  useEffect(() => {
    if (isInView) {
      let start = 0;
      const end = parseInt(value);
      const increment = end / (duration * 60);
      const timer = setInterval(() => {
        start += increment;
        if (start >= end) {
          setCount(end);
          clearInterval(timer);
        } else {
          setCount(Math.floor(start));
        }
      }, 1000 / 60);
      return () => clearInterval(timer);
    }
  }, [isInView, value, duration]);

  return <span ref={ref}>{count}{value.includes('+') ? '+' : ''}</span>;
};

const Achievements = () => {
  const achievements = [
    {
      icon: <Trophy className="w-6 h-6 text-yellow-400" />,
      title: "National Hackathon Winner",
      org: "HackDiwas, United University",
      color: "border-yellow-500/50"
    },
    {
      icon: <Award className="w-6 h-6 text-primary" />,
      title: "Best Solution Winner",
      org: "TRAE Hackathon",
      color: "border-primary/50"
    },
    {
      icon: <Star className="w-6 h-6 text-accent" />,
      title: "2nd Runner Up",
      org: "Technex’26, IIT BHU",
      color: "border-accent/50"
    },
    {
      icon: <Medal className="w-6 h-6 text-secondary" />,
      title: "Top 15 Team",
      org: "Udbhav Hack 18, MNNIT Allahabad",
      color: "border-secondary/50"
    },
    {
      icon: <Newspaper className="w-6 h-6 text-emerald-400" />,
      title: "Featured in Dainik Jagran",
      org: "National Media Recognition",
      color: "border-emerald-500/50"
    },
    {
      icon: <Newspaper className="w-6 h-6 text-blue-400" />,
      title: "Featured in Hindustan",
      org: "National Media Recognition",
      color: "border-blue-500/50"
    }
  ];

  const stats = [
    { label: "Hackathons", value: "4+" },
    { label: "Major Projects", value: "5+" },
    { label: "Media Features", value: "2+" },
    { label: "Innovation Team", value: "1" }
  ];

  return (
    <section id="achievements" className="py-12 sm:py-16 md:py-20 lg:py-24 bg-background/20">
      <div className="container mx-auto px-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-8 sm:mb-12 md:mb-16 gap-6">
          <div>
            <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold mb-2 sm:mb-4 text-foreground">Achievements & <span className="text-gradient">Recognition</span></h2>
            <p className="text-foreground/60 max-w-xl text-sm sm:text-base md:text-lg">Our dedication to innovation has been recognized by top-tier institutions and national media outlets.</p>
          </div>
          
          <div className="flex flex-wrap gap-4 sm:gap-6 md:gap-8">
            {stats.map((stat, idx) => (
              <div key={idx} className="text-center">
                <div className="text-2xl sm:text-3xl md:text-4xl font-black text-primary mb-1">
                  <AnimatedCounter value={stat.value} />
                </div>
                <div className="text-xs uppercase tracking-widest text-foreground/40 font-bold">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
          {achievements.map((item, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className={`glass-card p-4 sm:p-5 md:p-6 border-l-4 ${item.color} hover:bg-foreground/5 transition-all cursor-default group`}
            >
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-lg sm:rounded-xl bg-foreground/5 flex items-center justify-center group-hover:rotate-12 transition-transform">
                  {item.icon}
                </div>
                <div>
                  <h3 className="text-base sm:text-lg md:text-xl font-bold mb-1 text-foreground">{item.title}</h3>
                  <p className="text-foreground/60 text-xs sm:text-sm font-medium">{item.org}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Achievements;
