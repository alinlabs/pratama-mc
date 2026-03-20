import React from 'react';
import { motion } from 'motion/react';
import { Users, Clock, Briefcase, Star, UsersRound, Palette, Languages, MessageCircle } from 'lucide-react';

interface RingkasanProps {
  event: any;
}

export default function Ringkasan({ event }: RingkasanProps) {
  const getParents = () => {
    const parents = event.keluargaInti?.filter((k: any) => 
      k.role.toLowerCase().includes('ibu') || k.role.toLowerCase().includes('ayah')
    ) || [];
    const names = parents.map((p: any) => p.name).filter(Boolean).join(', ');
    return names || null;
  };

  const getPengisiAcara = () => {
    const pengisi = event.pengisiAcara?.slice(0, 3) || [];
    const names = pengisi.map((p: any) => p.name).filter(Boolean).join(', ');
    const more = event.pengisiAcara?.length > 3 ? ` dan ${event.pengisiAcara.length - 3} lainnya` : '';
    return names ? names + more : null;
  };

  const getVendors = () => {
    const vendors = event.daftarVendor?.slice(0, 3) || [];
    const names = vendors.map((v: any) => v.name).filter(Boolean).join(', ');
    const more = event.daftarVendor?.length > 3 ? ` dan ${event.daftarVendor.length - 3} lainnya` : '';
    return names ? names + more : null;
  };

  const totalTamuVIP = (event.tamuVIP?.length || 0) + (event.tamuVVIP?.length || 0);

  const picCPP = event.panitiaKeluarga?.find((p: any) => p.role.toLowerCase().includes('pic kel. cpp') || p.role.toLowerCase().includes('pic pengantin pria'));
  const picCPW = event.panitiaKeluarga?.find((p: any) => p.role.toLowerCase().includes('pic kel. cpw') || p.role.toLowerCase().includes('pic pengantin wanita'));

  const formatWhatsApp = (number: string) => {
    if (!number) return '';
    let formatted = number.replace(/\D/g, '');
    if (formatted.startsWith('0')) {
      formatted = '62' + formatted.substring(1);
    }
    return `https://wa.me/${formatted}`;
  };

  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="py-4 space-y-6"
    >
      <div>
        <h2 className="text-2xl font-semibold mb-4">Ringkasan Acara</h2>
        <p className="text-stone-600 leading-relaxed bg-white p-4 rounded-xl border border-stone-100 shadow-sm">
          {event.ringkasan || "Belum ada ringkasan acara."}
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="bg-white p-5 rounded-xl border border-stone-100 shadow-sm flex items-start gap-4">
          <div className="w-10 h-10 rounded-full bg-stone-100 text-black flex items-center justify-center shrink-0">
            <Palette className="w-5 h-5" />
          </div>
          <div>
            <h3 className="font-semibold text-stone-900 mb-1">Tema Acara</h3>
            <p className="text-sm text-stone-600">
              {event.theme || "Belum ada tema."}
            </p>
          </div>
        </div>

        <div className="bg-white p-5 rounded-xl border border-stone-100 shadow-sm flex items-start gap-4">
          <div className="w-10 h-10 rounded-full bg-stone-100 text-black flex items-center justify-center shrink-0">
            <Languages className="w-5 h-5" />
          </div>
          <div>
            <h3 className="font-semibold text-stone-900 mb-1">Bahasa (Pembawaan MC)</h3>
            <p className="text-sm text-stone-600">
              {event.bahasa || "Belum ada bahasa."}
            </p>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {picCPP && (
          <div className="bg-white p-5 rounded-xl border border-stone-100 shadow-sm flex items-center justify-between gap-4">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-full bg-stone-50 border border-stone-200 shrink-0 flex items-center justify-center overflow-hidden">
                <img 
                  src="https://i.imgur.com/Wqnjnep.png" 
                  alt={picCPP.name} 
                  loading="lazy"
                  className="w-8 h-8 object-contain opacity-[0.35]" 
                  referrerPolicy="no-referrer"
                />
              </div>
              <div>
                <h3 className="font-semibold text-stone-900">{picCPP.name || <span className="text-stone-400 italic text-sm">Belum ditentukan</span>}</h3>
                <p className="text-xs text-stone-500">{picCPP.role}</p>
              </div>
            </div>
            {picCPP.contact && (
              <a 
                href={formatWhatsApp(picCPP.contact)} 
                target="_blank" 
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-full bg-stone-100 text-stone-900 hover:bg-stone-200 hover:text-black flex items-center justify-center shrink-0 transition-colors"
                title="Hubungi"
              >
                <MessageCircle className="w-5 h-5" />
              </a>
            )}
          </div>
        )}

        {picCPW && (
          <div className="bg-white p-5 rounded-xl border border-stone-100 shadow-sm flex items-center justify-between gap-4">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-full bg-stone-50 border border-stone-200 shrink-0 flex items-center justify-center overflow-hidden">
                <img 
                  src="https://i.imgur.com/Wqnjnep.png" 
                  alt={picCPW.name} 
                  loading="lazy"
                  className="w-8 h-8 object-contain opacity-[0.35]" 
                  referrerPolicy="no-referrer"
                />
              </div>
              <div>
                <h3 className="font-semibold text-stone-900">{picCPW.name || <span className="text-stone-400 italic text-sm">Belum ditentukan</span>}</h3>
                <p className="text-xs text-stone-500">{picCPW.role}</p>
              </div>
            </div>
            {picCPW.contact && (
              <a 
                href={formatWhatsApp(picCPW.contact)} 
                target="_blank" 
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-full bg-stone-100 text-stone-900 hover:bg-stone-200 hover:text-black flex items-center justify-center shrink-0 transition-colors"
                title="Hubungi"
              >
                <MessageCircle className="w-5 h-5" />
              </a>
            )}
          </div>
        )}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="bg-white p-5 rounded-xl border border-stone-100 shadow-sm flex items-start gap-4">
          <div className="w-10 h-10 rounded-full bg-stone-100 text-black flex items-center justify-center shrink-0">
            <Clock className="w-5 h-5" />
          </div>
          <div>
            <h3 className="font-semibold text-stone-900 mb-1">Susunan Acara</h3>
            <p className="text-sm text-stone-600">
              Total {event.rundown?.length || 0} sesi acara telah dijadwalkan.
            </p>
          </div>
        </div>

        <div className="bg-white p-5 rounded-xl border border-stone-100 shadow-sm flex items-start gap-4">
          <div className="w-10 h-10 rounded-full bg-stone-100 text-black flex items-center justify-center shrink-0">
            <Users className="w-5 h-5" />
          </div>
          <div>
            <h3 className="font-semibold text-stone-900 mb-1">Orang Tua Mempelai</h3>
            <p className="text-sm text-stone-600">
              {getParents() || "Belum ada data orang tua."}
            </p>
          </div>
        </div>

        <div className="bg-white p-5 rounded-xl border border-stone-100 shadow-sm flex items-start gap-4">
          <div className="w-10 h-10 rounded-full bg-stone-100 text-black flex items-center justify-center shrink-0">
            <Star className="w-5 h-5" />
          </div>
          <div>
            <h3 className="font-semibold text-stone-900 mb-1">Pengisi Acara & VIP</h3>
            <p className="text-sm text-stone-600">
              {getPengisiAcara() || "Belum ada pengisi acara."}
              <br />
              <span className="font-medium mt-1 block text-stone-900">Total {totalTamuVIP} Tamu VIP/VVIP</span>
            </p>
          </div>
        </div>

        <div className="bg-white p-5 rounded-xl border border-stone-100 shadow-sm flex items-start gap-4">
          <div className="w-10 h-10 rounded-full bg-stone-100 text-black flex items-center justify-center shrink-0">
            <UsersRound className="w-5 h-5" />
          </div>
          <div>
            <h3 className="font-semibold text-stone-900 mb-1">Panitia & Vendor</h3>
            <p className="text-sm text-stone-600">
              {event.panitiaKeluarga?.length || 0} Panitia Keluarga
              <br />
              {getVendors() || "Belum ada vendor."}
            </p>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
