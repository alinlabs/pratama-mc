import React, { useState } from 'react';
import { Save, Plus, Trash2, FileText, Users, Briefcase, Star, Heart, X, Loader2, CheckCircle2 } from 'lucide-react';
import emailjs from '@emailjs/browser';

export default function Form({ eventData, onClose }: { eventData: any, onClose: () => void }) {
  const [formData, setFormData] = useState(eventData);
  const [activeTab, setActiveTab] = useState('umum');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [showSuccessPopup, setShowSuccessPopup] = useState(false);

  const tabs = [
    { id: 'umum', label: 'Informasi Umum', icon: FileText },
    { id: 'keluarga', label: 'Keluarga', icon: Heart },
    { id: 'tamu', label: 'Tamu', icon: Star },
    { id: 'vendor', label: 'Vendor', icon: Briefcase },
    { id: 'lainnya', label: 'Lainnya', icon: Users },
  ];

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    setIsSubmitting(true);
    try {
      const generatedSlug = formData.clientName 
        ? formData.clientName.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)+/g, '')
        : `klien-${Date.now()}`;

      const dataToSend = {
        ...formData,
        slug: generatedSlug
      };

      const jsonString = JSON.stringify([dataToSend], null, 2);
      
      const templateParams = {
        client_name: formData.clientName || 'Klien',
        klien_json: jsonString,
        to_email: 'halo.alvareza@gmail.com'
      };

      await emailjs.send(
        'mc', 
        'data-pengantin', 
        templateParams, 
        'D9dwnVNcdbBvADJjO'
      );
      
      setShowSuccessPopup(true);
    } catch (error) {
      console.error('Failed to send email:', error);
      alert('Gagal mengirim data. Silakan coba lagi.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData((prev: any) => ({
      ...prev,
      [name]: value
    }));
  };

  const handleArrayChange = (arrayName: string, index: number, field: string, value: string) => {
    setFormData((prev: any) => {
      const newArray = [...(prev[arrayName] || [])];
      newArray[index] = { ...newArray[index], [field]: value };
      return { ...prev, [arrayName]: newArray };
    });
  };

  const handleAddArrayItem = (arrayName: string, newItem: any) => {
    setFormData((prev: any) => ({
      ...prev,
      [arrayName]: [...(prev[arrayName] || []), newItem]
    }));
  };

  const handleRemoveArrayItem = (arrayName: string, index: number) => {
    setFormData((prev: any) => ({
      ...prev,
      [arrayName]: (prev[arrayName] || []).filter((_: any, i: number) => i !== index)
    }));
  };

  const renderGeneralInfo = () => (
    <div className="space-y-4 sm:space-y-6">
      <div className="bg-white/10 backdrop-blur-md p-4 sm:p-6 rounded-xl sm:rounded-2xl shadow-xl border border-white/20 space-y-4 sm:space-y-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6">
          <div>
            <label className="block text-xs sm:text-sm font-medium text-stone-200 mb-1.5 sm:mb-2">Nama Acara</label>
            <input type="text" name="eventName" value={formData.eventName || ''} onChange={handleChange} className="w-full px-3 py-2 sm:px-4 sm:py-2.5 text-sm sm:text-base bg-white/5 border border-white/10 rounded-lg sm:rounded-xl focus:ring-2 focus:ring-white/50 focus:border-white/50 outline-none text-white placeholder-stone-400 transition-all" />
          </div>
          <div>
            <label className="block text-xs sm:text-sm font-medium text-stone-200 mb-1.5 sm:mb-2">Nama Klien</label>
            <input type="text" name="clientName" value={formData.clientName || ''} onChange={handleChange} className="w-full px-3 py-2 sm:px-4 sm:py-2.5 text-sm sm:text-base bg-white/5 border border-white/10 rounded-lg sm:rounded-xl focus:ring-2 focus:ring-white/50 focus:border-white/50 outline-none text-white placeholder-stone-400 transition-all" />
          </div>
          <div>
            <label className="block text-xs sm:text-sm font-medium text-stone-200 mb-1.5 sm:mb-2">Lokasi</label>
            <input type="text" name="location" value={formData.location || ''} onChange={handleChange} className="w-full px-3 py-2 sm:px-4 sm:py-2.5 text-sm sm:text-base bg-white/5 border border-white/10 rounded-lg sm:rounded-xl focus:ring-2 focus:ring-white/50 focus:border-white/50 outline-none text-white placeholder-stone-400 transition-all" />
          </div>
          <div>
            <label className="block text-xs sm:text-sm font-medium text-stone-200 mb-1.5 sm:mb-2">URL Google Maps</label>
            <input type="text" name="locationUrl" value={formData.locationUrl || ''} onChange={handleChange} className="w-full px-3 py-2 sm:px-4 sm:py-2.5 text-sm sm:text-base bg-white/5 border border-white/10 rounded-lg sm:rounded-xl focus:ring-2 focus:ring-white/50 focus:border-white/50 outline-none text-white placeholder-stone-400 transition-all" />
          </div>
          <div>
            <label className="block text-xs sm:text-sm font-medium text-stone-200 mb-1.5 sm:mb-2">Tema</label>
            <input type="text" name="theme" value={formData.theme || ''} onChange={handleChange} className="w-full px-3 py-2 sm:px-4 sm:py-2.5 text-sm sm:text-base bg-white/5 border border-white/10 rounded-lg sm:rounded-xl focus:ring-2 focus:ring-white/50 focus:border-white/50 outline-none text-white placeholder-stone-400 transition-all" />
          </div>
          <div>
            <label className="block text-xs sm:text-sm font-medium text-stone-200 mb-1.5 sm:mb-2">Bahasa</label>
            <input type="text" name="bahasa" value={formData.bahasa || ''} onChange={handleChange} className="w-full px-3 py-2 sm:px-4 sm:py-2.5 text-sm sm:text-base bg-white/5 border border-white/10 rounded-lg sm:rounded-xl focus:ring-2 focus:ring-white/50 focus:border-white/50 outline-none text-white placeholder-stone-400 transition-all" />
          </div>
        </div>
        <div>
          <label className="block text-xs sm:text-sm font-medium text-stone-200 mb-1.5 sm:mb-2">Ringkasan</label>
          <textarea name="ringkasan" value={formData.ringkasan || ''} onChange={handleChange} rows={3} className="w-full px-3 py-2 sm:px-4 sm:py-2.5 text-sm sm:text-base bg-white/5 border border-white/10 rounded-lg sm:rounded-xl focus:ring-2 focus:ring-white/50 focus:border-white/50 outline-none text-white placeholder-stone-400 transition-all resize-none" />
        </div>
        <div>
          <label className="block text-xs sm:text-sm font-medium text-stone-200 mb-1.5 sm:mb-2">Catatan Tambahan</label>
          <textarea name="notes" value={formData.notes || ''} onChange={handleChange} rows={3} className="w-full px-3 py-2 sm:px-4 sm:py-2.5 text-sm sm:text-base bg-white/5 border border-white/10 rounded-lg sm:rounded-xl focus:ring-2 focus:ring-white/50 focus:border-white/50 outline-none text-white placeholder-stone-400 transition-all resize-none" />
        </div>
      </div>
    </div>
  );

  const renderArraySection = (
    arrayName: string, 
    fields: {name: string, label: string, type?: string}[], 
    titleField?: string,
    addOptions?: {label: string, value: any}[]
  ) => (
    <div className="space-y-4 sm:space-y-6">
      <div className="space-y-3 sm:space-y-4">
        {(formData[arrayName] || []).map((item: any, index: number) => {
          return (
            <div key={index} className="bg-white/10 backdrop-blur-md p-4 sm:p-6 rounded-xl sm:rounded-2xl shadow-xl border border-white/20 relative group transition-colors">
              {addOptions && (
                <button
                  type="button"
                  onClick={() => handleRemoveArrayItem(arrayName, index)}
                  className="absolute top-3 right-3 sm:top-4 sm:right-4 text-white/40 hover:text-red-400 transition-colors opacity-100 sm:opacity-0 sm:group-hover:opacity-100 p-1"
                >
                  <Trash2 className="w-4 h-4 sm:w-5 sm:h-5" />
                </button>
              )}
              
              {titleField && !item.isCustom && item[titleField] && (
                <h3 className="text-base sm:text-lg font-bold text-white mb-3 sm:mb-4">{item[titleField]}</h3>
              )}

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-5">
                {fields.map(field => {
                  if (field.name === titleField && !item.isCustom && item[titleField]) {
                    return null;
                  }

                  const displayLabel = field.label;

                  return (
                    <div key={field.name} className={field.type === 'textarea' ? 'md:col-span-2' : ''}>
                      <label className="block text-xs sm:text-sm font-medium text-stone-300 mb-1.5 sm:mb-2">{displayLabel}</label>
                      {field.type === 'textarea' ? (
                        <textarea 
                          value={item[field.name] || ''} 
                          onChange={(e) => handleArrayChange(arrayName, index, field.name, e.target.value)}
                          className="w-full px-3 py-2 sm:px-4 sm:py-2.5 text-sm sm:text-base bg-white/5 border border-white/10 rounded-lg sm:rounded-xl focus:ring-2 focus:ring-white/50 focus:border-white/50 outline-none text-white placeholder-stone-400 transition-all resize-none"
                          rows={2}
                        />
                      ) : (
                        <input 
                          type="text" 
                          value={item[field.name] || ''} 
                          onChange={(e) => handleArrayChange(arrayName, index, field.name, e.target.value)}
                          className="w-full px-3 py-2 sm:px-4 sm:py-2.5 text-sm sm:text-base bg-white/5 border border-white/10 rounded-lg sm:rounded-xl focus:ring-2 focus:ring-white/50 focus:border-white/50 outline-none text-white placeholder-stone-400 transition-all"
                        />
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          );
        })}
        {addOptions && (
          <div className="flex flex-wrap gap-2 sm:gap-3 pt-1 sm:pt-2">
            {addOptions.map((opt, i) => (
              <button
                key={i}
                type="button"
                onClick={() => handleAddArrayItem(arrayName, opt.value)}
                className="flex items-center gap-1.5 sm:gap-2 px-3 py-1.5 sm:px-5 sm:py-2.5 text-xs sm:text-sm font-medium text-white bg-white/10 border border-white/20 rounded-lg sm:rounded-xl hover:bg-white/20 transition-all"
              >
                <Plus className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
                {opt.label}
              </button>
            ))}
          </div>
        )}
      </div>
    </div>
  );

  return (
    <form onSubmit={handleSubmit} className="flex flex-col h-full max-h-screen relative z-10">
      {/* Fixed Header with Tabs */}
      <div className="flex-none bg-black/60 backdrop-blur-xl border-b border-white/10 pt-safe z-50">
        <div className="flex items-center justify-between px-4 sm:px-6 py-4 max-w-5xl mx-auto w-full">
          <div className="flex items-center gap-3 sm:gap-4">
            <img src="https://i.imgur.com/Wqnjnep.png" alt="Logo" className="h-8 sm:h-10 w-auto object-contain brightness-0 invert" />
            <div className="flex flex-col">
              <h2 className="text-lg sm:text-xl font-bold text-white leading-tight">Data Klien</h2>
              <span className="text-xs sm:text-sm text-stone-300">Pratama Wedding MC</span>
            </div>
          </div>
          <div className="flex items-center gap-2 sm:gap-3">
            <button 
              type="submit"
              disabled={isSubmitting}
              className={`p-2.5 text-stone-900 bg-white rounded-full hover:bg-stone-200 transition-all shadow-lg ${isSubmitting ? 'opacity-70 cursor-not-allowed' : ''}`}
              title="Simpan"
            >
              {isSubmitting ? <Loader2 className="w-5 h-5 animate-spin" /> : <Save className="w-5 h-5" />}
            </button>
            <button 
              type="button" 
              onClick={onClose}
              className="p-2.5 text-white bg-white/10 rounded-full hover:bg-white/20 transition-all"
              title="Tutup"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>
        
        {/* Tabs Navigation */}
        <div className="flex overflow-x-auto scrollbar-hide gap-1.5 sm:gap-2 px-4 sm:px-6 pb-3 max-w-5xl mx-auto w-full">
          {tabs.map(tab => {
            const Icon = tab.icon;
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveTab(tab.id)}
                className={`flex items-center justify-center gap-1.5 sm:gap-2 px-3 py-1.5 sm:px-4 sm:py-2 rounded-lg sm:rounded-xl text-xs sm:text-sm font-medium whitespace-nowrap transition-all shrink-0 sm:flex-1 ${
                  isActive 
                    ? 'bg-white/20 text-white shadow-lg border border-white/20' 
                    : 'text-stone-400 hover:text-white hover:bg-white/10 border border-transparent'
                }`}
              >
                <Icon className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
                {tab.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* Scrollable Tab Content */}
      <div className="flex-1 overflow-y-auto custom-scrollbar p-4 sm:p-6">
        <div className="max-w-5xl mx-auto pb-8">
          {activeTab === 'umum' && renderGeneralInfo()}

          {activeTab === 'keluarga' && (
            <div className="space-y-6 animate-in fade-in duration-300">
              {renderArraySection('keluargaInti', [
                { name: 'role', label: 'Siapanya (Misal: Ayah Mempelai Pria)' },
                { name: 'name', label: 'Nama' },
                { name: 'contact', label: 'Kontak' }
              ], 'role', [
                { label: 'Tambah Keluarga', value: { role: '', name: '', contact: '', isCustom: true } }
              ])}
              {renderArraySection('panitiaKeluarga', [
                { name: 'role', label: 'Tugas / Peran' },
                { name: 'name', label: 'Nama' },
                { name: 'contact', label: 'Kontak' }
              ], 'role', [
                { label: 'Tambah Panitia', value: { role: '', name: '', contact: '', isCustom: true } }
              ])}
            </div>
          )}

          {activeTab === 'tamu' && (
            <div className="space-y-6 animate-in fade-in duration-300">
              {renderArraySection('tamuVIP', [
                { name: 'role', label: 'Siapanya (Misal: Teman Mempelai Pria)' },
                { name: 'name', label: 'Nama' },
                { name: 'title', label: 'Keterangan / Jabatan' }
              ], undefined, [
                { label: 'Tambah Tamu VIP', value: { role: '', name: '', title: '', isCustom: true } }
              ])}
              {renderArraySection('tamuVVIP', [
                { name: 'role', label: 'Siapanya (Misal: Atasan Mempelai Wanita)' },
                { name: 'name', label: 'Nama' },
                { name: 'title', label: 'Keterangan / Jabatan' }
              ], undefined, [
                { label: 'Tambah Tamu VVIP', value: { role: '', name: '', title: '', isCustom: true } }
              ])}
            </div>
          )}

          {activeTab === 'vendor' && (
            <div className="space-y-6 animate-in fade-in duration-300">
              {renderArraySection('daftarVendor', [
                { name: 'category', label: 'Kategori (Misal: Katering)' },
                { name: 'name', label: 'Nama Vendor' },
                { name: 'contact', label: 'Kontak' }
              ], 'category', [
                { label: 'Tambah Vendor', value: { category: '', name: '', contact: '', isCustom: true } }
              ])}
            </div>
          )}

          {activeTab === 'lainnya' && (
            <div className="space-y-6 animate-in fade-in duration-300">
              {renderArraySection('groomsmenBridesmaids', [
                { name: 'role', label: 'Peran (Bridesmaid / Groomsman)' },
                { name: 'name', label: 'Nama' },
                { name: 'contact', label: 'Kontak' }
              ], 'role', [
                { label: 'Tambah Bridesmaid', value: { role: 'Bridesmaid / Pagar Ayu', name: '', contact: '' } },
                { label: 'Tambah Groomsman', value: { role: 'Groomsman / Pagar Bagus', name: '', contact: '' } }
              ])}
              {renderArraySection('pengisiAcara', [
                { name: 'role', label: 'Peran (Misal: MC / Band)' },
                { name: 'name', label: 'Nama' },
                { name: 'contact', label: 'Kontak' }
              ], 'role', [
                { label: 'Tambah Pengisi Acara', value: { role: '', name: '', contact: '', isCustom: true } }
              ])}
            </div>
          )}
        </div>
      </div>

      {/* Success Popup */}
      {showSuccessPopup && (
        <div className="fixed inset-0 z-[200] flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm">
          <div className="bg-white rounded-3xl p-8 max-w-sm w-full text-center animate-in zoom-in duration-300 shadow-2xl">
            <div className="w-20 h-20 bg-green-100 text-green-600 rounded-full flex items-center justify-center mx-auto mb-6">
              <CheckCircle2 className="w-10 h-10" />
            </div>
            <h3 className="text-2xl font-bold text-stone-900 mb-3">Berhasil Disimpan!</h3>
            <p className="text-stone-600 mb-8 leading-relaxed">
              Data Anda telah berhasil dikirim. Silakan tunggu 15 menit untuk proses sinkronisasi, atau konfirmasi langsung ke WhatsApp kami.
            </p>
            <div className="flex flex-col gap-3">
              <a 
                href="https://wa.me/6285797184059" 
                target="_blank" 
                rel="noopener noreferrer"
                className="w-full py-3.5 bg-green-500 text-white rounded-xl font-bold hover:bg-green-600 transition-colors shadow-lg shadow-green-500/30"
                onClick={() => {
                  setShowSuccessPopup(false);
                  onClose();
                }}
              >
                Konfirmasi via WhatsApp
              </a>
              <button 
                type="button"
                onClick={() => {
                  setShowSuccessPopup(false);
                  onClose();
                }}
                className="w-full py-3.5 bg-stone-100 text-stone-900 rounded-xl font-bold hover:bg-stone-200 transition-colors"
              >
                Tutup
              </button>
            </div>
          </div>
        </div>
      )}
    </form>
  );
}
