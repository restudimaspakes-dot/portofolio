import { motion, AnimatePresence, animate } from "framer-motion";
import { useEffect, useState } from "react";
import { FiChevronLeft, FiChevronRight } from "react-icons/fi";

// Komponen Level Bar
function LevelIndicator({ level }) {
  const [displayLevel, setDisplayLevel] = useState(0);

  useEffect(() => {
    const controls = animate(0, level, {
      duration: 1.5,
      ease: "easeOut",
      onUpdate: (value) => setDisplayLevel(Math.round(value)),
    });
    return () => controls.stop();
  }, [level]);

  return (
    <div className="flex flex-col items-center gap-1 md:gap-2 w-full px-2 md:px-4">
      <div className="relative w-full h-[12px] md:h-[20px] bg-black/10 dark:bg-black/40 rounded-full p-[1px] md:p-[2px] border border-black/10 dark:border-white/10 overflow-hidden flex items-center transition-colors">
        <motion.div
          initial={{ width: 0 }}
          whileInView={{ width: `${level}%` }}
          viewport={{ once: true }}
          transition={{ duration: 1.5, ease: "easeOut" }}
          className="h-full rounded-full bg-gradient-to-r from-red-600 to-red-400 flex items-center justify-end px-1 md:px-2"
        >
          {displayLevel > 30 && (
            <motion.span className="text-[6px] md:text-[9px] font-black text-white leading-none">
              {displayLevel}%
            </motion.span>
          )}
        </motion.div>
      </div>
    </div>
  );
}

