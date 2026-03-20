import React, { useState, useRef, useEffect } from 'react';
import { Star, X } from 'lucide-react';

export default function Testimoni() {
  const [showPopup, setShowPopup] = useState(false);
  const [showForm, setShowForm] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);
  const [isDragging, setIsDragging] = useState(false);
  const [startX, setStartX] = useState(0);
  const [scrollLeft, setScrollLeft] = useState(0);
  
  useEffect(() => {
    if (showPopup) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [showPopup]);
  
  const [formData, setFormData] = useState({
    name: '',
    event: '',
    rating: 5,
    comment: ''
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setShowPopup(true);
    setFormData({ name: '', event: '', rating: 5, comment: '' });
    setShowForm(false);
  };

  const testimonials = [
    {
      id: 1,
      name: "Sarah & Agung",
      role: "Klien Pernikahan",
      date: "12 Oktober 2025",
      content: "Sumpah keren banget! Kak Pratama bener-bener bisa bikin suasana nikahan kita hidup dan nggak garing sama sekali. Rapi banget dari awal sampe akhir, the best pokoknya!",
      rating: 5
    },
    {
      id: 2,
      name: "Budi Santoso",
      role: "Event Manager TechCorp",
      date: "5 Agustus 2025",
      content: "MC-nya asik parah dan gampang banget adaptasi sama audiens. Gala dinner kantor yang biasanya kaku jadi pecah banget. Recommended abis buat acara corporate!",
      rating: 5
    },
    {
      id: 3,
      name: "Dina Mariana",
      role: "Ketua Panitia Festival",
      date: "20 Mei 2025",
      content: "Energinya nggak ada habisnya! Gila sih, bisa jaga hype ribuan penonton dari sore sampe tengah malem tanpa keliatan capek. Gokil!",
      rating: 5
    }
  ];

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
    <section id="testimonials" className="py-10 md:py-12 px-6 bg-stone-900 text-white overflow-hidden">
      <div className="max-w-5xl mx-auto">
        <div className="text-center mb-10">
          <h2 className="text-3xl md:text-4xl font-bold tracking-tight mb-4">Apa Kata Mereka</h2>
          <p className="text-stone-400 max-w-2xl mx-auto">Testimoni dari klien dan mitra yang telah bekerja sama dengan kami.</p>
        </div>
        
        {!showForm ? (
          <>
            <div className="relative mb-10">
              <div className="overflow-hidden">
                <div 
                  ref={scrollRef}
                  className={`flex md:grid md:grid-cols-2 lg:grid-cols-3 md:gap-6 overflow-x-auto md:overflow-x-visible scrollbar-hide ${isDragging ? 'cursor-grabbing snap-none' : 'cursor-grab md:cursor-auto snap-x snap-mandatory md:snap-none'}`}
                  onMouseDown={handleMouseDown}
                  onMouseLeave={handleMouseLeave}
                  onMouseUp={handleMouseUp}
                  onMouseMove={handleMouseMove}
                >
                  {testimonials.map((t) => (
                    <div key={t.id} className="w-full flex-shrink-0 px-2 md:px-0 snap-center pointer-events-none md:pointer-events-auto">
                      <div className="bg-stone-800 p-6 rounded-3xl border border-white/10 relative h-full pointer-events-auto">
                        <div className="flex justify-between items-start mb-4">
                          <div className="flex gap-1">
                            {[...Array(t.rating)].map((_, i) => (
                              <Star key={i} className="w-5 h-5 fill-yellow-500 text-yellow-500" />
                            ))}
                          </div>
                          <span className="text-sm text-stone-500">{t.date}</span>
                        </div>
                        <p className="text-stone-300 mb-6 leading-relaxed italic">"{t.content}"</p>
                        <div>
                          <h4 className="font-bold text-lg">{t.name}</h4>
                          <p className="text-sm text-stone-500">{t.role}</p>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
            <div className="text-center">
              <button 
                onClick={() => setShowForm(true)} 
                className="px-8 py-4 bg-white text-stone-900 rounded-full font-medium hover:bg-stone-200 transition-colors"
              >
                Tulis Pengalaman Bersama Kami
              </button>
            </div>
          </>
        ) : (
          <div className="max-w-2xl mx-auto bg-stone-800 p-6 md:p-8 rounded-3xl border border-white/10 relative animate-in fade-in slide-in-from-bottom-4 duration-500">
            <button 
              onClick={() => setShowForm(false)} 
              className="absolute top-6 right-6 text-stone-400 hover:text-white transition-colors"
            >
              <X className="w-6 h-6" />
            </button>
            <div className="text-center mb-6">
              <h3 className="text-2xl font-bold mb-2">Kirim Testimoni Anda</h3>
              <p className="text-stone-400 text-sm">Bagaimana pengalaman Anda bekerja sama dengan kami?</p>
            </div>
            
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label htmlFor="testi-name" className="text-sm font-medium text-stone-300">Nama Lengkap</label>
                  <input 
                    type="text" 
                    id="testi-name" 
                    required
                    value={formData.name}
                    onChange={(e) => setFormData({...formData, name: e.target.value})}
                    className="w-full bg-stone-900 border border-stone-700 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-white focus:ring-1 focus:ring-white transition-all"
                    placeholder="John Doe"
                  />
                </div>
                <div className="space-y-2">
                  <label htmlFor="testi-event" className="text-sm font-medium text-stone-300">Nama Acara</label>
                  <input 
                    type="text" 
                    id="testi-event" 
                    required
                    value={formData.event}
                    onChange={(e) => setFormData({...formData, event: e.target.value})}
                    className="w-full bg-stone-900 border border-stone-700 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-white focus:ring-1 focus:ring-white transition-all"
                    placeholder="Pernikahan / Gala Dinner"
                  />
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-sm font-medium text-stone-300">Rating</label>
                <div className="flex gap-2">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <button
                      key={star}
                      type="button"
                      onClick={() => setFormData({...formData, rating: star})}
                      className="focus:outline-none"
                    >
                      <Star className={`w-8 h-8 ${formData.rating >= star ? 'fill-yellow-500 text-yellow-500' : 'text-stone-600'}`} />
                    </button>
                  ))}
                </div>
              </div>

              <div className="space-y-2">
                <label htmlFor="testi-comment" className="text-sm font-medium text-stone-300">Komentar</label>
                <textarea 
                  id="testi-comment" 
                  required
                  rows={4}
                  value={formData.comment}
                  onChange={(e) => setFormData({...formData, comment: e.target.value})}
                  className="w-full bg-stone-900 border border-stone-700 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-white focus:ring-1 focus:ring-white transition-all resize-none"
                  placeholder="Ceritakan pengalaman Anda..."
                ></textarea>
              </div>

              <button 
                type="submit"
                className="w-full bg-white text-stone-900 font-bold py-4 rounded-xl hover:bg-stone-200 transition-colors"
              >
                Kirim Testimoni
              </button>
            </form>
          </div>
        )}
      </div>

      {/* Popup Terima Kasih */}
      {showPopup && (
        <div className="fixed inset-0 z-50 flex items-end md:items-center justify-center bg-black/60 backdrop-blur-sm p-0 md:p-4">
          <div className="bg-white text-stone-900 rounded-t-3xl md:rounded-3xl p-8 max-w-md w-full relative text-center shadow-2xl animate-in slide-in-from-bottom-full md:slide-in-from-bottom-0 md:zoom-in duration-300 mt-auto md:mt-0">
            <button 
              onClick={() => setShowPopup(false)}
              className="absolute top-4 right-4 p-2 text-stone-400 hover:text-stone-900 transition-colors"
            >
              <X className="w-6 h-6" />
            </button>
            <div className="w-16 h-16 bg-green-100 text-green-600 rounded-full flex items-center justify-center mx-auto mb-6">
              <Star className="w-8 h-8 fill-green-600" />
            </div>
            <h3 className="text-2xl font-bold mb-2">Terima Kasih!</h3>
            <p className="text-stone-600 mb-6">Testimoni Anda telah berhasil dikirim dan akan segera ditinjau oleh tim kami.</p>
            <button 
              onClick={() => setShowPopup(false)}
              className="w-full bg-stone-900 text-white font-bold py-3 rounded-xl hover:bg-stone-800 transition-colors"
            >
              Tutup
            </button>
          </div>
        </div>
      )}
    </section>
  );
}
