import React from 'react';
import { motion } from 'motion/react';
import { Briefcase, MessageCircle } from 'lucide-react';

interface VendorProps {
  vendor: { id?: string; category: string; name: string; contact?: string; image?: string }[];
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

export default function DaftarVendor({ vendor }: VendorProps) {
  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="py-4"
    >
      <h2 className="text-2xl font-semibold mb-6 flex items-center gap-2">
        <Briefcase className="w-6 h-6 text-stone-400" />
        Daftar Vendor
      </h2>
      
      {vendor && vendor.length > 0 ? (
        <div className="grid gap-x-6 gap-y-4 sm:grid-cols-2">
          {vendor.map((v, index) => (
            <div key={v.id || index} className="p-4 bg-white rounded-xl shadow-sm border border-stone-100 flex items-center gap-4">
              <div className="w-12 h-12 rounded-full bg-stone-50 border border-stone-200 shrink-0 flex items-center justify-center">
                <img 
                  src="https://i.imgur.com/Wqnjnep.png" 
                  alt={v.name || v.category} 
                  loading="lazy"
                  className="w-8 h-8 object-contain opacity-[0.35]" 
                  referrerPolicy="no-referrer"
                />
              </div>
              <div className="flex-1">
                <span className="inline-block px-2 py-1 bg-stone-200/50 text-stone-600 text-xs font-medium rounded-full mb-1">
                  {v.category}
                </span>
                <h3 className="font-semibold text-lg leading-tight mb-1">
                  {v.name || <span className="text-stone-400 italic font-normal text-base">Belum diisi</span>}
                </h3>
              </div>
              {v.contact && (
                <a 
                  href={formatWhatsApp(v.contact)} 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="w-10 h-10 rounded-full bg-stone-100 text-stone-900 hover:bg-stone-200 hover:text-black flex items-center justify-center shrink-0 transition-colors"
                  title="Hubungi Vendor"
                >
                  <MessageCircle className="w-5 h-5" />
                </a>
              )}
            </div>
          ))}
        </div>
      ) : (
        <p className="text-stone-500">Belum ada daftar vendor.</p>
      )}
    </motion.div>
  );
}
