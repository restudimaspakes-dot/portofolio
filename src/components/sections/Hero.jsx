import { motion, useMotionValue, useTransform } from "framer-motion";
import { useRef } from "react";
import fotoHero from "../../assets/sasuke.png"; 

export function Hero() {
  const ref = useRef(null);
  const titleText = "PORTOFOLIO";

  // 🔥 MOUSE TRACKING (Untuk efek 3D Foto)
  const x = useMotionValue(0);
  const y = useMotionValue(0);

  const rotateX = useTransform(y, [-150, 150], [15, -15]);
  const rotateY = useTransform(x, [-150, 150], [-15, 15]);
  const rotateXBack = useTransform(y, [-150, 150], [10, -10]);
  const rotateYBack = useTransform(x, [-150, 150], [-10, 10]);

  const handleMouseMove = (e) => {
    const rect = ref.current.getBoundingClientRect();
    const mouseX = e.clientX - rect.left - rect.width / 2;
    const mouseY = e.clientY - rect.top - rect.height / 2;
    x.set(mouseX);
    y.set(mouseY);
  };

  const handleMouseLeave = () => {
    x.set(0);
    y.set(0);
  };

  // 🔥 KONFIGURASI ANIMASI MASUK & KELUAR (FADE IN/OUT)
  const fadeAnimation = {
    initial: { y: 20, opacity: 0 },
    animate: { 
      y: [20, 0, 0, -20], 
      opacity: [0, 1, 1, 0], 
    },
    transition: {
      duration: 6,           
      times: [0, 0.2, 0.8, 1], 
      repeat: Infinity,
      ease: "easeInOut",
      repeatDelay: 1         
    }
  };

  return (
    <section
      id="home"
      className="min-h-screen pt-20 flex flex-col justify-between items-center px-4 overflow-hidden bg-transparent"
    >
      {/* UBAHAN UTAMA: 
          1. Menggunakan grid-cols-2 secara default (tidak pakai grid-cols-1 lagi)
          2. Menghapus center alignment pada mobile agar tetap mepet kiri/kanan
      */}
      <div className="max-w-7xl w-full grid grid-cols-2 gap-4 md:gap-10 items-center flex-grow">
        
        {/* --- BAGIAN FOTO (Kiri) --- */}
        <motion.div 
          ref={ref}
          onMouseMove={handleMouseMove}
          onMouseLeave={handleMouseLeave}
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.5, ease: "easeOut" }}
          className="relative flex justify-center items-center h-full [perspective:1000px] order-1 py-5 md:py-0"
        >
          <div className="absolute bg-red-600/10 blur-[50px] md:blur-[120px] rounded-full w-2/3 h-1/2" />
          
          {/* Bingkai Belakang - Ukuran dikecilkan sedikit untuk mobile agar muat */}
          <motion.div
            style={{ 
              rotateX: rotateXBack, rotateY: rotateYBack,
              x: useTransform(x, [-150, 150], [-10, 10]),
              y: useTransform(y, [-150, 150], [-10, 10])
            }}
            transition={{ type: "spring", stiffness: 100, damping: 20 }}
            className="absolute w-[140px] h-[180px] sm:w-[180px] sm:h-[220px] md:w-[310px] md:h-[360px]
              rounded-tl-[40px] md:rounded-tl-[100px] rounded-br-[40px] md:rounded-br-[100px] 
              bg-white/10 border border-white/20
              -translate-x-3 -translate-y-3 md:-translate-x-12 md:-translate-y-12 z-0"
          />

          {/* Foto Utama */}
          <motion.div style={{ rotateX, rotateY }} className="relative z-10">
            <div className="relative bg-red-600 p-2 md:p-4 rounded-tl-[40px] md:rounded-tl-[85px] rounded-br-[40px] md:rounded-br-[85px]">
              <img 
                src={fotoHero} 
                alt="Hero" 
                className="w-full max-w-[120px] sm:max-w-[150px] md:max-w-[240px] grayscale hover:grayscale-0 transition duration-500 object-cover rounded-tl-[35px] md:rounded-tl-[75px] rounded-br-[35px] md:rounded-br-[75px]" 
              />
            </div>
          </motion.div>
        </motion.div>

        {/* --- BAGIAN TEKS (Kanan) --- */}
        <div className="flex flex-col items-start font-['Bebas_Neue'] order-2 text-left">
          
          {/* 1. PORTOFOLIO TEXT */}
          <motion.h1 
            className="flex flex-wrap justify-start text-3xl sm:text-5xl md:text-9xl text-white leading-[0.8] tracking-tighter drop-shadow-[0_10px_20px_rgba(0,0,0,0.7)]"
          >
            {titleText.split("").map((char, index) => (
              <span key={index} className="relative overflow-hidden inline-block">
                <motion.span 
                  initial="initial"
                  animate="animate"
                  variants={{
                    initial: fadeAnimation.initial,
                    animate: {
                      ...fadeAnimation.animate,
                      transition: {
                        ...fadeAnimation.transition,
                        delay: index * 0.1 
                      }
                    }
                  }}
                  className="inline-block pt-1"
                >
                  {char === " " ? "\u00A0" : char}
                </motion.span>
              </span>
            ))}
          </motion.h1>
          
          {/* 2. GRAPHIC DESIGN BOX */}
          <div className="relative overflow-hidden mt-2 md:mt-5 shadow-[0_10px_20px_rgba(0,0,0,0.3)]">
            <motion.div 
              initial="initial"
              animate="animate"
              variants={{
                initial: { x: "-105%", opacity: 0 },
                animate: {
                  x: ["-105%", "0%", "0%", "105%"],
                  opacity: [0, 1, 1, 0],
                  transition: { ...fadeAnimation.transition, delay: 0.5 }
                }
              }}
              className="bg-red-600 px-3 md:px-9 py-1 md:py-2"
            >
              <p className="text-white text-[10px] sm:text-sm md:text-xl tracking-[0.1em] md:tracking-[0.2em]">GRAPHIC DESIGN</p>
            </motion.div>
          </div>

          {/* 3. DESCRIPTION TEXT */}
          <div className="relative overflow-hidden mt-3 md:mt-6">
            <motion.p 
              initial="initial"
              animate="animate"
              variants={{
                initial: { opacity: 0 },
                animate: {
                  opacity: [0, 1, 1, 0],
                  transition: { ...fadeAnimation.transition, delay: 0.8 }
                }
              }}
              className="text-white/70 font-sans max-w-[140px] sm:max-w-xs md:max-w-sm leading-tight md:leading-relaxed uppercase tracking-widest text-[7px] sm:text-[9px] md:text-[11px] drop-shadow-md"
            >
              Hi! I am a Digital Creator, making modern and interactive visuals with a clean aesthetic.
            </motion.p>
          </div>
        </div>

      </div>

      {/* --- RUNNING TEXT --- */}
      <div className="w-full relative py-4 md:py-8"> 
        <div className="absolute inset-x-0 top-1/2 -translate-y-1/2 h-12 md:h-20 bg-red-600/15 backdrop-blur-md z-0 border-y border-white/10" />
        <div className="relative z-10">
          <div className="bg-red-600 py-1 md:py-3 overflow-hidden flex">
            <motion.div 
              className="flex whitespace-nowrap gap-5 md:gap-10 text-white font-['Bebas_Neue'] text-[10px] md:text-lg tracking-[0.2em] md:tracking-[0.5em] px-5"
              animate={{ x: [0, "-50%"] }} 
              transition={{ ease: "linear", duration: 25, repeat: Infinity }}
            >
              <span>REX VISUALS • UI/UX DESIGNER • REACT DEVELOPER • REX VISUALS • UI/UX DESIGNER • REACT DEVELOPER</span>
              <span>REX VISUALS • UI/UX DESIGNER • REACT DEVELOPER • REX VISUALS • UI/UX DESIGNER • REACT DEVELOPER</span>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}