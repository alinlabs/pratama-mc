import React, { useState, useEffect } from 'react';
import { motion } from 'motion/react';

interface Partner {
  id: number;
  name: string;
  logo: string;
  description: string;
  contactUrl: string;
  contactType: string;
  addressText?: string;
  addressUrl?: string;
}

export default function Mitra() {
  const [partners, setPartners] = useState<Partner[]>([]);

  useEffect(() => {
    fetch('/data/mitra.json')
      .then(res => res.json())
      .then(data => setPartners(data))
      .catch(err => console.error("Failed to load partners:", err));
  }, []);

  if (partners.length === 0) return null;

  // Duplicate the array to ensure a seamless loop
  const displayPartners = [...partners, ...partners, ...partners];

  return (
    <section className="py-10 bg-white border-b border-stone-100 overflow-hidden">
      <div className="max-w-5xl mx-auto px-6 mb-6">
        <p className="text-sm font-medium text-stone-400 uppercase tracking-widest text-center">Dipercaya oleh Mitra & Vendor Terbaik</p>
      </div>
      
      {/* Marquee Container */}
      <div className="relative flex overflow-x-hidden group">
        <motion.div
          className="flex whitespace-nowrap gap-16 px-8 items-center group-hover:[animation-play-state:paused]"
          animate={{ x: ["0%", "-33.33%"] }}
          transition={{
            repeat: Infinity,
            ease: "linear",
            duration: 20,
          }}
        >
          {displayPartners.map((partner, index) => (
            <div 
              key={`${partner.id}-${index}`} 
              className="flex items-center gap-4 group/item"
            >
              <span className="text-2xl md:text-3xl font-bold text-stone-200 uppercase tracking-wider group-hover/item:text-stone-900 transition-colors">
                {partner.name}
              </span>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
