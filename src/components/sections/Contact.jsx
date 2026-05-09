import { useRef, useState, useEffect } from "react";
import emailjs from "@emailjs/browser";
import { motion, AnimatePresence } from "framer-motion";
import toast, { Toaster } from "react-hot-toast";

import {
  FiSend,
  FiInstagram,
  FiTwitter,
  FiLinkedin,
  FiChevronLeft,
  FiChevronRight,
} from "react-icons/fi";

const projects = [
  {
    id: 1,
    image: "https://images.unsplash.com/photo-1634942537034-2531766767d7?q=80&w=2070&auto=format&fit=crop",
  },
  {
    id: 2,
    image: "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?q=80&w=1964&auto=format&fit=crop",
  },
  {
    id: 3,
    image: "https://images.unsplash.com/photo-1550684848-fac1c5b4e853?q=80&w=2070&auto=format&fit=crop",
  },
];

const socialLinks = [
  { icon: FiInstagram, url: "https://instagram.com/username_kamu" },
  { icon: FiTwitter, url: "https://twitter.com/username_kamu" },
  { icon: FiLinkedin, url: "https://linkedin.com/in/username_kamu" },
];

export function Contact() {
  const form = useRef();
  const [loading, setLoading] = useState(false);
  const [cooldown, setCooldown] = useState(false);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [direction, setDirection] = useState(0);

  const paginate = (newDirection) => {
    setDirection(newDirection);
    if (newDirection === 1) {
      setCurrentIndex((prev) => (prev + 1) % projects.length);
    } else {
      setCurrentIndex((prev) => (prev - 1 + projects.length) % projects.length);
    }
  };

  const sendEmail = async (e) => {
    e.preventDefault();
    if (cooldown) {
      toast.error("Tunggu sebentar sebelum mengirim lagi.");
      return;
    }
    setLoading(true);
    try {
      await emailjs.sendForm(
        "service_c8p5x9i",
        "template_opl9it8",
        form.current,
        "ddGJScraqX8da5e34"
      );
      toast.success("Pesan berhasil dikirim!");
      form.current.reset();
      setCooldown(true);
      setTimeout(() => setCooldown(false), 10000);
    } catch (error) {
      toast.error("Gagal mengirim pesan!");
    }
    setLoading(false);
  };

  const slideVariants = {
    enter: (direction) => ({
      x: direction > 0 ? "100%" : "-100%",
      opacity: 0,
    }),
    center: { zIndex: 1, x: 0, opacity: 1 },
    exit: (direction) => ({
      zIndex: 0,
      x: direction < 0 ? "100%" : "-100%",
      opacity: 0,
    }),
  };

  return (
    <section
      id="contact"
      className="py-16 md:py-24 relative transition-colors duration-500 overflow-hidden"
    >
      {/* BG GLOW EFFECT */}
      <div className="absolute w-[300px] md:w-[800px] h-[300px] md:h-[800px] bg-red-500/10 dark:bg-red-500/5 blur-[80px] md:blur-[140px] rounded-full top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 -z-10" />
      
      <Toaster position="top-right" />

      {/* HEADER JUDUL */}
      <div className="relative w-full h-fit flex items-center mb-6 md:mb-10">
        <div className="absolute inset-x-0 w-full h-[2px] md:h-[3px] bg-red-600 shadow-[0_0_15px_rgba(220,38,38,0.5)] z-0" />
        <div className="relative z-10 max-w-[80rem] mx-auto w-full px-4 md:px-6 flex justify-end">
          <div className="inline-block px-6 md:px-10 py-1.5 md:py-2 bg-red-600 rounded-lg md:rounded-xl shadow-xl border border-red-500">
            <h2 className="text-[10px] md:text-sm font-black tracking-[0.3em] text-white uppercase italic">
              CONTACT
            </h2>
          </div>
        </div>
      </div>

      {/* CONTAINER FORM & SLIDER */}
      <div className="max-w-[80rem] mx-auto px-4 md:px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          viewport={{ once: true }}
          className="relative z-10 w-full rounded-[30px] md:rounded-[40px] overflow-hidden bg-white/40 dark:bg-black/40 backdrop-blur-xl border border-white/20 dark:border-white/10 shadow-2xl grid grid-cols-1 md:grid-cols-2"
        >
          {/* LEFT SIDE (Slider) - Min-height dikurangi di mobile */}
          <div className="relative flex items-center justify-center p-4 md:p-10 overflow-hidden group">
            <div className="relative z-10 w-full h-full min-h-[300px] md:min-h-[500px] rounded-[24px] md:rounded-[32px] bg-red-600 dark:bg-red-700 overflow-hidden shadow-2xl border border-red-500/30">
              <div className="absolute inset-1.5 md:inset-2 z-0 rounded-[20px] md:rounded-[28px] overflow-hidden">
                <AnimatePresence initial={false} custom={direction} mode="wait">
                  <motion.img
                    key={currentIndex}
                    src={projects[currentIndex].image}
                    custom={direction}
                    variants={slideVariants}
                    initial="enter"
                    animate="center"
                    exit="exit"
                    transition={{ x: { type: "spring", stiffness: 300, damping: 30 }, opacity: { duration: 0.2 } }}
                    className="absolute inset-0 w-full h-full object-cover brightness-[0.4]"
                  />
                </AnimatePresence>
              </div>

              {/* Navigation Buttons (Sembunyi di mobile jika diinginkan, atau dikecilkan) */}
              <button onClick={() => paginate(-1)} className="absolute left-3 top-1/2 -translate-y-1/2 z-30 w-8 h-8 md:w-10 md:h-10 rounded-full bg-white/20 backdrop-blur-md text-white md:opacity-0 group-hover:opacity-100 transition-all flex items-center justify-center">
                <FiChevronLeft size={18} />
              </button>
              <button onClick={() => paginate(1)} className="absolute right-3 top-1/2 -translate-y-1/2 z-30 w-8 h-8 md:w-10 md:h-10 rounded-full bg-white/20 backdrop-blur-md text-white md:opacity-0 group-hover:opacity-100 transition-all flex items-center justify-center">
                <FiChevronRight size={18} />
              </button>

              <div className="absolute inset-0 z-20 flex flex-col justify-between p-6 md:p-8 pointer-events-none">
                <div className="flex items-center gap-2 md:gap-3 bg-white/10 p-2 md:p-3 rounded-xl md:rounded-2xl backdrop-blur-md border border-white/10 self-start pointer-events-auto">
                  <div className="w-8 h-8 md:w-10 md:h-10 rounded-full bg-gray-200 overflow-hidden border-2 border-white">
                      <img src="https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=150&auto=format&fit=crop" alt="avatar" className="w-full h-full object-cover" />
                  </div>
                  <div>
                    <h3 className="text-white text-[10px] md:text-sm font-bold leading-none">Rex Visuals</h3>
                    <p className="text-white/60 text-[6px] md:text-[8px] tracking-widest uppercase mt-1">Graphic Designer</p>
                  </div>
                </div>
                <div className="space-y-1">
                  <h1 className="text-white text-2xl md:text-4xl font-black tracking-tighter leading-tight md:leading-none">LET&apos;S WORK<br />TOGETHER.</h1>
                </div>
              </div>
            </div>
          </div>

          {/* RIGHT SIDE (Form) - Padding disesuaikan */}
          <div className="p-6 md:p-14 flex flex-col justify-center">
            <h1 className="text-2xl md:text-4xl font-black tracking-tighter text-gray-950 dark:text-white mb-2">Hubungi Saya</h1>
            <p className="text-gray-600 dark:text-gray-400 mb-6 md:mb-8 text-xs md:text-sm leading-relaxed font-medium">
              Punya ide menarik? Mari kita diskusikan dan wujudkan bersama.
            </p>

            <form ref={form} onSubmit={sendEmail} className="space-y-3 md:space-y-4">
              <input
                type="text"
                name="name"
                placeholder="Nama Lengkap"
                required
                className="w-full h-[48px] md:h-[55px] rounded-xl md:rounded-2xl border border-white/30 dark:border-white/10 bg-white/40 dark:bg-white/5 backdrop-blur-lg px-5 md:px-6 outline-none focus:border-red-500 transition-all text-gray-900 dark:text-white text-sm placeholder:text-gray-500"
              />
              
              <input
                type="email"
                name="email"
                placeholder="Alamat Email"
                required
                className="w-full h-[48px] md:h-[55px] rounded-xl md:rounded-2xl border border-white/30 dark:border-white/10 bg-white/40 dark:bg-white/5 backdrop-blur-lg px-5 md:px-6 outline-none focus:border-red-500 transition-all text-gray-900 dark:text-white text-sm placeholder:text-gray-500"
              />

              <textarea
                name="message"
                rows="3"
                placeholder="Pesan Anda..."
                required
                className="w-full rounded-xl md:rounded-2xl border border-white/30 dark:border-white/10 bg-white/40 dark:bg-white/5 backdrop-blur-lg p-5 md:p-6 outline-none resize-none focus:border-red-500 transition-all text-gray-900 dark:text-white text-sm placeholder:text-gray-500"
              />

              <motion.button
                whileHover={{ scale: 1.01 }}
                whileTap={{ scale: 0.99 }}
                disabled={loading}
                className="w-full h-[48px] md:h-[55px] rounded-full bg-red-600 text-white font-bold text-[10px] md:text-sm tracking-widest shadow-lg shadow-red-500/30 flex items-center justify-center gap-2 md:gap-3 mt-2 transition-all hover:bg-red-700"
              >
                {loading ? (
                  <div className="w-4 h-4 md:w-5 md:h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
                ) : (
                  <> <FiSend size={14} /> KIRIM PESAN </>
                )}
              </motion.button>
            </form>

            {/* SOCIAL MEDIA SECTION */}
            <div className="mt-8 md:mt-12 flex flex-col items-center">
              <span className="text-[8px] md:text-[10px] font-bold text-gray-500 dark:text-gray-400 uppercase tracking-[0.2em] mb-3">
                Follow my social media
              </span>
              <div className="flex items-center gap-3 md:gap-4">
                <div className="h-[1px] w-8 md:w-12 bg-gray-300 dark:bg-white/10" />
                <div className="flex gap-3 md:gap-4">
                  {socialLinks.map((social, i) => (
                    <motion.a
                      key={i}
                      href={social.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      whileHover={{ y: -3, scale: 1.1 }}
                      whileTap={{ scale: 0.9 }}
                      className="w-8 h-8 md:w-10 md:h-10 rounded-full border border-white/20 dark:border-white/10 flex items-center justify-center text-gray-500 dark:text-gray-400 hover:text-red-600 dark:hover:text-red-500 transition-all bg-white/30 dark:bg-white/5 backdrop-blur-sm"
                    >
                      <social.icon size={16} />
                    </motion.a>
                  ))}
                </div>
                <div className="h-[1px] w-8 md:w-12 bg-gray-300 dark:bg-white/10" />
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}