import React from 'react';
import { motion } from 'framer-motion';
import { ExternalLink, Calendar } from 'lucide-react';

const Media = () => {
  const articles = [
    {
      source: "Dainik Jagran",
      title: "Local Innovation Team Wins National Hackathon with AI Security Solution",
      date: "Oct 2025",
      desc: "Debuggers Squad's project 'Argus' highlighted for its impact on banking security systems.",
      image: "https://images.unsplash.com/photo-1504711434969-e33886168f5c?auto=format&fit=crop&q=80&w=800"
    },
    {
      source: "Hindustan",
      title: "Students Develop Low-Cost Bio-Signal Kit for Rural Healthcare",
      date: "Dec 2025",
      desc: "NeuroPulseAI recognized as a breakthrough in affordable medical diagnostic tools.",
      image: "https://images.unsplash.com/photo-1585241936939-be4099591252?auto=format&fit=crop&q=80&w=800"
    }
  ];

  return (
    <section id="media" className="py-24">
      <div className="container mx-auto px-6">
        <div className="mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">Media & <span className="text-gradient">Recognition</span></h2>
          <p className="text-slate-400">Our journey and innovations covered by leading publications.</p>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          {articles.map((article, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, x: index % 2 === 0 ? -30 : 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="glass-card flex flex-col md:flex-row overflow-hidden group"
            >
              <div className="md:w-2/5 relative overflow-hidden">
                <img 
                  src={article.image} 
                  alt={article.source} 
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-primary/20 mix-blend-overlay"></div>
              </div>
              <div className="p-8 md:w-3/5">
                <div className="flex items-center justify-between mb-4">
                  <span className="px-3 py-1 rounded bg-primary/10 text-primary text-xs font-bold uppercase">{article.source}</span>
                  <div className="flex items-center gap-2 text-slate-500 text-xs">
                    <Calendar size={14} />
                    {article.date}
                  </div>
                </div>
                <h3 className="text-2xl font-bold mb-4 group-hover:text-primary transition-colors">{article.title}</h3>
                <p className="text-slate-400 text-sm leading-relaxed mb-6">
                  {article.desc}
                </p>
                <button className="flex items-center gap-2 text-primary font-bold text-sm">
                  Read Full Article <ExternalLink size={14} />
                </button>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Media;
