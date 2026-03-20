import React from 'react';

interface TabsProps {
  activeTab: string;
  setActiveTab: (tab: 'ringkasan' | 'susunan-acara' | 'keluarga-inti' | 'pengisi-acara' | 'panitia-keluarga' | 'tamu' | 'daftar-vendor' | 'catatan') => void;
}

export default function Tabs({ activeTab, setActiveTab }: TabsProps) {
  return (
    <div className="sticky top-20 z-40 bg-white/80 backdrop-blur-md border-b border-stone-200 px-6 overflow-x-auto scrollbar-hide">
      <div className="max-w-5xl mx-auto flex justify-between gap-6 min-w-max">
        {[
          { id: 'ringkasan', label: 'Ringkasan' },
          { id: 'susunan-acara', label: 'Susunan Acara' },
          { id: 'keluarga-inti', label: 'Keluarga Inti' },
          { id: 'pengisi-acara', label: 'Pengisi Acara' },
          { id: 'panitia-keluarga', label: 'Daftar Panitia Keluarga' },
          { id: 'tamu', label: 'Tamu VIP & VVIP' },
          { id: 'daftar-vendor', label: 'Daftar Vendor' },
          { id: 'catatan', label: 'Catatan' }
        ].map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id as any)}
            className={`py-4 font-medium text-sm transition-colors border-b-2 whitespace-nowrap ${
              activeTab === tab.id 
                ? 'border-stone-900 text-stone-900' 
                : 'border-transparent text-stone-500 hover:text-stone-900'
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>
    </div>
  );
}
