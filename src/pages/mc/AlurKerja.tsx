import React, { useState, useEffect, useRef } from 'react';
import { MessageSquare, CalendarCheck, FileText, Mic } from 'lucide-react';

export default function AlurKerja() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isMobile, setIsMobile] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const checkMobile = () => setIsMobile(window.innerWidth < 768);
    checkMobile();
    window.addEventListener('resize', checkMobile);
    return () => window.removeEventListener('resize', checkMobile);
  }, []);

  const steps = [
    { icon: MessageSquare, title: 'Kontak', desc: 'Hubungi kami dengan detail dan tanggal acara Anda.' },
    { icon: CalendarCheck, title: 'Diskusi', desc: 'Kita bertemu untuk mendiskusikan visi, tema, dan harapan Anda.' },
    { icon: FileText, title: 'Perencanaan', desc: 'Akses portal klien pribadi Anda untuk rundown dan naskah.' },
    { icon: Mic, title: 'Eksekusi', desc: 'Pemanduan tanpa cela pada hari acara Anda.' }
  ];

  const handleScroll = () => {
    if (scrollRef.current) {
      const scrollPosition = scrollRef.current.scrollLeft;
      const firstChild = scrollRef.current.firstElementChild as HTMLElement;
      if (firstChild) {
        const itemWidth = firstChild.offsetWidth;
        const newIndex = Math.round(scrollPosition / itemWidth);
        setCurrentIndex(newIndex);
      }
    }
  };

  return (
    <section id="workflow" className="py-8 md:py-10 px-6 bg-stone-50 overflow-hidden">
      <div className="max-w-5xl mx-auto">
        <div className="text-center mb-8">
          <h2 className="text-3xl md:text-4xl font-bold tracking-tight mb-4">Cara Kerja Kami</h2>
          <p className="text-stone-500 max-w-2xl mx-auto">Proses yang mulus dari sapaan pertama hingga tepuk tangan terakhir di acara Anda.</p>
        </div>
        
        <div className="relative">
          {isMobile ? (
            <div className="relative">
              <div className="overflow-hidden">
                <div 
                  ref={scrollRef}
                  className="flex overflow-x-auto snap-x snap-mandatory scrollbar-hide"
                  onScroll={handleScroll}
                >
                  {steps.map((item, i) => {
                    const Icon = item.icon;
                    return (
                      <div key={i} className="w-full flex-shrink-0 px-4 snap-center">
                        <div className="flex flex-col items-center text-center">
                          <div className="w-24 h-24 rounded-full bg-white border-8 border-stone-100 flex items-center justify-center text-stone-900 shadow-sm mb-3">
                            <Icon className="w-10 h-10" strokeWidth={1.5} />
                          </div>
                          <h3 className="text-xl font-bold mb-2">{item.title}</h3>
                          <p className="text-stone-600">{item.desc}</p>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
              
              {/* Slider Controls */}
              <div className="flex justify-center items-center gap-4 mt-4">
                <div className="flex gap-2">
                  {steps.map((_, idx) => (
                    <button
                      key={idx}
                      onClick={() => {
                        if (scrollRef.current) {
                          const firstChild = scrollRef.current.firstElementChild as HTMLElement;
                          if (firstChild) {
                            const itemWidth = firstChild.offsetWidth;
                            scrollRef.current.scrollTo({
                              left: idx * itemWidth,
                              behavior: 'smooth'
                            });
                            setCurrentIndex(idx);
                          }
                        }
                      }}
                      className={`w-2 h-2 rounded-full transition-all ${
                        currentIndex === idx ? 'bg-stone-800 w-6' : 'bg-stone-300'
                      }`}
                    />
                  ))}
                </div>
              </div>
            </div>
          ) : (
            <div className="grid md:grid-cols-4 gap-4 relative z-10">
              {steps.map((item, i) => {
                const Icon = item.icon;
                return (
                  <div key={i} className="relative flex flex-col items-center text-center group cursor-pointer">
                    {/* Connecting Line (Desktop only) */}
                    {i !== steps.length - 1 && (
                      <div className="hidden md:block absolute top-12 left-[50%] w-full h-0.5 bg-stone-200 z-0 group-hover:bg-stone-300 transition-colors duration-300"></div>
                    )}
                    
                    {/* Icon Circle */}
                    <div className="w-24 h-24 rounded-full bg-white border-8 border-stone-50 flex items-center justify-center text-stone-900 shadow-sm mb-3 relative z-10 group-hover:scale-110 group-hover:shadow-md transition-all duration-300">
                      <Icon className="w-10 h-10 group-hover:text-stone-600 transition-colors duration-300" strokeWidth={1.5} />
                    </div>
                    <h3 className="text-xl font-bold mb-2 group-hover:text-stone-700 transition-colors duration-300">{item.title}</h3>
                    <p className="text-stone-600">{item.desc}</p>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
