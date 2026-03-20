import React, { useState } from 'react';
import { motion } from 'motion/react';
import { ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function Hero() {
  const [isExpanded, setIsExpanded] = useState(false);

  return (
    <section id="home" className="relative pt-24 pb-12 px-6 min-h-[90vh] flex flex-col justify-center overflow-hidden bg-stone-900">
      {/* Background Video for the entire Hero */}
      <div className="absolute inset-0 z-0">
        <video 
          src="https://cdn.pixabay.com/video/2024/03/20/204803-925552205_tiny.mp4" 
          autoPlay 
          loop 
          muted 
          playsInline
          className="w-full h-full object-cover opacity-60"
        />
      </div>
      
      {/* Overlay Gelap agar teks terbaca */}
      <div className="absolute inset-0 bg-stone-900/60 z-10"></div>

      {/* Gradient fade to white at the bottom */}
      <div className="absolute bottom-0 left-0 right-0 h-64 md:h-[400px] lg:h-[500px] bg-gradient-to-t from-white via-white/40 to-transparent z-20 pointer-events-none"></div>

      <div className="max-w-5xl mx-auto relative z-30 w-full flex-1 flex items-center">
        
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.2, ease: "easeOut" }}
          className="w-full flex flex-col lg:flex-row items-center justify-start gap-8 lg:gap-12"
        >
          {/* MOBILE HEADER (Visible only on mobile) */}
          <div className="w-full flex flex-col items-center text-center lg:hidden order-1 mb-2">
            <div className="inline-block px-4 py-1.5 rounded-full border border-white/30 text-white text-[10px] font-medium tracking-widest uppercase mb-3 w-max backdrop-blur-sm bg-white/5">
              Master of Ceremony Profesional
            </div>
            <h1 className="text-4xl md:text-5xl font-bold tracking-tighter leading-tight text-white">
              Alvareza Hilka Pratama
            </h1>
          </div>

          {/* Kiri: Foto Potret MC */}
          <div className="w-full lg:w-5/12 relative order-2 lg:order-1">
            <div className="aspect-[3/4] rounded-3xl overflow-hidden shadow-2xl bg-stone-800 border border-white/10 relative">
              <img 
                src="https://i.ibb.co.com/3yhn8GsF/Surat-Lamaran-Kerja-Alvareza-12.webp" 
                alt="Alvareza Hilka Pratama" 
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
                loading="lazy"
              />
              {/* Tombol Booking (Mobile Only) */}
              <div className="absolute bottom-6 left-6 right-6 lg:hidden z-20">
                <a href="#contact" className="block px-8 py-3.5 bg-white text-stone-900 rounded-full font-medium hover:bg-stone-200 transition-colors w-full text-center text-sm shadow-lg">
                  Booking Sekarang
                </a>
              </div>
              {/* Gradient overlay for better button visibility on mobile */}
              <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-black/80 to-transparent lg:hidden z-10"></div>
            </div>
            {/* Elemen dekoratif */}
            <div className="absolute -bottom-6 -left-6 w-48 h-48 bg-white/10 rounded-full -z-10 blur-3xl"></div>
          </div>

          {/* Kanan: Teks */}
          <div className="w-full lg:w-7/12 flex flex-col items-start text-left order-3 lg:order-2">
            {/* DESKTOP HEADER (Visible only on desktop) */}
            <div className="hidden lg:block">
              <div className="inline-block px-4 py-1.5 rounded-full border border-white/30 text-white text-[10px] font-medium tracking-widest uppercase mb-4 w-max backdrop-blur-sm bg-white/5">
                Master of Ceremony Profesional
              </div>
              <h1 className="text-5xl lg:text-6xl font-bold tracking-tighter mb-3 leading-tight text-white">
                Alvareza Hilka Pratama
              </h1>
            </div>

            {/* DESCRIPTION (Visible on both) */}
            <div className="mb-4 max-w-xl mx-auto lg:mx-0 w-full">
              <p className={`text-base md:text-lg text-stone-300 leading-relaxed text-center lg:text-left ${!isExpanded ? 'line-clamp-4 lg:line-clamp-none' : ''}`}>
                Meningkatkan momen Anda dengan keanggunan, profesionalisme, dan interaksi yang menarik. Memastikan acara Anda tak terlupakan. Saya berdedikasi untuk memberikan pengalaman terbaik bagi setiap tamu yang hadir, menjaga alur acara tetap dinamis dan penuh makna dari awal hingga akhir.
              </p>
              {!isExpanded && (
                <button 
                  onClick={() => setIsExpanded(true)} 
                  className="text-white text-sm font-medium mt-2 lg:hidden block mx-auto"
                >
                  ... Lihat Selengkapnya
                </button>
              )}
            </div>
            
            <div className="hidden lg:flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4 w-full">
              <a href="#contact" className="px-8 py-3.5 bg-white text-stone-900 rounded-full font-medium hover:bg-stone-200 transition-colors w-full sm:w-auto text-center text-sm shadow-lg">
                Booking Sekarang
              </a>
            </div>
          </div>
        </motion.div>

      </div>
    </section>
  );
}
