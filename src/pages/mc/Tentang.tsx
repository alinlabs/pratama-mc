import React, { useState } from 'react';

export default function Tentang() {
  const [isExpanded, setIsExpanded] = useState(false);

  return (
    <section id="about" className="py-8 md:py-10 px-6 bg-white">
      <div className="max-w-5xl mx-auto grid md:grid-cols-2 gap-8 items-center">
        
        {/* Stacked Images Container */}
        <div className="relative w-full max-w-md mx-auto md:max-w-none aspect-square order-1 md:order-2">
          {/* Gambar Latar 2 (Miring ke kanan) */}
          <div className="absolute inset-0 rounded-3xl transform rotate-6 scale-95 shadow-lg z-0 overflow-hidden border-8 border-white bg-stone-200">
            <img 
              src="https://picsum.photos/seed/mc-event1/800/800" 
              alt="Event 1" 
              loading="lazy"
              className="w-full h-full object-cover opacity-50 grayscale" 
              referrerPolicy="no-referrer" 
            />
          </div>
          
          {/* Gambar Latar 1 (Miring ke kiri) */}
          <div className="absolute inset-0 rounded-3xl transform -rotate-3 scale-100 shadow-xl z-10 overflow-hidden border-8 border-white bg-stone-300">
            <img 
              src="https://picsum.photos/seed/mc-event2/800/800" 
              alt="Event 2" 
              loading="lazy"
              className="w-full h-full object-cover opacity-70 grayscale" 
              referrerPolicy="no-referrer" 
            />
          </div>
          
          {/* Gambar Utama (Depan) */}
          <div className="absolute inset-0 rounded-3xl overflow-hidden bg-stone-100 z-20 shadow-2xl border-8 border-white">
            <img 
              src="https://i.ibb.co.com/4RJC5nXG/Bridesmaid-1.webp" 
              alt="Alvareza Hilka Pratama" 
              loading="lazy"
              className="w-full h-full object-cover"
              referrerPolicy="no-referrer"
            />
          </div>
        </div>

        <div className="order-2 md:order-1">
          <h2 className="text-3xl md:text-4xl font-bold tracking-tight mb-3">Suara di Balik Acara Sempurna Anda</h2>
          
          <div className="mb-4">
            <div className={`text-lg text-stone-600 leading-relaxed space-y-4 ${!isExpanded ? 'line-clamp-4 md:line-clamp-none' : ''}`}>
              <p>
                Dengan pengalaman bertahun-tahun di berbagai panggung, dari pernikahan intim hingga gala perusahaan besar, saya menghadirkan perpaduan unik antara keanggunan formal dan interaksi menarik di setiap acara.
              </p>
              <p>
                Pendekatan saya sederhana: memahami visi Anda, terhubung dengan audiens Anda, dan mengatur alur dengan sempurna sehingga Anda dapat menikmati momen tersebut.
              </p>
            </div>
            {!isExpanded && (
              <button 
                onClick={() => setIsExpanded(true)} 
                className="text-stone-900 text-sm font-bold mt-2 md:hidden block"
              >
                ... Lihat Selengkapnya
              </button>
            )}
          </div>

          <div className="grid grid-cols-2 gap-6">
            <div>
              <div className="text-4xl font-bold mb-2">150+</div>
              <div className="text-sm text-stone-500 uppercase tracking-wider">Acara Dipandu</div>
            </div>
            <div>
              <div className="text-4xl font-bold mb-2">5</div>
              <div className="text-sm text-stone-500 uppercase tracking-wider">Tahun Pengalaman</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
