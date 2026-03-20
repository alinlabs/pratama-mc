import React, { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { X, Heart, Download } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface SidebarProps {
  isOpen: boolean;
  onClose: () => void;
  navLinks: { name: string; hash: string }[];
  clientName?: string;
}

export default function Sidebar({ isOpen, onClose, navLinks, clientName = "Area Klien" }: SidebarProps) {
  const location = useLocation();
  const isHome = location.pathname === '/';
  const [activeHash, setActiveHash] = useState(location.hash || '#home');
  const [deferredPrompt, setDeferredPrompt] = useState<any>(null);

  useEffect(() => {
    if (isHome) {
      setActiveHash(location.hash || '#home');
    }
  }, [location.hash, isHome]);

  // Handle PWA Install Prompt
  useEffect(() => {
    const handleBeforeInstallPrompt = (e: Event) => {
      e.preventDefault();
      setDeferredPrompt(e);
    };

    window.addEventListener('beforeinstallprompt', handleBeforeInstallPrompt);

    return () => {
      window.removeEventListener('beforeinstallprompt', handleBeforeInstallPrompt);
    };
  }, []);

  const handleInstallClick = async () => {
    if (deferredPrompt) {
      deferredPrompt.prompt();
      const { outcome } = await deferredPrompt.userChoice;
      if (outcome === 'accepted') {
        setDeferredPrompt(null);
      }
    }
  };

  // Prevent scrolling when sidebar is open
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
      document.body.classList.add('sidebar-open');
    } else {
      document.body.style.overflow = 'unset';
      document.body.classList.remove('sidebar-open');
    }
    return () => {
      document.body.style.overflow = 'unset';
      document.body.classList.remove('sidebar-open');
    };
  }, [isOpen]);

  const handleLinkClick = (e: React.MouseEvent<HTMLAnchorElement>, hash: string) => {
    onClose();
    if (isHome) {
      e.preventDefault();
      const element = document.querySelector(hash);
      if (element) {
        element.scrollIntoView({ behavior: 'smooth' });
        window.history.pushState(null, '', hash);
        setActiveHash(hash);
      }
    }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Overlay */}
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/50 backdrop-blur-sm z-[60] md:hidden"
            onClick={onClose}
          />

          {/* Sidebar */}
          <motion.div 
            initial={{ opacity: 0, x: "100%" }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: "100%" }}
            transition={{ type: "spring", damping: 25, stiffness: 200, mass: 0.8 }}
            className="fixed top-0 right-0 bottom-0 w-[80vw] max-w-sm bg-white z-[70] md:hidden shadow-2xl flex flex-col"
          >
            <div className="flex items-center justify-between p-6">
              <div className="flex items-center gap-3">
                <img src="https://i.imgur.com/Wqnjnep.png" alt="Pratama MC Logo" className="w-8 h-8 object-contain" loading="lazy" />
                <div className="flex flex-col justify-center">
                  <span className="text-xl font-bold tracking-tight leading-none text-stone-900">Pratama</span>
                  <span className="text-[9px] font-light tracking-widest uppercase mt-1 text-stone-500">Master Of Ceremony</span>
                </div>
              </div>
              <button 
                onClick={onClose}
                className="p-2 -mr-2 text-stone-500 hover:text-stone-900 transition-colors bg-stone-100 rounded-full"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="flex flex-col py-2 overflow-y-auto scrollbar-hide">
              <Link 
                to="/fuja&rizal" 
                onClick={onClose}
                className={`px-6 py-4 flex items-center gap-3 font-medium transition-colors ${
                  !isHome ? 'text-stone-900 bg-stone-50/50' : 'text-stone-600 hover:text-stone-900 hover:bg-stone-50'
                }`}
              >
                <Heart className="w-5 h-5" />
                {clientName}
              </Link>
              {navLinks.map((link) => {
                const isActive = isHome && activeHash === link.hash;
                return (
                  <Link 
                    key={link.name}
                    to={isHome ? link.hash : `/${link.hash}`} 
                    onClick={(e) => handleLinkClick(e, link.hash)}
                    className={`px-6 py-4 transition-colors ${
                      isActive 
                        ? 'text-stone-900 font-medium bg-stone-50/30' 
                        : 'text-stone-600 hover:text-stone-900 hover:bg-stone-50'
                    }`}
                  >
                    {link.name}
                  </Link>
                );
              })}
            </div>
            
            <div className="mt-auto p-6 flex flex-col gap-4">
              {deferredPrompt && (
                <button 
                  onClick={handleInstallClick}
                  className="w-full flex items-center justify-center gap-2 px-4 py-3 bg-stone-900 text-white rounded-xl font-medium hover:bg-stone-800 transition-colors shadow-md"
                >
                  <Download className="w-4 h-4" />
                  Install Aplikasi
                </button>
              )}
              <div className="flex flex-col items-center justify-center">
                <span className="text-lg font-bold tracking-tight leading-none text-stone-900">Pratama</span>
                <span className="text-[10px] font-light tracking-widest uppercase mt-1 text-stone-500">Master Of Ceremony</span>
              </div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
