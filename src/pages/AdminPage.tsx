import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Plus, Trash2, ExternalLink, AlertTriangle } from 'lucide-react';
import ScrollReveal from '../components/ScrollReveal';
import DataError from './DataError';

export default function AdminPage() {
  const [events, setEvents] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    fetchEvents();
  }, []);

  const fetchEvents = async () => {
    setLoading(true);
    setError(null);
    try {
      const response = await fetch('/data/klien.json');
      if (!response.ok) {
        throw new Error('Gagal memuat data');
      }
      const data = await response.json();
      setEvents(data);
    } catch (error) {
      console.error("Error fetching events:", error);
      setError('Gagal memuat data acara. Periksa koneksi internet Anda.');
    } finally {
      setLoading(false);
    }
  };

  const handleCreateEvent = () => {
    const slug = `acara-${Math.random().toString(36).substring(2, 9)}`;
    const newEvent = {
      id: Math.random().toString(36).substring(2, 9),
      slug,
      eventName: "Acara Baru",
      date: new Date().toISOString(),
      clientName: "Nama Klien",
      rundown: [],
      script: {},
      checklist: [],
      notes: "",
      files: []
    };

    // Simulasi penambahan data secara lokal (hanya di memori browser)
    setEvents([newEvent, ...events]);
    alert("Acara ditambahkan secara lokal. Perubahan akan hilang saat halaman dimuat ulang.");
  };

  const handleDeleteEvent = (id: string) => {
    if (!window.confirm("Apakah Anda yakin ingin menghapus acara ini?")) return;
    
    // Simulasi penghapusan data secara lokal
    setEvents(events.filter(e => e.id !== id));
    alert("Acara dihapus secara lokal. Perubahan akan hilang saat halaman dimuat ulang.");
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-stone-50">
        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-stone-900"></div>
      </div>
    );
  }

  if (error) {
    return <DataError message={error} onRetry={fetchEvents} />;
  }

  return (
    <div className="min-h-screen bg-stone-50 text-stone-900 font-sans p-6">
      <ScrollReveal className="max-w-5xl mx-auto">
        <div className="mb-8 p-4 bg-yellow-50 border border-yellow-200 rounded-xl flex gap-3 items-start text-yellow-800">
          <AlertTriangle className="w-5 h-5 shrink-0 mt-0.5" />
          <div>
            <h3 className="font-bold mb-1">Mode Lokal Aktif</h3>
            <p className="text-sm">
              Sistem saat ini menggunakan data lokal dari <code>public/data/klien.json</code>. 
              Fitur tambah dan hapus acara di bawah ini hanya bersifat simulasi (sementara di memori browser). 
              Untuk menyimpan perubahan secara permanen di Vercel, Anda harus mengedit file JSON tersebut secara manual dan melakukan <i>commit</i> ke GitHub.
            </p>
          </div>
        </div>

        <div className="flex justify-between items-center mb-10">
          <h1 className="text-3xl font-bold">Dasbor Admin</h1>
        </div>

        <div className="bg-white rounded-2xl shadow-sm border border-stone-200 overflow-hidden">
          <div className="p-6 border-b border-stone-200 flex justify-between items-center bg-stone-50/50">
            <h2 className="text-xl font-bold">Daftar Acara</h2>
            <button 
              onClick={handleCreateEvent}
              className="flex items-center gap-2 px-4 py-2 bg-stone-900 text-white rounded-lg font-medium hover:bg-stone-800 transition-colors text-sm"
            >
              <Plus className="w-4 h-4" /> Buat Acara (Simulasi)
            </button>
          </div>
          
          <div className="divide-y divide-stone-100">
            {events.length === 0 ? (
              <div className="p-8 text-center text-stone-500">Tidak ada acara ditemukan.</div>
            ) : (
              events.map(event => (
                <div key={event.id} className="p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4 hover:bg-stone-50 transition-colors">
                  <div>
                    <h3 className="font-bold text-lg mb-1">{event.eventName}</h3>
                    <div className="text-sm text-stone-500 flex flex-wrap gap-x-4 gap-y-1">
                      <span>Klien: {event.clientName}</span>
                      <span>Tanggal: {new Date(event.date).toLocaleDateString('id-ID')}</span>
                    </div>
                  </div>
                  <div className="flex flex-wrap items-center gap-3">
                    <Link 
                      to={`/form/${event.slug}`} 
                      target="_blank"
                      className="flex items-center gap-1.5 px-3 py-1.5 bg-stone-100 text-stone-700 rounded-md text-sm font-medium hover:bg-stone-200 transition-colors"
                    >
                      <ExternalLink className="w-4 h-4" /> Form Klien
                    </Link>
                    <Link 
                      to={`/${event.slug}`} 
                      target="_blank"
                      className="flex items-center gap-1.5 px-3 py-1.5 bg-stone-900 text-white rounded-md text-sm font-medium hover:bg-stone-800 transition-colors"
                    >
                      <ExternalLink className="w-4 h-4" /> Halaman Klien
                    </Link>
                    <button 
                      onClick={() => handleDeleteEvent(event.id)}
                      className="p-2 text-red-500 hover:bg-red-50 rounded-md transition-colors"
                      title="Hapus Acara"
                    >
                      <Trash2 className="w-5 h-5" />
                    </button>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>
      </ScrollReveal>
    </div>
  );
}
