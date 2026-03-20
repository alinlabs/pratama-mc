import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { WifiOff } from 'lucide-react';

export default function NetworkError() {
  const [isOffline, setIsOffline] = useState(!navigator.onLine);

  useEffect(() => {
    const handleOnline = () => setIsOffline(false);
    const handleOffline = () => setIsOffline(true);

    window.addEventListener('online', handleOnline);
    window.addEventListener('offline', handleOffline);

    return () => {
      window.removeEventListener('online', handleOnline);
      window.removeEventListener('offline', handleOffline);
    };
  }, []);

  return (
    <AnimatePresence>
      {isOffline && (
        <motion.div 
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 50 }}
          className="fixed bottom-4 left-1/2 -translate-x-1/2 z-[100] px-4 w-full max-w-md pointer-events-none"
        >
          <div className="bg-stone-900 text-white px-4 py-3 rounded-2xl shadow-2xl shadow-stone-900/20 flex items-center gap-3 pointer-events-auto border border-stone-800">
            <div className="bg-stone-800 p-2 rounded-full">
              <WifiOff className="w-4 h-4 text-stone-300" />
            </div>
            <div className="flex-1">
              <p className="text-sm font-medium">Anda sedang offline</p>
              <p className="text-xs text-stone-400">Menampilkan data yang tersimpan di perangkat.</p>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
