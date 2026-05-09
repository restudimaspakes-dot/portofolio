import { useEffect, useState } from "react";
import Lenis from "@studio-freight/lenis";
import { motion } from "framer-motion";

import { Navbar } from "./components/Navbar";
import { Background } from "./components/effects/Background";
import { CustomCursor } from "./components/effects/CustomCursor";
import { Loader } from "./components/effects/Loader";

import { Hero } from "./components/sections/Hero";
import { About } from "./components/sections/About";
import { Skills } from "./components/sections/Skills";
import { Projects } from "./components/sections/Projects";
import { Contact } from "./components/sections/Contact";

function App() {
  const [loading, setLoading] = useState(true);
  // Default mode malam (true)
  const [isDarkMode, setIsDarkMode] = useState(true);

  useEffect(() => {
    // Inisialisasi Smooth Scroll (Lenis)
    const lenis = new Lenis({ 
      smooth: true,
      duration: 1.2,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t))
    });

    function raf(time) {
      lenis.raf(time);
      requestAnimationFrame(raf);
    }
    requestAnimationFrame(raf);

    // Loader timeout
    setTimeout(() => setLoading(false), 1500);
  }, []);

  // Sinkronisasi class 'dark' ke elemen HTML untuk Tailwind CSS
  useEffect(() => {
    if (isDarkMode) {
      document.documentElement.classList.add("dark");
    } else {
      document.documentElement.classList.remove("dark");
    }
  }, [isDarkMode]);

  return (
    <div 
      className={`min-h-screen transition-colors duration-700 ease-in-out ${
        isDarkMode 
          ? "bg-[#0a0a0a] text-white" 
          : "bg-[#f8f9fa] text-slate-900"
      }`}
    >
      {/* Komponen Partikel/Efek Latar Belakang (jika ada) */}
      <Background isDarkMode={isDarkMode} />
      
      {/* Cursor Kustom */}
      <CustomCursor isDarkMode={isDarkMode} />
      
      {/* Navbar dengan fungsi toggle mode */}
      <Navbar isDarkMode={isDarkMode} setIsDarkMode={setIsDarkMode} />

      {/* Tampilan Loader saat pertama kali buka */}
      {loading && <Loader />}

      {/* Konten Utama */}
      {!loading && (
        <motion.div 
          initial={{ opacity: 0 }} 
          animate={{ opacity: 1 }}
          transition={{ duration: 1 }}
        >
          <Hero isDarkMode={isDarkMode} />
          <About isDarkMode={isDarkMode} />
          <Skills isDarkMode={isDarkMode} />
          <Projects isDarkMode={isDarkMode} />
          <Contact isDarkMode={isDarkMode} />
        </motion.div>
      )}
    </div>
  );
}

export default App;