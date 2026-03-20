import React from 'react';
import { motion } from 'motion/react';
import { Link } from 'react-router-dom';
import { Home, AlertCircle } from 'lucide-react';

export default function NotFound() {
  return (
    <div className="min-h-screen bg-stone-50 flex flex-col items-center justify-center px-6 relative overflow-hidden">
      {/* Background Elements */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden -z-10">
        <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] rounded-full bg-stone-200/50 blur-3xl"></div>
        <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] rounded-full bg-stone-200/50 blur-3xl"></div>
      </div>

      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="text-center max-w-md w-full bg-white p-10 rounded-3xl shadow-xl border border-stone-100"
      >
        <div className="flex justify-center mb-8">
          <div className="w-24 h-24 bg-stone-100 rounded-full flex items-center justify-center relative">
            <img 
              src="https://i.imgur.com/Wqnjnep.png" 
              alt="Pratama MC Logo" 
              className="w-16 h-16 object-contain"
              referrerPolicy="no-referrer"
            />
            <div className="absolute -bottom-2 -right-2 bg-red-500 text-white p-2 rounded-full border-4 border-white">
              <AlertCircle className="w-5 h-5" />
            </div>
          </div>
        </div>
        
        <h1 className="text-6xl font-black text-stone-900 mb-4 tracking-tighter">404</h1>
        <h2 className="text-2xl font-bold text-stone-800 mb-4">Halaman Tidak Ditemukan</h2>
        <p className="text-stone-500 mb-8 leading-relaxed">
          Maaf, halaman yang Anda cari mungkin telah dihapus, namanya diubah, atau sementara tidak tersedia.
        </p>
        
        <Link 
          to="/" 
          className="inline-flex items-center justify-center gap-2 w-full py-4 bg-stone-900 text-white rounded-xl font-medium hover:bg-stone-800 transition-all hover:scale-[1.02] active:scale-[0.98]"
        >
          <Home className="w-5 h-5" />
          Kembali ke Beranda
        </Link>
      </motion.div>
    </div>
  );
}