export function Skills() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [direction, setDirection] = useState(0); 
  const [isMobile, setIsMobile] = useState(false);

  // Deteksi layar HP atau bukan
  useEffect(() => {
    const checkMobile = () => setIsMobile(window.innerWidth < 768);
    checkMobile();
    window.addEventListener("resize", checkMobile);
    return () => window.removeEventListener("resize", checkMobile);
  }, []);

  const skills = [
    { name: "AFTER EFFECT", icon: "https://upload.wikimedia.org/wikipedia/commons/c/cb/Adobe_After_Effects_CC_icon.svg", level: 70 },
    { name: "PHOTOSHOP", icon: "https://upload.wikimedia.org/wikipedia/commons/a/af/Adobe_Photoshop_CC_icon.svg", level: 85 },
    { name: "CORELDRAW", icon: "https://cdn.simpleicons.org/coreldraw", level: 60 },
    { name: "FIGMA", icon: "https://cdn.simpleicons.org/figma", level: 75 },
    { name: "PREMIERE", icon: "https://upload.wikimedia.org/wikipedia/commons/4/40/Adobe_Premiere_Pro_CC_icon.svg", level: 80 },
    { name: "ILLUSTRATOR", icon: "https://upload.wikimedia.org/wikipedia/commons/f/fb/Adobe_Illustrator_CC_icon.svg", level: 65 },
  ];

  // Di HP tampil 2 skill saja biar tidak sesak, di PC 4 skill
  const visibleItems = isMobile ? 2 : 4;

  const nextSkill = () => {
    setDirection(1);
    setCurrentIndex((prev) => (prev + 1) % skills.length);
  };

  const prevSkill = () => {
    setDirection(-1);
    setCurrentIndex((prev) => (prev - 1 + skills.length) % skills.length);
  };

  const getVisibleSkills = () => {
    let items = [];
    for (let i = 0; i < visibleItems; i++) {
      items.push(skills[(currentIndex + i) % skills.length]);
    }
    return items;
  };

  const variants = {
    enter: (direction) => ({
      x: direction > 0 ? 50 : -50,
      opacity: 0,
      scale: 0.9,
    }),
    center: {
      zIndex: 1,
      x: 0,
      opacity: 1,
      scale: 1,
    },
    exit: (direction) => ({
      zIndex: 0,
      x: direction < 0 ? 50 : -50,
      opacity: 0,
      scale: 0.9,
    }),
  };

  return (
    <section id="skills" className="relative py-24 md:py-40 flex flex-col items-center justify-center bg-transparent overflow-hidden">
      
      {/* --- BACKGROUND --- */}
      <div className="absolute w-[300px] md:w-[600px] h-[200px] md:h-[400px] bg-red-500/10 blur-[80px] md:blur-[120px] rounded-full top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 -z-10" />
      <div className="absolute inset-x-0 w-full h-[280px] md:h-[400px] bg-white/40 dark:bg-black/20 backdrop-blur-3xl z-0 top-1/2 -translate-y-1/2 border-y border-red-600/30">
        <div className="absolute -top-0.5 left-0 w-full h-[2px] md:h-[3px] bg-red-600 shadow-[0_0_15px_rgba(220,38,38,0.5)] flex justify-center">
            <div className="absolute -top-4 md:-top-5 px-6 md:px-10 py-1 md:py-2 bg-red-600 rounded-lg md:rounded-xl shadow-xl border border-red-500">
                <h2 className="text-[10px] md:text-sm font-black tracking-[0.3em] text-white uppercase italic">Skills</h2>
            </div>
        </div>
        <div className="absolute -bottom-0.5 left-0 w-full h-[2px] md:h-[3px] bg-red-600" />
      </div>

      <div className="relative z-10 flex items-center justify-center w-full max-w-[90rem] px-2 md:px-4">
        
        {/* Tombol Kiri (Tetap sembunyi di HP) */}
        <button 
          onClick={prevSkill}
          className="hidden md:flex z-30 w-14 h-14 items-center justify-center rounded-full border-2 border-red-600 text-red-600 hover:bg-red-600 hover:text-white transition-all duration-300 mx-4 shadow-[0_0_15px_rgba(220,38,38,0.2)] active:scale-90"
        >
          <FiChevronLeft size={30} />
        </button>

        {/* Container Kartu (Unlimited + Touch Support) */}
        <motion.div 
          drag="x"
          dragConstraints={{ left: 0, right: 0 }}
          onDragEnd={(e, { offset, velocity }) => {
            if (offset.x > 50) prevSkill();
            else if (offset.x < -50) nextSkill();
          }}
          className="flex gap-3 md:gap-6 overflow-hidden py-6 md:py-10 px-1 justify-center items-center w-full max-w-[1100px] cursor-grab active:cursor-grabbing"
        >
          <AnimatePresence initial={false} custom={direction} mode="popLayout">
            {getVisibleSkills().map((skill, index) => (
              <motion.div
                key={`${skill.name}-${currentIndex}-${index}`}
                custom={direction}
                variants={variants}
                initial="enter"
                animate="center"
                exit="exit"
                transition={{
                  x: { type: "spring", stiffness: 300, damping: 30 },
                  opacity: { duration: 0.2 }
                }}
                className="relative flex flex-col items-center min-w-[150px] md:min-w-[220px]"
              >
                {/* Tag Nama */}
                <div className="z-20 mb-[-8px] md:mb-[-12px] px-3 md:px-5 py-1 md:py-2 bg-red-600 border border-white/20 rounded-md md:rounded-lg text-white font-black text-[7px] md:text-[10px] tracking-widest shadow-lg uppercase">
                  {skill.name}
                </div>

                {/* Card Utama */}
                <motion.div 
                  className="w-full h-[180px] md:h-[260px] rounded-[1.5rem] md:rounded-[3rem] bg-white/80 dark:bg-[#15171c] backdrop-blur-md border border-white/40 dark:border-white/10 shadow-xl flex flex-col items-center justify-between py-6 md:py-10 group"
                >
                  <div className="flex-1 flex items-center justify-center">
                    <motion.div 
                      whileHover={{ rotate: 8, scale: 1.1 }}
                      className="w-14 h-14 md:w-24 md:h-24 flex items-center justify-center rounded-2xl md:rounded-[2.5rem] bg-red-600/10 dark:bg-red-600/20 border border-red-600/30 shadow-inner group-hover:bg-red-600/20 transition-colors"
                    >
                      <img 
                        src={skill.icon} 
                        alt={skill.name} 
                        className="w-8 h-8 md:w-14 md:h-14 object-contain filter group-hover:drop-shadow-[0_0_8px_rgba(220,38,38,0.5)] transition-all" 
                      />
                    </motion.div>
                  </div>
                  
                  <div className="w-full px-1">
                    <LevelIndicator level={skill.level} />
                  </div>
                </motion.div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

        {/* Tombol Kanan */}
        <button 
          onClick={nextSkill}
          className="hidden md:flex z-30 w-14 h-14 items-center justify-center rounded-full border-2 border-red-600 text-red-600 hover:bg-red-600 hover:text-white transition-all duration-300 mx-4 shadow-[0_0_15px_rgba(220,38,38,0.2)] active:scale-90"
        >
          <FiChevronRight size={30} />
        </button>
      </div>

      {/* Indikator Swipe (Hanya muncul di Mobile) */}
      <div className="md:hidden text-gray-500 text-[8px] uppercase tracking-widest mt-2 animate-pulse">
        ← Swipe to explore →
      </div>
    </section>
  );
}