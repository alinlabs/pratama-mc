import React from 'react';
import Hero from './Hero';
import Mitra from './Mitra';
import Tentang from './Tentang';
import Layanan from './Layanan';
import Portofolio from './Portofolio';
import AlurKerja from './AlurKerja';
import Testimoni from './Testimoni';
import Kontak from './Kontak';
import { MessageCircle } from 'lucide-react';
import ScrollReveal from '../../components/ScrollReveal';

export default function Container() {
  return (
    <div className="bg-stone-50 text-stone-900 font-sans selection:bg-stone-900 selection:text-white">
      <ScrollReveal><Hero /></ScrollReveal>
      <ScrollReveal><Mitra /></ScrollReveal>
      <ScrollReveal><Tentang /></ScrollReveal>
      <ScrollReveal><Layanan /></ScrollReveal>
      <ScrollReveal><Portofolio /></ScrollReveal>
      <ScrollReveal><AlurKerja /></ScrollReveal>
      <ScrollReveal><Testimoni /></ScrollReveal>
      <ScrollReveal><Kontak /></ScrollReveal>

      {/* Floating WhatsApp */}
      <a 
        href="https://wa.me/6285797184059" 
        target="_blank" 
        rel="noopener noreferrer"
        className="floating-action-btn fixed bottom-6 right-6 p-4 bg-stone-900 text-white rounded-full shadow-lg hover:bg-black transition-colors z-50 flex items-center justify-center"
      >
        <MessageCircle className="w-6 h-6" />
      </a>
    </div>
  );
}
