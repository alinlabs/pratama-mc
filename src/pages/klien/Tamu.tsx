import React from 'react';
import { motion } from 'motion/react';
import { Star, Crown } from 'lucide-react';

interface TamuProps {
  vip: { id: string; name: string; title: string; image?: string }[];
  vvip: { id: string; name: string; title: string; image?: string }[];
}

export default function Tamu({ vip, vvip }: TamuProps) {
  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="py-4 space-y-12"
    >
      {/* Seksi VVIP */}
      <div>
        <h2 className="text-2xl font-semibold mb-6 flex items-center gap-2">
          <Crown className="w-6 h-6 text-yellow-600" />
          Daftar Tamu VVIP
        </h2>
        
        {vvip && vvip.length > 0 ? (
          <ul className="grid gap-x-6 gap-y-4 sm:grid-cols-2">
            {vvip.map((t) => (
              <li key={t.id} className="flex items-center gap-4 p-4 bg-yellow-50/50 rounded-xl shadow-sm border border-yellow-100">
                <div className="w-12 h-12 rounded-full bg-yellow-100 border border-yellow-200 shrink-0 flex items-center justify-center">
                  <img 
                    src="https://i.imgur.com/Wqnjnep.png" 
                    alt={t.name || t.title} 
                    loading="lazy"
                    className="w-8 h-8 object-contain opacity-[0.35]" 
                    referrerPolicy="no-referrer"
                  />
                </div>
                <div className="flex flex-col">
                  <span className="font-semibold text-lg text-stone-900 leading-tight">
                    {t.name || <span className="text-stone-400 italic font-normal text-base">Belum diisi</span>}
                  </span>
                  <span className="text-stone-600 text-sm mt-1">
                    {t.title || <span className="text-stone-400 italic">Keterangan belum diisi</span>}
                  </span>
                </div>
              </li>
            ))}
          </ul>
        ) : (
          <p className="text-stone-500">Belum ada daftar tamu VVIP.</p>
        )}
      </div>

      {/* Seksi VIP */}
      <div>
        <h2 className="text-2xl font-semibold mb-6 flex items-center gap-2">
          <Star className="w-6 h-6 text-yellow-500" />
          Daftar Tamu VIP
        </h2>
        
        {vip && vip.length > 0 ? (
          <ul className="grid gap-x-6 gap-y-4 sm:grid-cols-2">
            {vip.map((t) => (
              <li key={t.id} className="flex items-center gap-4 p-4 bg-white rounded-xl shadow-sm border border-stone-100">
                <div className="w-12 h-12 rounded-full bg-stone-50 border border-stone-200 shrink-0 flex items-center justify-center">
                  <img 
                    src="https://i.imgur.com/Wqnjnep.png" 
                    alt={t.name || t.title} 
                    loading="lazy"
                    className="w-8 h-8 object-contain opacity-[0.35]" 
                    referrerPolicy="no-referrer"
                  />
                </div>
                <div className="flex flex-col">
                  <span className="font-semibold text-lg leading-tight">
                    {t.name || <span className="text-stone-400 italic font-normal text-base">Belum diisi</span>}
                  </span>
                  <span className="text-stone-500 text-sm mt-1">
                    {t.title || <span className="text-stone-400 italic">Keterangan belum diisi</span>}
                  </span>
                </div>
              </li>
            ))}
          </ul>
        ) : (
          <p className="text-stone-500">Belum ada daftar tamu VIP.</p>
        )}
      </div>
    </motion.div>
  );
}
