import React, { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import Hero from './Hero';
import Tabs from './Tabs';
import SusunanAcara from './SusunanAcara';
import Ringkasan from './Ringkasan';
import KeluargaInti from './KeluargaInti';
import PengisiAcara from './PengisiAcara';
import PanitiaKeluarga from './PanitiaKeluarga';
import Tamu from './Tamu';
import DaftarVendor from './DaftarVendor';
import Catatan from './Catatan';
import ScrollReveal from '../../components/ScrollReveal';
import FormContainer from './form/Container';
import NotFound from '../NotFound';
import DataError from '../DataError';

export default function Container({ isFormRoute = false }: { isFormRoute?: boolean }) {
  const { slug } = useParams<{ slug: string }>();
  const [event, setEvent] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [activeTab, setActiveTab] = useState<'ringkasan' | 'susunan-acara' | 'keluarga-inti' | 'pengisi-acara' | 'panitia-keluarga' | 'tamu' | 'daftar-vendor' | 'catatan'>('ringkasan');

  const fetchEvent = async () => {
    setLoading(true);
    setError(null);
    try {
      const [klienRes, rundownRes] = await Promise.all([
        fetch('/data/klien.json'),
        fetch('/data/susunan_acara.json')
      ]);

      if (!klienRes.ok || !rundownRes.ok) {
        throw new Error('Gagal memuat data');
      }

      const data = await klienRes.json();
      const rundownData = await rundownRes.json();
      
      const foundEvent = slug ? data.find((e: any) => e.slug === slug) : data[0];
      
      if (!foundEvent) {
        setError('not_found');
      } else {
        const eventRundown = rundownData.find((r: any) => r.slug === foundEvent.slug)?.rundown || [];
        setEvent({ ...foundEvent, rundown: eventRundown });
      }
    } catch (err) {
      console.error("Error fetching event:", err);
      setError('Gagal memuat detail acara. Periksa koneksi internet Anda.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchEvent();
  }, [slug]);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-stone-50 pt-20">
        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-stone-900"></div>
      </div>
    );
  }

  if (error === 'not_found' || (!event && !error)) {
    return <NotFound />;
  }

  if (error) {
    return <DataError message={error} onRetry={fetchEvent} />;
  }

  return (
    <div className="min-h-screen bg-stone-50 text-stone-900 font-sans pb-24">
      <Hero event={event} />
      <Tabs activeTab={activeTab} setActiveTab={setActiveTab} />

      {/* Content Area */}
      <div className="max-w-5xl mx-auto px-6 py-8">
        <ScrollReveal>
          {activeTab === 'ringkasan' && <Ringkasan event={event} />}
          {activeTab === 'susunan-acara' && <SusunanAcara rundown={event.rundown} />}
          {activeTab === 'keluarga-inti' && <KeluargaInti keluarga={event.keluargaInti} groomsmenBridesmaids={event.groomsmenBridesmaids} />}
          {activeTab === 'pengisi-acara' && <PengisiAcara pengisiAcara={event.pengisiAcara} />}
          {activeTab === 'panitia-keluarga' && <PanitiaKeluarga panitia={event.panitiaKeluarga} />}
          {activeTab === 'tamu' && <Tamu vip={event.tamuVIP} vvip={event.tamuVVIP} />}
          {activeTab === 'daftar-vendor' && <DaftarVendor vendor={event.daftarVendor} />}
          {activeTab === 'catatan' && <Catatan notes={event.notes} />}
        </ScrollReveal>
      </div>

      {/* Floating Edit Button */}
      <FormContainer eventData={event} isFormRoute={isFormRoute} />
    </div>
  );
}
