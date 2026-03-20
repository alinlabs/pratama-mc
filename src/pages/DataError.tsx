import React from 'react';
import { motion } from 'motion/react';
import { Link } from 'react-router-dom';
import { WifiOff, Home, RefreshCw } from 'lucide-react';

interface DataErrorProps {
  message?: string;
  onRetry?: () => void;
}

export default function DataError({ message = "Gagal memuat data. Periksa koneksi internet Anda.", onRetry }: DataErrorProps) {
  return (
    <div className="min-h-screen bg-stone-50 flex flex-col items-center justify-center px-6 relative overflow-hidden">
      {/* Background Elements */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden -z-10">
        <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] rounded-full bg-stone-200/50 blur-3xl"></div>
        <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] rounded-full bg-stone-200/50 blur-3xl"></div>
      </div>

      <motion.div 
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.5, type: "spring" }}
        className="text-center max-w-md w-full bg-white p-10 rounded-3xl shadow-2xl border border-stone-100"
      >
        <div className="flex justify-center mb-8">
          <div className="w-24 h-24 bg-stone-100 rounded-full flex items-center justify-center relative shadow-inner">
            <img 
              src="https://i.imgur.com/Wqnjnep.png" 
              alt="Pratama MC Logo" 
              className="w-16 h-16 object-contain"
              referrerPolicy="no-referrer"
            />
            <div className="absolute -bottom-2 -right-2 bg-stone-900 text-white p-2 rounded-full border-4 border-white shadow-md">
              <WifiOff className="w-5 h-5" />
            </div>
          </div>
        </div>
        
        <h2 className="text-3xl font-black text-stone-900 mb-4 tracking-tight">Koneksi Terputus</h2>
        <p className="text-stone-500 mb-8 leading-relaxed">
          {message}
        </p>
        
        <div className="flex flex-col gap-3">
          {onRetry && (
            <button 
              onClick={onRetry}
              className="inline-flex items-center justify-center gap-2 w-full py-4 bg-stone-900 text-white rounded-xl font-medium hover:bg-stone-800 transition-all hover:scale-[1.02] active:scale-[0.98]"
            >
              <RefreshCw className="w-5 h-5" />
              Coba Lagi
            </button>
          )}
          <Link 
            to="/" 
            className="inline-flex items-center justify-center gap-2 w-full py-4 bg-stone-100 text-stone-900 rounded-xl font-medium hover:bg-stone-200 transition-all hover:scale-[1.02] active:scale-[0.98]"
          >
            <Home className="w-5 h-5" />
            Kembali ke Beranda
          </Link>
        </div>
      </motion.div>
    </div>
  );
}
