import React, { useState, useRef, useEffect } from 'react';

export default function Portofolio() {
  const scrollRef = useRef<HTMLDivElement>(null);
  const [isDragging, setIsDragging] = useState(false);
  const [startX, setStartX] = useState(0);
  const [scrollLeft, setScrollLeft] = useState(0);

  const projects = [
    { id: 1, title: 'Seminar Kementerian Keuangan', category: 'Moderator', image: 'https://i.ibb.co.com/MDJsdhpg/652541879-17959554008922118-7263171198962557690-n-1.webp' },
    { id: 2, title: 'Bincang Ulos Jakarta Selatan', category: 'Event Organizer', image: 'https://i.ibb.co.com/Mj4nm2L/CC-Owner-VSG-Bincang-Ulos-bersama-LIP-Friends-Pelataran-Senayan-GBK-Jakarta.jpg' },
    { id: 3, title: 'Seminar Organisasi Indonesia 2023', category: 'Moderator', image: 'https://i.ibb.co.com/JRWHRBm7/417738196-914151153651786-3824584820045419257-n.jpg' },
    { id: 4, title: 'Wedding Day', category: 'Master Of Ceremony', image: 'https://i.ibb.co.com/d99F28Q/The-Wedding-Of-Dandi-Dwi-Make-Best-Moment-On-Your-Wedding-Day-madansiregar-mc-siregar-plan.jpg' },
    { id: 5, title: 'FOMPA Purwakarta', category: 'Pembicara', image: 'https://i.ibb.co.com/PvrWxn3G/Jadi-Aku-Sendiri-Suatu-Kehormatan-Diberikan-Kesempatan-Menjadi-Salah-Satu-Narasumber-Pada-SERU.jpg' },
    { id: 6, title: 'Duta Generasi Berencara Purwakarta', category: 'Pembicara', image: 'https://i.ibb.co.com/h1T7Ly7Z/Surat-Lamaran-Kerja-Alvareza-10.webp' },
  ];

  // Auto-slide functionality
  useEffect(() => {
    const interval = setInterval(() => {
      if (scrollRef.current && !isDragging) {
        const { scrollLeft, scrollWidth, clientWidth } = scrollRef.current;
        const itemWidth = scrollRef.current.children[0]?.clientWidth || 0;
        
        if (scrollLeft + clientWidth >= scrollWidth - 10) {
          // Reached the end, scroll back to start
          scrollRef.current.scrollTo({ left: 0, behavior: 'smooth' });
        } else {
          // Scroll to next item
          scrollRef.current.scrollTo({ left: scrollLeft + itemWidth, behavior: 'smooth' });
        }
      }
    }, 5000);

    return () => clearInterval(interval);
  }, [isDragging]);

  // Mouse Drag Handlers
  const handleMouseDown = (e: React.MouseEvent) => {
    if (!scrollRef.current) return;
    setIsDragging(true);
    setStartX(e.pageX - scrollRef.current.offsetLeft);
    setScrollLeft(scrollRef.current.scrollLeft);
  };

  const handleMouseLeave = () => {
    setIsDragging(false);
  };

  const handleMouseUp = () => {
    setIsDragging(false);
  };

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!isDragging || !scrollRef.current) return;
    e.preventDefault();
    const x = e.pageX - scrollRef.current.offsetLeft;
    const walk = (x - startX) * 2;
    scrollRef.current.scrollLeft = scrollLeft - walk;
  };

  return (
    <section id="portfolio" className="py-8 md:py-10 px-6 bg-white overflow-hidden">
      <div className="max-w-5xl mx-auto">
        <div className="text-center mb-8">
          <h2 className="text-3xl md:text-4xl font-bold tracking-tight mb-4">Portofolio</h2>
          <p className="text-stone-500 max-w-2xl mx-auto">Momen-momen tak terlupakan dari berbagai acara yang telah saya pandu.</p>
        </div>
        
        <div className="relative rounded-2xl overflow-hidden group">
          <div 
            ref={scrollRef}
            className={`flex md:grid md:grid-cols-2 lg:grid-cols-3 md:gap-6 overflow-x-auto md:overflow-x-visible scrollbar-hide ${isDragging ? 'cursor-grabbing snap-none' : 'cursor-grab md:cursor-auto snap-x snap-mandatory md:snap-none'}`}
            onMouseDown={handleMouseDown}
            onMouseLeave={handleMouseLeave}
            onMouseUp={handleMouseUp}
            onMouseMove={handleMouseMove}
          >
            {projects.map((project) => (
              <div key={project.id} className="w-full flex-shrink-0 snap-center p-2 md:p-0 pointer-events-none md:pointer-events-auto">
                <div className="relative overflow-hidden rounded-2xl aspect-square bg-stone-100 group/card pointer-events-auto">
                  <img 
                    src={project.image} 
                    alt={project.title} 
                    loading="lazy"
                    className="w-full h-full object-cover transition-all duration-700 grayscale group-hover/card:grayscale-0 group-hover/card:scale-105 pointer-events-none"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent flex flex-col justify-end p-6 pb-10 pointer-events-none">
                    <div className="text-stone-300 text-sm font-medium mb-2 uppercase tracking-wider">{project.category}</div>
                    <h3 className="text-white text-2xl font-bold">{project.title}</h3>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
