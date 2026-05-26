import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const Gallery = () => {
  const [selectedIndex, setSelectedIndex] = useState(null);

  const photos = [
    { src: "/assets/gallery_night_award.png", span: "md:col-span-2 md:row-span-2", label: "Jagriti '26 Hackathon Win", position: "object-center" },
    { src: "/assets/gallery_yukti.png", span: "md:col-span-1 md:row-span-1", label: "yuKti Hackathon Victory", position: "object-center" },
    { src: "/assets/gallery_trophy.png", span: "md:col-span-1 md:row-span-2", label: "Serve-Smart Hackathon Trophy", position: "object-center" },
    { src: "/assets/gallery_laptop_eeg.jpg", span: "md:col-span-1 md:row-span-1", label: "Brainwave Prototype Testing", position: "object-center" },
    { src: "/assets/gallery_trae.png", span: "md:col-span-2 md:row-span-1", label: "TRAE Re{Vibe} Winners", position: "object-top" },
    { src: "/assets/gallery_neuropulse_demo.jpg", span: "md:col-span-2 md:row-span-2", label: "Demonstrating NuroPulse AI", position: "object-center" },
    { src: "/assets/gallery_eeg_subject.png", span: "md:col-span-1 md:row-span-1", label: "Real-time EEG Data Acquisition", position: "object-[center_10%]" },
    { src: "/assets/gallery_brainwave_close_up.png", span: "md:col-span-1 md:row-span-1", label: "EEG Signal Analysis & Testing", position: "object-center" },
    { src: "/assets/gallery_hackdiwas_award.png", span: "md:col-span-2 md:row-span-1", label: "Hackdiwas 3.0 Victory", position: "object-[center_12%]" },
    { src: "/assets/gallery_stage_team.png", span: "md:col-span-2 md:row-span-1", label: "Team Celebration on Stage", position: "object-top" },
  ];

  // Handle keyboard navigation for Lightbox
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (selectedIndex === null) return;
      if (e.key === 'ArrowLeft') {
        setSelectedIndex((prev) => (prev === 0 ? photos.length - 1 : prev - 1));
      } else if (e.key === 'ArrowRight') {
        setSelectedIndex((prev) => (prev === photos.length - 1 ? 0 : prev + 1));
      } else if (e.key === 'Escape') {
        setSelectedIndex(null);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [selectedIndex, photos.length]);

  const handlePrev = (e) => {
    e.stopPropagation();
    setSelectedIndex((prev) => (prev === 0 ? photos.length - 1 : prev - 1));
  };

  const handleNext = (e) => {
    e.stopPropagation();
    setSelectedIndex((prev) => (prev === photos.length - 1 ? 0 : prev + 1));
  };

  return (
    <section id="gallery" className="py-24 bg-black/40">
      <div className="container mx-auto px-6">
        <div className="mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">Innovation <span className="text-gradient">Gallery</span></h2>
          <p className="text-slate-400">A visual journey of our prototypes, wins, and team spirit. Click any image to view in full resolution.</p>
        </div>

        {/* Grid layout with increased row size for much better visibility */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 auto-rows-[260px]">
          {photos.map((photo, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.05 }}
              onClick={() => setSelectedIndex(index)}
              className={`relative overflow-hidden rounded-2xl group cursor-pointer border border-white/5 bg-slate-900/20 backdrop-blur-sm ${photo.span}`}
            >
              <img 
                src={photo.src} 
                alt={photo.label} 
                className={`w-full h-full object-cover transition-transform duration-700 group-hover:scale-105 ${photo.position}`}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/30 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex flex-col justify-end p-6">
                <span className="text-white font-bold text-lg translate-y-2 group-hover:translate-y-0 transition-transform duration-500">{photo.label}</span>
                <span className="text-slate-300 text-sm mt-1.5 flex items-center gap-2 translate-y-4 group-hover:translate-y-0 transition-transform duration-500 delay-75">
                  <svg className="w-4 h-4 text-cyan-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0zM10 7v6m3-3H7" />
                  </svg>
                  Click to view full image
                </span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Elegant Premium Lightbox Modal */}
      <AnimatePresence>
        {selectedIndex !== null && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/95 backdrop-blur-md p-4 md:p-8"
            onClick={() => setSelectedIndex(null)}
          >
            {/* Close Button */}
            <button 
              className="absolute top-6 right-6 text-white/70 hover:text-white bg-white/10 hover:bg-white/20 p-2.5 rounded-full transition-all duration-300 w-12 h-12 flex items-center justify-center backdrop-blur-sm border border-white/10 z-50"
              onClick={() => setSelectedIndex(null)}
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>

            {/* Prev Arrow */}
            <button 
              className="absolute left-4 md:left-8 text-white/70 hover:text-white bg-white/5 hover:bg-white/15 p-4 rounded-full transition-all duration-300 w-14 h-14 flex items-center justify-center backdrop-blur-sm border border-white/5 z-50"
              onClick={handlePrev}
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M15 19l-7-7 7-7" />
              </svg>
            </button>

            {/* Image & Caption Container */}
            <div className="max-w-5xl w-full max-h-[85vh] flex flex-col items-center justify-center" onClick={(e) => e.stopPropagation()}>
              <motion.img 
                key={selectedIndex}
                initial={{ opacity: 0, scale: 0.95, y: 10 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95, y: -10 }}
                transition={{ duration: 0.3, ease: "easeOut" }}
                src={photos[selectedIndex].src} 
                alt={photos[selectedIndex].label} 
                className="max-w-full max-h-[75vh] object-contain rounded-2xl shadow-[0_0_50px_rgba(0,0,0,0.8)] border border-white/10"
              />
              
              <motion.div 
                initial={{ opacity: 0, y: 5 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.15 }}
                className="mt-6 text-center bg-slate-900/60 backdrop-blur-md px-6 py-3 rounded-full border border-white/15 shadow-xl max-w-lg"
              >
                <h3 className="text-white text-lg md:text-xl font-semibold tracking-wide">{photos[selectedIndex].label}</h3>
                <p className="text-cyan-400 text-xs md:text-sm font-medium mt-1 uppercase tracking-widest">{selectedIndex + 1} of {photos.length}</p>
              </motion.div>
            </div>

            {/* Next Arrow */}
            <button 
              className="absolute right-4 md:right-8 text-white/70 hover:text-white bg-white/5 hover:bg-white/15 p-4 rounded-full transition-all duration-300 w-14 h-14 flex items-center justify-center backdrop-blur-sm border border-white/5 z-50"
              onClick={handleNext}
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M9 5l7 7-7 7" />
              </svg>
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};

export default Gallery;
