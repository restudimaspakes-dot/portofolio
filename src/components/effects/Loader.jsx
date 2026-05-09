import { motion } from "framer-motion";
import { useEffect, useState } from "react";

export function Loader() {
  const text = "REX VISUALS";
  
  // Variabel animasi untuk kontainer teks
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: (i = 1) => ({
      opacity: 1,
      transition: { staggerChildren: 0.1, delayChildren: 0.3 * i },
    }),
  };

  // Variabel animasi untuk setiap huruf
  const childVariants = {
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        type: "spring",
        damping: 12,
        stiffness: 200,
      },
    },
    hidden: {
      opacity: 0,
      y: 20,
      transition: {
        type: "spring",
        damping: 12,
        stiffness: 200,
      },
    },
  };

  return (
    <motion.div
      className="fixed inset-0 bg-[#0a0a0a] flex flex-col items-center justify-center z-[100]"
      initial={{ opacity: 1 }}
      animate={{ opacity: 0 }}
      transition={{ delay: 1, duration: 10, ease: "easeInOut" }}
      onAnimationComplete={() => document.body.style.overflow = "unset"}
    >
      {/* Container Teks dengan Efek Ketikan */}
      <motion.div
        className="flex overflow-hidden"
        variants={containerVariants}
        initial="hidden"
        animate="visible"
      >
        {text.split("").map((char, index) => (
          <motion.span
            key={index}
            variants={childVariants}
            className="text-white text-5xl md:text-7xl font-black tracking-tighter"
          >
            {char === " " ? "\u00A0" : char}
          </motion.span>
        ))}
      </motion.div>

      {/* Garis Progress di bawah teks */}
      <motion.div 
        className="mt-6 h-[2px] bg-red-600 rounded-full"
        initial={{ width: 0 }}
        animate={{ width: "300px" }}
        transition={{ delay: 0.5, duration: 1, ease: "circOut" }}
      />

      {/* Efek Cahaya (Glow) di belakang teks */}
      <div className="absolute w-[300px] h-[300px] bg-red-600/10 blur-[100px] rounded-full -z-10" />
    </motion.div>
  );
}