import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Masonry from "react-masonry-css";
import "./projects.css";

// Import assets
import imgProject1 from "../../assets/project1.png"; 
import imgProject2 from "../../assets/project2.jpg";
import imgProject3 from "../../assets/project3.jpg";
import imgProject4 from "../../assets/project4.jpg";
import imgProject5 from "../../assets/project5.jpg";
import imgProject6 from "../../assets/project6.png"; 
import imgProject7 from "../../assets/project7.jpg";

export function Projects() {
  const [selectedId, setSelectedId] = useState(null);

  const projects = [
    { id: 1, title: "Scholarship Webinar", desc: "Poster design", image: imgProject1 },
    { id: 2, title: "DIAM", desc: "Conceptual visual art", image: imgProject2 },
    { id: 3, title: "Islamic Poster", desc: "Religious design", image: imgProject3 },
    { id: 4, title: "Ronaldo Art", desc: "Sports illustration", image: imgProject4 },
    { id: 5, title: "iPhone 17", desc: "Product marketing", image: imgProject5 },
    { id: 6, title: "Glow Up", desc: "Personal branding", image: imgProject6 },
    { id: 7, title: "Bakso Mindo", desc: "Food branding", image: imgProject7 },
  ];

  // UBAHAN UTAMA: Paksa minimal 2 kolom di layar terkecil (HP)
  const breakpointColumnsObj = {
    default: 4,
    1100: 3,
    700: 2,
    500: 2 // Sebelumnya 1, sekarang jadi 2 kolom agar tidak beruntun ke bawah
  };

  const activeProject = projects.find(p => p.id === selectedId);

  return (
    <motion.section 
      id="projects" 
      className="py-16 md:py-24 relative transition-colors duration-500 overflow-hidden"
    >
      {/* BG GLOW EFFECT */}
      <div className="absolute w-[300px] md:w-[600px] h-[300px] md:h-[600px] bg-red-500/10 dark:bg-red-500/5 blur-[80px] md:blur-[140px] rounded-full top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 -z-10" />

      {/* HEADER JUDUL */}
      <div className="relative w-full h-fit flex items-center mb-10">
        <div className="absolute inset-x-0 w-full h-[2px] md:h-[3px] bg-red-600 shadow-[0_0_15px_rgba(220,38,38,0.5)] z-0" />
        
        <div className="relative z-10 max-w-[80rem] mx-auto w-full px-4 md:px-6">
          <div className="inline-block px-6 md:px-10 py-2 bg-red-600 rounded-lg md:rounded-xl shadow-xl border border-red-500">
            <h2 className="text-[10px] md:text-sm font-black tracking-[0.3em] text-white uppercase italic">
              Projects
            </h2>
          </div>
        </div>
      </div>

      {/* CONTENT CONTAINER */}
      <div className="max-w-[80rem] mx-auto px-2 md:px-6">
        {/* BIG GLASS CONTAINER */}
        <div className="relative p-3 md:p-10 rounded-[2rem] md:rounded-[4rem] bg-white/40 dark:bg-black/40 backdrop-blur-xl border border-white/20 dark:border-white/10 shadow-2xl transition-colors">
          
          <Masonry
            breakpointCols={breakpointColumnsObj}
            className="my-masonry-grid"
            columnClassName="my-masonry-grid_column"
          >
            {projects.map((p) => (
              <motion.div
                key={p.id}
                layoutId={`card-container-${p.id}`}
                className="relative mb-3 md:mb-6 cursor-pointer group"
                onClick={() => setSelectedId(p.id)}
              >
                {/* Card Wrapper - Border dikecilkan di mobile */}
                <div className="relative rounded-[1.5rem] md:rounded-[2.5rem] bg-red-600 p-[2px] md:p-[3px] shadow-lg overflow-hidden transition-transform duration-300 hover:scale-[1.02]">
                  <div className="overflow-hidden rounded-[1.4rem] md:rounded-[2.3rem] bg-gray-200 dark:bg-neutral-900">
                    <motion.img
                      src={p.image}
                      layoutId={`img-${p.id}`}
                      className="w-full h-auto block object-cover transition-transform duration-500 group-hover:scale-110"
                    />
                  </div>

                  {/* Hover Overlay - Text size disesuaikan untuk mobile */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-4 md:p-8">
                      <h3 className="text-[8px] md:text-xs font-black text-white uppercase tracking-widest translate-y-2 group-hover:translate-y-0 transition-transform duration-300">
                       {p.title}
                      </h3>
                      <p className="text-[7px] md:text-[10px] text-white/60 uppercase mt-0.5 translate-y-2 group-hover:translate-y-0 transition-transform duration-300 delay-75">
                       {p.desc}
                      </p>
                  </div>
                </div>
              </motion.div>
            ))}
          </Masonry>
        </div>
      </div>

      {/* MODAL DETAIL */}
      <AnimatePresence>
        {selectedId && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedId(null)}
              className="absolute inset-0 bg-black/80 backdrop-blur-md"
            />

            <motion.div
              layoutId={`card-container-${selectedId}`}
              className="relative w-full max-w-4xl bg-white dark:bg-neutral-900 rounded-[2rem] md:rounded-[3rem] p-2 md:p-4 overflow-hidden shadow-2xl"
            >
              <div className="rounded-[1.5rem] md:rounded-[2.5rem] overflow-hidden bg-gray-100 dark:bg-black shadow-inner">
                <motion.img
                  src={activeProject?.image}
                  layoutId={`img-${selectedId}`}
                  className="w-full h-auto max-h-[60vh] md:max-h-[70vh] object-contain mx-auto"
                />
              </div>
              
              <div className="p-4 md:p-8 flex justify-between items-center">
                <div className="max-w-[70%]">
                  <h2 className="text-lg md:text-3xl font-black uppercase tracking-tighter text-gray-900 dark:text-white leading-tight">
                    {activeProject?.title}
                  </h2>
                  <p className="text-gray-500 dark:text-white/60 text-[10px] md:text-base font-medium">
                    {activeProject?.desc}
                  </p>
                </div>

                <motion.button 
                  onClick={() => setSelectedId(null)}
                  className="w-10 h-10 md:w-14 md:h-14 bg-red-600 text-white rounded-full flex items-center justify-center shadow-lg"
                  whileHover={{ rotate: 90, scale: 1.1 }}
                  whileTap={{ scale: 0.9 }}
                >
                  <svg width="16" height="16" md:width="20" md:height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
                    <line x1="18" y1="6" x2="6" y2="18"></line>
                    <line x1="6" y1="6" x2="18" y2="18"></line>
                  </svg>
                </motion.button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </motion.section>
  );
}