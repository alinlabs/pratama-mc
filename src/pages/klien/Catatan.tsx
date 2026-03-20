import React from 'react';

export default function Catatan({ notes }: { notes: string }) {
  return (
    <div className="py-4">
      <h2 className="text-2xl font-bold mb-6">Catatan Penting</h2>
      <div className="text-lg leading-relaxed whitespace-pre-wrap text-stone-800">
        {notes || 'Tidak ada catatan khusus yang disediakan.'}
      </div>
    </div>
  );
}
