import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, Heart } from 'lucide-react';
import Sidebar from './Sidebar';

export default function Navigasi() {
  const location = useLocation();
  const isHome = location.pathname === '/';
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [clientName, setClientName] = useState('Area Klien');

  useEffect(() => {
    fetch('/data/klien.json')
      .then(res => res.json())
      .then(data => {
        if (data && data.length > 0 && data[0].clientName) {
          setClientName(data[0].clientName);
        }
      })
      .catch(err => console.error("Failed to load client data:", err));
  }, []);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };

    window.addEventListener('scroll', handleScroll);
    handleScroll(); // Check initial scroll position

    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Handle scrolling to hash when navigating from another page
  useEffect(() => {
    if (isHome && location.hash) {
      const id = location.hash.replace('#', '');
      const element = document.getElementById(id);
      if (element) {
        setTimeout(() => {
          element.scrollIntoView({ behavior: 'smooth' });
        }, 100);
      }
    } else if (!location.hash) {
      window.scrollTo(0, 0);
    }
  }, [location, isHome]);

  const handleLinkClick = (e: React.MouseEvent<HTMLAnchorElement>, hash: string) => {
    setIsMobileMenuOpen(false);
    if (isHome) {
      e.preventDefault();
      const element = document.querySelector(hash);
      if (element) {
        element.scrollIntoView({ behavior: 'smooth' });
        // Update URL hash without reloading
        window.history.pushState(null, '', hash);
      }
    }
  };

  // Determine text color based on scroll state
  const textColorClass = isScrolled ? 'text-stone-900' : 'text-white';
  const linkHoverClass = isScrolled ? 'hover:text-stone-500' : 'hover:text-stone-300';

  const navLinks = [
    { name: 'Beranda', hash: '#home' },
    { name: 'Tentang', hash: '#about' },
    { name: 'Layanan', hash: '#services' },
    { name: 'Portofolio', hash: '#portfolio' },
    { name: 'Cara Kerja', hash: '#workflow' },
    { name: 'Kontak', hash: '#contact' },
  ];

  return (
    <>
      <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled 
          ? 'bg-white/90 backdrop-blur-md border-b border-stone-200 py-0 shadow-sm' 
          : 'bg-transparent border-transparent py-2'
      } ${textColorClass}`}>
        <div className="max-w-5xl mx-auto px-6 h-20 flex items-center justify-between">
          
          {/* Logo */}
          <Link to="/" className="flex items-center gap-3" onClick={() => setIsMobileMenuOpen(false)}>
            {isScrolled ? (
              <img src="https://i.imgur.com/Wqnjnep.png" alt="Pratama MC Logo" className="w-8 h-8 object-contain" loading="lazy" />
            ) : (
              <img src="https://i.imgur.com/af6BMED.png" alt="Pratama MC Logo" className="w-8 h-8 object-contain" loading="lazy" />
            )}
            <div className="flex flex-col justify-center">
              <span className="text-xl font-bold tracking-tight leading-none">Pratama</span>
              <span className="text-[9px] font-light tracking-widest uppercase mt-1 opacity-80">Master Of Ceremony</span>
            </div>
          </Link>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center gap-6 text-xs font-medium">
            {navLinks.map((link) => (
              <Link 
                key={link.name}
                to={isHome ? link.hash : `/${link.hash}`} 
                onClick={(e) => handleLinkClick(e, link.hash)}
                className={`transition-colors ${linkHoverClass}`}
              >
                {link.name}
              </Link>
            ))}
            <Link to="/fuja&rizal" className={`flex items-center gap-1.5 transition-colors ${
              isScrolled ? 'text-stone-500 hover:text-stone-900' : 'text-stone-300 hover:text-white'
            }`}>
              <Heart className="w-4 h-4" />
              {clientName}
            </Link>
          </div>

          {/* Mobile Menu Toggle */}
          <button 
            className="md:hidden p-2 -mr-2"
            onClick={() => setIsMobileMenuOpen(true)}
          >
            <Menu className="w-6 h-6" />
          </button>
        </div>
      </nav>

      {/* Mobile Sidebar */}
      <Sidebar 
        isOpen={isMobileMenuOpen} 
        onClose={() => setIsMobileMenuOpen(false)} 
        navLinks={navLinks} 
        clientName={clientName}
      />
    </>
  );
}
