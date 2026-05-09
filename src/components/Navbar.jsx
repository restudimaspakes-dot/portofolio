import { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { 
  FiHome, 
  FiUser, 
  FiCpu, 
  FiLayers, 
  FiMail 
} from "react-icons/fi"; 
import logoRestu from "../assets/logo-restu.png"; 

export function Navbar({ isDarkMode, setIsDarkMode }) {
  const [active, setActive] = useState("home");
  const [indicatorX, setIndicatorX] = useState(0);
  const [indicatorWidth, setIndicatorWidth] = useState(0);

  const refs = useRef({});

  const links = [
    { name: "Home", id: "home", icon: <FiHome /> },
    { name: "About", id: "about", icon: <FiUser /> },
    { name: "Skill", id: "skills", icon: <FiCpu /> },
    { name: "Design", id: "projects", icon: <FiLayers /> },
    { name: "Contact", id: "contact", icon: <FiMail /> },
  ];

  const handleScroll = (id) => {
    setActive(id);
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  const updateIndicator = (id) => {
    const el = refs.current[id];
    if (!el) return;
    setIndicatorX(el.offsetLeft);
    setIndicatorWidth(el.offsetWidth);
  };

  useEffect(() => {
    updateIndicator(active);
    const handleResize = () => updateIndicator(active);
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, [active]);

  return (
    <nav className="fixed top-0 left-0 w-full z-50 flex justify-center px-2 sm:px-4">
      {/* Container utama menggunakan max-w yang fleksibel dan padding responsif */}
      <div className="mt-4 sm:mt-6 w-full max-w-4xl px-3 sm:px-6 py-2 sm:py-3 bg-white/70 dark:bg-[#1a1c22]/80 backdrop-blur-2xl border border-black/5 dark:border-white/10 rounded-2xl sm:rounded-[2rem] flex items-center justify-between relative shadow-2xl transition-all duration-500">
        
        {/* LOGO AREA - Responsif (Teks hilang di layar sangat kecil) */}
        <div className="flex items-center gap-2 sm:gap-3 z-20 shrink-0">
          <div className="relative">
            <img 
              src={logoRestu} 
              alt="Logo"
              className="w-8 h-8 sm:w-10 sm:h-10 rounded-lg sm:rounded-xl object-cover border border-red-500/20 shadow-lg"
            />
            <div className="absolute -bottom-1 -right-1 w-2.5 h-2.5 sm:w-3 sm:h-3 bg-green-500 border-2 border-white dark:border-[#1a1c22] rounded-full"></div>
          </div>
          {/* Teks "REX Visuals" hanya muncul di layar 'sm' (640px) ke atas */}
          <div className="hidden md:flex flex-col leading-none">
            <span className="text-gray-900 dark:text-white font-black text-base sm:text-lg tracking-tight">REX</span>
            <span className="text-red-600 font-bold text-[8px] sm:text-[10px] uppercase tracking-[0.2em]">Visuals</span>
          </div>
        </div>

        {/* NAVIGATION AREA - Gap mengecil di layar kecil agar tidak overflow */}
        <div className="flex items-center relative gap-1 sm:gap-4 md:gap-6">
          <motion.div
            className="absolute bottom-[-6px] sm:bottom-[-8px] h-[3px] sm:h-[4px] bg-red-600 rounded-full shadow-[0_0_15px_rgba(220,38,38,0.6)]"
            initial={false}
            animate={{ x: indicatorX, width: indicatorWidth }}
            transition={{ type: "spring", stiffness: 350, damping: 25 }}
          />

          {links.map((link) => (
            <button
              key={link.id}
              ref={(el) => (refs.current[link.id] = el)}
              onClick={() => handleScroll(link.id)}
              className={`relative z-10 p-2 sm:p-3 rounded-xl transition-all duration-300 group ${
                active === link.id ? "text-red-600 scale-110" : "text-gray-400 hover:text-gray-600 dark:hover:text-white"
              }`}
            >
              {/* Ukuran icon mengecil di HP */}
              <div className="text-xl sm:text-2xl">{link.icon}</div>
            </button>
          ))}
        </div>

        {/* TOGGLE AREA - Ukuran lebih compact di layar kecil */}
        <div className="flex items-center z-20 shrink-0">
          <button
            onClick={() => setIsDarkMode(!isDarkMode)}
            className="relative w-12 h-6 sm:w-16 sm:h-8 rounded-full overflow-hidden border border-black/10 dark:border-white/10 shadow-inner group transition-all duration-500"
          >
            <motion.div 
              className="absolute inset-0"
              animate={{ backgroundColor: isDarkMode ? "#0f172a" : "#7dd3fc" }}
              transition={{ duration: 0.5 }}
            />

            {/* AREA BINTANG (Hanya muncul saat Malam) */}
            <AnimatePresence>
              {isDarkMode && (
                <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="absolute inset-0">
                  <div className="absolute top-1.5 left-2 sm:top-2 sm:left-3 w-0.5 h-0.5 sm:w-1 sm:h-1 bg-white rounded-full animate-pulse shadow-[0_0_4px_white]" />
                  <div className="absolute top-4 left-4 sm:top-5 sm:left-5 w-0.5 h-0.5 sm:w-1 sm:h-1 bg-white rounded-full animate-pulse delay-150 shadow-[0_0_4px_white]" />
                </motion.div>
              )}
            </AnimatePresence>

            {/* MATAHARI / BULAN - Posisi X responsif */}
            <motion.div
              className="absolute top-0.5 left-0.5 sm:top-1 sm:left-1 w-5 h-5 sm:w-6 sm:h-6 flex items-center justify-center"
              animate={{ x: isDarkMode ? (window.innerWidth < 640 ? 24 : 32) : 0 }}
              transition={{ type: "spring", stiffness: 300, damping: 25 }}
            >
              <motion.div 
                className="absolute inset-0 rounded-full"
                animate={{ 
                  backgroundColor: isDarkMode ? "#e2e8f0" : "#fbbf24",
                  boxShadow: isDarkMode ? "0 0 8px rgba(255,255,255,0.2)" : "0 0 12px rgba(251,191,36,0.6)"
                }}
              />
              <motion.div 
                className="absolute w-full h-full rounded-full"
                animate={{ 
                  x: isDarkMode ? -5 : -24, 
                  backgroundColor: isDarkMode ? "#0f172a" : "#7dd3fc", 
                  opacity: isDarkMode ? 1 : 0
                }}
              />
            </motion.div>
          </button>
        </div>

      </div>
    </nav>
  );
}