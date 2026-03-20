import React from 'react';
import { motion } from 'motion/react';
import { CheckCircle, Circle } from 'lucide-react';

export default function DaftarPeriksa({ checklist }: { checklist: any[] }) {
  return (
    <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}>
      <h2 className="text-2xl font-bold mb-6">Daftar Periksa Persiapan</h2>
      <div className="bg-white rounded-2xl shadow-sm border border-stone-100 overflow-hidden">
        {checklist?.map((item: any, index: number) => (
          <div key={item.id || index} className="flex items-center gap-4 p-4 border-b border-stone-100 last:border-0 hover:bg-stone-50 transition-colors">
            {item.done ? (
              <CheckCircle className="w-6 h-6 text-green-500 shrink-0" />
            ) : (
              <Circle className="w-6 h-6 text-stone-300 shrink-0" />
            )}
            <span className={`text-lg ${item.done ? 'text-stone-400 line-through' : 'text-stone-900'}`}>
              {item.task}
            </span>
          </div>
        ))}
        {(!checklist || checklist.length === 0) && (
          <div className="p-6 text-stone-500 italic text-center">Belum ada item daftar periksa yang ditambahkan.</div>
        )}
      </div>
    </motion.div>
  );
}
