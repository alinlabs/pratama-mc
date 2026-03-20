import React from 'react';
import { motion } from 'motion/react';
import { Mic2, MessageCircle } from 'lucide-react';

interface PengisiAcaraProps {
  pengisiAcara: { id: string; role: string; name: string; contact?: string; image?: string }[];
}

const formatWhatsApp = (phone: string) => {
  let cleaned = phone.replace(/[\s-]/g, '');
  if (cleaned.startsWith('08')) {
    cleaned = '628' + cleaned.slice(2);
  } else if (cleaned.startsWith('+62')) {
    cleaned = '62' + cleaned.slice(3);
  }
  return `https://wa.me/${cleaned}`;
};

export default function PengisiAcara({ pengisiAcara }: PengisiAcaraProps) {
  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="py-4"
    >
      <h2 className="text-2xl font-semibold mb-6 flex items-center gap-2">
        <Mic2 className="w-6 h-6 text-stone-400" />
        Daftar Nama Pengisi Acara
      </h2>
      
      {pengisiAcara && pengisiAcara.length > 0 ? (
        <div className="grid gap-x-6 gap-y-4 sm:grid-cols-2">
          {pengisiAcara.map((p, index) => (
            <div key={p.id || index} className="p-4 bg-white rounded-xl shadow-sm border border-stone-100 flex items-center gap-4">
              <div className="w-12 h-12 rounded-full bg-stone-50 border border-stone-200 shrink-0 flex items-center justify-center">
                <img 
                  src="https://i.imgur.com/Wqnjnep.png" 
                  alt={p.name || p.role} 
                  loading="lazy"
                  className="w-8 h-8 object-contain opacity-[0.35]" 
                  referrerPolicy="no-referrer"
                />
              </div>
              <div className="flex-1">
                <span className="inline-block px-2 py-1 bg-stone-200/50 text-stone-600 text-xs font-medium rounded-full mb-1">
                  {p.role}
                </span>
                <h3 className="font-semibold text-lg leading-tight">
                  {p.name || <span className="text-stone-400 italic font-normal text-base">Belum diisi</span>}
                </h3>
              </div>
              {p.contact && (
                <a 
                  href={formatWhatsApp(p.contact)} 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="w-10 h-10 rounded-full bg-stone-100 text-stone-900 hover:bg-stone-200 hover:text-black flex items-center justify-center shrink-0 transition-colors"
                  title="Hubungi"
                >
                  <MessageCircle className="w-5 h-5" />
                </a>
              )}
            </div>
          ))}
        </div>
      ) : (
        <p className="text-stone-500">Belum ada daftar pengisi acara.</p>
      )}
    </motion.div>
  );
}
