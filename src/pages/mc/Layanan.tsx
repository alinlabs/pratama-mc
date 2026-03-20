import React, { useState } from 'react';
import { Mic, Users, Heart, Briefcase, X } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

export default function Layanan() {
  const [selectedService, setSelectedService] = useState<number | null>(null);

  const services = [
    { 
      title: 'Pembicara / Narasumber', 
      desc: 'Penyampaian materi yang inspiratif dan interaktif untuk seminar, workshop, dan acara pendidikan.',
      icon: Mic
    },
    { 
      title: 'MC / Moderator Custom Event', 
      desc: 'Pemanduan acara yang fleksibel dan profesional sesuai dengan tema dan kebutuhan spesifik acara Anda.',
      icon: Users
    },
    { 
      title: 'Wedding Master Of Ceremony', 
      desc: 'Pemanduan yang elegan, romantis, dan tepat waktu untuk momen pernikahan istimewa Anda.',
      icon: Heart
    },
    { 
      title: 'Business Meeting Presentator', 
      desc: 'Presentasi yang lugas, meyakinkan, dan profesional untuk rapat bisnis atau peluncuran produk.',
      icon: Briefcase
    }
  ];

  return (
    <section id="services" className="py-8 md:py-10 px-6 bg-stone-900 text-white">
      <div className="max-w-5xl mx-auto">
        <div className="text-center mb-8">
          <h2 className="text-3xl md:text-4xl font-bold tracking-tight mb-4">Layanan Khusus</h2>
          <p className="text-stone-400 max-w-2xl mx-auto">Solusi pemanduan acara yang disesuaikan untuk kebutuhan spesifik Anda.</p>
        </div>
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
          {services.map((service, i) => {
            const Icon = service.icon;
            return (
              <div 
                key={i} 
                onClick={() => setSelectedService(i)}
                className="p-4 md:p-6 rounded-2xl bg-stone-800/50 border border-stone-700 hover:bg-stone-800 transition-colors flex flex-col items-center text-center cursor-pointer"
              >
                <Icon className="w-6 h-6 md:w-8 md:h-8 mb-3 md:mb-4 text-stone-300" />
                <h3 className="text-sm md:text-lg font-bold mb-2">{service.title}</h3>
              </div>
            );
          })}
        </div>
      </div>

      {/* Modal / Bottom Sheet */}
      <AnimatePresence>
        {selectedService !== null && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedService(null)}
              className="fixed inset-0 bg-black/60 backdrop-blur-sm z-[100]"
            />
            <motion.div
              initial={{ y: "100%", opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: "100%", opacity: 0 }}
              transition={{ type: "spring", damping: 25, stiffness: 200 }}
              className="fixed bottom-0 left-0 right-0 md:top-1/2 md:left-1/2 md:-translate-x-1/2 md:-translate-y-1/2 md:bottom-auto md:w-full md:max-w-md bg-stone-800 p-6 md:p-8 rounded-t-3xl md:rounded-3xl z-[101] border border-stone-700 shadow-2xl"
            >
              <button 
                onClick={() => setSelectedService(null)}
                className="absolute top-4 right-4 p-2 text-stone-400 hover:text-white transition-colors bg-stone-700/50 rounded-full"
              >
                <X className="w-5 h-5" />
              </button>
              
              <div className="flex flex-col items-center text-center mt-2">
                {React.createElement(services[selectedService].icon, { className: "w-12 h-12 mb-4 text-stone-300" })}
                <h3 className="text-xl md:text-2xl font-bold mb-4 text-white">{services[selectedService].title}</h3>
                <p className="text-stone-300 leading-relaxed">
                  {services[selectedService].desc}
                </p>
                <button 
                  onClick={() => setSelectedService(null)}
                  className="mt-8 w-full py-3 bg-white text-stone-900 font-bold rounded-xl hover:bg-stone-200 transition-colors"
                >
                  Tutup
                </button>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </section>
  );
}
