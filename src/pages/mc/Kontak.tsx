import React, { useState, useEffect } from 'react';
import { MessageCircle, ChevronDown, ChevronUp } from 'lucide-react';

export default function Kontak() {
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const [isMobile, setIsMobile] = useState(false);
  const [activeTab, setActiveTab] = useState<'form' | 'faq'>('form');
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    event: '',
    date: '',
    message: ''
  });

  useEffect(() => {
    const checkMobile = () => setIsMobile(window.innerWidth < 1024); // lg breakpoint is 1024px
    checkMobile();
    window.addEventListener('resize', checkMobile);
    return () => window.removeEventListener('resize', checkMobile);
  }, []);

  const handleWhatsAppSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    const { name, phone, event, date, message } = formData;
    
    const text = `Halo, saya ingin berdiskusi tentang acara saya.%0A%0A*Detail Acara:*%0ANama: ${name}%0ANo. WhatsApp: ${phone}%0AJenis Acara: ${event}%0ATanggal: ${date}%0A%0A*Pesan:*%0A${message}`;
    
    const whatsappUrl = `https://wa.me/6285797184059?text=${text}`;
    window.open(whatsappUrl, '_blank');
  };

  const faqs = [
    {
      q: "Berapa lama durasi maksimal untuk satu acara?",
      a: "Durasi standar adalah 4-6 jam. Namun, saya sangat fleksibel dan dapat menyesuaikan dengan kebutuhan spesifik acara Anda."
    },
    {
      q: "Apakah bisa memandu acara di luar kota?",
      a: "Tentu saja! Saya bersedia untuk memandu acara di luar kota maupun luar negeri dengan penyesuaian biaya akomodasi dan transportasi."
    },
    {
      q: "Apakah menyediakan layanan pembuatan rundown?",
      a: "Ya, saya dapat membantu menyusun rundown acara agar alur kegiatan berjalan lancar dan sesuai dengan durasi yang diinginkan."
    },
    {
      q: "Bagaimana sistem pembayarannya?",
      a: "Pembayaran dilakukan dalam 2 tahap: DP 50% untuk mengunci tanggal, dan pelunasan 50% maksimal H-1 sebelum acara berlangsung."
    }
  ];

  return (
    <section id="contact" className="py-8 md:py-10 px-6 bg-white">
      <div className="max-w-5xl mx-auto">
        <div className="text-center mb-8">
          <h2 className="text-3xl md:text-4xl font-bold tracking-tight mb-4">Hubungi Kami</h2>
          <p className="text-stone-500 max-w-2xl mx-auto">Punya pertanyaan atau ingin berdiskusi tentang acara Anda? Silakan hubungi kami.</p>
        </div>

        {isMobile && (
          <div className="flex bg-stone-100 p-1 rounded-xl mb-6 max-w-md mx-auto">
            <button
              onClick={() => setActiveTab('form')}
              className={`flex-1 py-3 text-sm font-bold rounded-lg transition-all ${activeTab === 'form' ? 'bg-white text-stone-900 shadow-sm' : 'text-stone-500 hover:text-stone-700'}`}
            >
              Kirim Pesan
            </button>
            <button
              onClick={() => setActiveTab('faq')}
              className={`flex-1 py-3 text-sm font-bold rounded-lg transition-all ${activeTab === 'faq' ? 'bg-white text-stone-900 shadow-sm' : 'text-stone-500 hover:text-stone-700'}`}
            >
              Pertanyaan
            </button>
          </div>
        )}

        <div className="grid lg:grid-cols-2 gap-8 items-start">
          {/* Left Column: FAQ */}
          {(!isMobile || activeTab === 'faq') && (
            <div className={isMobile ? "animate-in fade-in slide-in-from-bottom-4 duration-500" : ""}>
              <h3 className="text-2xl font-bold mb-6">Pertanyaan Umum (FAQ)</h3>
              <div className="space-y-4">
                {faqs.map((faq, index) => (
                  <div 
                    key={index} 
                    className="border border-stone-200 rounded-2xl overflow-hidden transition-all duration-300"
                  >
                    <button
                      className="w-full px-6 py-4 text-left flex justify-between items-center bg-stone-50 hover:bg-stone-100 transition-colors"
                      onClick={() => setOpenFaq(openFaq === index ? null : index)}
                    >
                      <span className="font-semibold text-stone-900 pr-4">{faq.q}</span>
                      {openFaq === index ? (
                        <ChevronUp className="w-5 h-5 text-stone-500 flex-shrink-0" />
                      ) : (
                        <ChevronDown className="w-5 h-5 text-stone-500 flex-shrink-0" />
                      )}
                    </button>
                    {openFaq === index && (
                      <div className="px-6 py-4 bg-white text-stone-600 border-t border-stone-200">
                        {faq.a}
                      </div>
                    )}
                  </div>
                ))}
              </div>
              
              <div className="mt-8 p-6 bg-stone-50 rounded-3xl border border-stone-100">
                <h4 className="font-bold mb-2">Butuh respon cepat?</h4>
                <p className="text-stone-600 mb-6 text-sm">Tim kami siap membalas pesan WhatsApp Anda dalam waktu kurang dari 1 jam.</p>
                <a 
                  href="https://wa.me/6285797184059" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-6 py-3 bg-stone-900 text-white rounded-full font-medium hover:bg-black transition-colors w-full justify-center"
                >
                  <MessageCircle className="w-5 h-5" />
                  Chat di WhatsApp
                </a>
              </div>
            </div>
          )}

          {/* Right Column: Form */}
          {(!isMobile || activeTab === 'form') && (
            <div className={`bg-stone-100 p-6 md:p-8 rounded-3xl text-stone-900 shadow-xl border border-stone-200 ${isMobile ? "animate-in fade-in slide-in-from-bottom-4 duration-500" : ""}`}>
              <h3 className="text-2xl font-bold mb-2">Kirim Pesan</h3>
              <p className="text-stone-500 mb-6 text-sm">Isi formulir di bawah ini dan kami akan segera menghubungi Anda kembali.</p>
              
              <form className="space-y-4" onSubmit={handleWhatsAppSubmit}>
                <div className="grid md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <label htmlFor="name" className="text-sm font-medium text-stone-700">Nama Lengkap</label>
                    <input 
                      type="text" 
                      id="name" 
                      required
                      value={formData.name}
                      onChange={(e) => setFormData({...formData, name: e.target.value})}
                      className="w-full bg-white border border-stone-200 rounded-xl px-4 py-3 text-stone-900 focus:outline-none focus:border-stone-900 focus:ring-1 focus:ring-stone-900 transition-all"
                      placeholder="John Doe"
                    />
                  </div>
                  <div className="space-y-2">
                    <label htmlFor="phone" className="text-sm font-medium text-stone-700">Nomor WhatsApp</label>
                    <input 
                      type="tel" 
                      id="phone" 
                      required
                      value={formData.phone}
                      onChange={(e) => setFormData({...formData, phone: e.target.value})}
                      className="w-full bg-white border border-stone-200 rounded-xl px-4 py-3 text-stone-900 focus:outline-none focus:border-stone-900 focus:ring-1 focus:ring-stone-900 transition-all"
                      placeholder="0812..."
                    />
                  </div>
                </div>
                
                <div className="space-y-2">
                  <label htmlFor="event" className="text-sm font-medium text-stone-700">Jenis Acara</label>
                  <select 
                    id="event" 
                    required
                    value={formData.event}
                    onChange={(e) => setFormData({...formData, event: e.target.value})}
                    className="w-full bg-white border border-stone-200 rounded-xl px-4 py-3 text-stone-900 focus:outline-none focus:border-stone-900 focus:ring-1 focus:ring-stone-900 transition-all appearance-none"
                  >
                    <option value="">Pilih Jenis Acara</option>
                    <option value="Pernikahan">Pernikahan</option>
                    <option value="Acara Perusahaan">Acara Perusahaan</option>
                    <option value="Acara Sosial / Festival">Acara Sosial / Festival</option>
                    <option value="Lainnya">Lainnya</option>
                  </select>
                </div>

                <div className="space-y-2">
                  <label htmlFor="date" className="text-sm font-medium text-stone-700">Tanggal Acara</label>
                  <input 
                    type="date" 
                    id="date" 
                    required
                    value={formData.date}
                    onChange={(e) => setFormData({...formData, date: e.target.value})}
                    className="w-full bg-white border border-stone-200 rounded-xl px-4 py-3 text-stone-900 focus:outline-none focus:border-stone-900 focus:ring-1 focus:ring-stone-900 transition-all"
                  />
                </div>

                <div className="space-y-2">
                  <label htmlFor="message" className="text-sm font-medium text-stone-700">Pesan / Detail Tambahan</label>
                  <textarea 
                    id="message" 
                    rows={4}
                    required
                    value={formData.message}
                    onChange={(e) => setFormData({...formData, message: e.target.value})}
                    className="w-full bg-white border border-stone-200 rounded-xl px-4 py-3 text-stone-900 focus:outline-none focus:border-stone-900 focus:ring-1 focus:ring-stone-900 transition-all resize-none"
                    placeholder="Ceritakan sedikit tentang acara Anda..."
                  ></textarea>
                </div>

                <button 
                  type="submit"
                  className="w-full bg-stone-900 text-white font-bold py-4 rounded-xl hover:bg-stone-800 transition-colors mt-4"
                >
                  Kirim Pesan
                </button>
              </form>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
