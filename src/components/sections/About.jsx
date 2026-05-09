import { motion } from "framer-motion";

export function About() {
  const experiences = [
    {
      year: "2018 - Present",
      title: "Freelance Designer",
      company: "Rex Visuals",
    },
    {
      year: "2022 - 2025",
      title: "Designer",
      company: "Azzam Salimo Media",
    },
  ];

  const education = [
    {
      year: "2012 - 2015",
      title: "SMK Informatika Indonesia",
      desc: "Multimedia Department",
    },
    {
      year: "2017 - 2019",
      title: "Purwokerto Digital Course",
      desc: "Graphic Design Masterclass",
    },
  ];

  return (
    <section id="about" className="py-16 md:py-24 relative overflow-hidden transition-colors duration-500">
      {/* HEADER JUDUL */}
      <div className="relative w-full h-fit flex items-center mb-12">
        <div className="absolute inset-x-0 w-full h-[3px] bg-red-600 shadow-[0_0_15px_rgba(220,38,38,0.5)] z-0" />
        <div className="relative z-10 max-w-5xl mx-auto w-full px-6">
          <div className="inline-block px-6 md:px-10 py-2 bg-red-600 rounded-xl shadow-xl border border-red-500">
            <h2 className="text-[10px] md:text-sm font-black tracking-[0.3em] text-white uppercase italic">
              ABOUT
            </h2>
          </div>
        </div>
      </div>

      <motion.div
        className="max-w-5xl mx-auto px-4 md:px-6"
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        viewport={{ once: true }}
      >
        <div className="relative w-full bg-white/70 dark:bg-[#1a1c22]/90 backdrop-blur-xl border border-black/5 dark:border-red-500/10 rounded-[30px] md:rounded-[40px] p-6 md:p-16 overflow-hidden shadow-2xl">
          
          {/* Background Decor */}
          <div className="absolute top-0 right-0 w-64 h-64 bg-red-500/5 blur-[100px] -z-10" />
          <div className="absolute bottom-0 left-0 w-64 h-64 bg-red-500/5 blur-[100px] -z-10" />

          {/* Profile Description */}
          <div className="mb-12 md:mb-16">
            <h2 className="text-red-600 dark:text-red-500 font-black text-xl md:text-3xl tracking-tighter uppercase italic mb-4 md:mb-6">
              About Me.
            </h2>
            <p className="text-gray-700 dark:text-gray-300 text-sm md:text-xl leading-relaxed font-medium">
              Desainer Grafis kreatif dengan pengalaman <span className="text-red-600 dark:text-red-500 font-bold">5+ tahun</span> dalam membangun identitas visual. 
              Ahli dalam <span className="italic text-xs md:text-lg">Adobe Creative Suite</span> untuk hasil yang efektif dan estetis.
            </p>
          </div>

          {/* MAIN CONTENT: GRID DIBUAT TETAP 2 KOLOM DI HP */}
          <div className="grid grid-cols-2 gap-4 md:gap-24">
            
            {/* EXPERIENCE COLUMN */}
            <div>
              <div className="flex items-center gap-2 md:gap-4 mb-6 md:mb-10">
                 <span className="p-2 md:p-3 bg-red-600/10 rounded-xl">
                   <svg className="w-4 h-4 md:w-6 md:h-6 text-red-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                     <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M21 13.255A23.931 23.931 0 0112 15c-3.183 0-6.22-.62-9-1.745M16 6V4a2 2 0 00-2-2h-4a2 2 0 00-2 2v2m4 6h.01M5 20h14a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                   </svg>
                 </span>
                 <h3 className="text-black dark:text-white text-[10px] md:text-2xl font-black uppercase tracking-wider">Experience</h3>
              </div>

              <div className="relative pl-4 md:pl-7 space-y-8 md:space-y-12">
                <div className="absolute left-0 top-2 bottom-2 w-[2px] md:w-[3px] bg-gradient-to-b from-red-600 via-red-600/50 to-transparent" />

                {experiences.map((item, idx) => (
                  <div key={idx} className="relative">
                    <div className="absolute -left-[20px] md:-left-[35px] top-1 w-2 h-2 md:w-4 md:h-4 bg-red-600 rounded-full border-2 md:border-4 border-white dark:border-[#1a1c22] shadow-red-600/40" />
                    <div>
                      <span className="text-red-600 dark:text-red-500 font-bold text-[8px] md:text-sm tracking-widest">{item.year}</span>
                      <h4 className="text-gray-900 dark:text-white font-bold text-[10px] md:text-xl mt-1 leading-tight">{item.title}</h4>
                      <p className="text-gray-500 dark:text-gray-400 font-medium text-[9px] md:text-lg italic opacity-80">{item.company}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* EDUCATION COLUMN */}
            <div>
              <div className="flex items-center gap-2 md:gap-4 mb-6 md:mb-10">
                 <span className="p-2 md:p-3 bg-red-600/10 rounded-xl">
                   <svg className="w-4 h-4 md:w-6 md:h-6 text-red-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                     <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M12 14l9-5-9-5-9 5 9 5z" />
                     <path d="M12 14l6.16-3.422a12.083 12.083 0 01.665 6.479A11.952 11.952 0 0012 20.055a11.952 11.952 0 00-6.824-2.998 12.078 12.078 0 01.665-6.479L12 14z" />
                   </svg>
                 </span>
                 <h3 className="text-black dark:text-white text-[10px] md:text-2xl font-black uppercase tracking-wider">Education</h3>
              </div>

              <div className="relative pl-4 md:pl-7 space-y-8 md:space-y-12">
                <div className="absolute left-0 top-2 bottom-2 w-[2px] md:w-[3px] bg-gradient-to-b from-red-600 via-red-600/50 to-transparent" />

                {education.map((item, idx) => (
                  <div key={idx} className="relative">
                    <div className="absolute -left-[20px] md:-left-[35px] top-1 w-2 h-2 md:w-4 md:h-4 bg-red-600 rounded-full border-2 md:border-4 border-white dark:border-[#1a1c22]" />
                    <div>
                      <span className="text-red-600 dark:text-red-500 font-bold text-[8px] md:text-sm tracking-widest">{item.year}</span>
                      <h4 className="text-gray-900 dark:text-white font-bold text-[10px] md:text-xl mt-1 leading-tight">{item.title}</h4>
                      <p className="text-gray-500 dark:text-gray-400 font-medium text-[9px] md:text-lg opacity-80">{item.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

          </div>
        </div>
      </motion.div>
    </section>
  );
}