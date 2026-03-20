import React, { useState, useEffect } from 'react';
import { X } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

export default function WelcomePopup() {
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    // Show popup after a short delay on initial load
    const timer = setTimeout(() => {
      setIsOpen(true);
    }, 500);
    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [isOpen]);

  const handleClose = () => {
    setIsOpen(false);
    // Trigger global music play
    window.dispatchEvent(new Event('playGlobalMusic'));
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-[100] flex items-end md:items-center justify-center p-0 md:p-4 sm:p-6 overflow-y-auto scrollbar-hide">
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="absolute inset-0 bg-black/60 backdrop-blur-sm"
            onClick={handleClose}
          />
          <motion.div 
            initial={{ opacity: 0, y: "100%" }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: "100%" }}
            transition={{ type: "spring", damping: 25, stiffness: 200, mass: 0.8 }}
            className="relative w-full max-w-lg bg-stone-900 text-white rounded-t-3xl md:rounded-3xl shadow-2xl overflow-y-auto scrollbar-hide border border-white/10 max-h-[90vh] mt-auto md:mt-0"
          >
            <button 
              onClick={handleClose}
              className="absolute top-4 right-4 z-10 w-10 h-10 bg-black/40 hover:bg-black/60 backdrop-blur-md rounded-full flex items-center justify-center transition-colors border border-white/20"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="relative h-64 sm:h-80">
              <img 
                src="https://i.ibb.co.com/4RJC5nXG/Bridesmaid-1.webp" 
                alt="Alvareza Hilka Pratama" 
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-stone-900 via-stone-900/40 to-transparent" />
            </div>

            <div className="relative px-8 pb-8 pt-4 text-center -mt-16">
              <div className="inline-block px-3 py-1 bg-white/10 backdrop-blur-md border border-white/20 rounded-full text-[10px] font-medium tracking-widest uppercase mb-4">
                Selamat Datang
              </div>
              <h2 className="text-3xl font-bold mb-3 tracking-tight">Pratama MC</h2>
              <p className="text-stone-300 text-sm leading-relaxed mb-2">
                Meningkatkan momen Anda dengan keanggunan, profesionalisme, dan interaksi yang menarik. Mari ciptakan acara yang tak terlupakan bersama.
              </p>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
