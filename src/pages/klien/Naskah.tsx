import React from 'react';
import { motion } from 'motion/react';

export default function Naskah({ script }: { script: any }) {
  return (
    <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="space-y-8">
      <div>
        <h3 className="text-sm font-bold tracking-widest uppercase text-stone-400 mb-3">Pembukaan</h3>
        <div className="bg-white p-6 rounded-2xl shadow-sm border border-stone-100 text-lg leading-relaxed whitespace-pre-wrap">
          {script?.opening || 'Tidak ada naskah pembukaan yang disediakan.'}
        </div>
      </div>
      <div>
        <h3 className="text-sm font-bold tracking-widest uppercase text-stone-400 mb-3">Transisi</h3>
        <div className="bg-white p-6 rounded-2xl shadow-sm border border-stone-100 text-lg leading-relaxed whitespace-pre-wrap">
          {script?.transitions || 'Tidak ada naskah transisi yang disediakan.'}
        </div>
      </div>
      <div>
        <h3 className="text-sm font-bold tracking-widest uppercase text-stone-400 mb-3">Penutupan</h3>
        <div className="bg-white p-6 rounded-2xl shadow-sm border border-stone-100 text-lg leading-relaxed whitespace-pre-wrap">
          {script?.closing || 'Tidak ada naskah penutupan yang disediakan.'}
        </div>
      </div>
    </motion.div>
  );
}
