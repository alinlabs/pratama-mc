import React, { useState, useRef, useEffect } from 'react';
import { Clock, List, LayoutGrid, GitCommit, Play, Pause, Music, Timer, X } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

export default function SusunanAcara({ rundown }: { rundown: any[] }) {
  const [viewMode, setViewMode] = useState<'timeline' | 'list' | 'card'>('timeline');
  const [playingId, setPlayingId] = useState<string | null>(null);
  const [selectedItem, setSelectedItem] = useState<any | null>(null);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  useEffect(() => {
    return () => {
      if (audioRef.current) {
        audioRef.current.pause();
        audioRef.current = null;
      }
    };
  }, []);

  useEffect(() => {
    if (selectedItem) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [selectedItem]);

  const toggleMusic = (id: string, url: string) => {
    if (playingId === id) {
      audioRef.current?.pause();
      setPlayingId(null);
    } else {
      if (audioRef.current) {
        audioRef.current.pause();
      }
      window.dispatchEvent(new Event('pauseGlobalMusic'));
      const newAudio = new Audio(url);
      newAudio.play().catch(e => console.error("Error playing audio:", e));
      newAudio.onended = () => setPlayingId(null);
      audioRef.current = newAudio;
      setPlayingId(id);
    }
  };

  const getDurationInfo = (currentIndex: number) => {
    let nextItem = null;
    for (let i = currentIndex + 1; i < rundown.length; i++) {
      if (rundown[i].type !== 'header') {
        nextItem = rundown[i];
        break;
      }
    }

    if (!nextItem || !rundown[currentIndex].time || !nextItem.time) return null;

    const current = rundown[currentIndex].time;
    const next = nextItem.time;

    const [currH, currM] = current.split(':').map(Number);
    const [nextH, nextM] = next.split(':').map(Number);

    let durationMins = (nextH * 60 + nextM) - (currH * 60 + currM);
    if (durationMins <= 0) return null;

    return {
      duration: durationMins
    };
  };

  const renderTime = (item: any, index: number, layout: 'horizontal' | 'vertical' = 'horizontal') => {
    const durationInfo = getDurationInfo(index);
    
    if (layout === 'vertical') {
      return (
        <div className="flex flex-col items-center shrink-0 w-16 pt-1">
          <div className="font-bold text-stone-900">{item.time}</div>
          {durationInfo && (
            <div className="flex flex-col items-center mt-1 text-stone-400">
              <div className="text-[10px] font-medium flex items-center gap-0.5 bg-stone-50 px-1 py-0.5 rounded text-stone-500">
                <Timer className="w-3 h-3" /> {durationInfo.duration}m
              </div>
            </div>
          )}
        </div>
      );
    }

    return (
      <div className="flex items-center gap-2 flex-wrap">
        <div className="font-bold text-stone-900">{item.time}</div>
        {durationInfo && (
          <div className="text-xs font-medium text-stone-500 bg-stone-100 px-2 py-0.5 rounded-full flex items-center gap-1">
            <Timer className="w-3 h-3" /> {durationInfo.duration} mnt
          </div>
        )}
      </div>
    );
  };

  const renderExtras = (item: any) => (
    <div className="mt-3 space-y-2" onClick={(e) => e.stopPropagation()}>
      {item.pengisi && (
        <p className="text-sm text-stone-600 font-medium">
          Pengisi Acara: <span className="text-stone-800">{item.pengisi}</span>
        </p>
      )}
      {item.note && (
        <p className="text-xs italic text-stone-500">
          *Catatan : {item.note}
        </p>
      )}
      {item.musicUrl && item.musicName && (
        <button
          onClick={(e) => {
            e.stopPropagation();
            toggleMusic(item.id, item.musicUrl);
          }}
          className="inline-flex items-center gap-2 px-3 py-1.5 bg-stone-100 hover:bg-stone-200 text-stone-700 rounded-full text-xs font-medium transition-colors"
        >
          {playingId === item.id ? <Pause className="w-3 h-3" /> : <Play className="w-3 h-3" />}
          <Music className="w-3 h-3" />
          Musik : {item.musicName}
        </button>
      )}
    </div>
  );

  const renderDetailModal = () => {
    const durationInfo = selectedItem ? getDurationInfo(rundown.findIndex(i => i.id === selectedItem.id)) : null;

    return (
      <AnimatePresence>
        {selectedItem && (
          <div 
            className="fixed inset-0 z-[100] flex items-end sm:items-center justify-center p-0 sm:p-4"
          >
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="absolute inset-0 bg-black/50 backdrop-blur-sm"
              onClick={() => setSelectedItem(null)}
            />
            <motion.div 
              initial={{ opacity: 0, y: "100%" }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: "100%" }}
              transition={{ type: "spring", damping: 25, stiffness: 200, mass: 0.8 }}
              className="relative bg-white w-full sm:w-full sm:max-w-lg rounded-t-2xl sm:rounded-2xl shadow-xl overflow-hidden mt-auto sm:mt-0"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="p-4 border-b border-stone-100 flex items-center justify-between sticky top-0 bg-white z-10">
                <h3 className="font-bold text-lg text-stone-900">Detail Acara</h3>
                <button 
                  onClick={() => setSelectedItem(null)}
                  className="p-2 bg-stone-100 hover:bg-stone-200 rounded-full text-stone-500 transition-colors"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
              <div className="p-6 overflow-y-auto max-h-[70vh]">
                <div className="flex items-center gap-3 mb-4">
                  <div className="flex items-center justify-center w-12 h-12 rounded-full bg-stone-100 text-stone-600">
                    <Clock className="w-6 h-6" />
                  </div>
                  <div>
                    <div className="font-bold text-xl text-stone-900">{selectedItem.time}</div>
                    {durationInfo && (
                      <div className="text-sm font-medium text-stone-500 flex items-center gap-1">
                        <Timer className="w-4 h-4" /> Durasi: {durationInfo.duration} Menit
                      </div>
                    )}
                  </div>
                </div>
                
                <h4 className="text-2xl font-bold text-stone-900 mb-2">{selectedItem.title}</h4>
                <p className="text-stone-600 mb-6 leading-relaxed">{selectedItem.description}</p>

                {(selectedItem.pengisi || selectedItem.note || selectedItem.musicName) && (
                  <div className="bg-stone-50 rounded-xl p-4 space-y-4 border border-stone-100">
                    {selectedItem.pengisi && (
                      <div>
                        <div className="text-xs font-bold text-stone-400 uppercase tracking-wider mb-1">Pengisi Acara</div>
                        <div className="font-medium text-stone-800">{selectedItem.pengisi}</div>
                      </div>
                    )}
                    {selectedItem.note && (
                      <div>
                        <div className="text-xs font-bold text-stone-400 uppercase tracking-wider mb-1">Catatan Khusus</div>
                        <div className="italic text-stone-700">{selectedItem.note}</div>
                      </div>
                    )}
                    {selectedItem.musicUrl && selectedItem.musicName && (
                      <div>
                        <div className="text-xs font-bold text-stone-400 uppercase tracking-wider mb-2">Musik Pengiring</div>
                        <button
                          onClick={() => toggleMusic(selectedItem.id, selectedItem.musicUrl)}
                          className="inline-flex items-center gap-2 px-4 py-2 bg-white border border-stone-200 hover:bg-stone-50 text-stone-800 rounded-full text-sm font-medium transition-colors shadow-sm"
                        >
                          {playingId === selectedItem.id ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}
                          <Music className="w-4 h-4" />
                          {selectedItem.musicName}
                        </button>
                      </div>
                    )}
                  </div>
                )}
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    );
  };

  return (
    <div className="py-4">
      <div className="flex flex-row items-center justify-between gap-4 mb-6">
        <h2 className="text-xl sm:text-2xl font-bold">Susunan Acara</h2>
        <div className="flex items-center bg-stone-100 p-1 rounded-lg">
          <button 
            onClick={() => setViewMode('timeline')}
            className={`p-2 rounded-md transition-colors ${viewMode === 'timeline' ? 'bg-white shadow-sm text-stone-900' : 'text-stone-500 hover:text-stone-700'}`}
            title="Mode Lini Masa"
          >
            <GitCommit className="w-4 h-4" />
          </button>
          <button 
            onClick={() => setViewMode('list')}
            className={`p-2 rounded-md transition-colors ${viewMode === 'list' ? 'bg-white shadow-sm text-stone-900' : 'text-stone-500 hover:text-stone-700'}`}
            title="Mode Daftar"
          >
            <List className="w-4 h-4" />
          </button>
          <button 
            onClick={() => setViewMode('card')}
            className={`p-2 rounded-md transition-colors ${viewMode === 'card' ? 'bg-white shadow-sm text-stone-900' : 'text-stone-500 hover:text-stone-700'}`}
            title="Mode Grid/Card"
          >
            <LayoutGrid className="w-4 h-4" />
          </button>
        </div>
      </div>

      {(!rundown || rundown.length === 0) ? (
        <p className="text-stone-500 italic">Belum ada item susunan acara yang ditambahkan.</p>
      ) : (
        <>
          {viewMode === 'timeline' && (
            <div className="space-y-6 relative before:absolute before:inset-0 before:ml-5 before:-translate-x-px md:before:mx-auto md:before:translate-x-0 before:h-full before:w-0.5 before:bg-gradient-to-b before:from-transparent before:via-stone-300 before:to-transparent">
              {(() => {
                let eventIndex = 0;
                return rundown.map((item: any, index: number) => {
                  if (item.type === 'header') {
                    return (
                      <div key={item.id || index} className="relative flex items-center justify-center py-4 z-10 w-full">
                        <div className="bg-stone-900 text-white px-6 py-2 rounded-full shadow-md text-center flex items-center gap-3">
                          <span className="font-bold">{item.time}</span>
                          <span className="w-1 h-1 bg-stone-400 rounded-full"></span>
                          <span className="font-medium uppercase tracking-wider text-sm">{item.title}</span>
                        </div>
                      </div>
                    );
                  }
                  
                  const isEven = eventIndex % 2 === 0;
                  eventIndex++;
                  
                  return (
                    <div 
                      key={item.id || index} 
                      className={`relative flex items-center justify-between md:justify-normal group is-active cursor-pointer ${isEven ? 'md:flex-row-reverse' : 'md:flex-row'}`}
                      onClick={() => setSelectedItem(item)}
                    >
                      <div className={`flex items-center justify-center w-10 h-10 rounded-full border border-stone-200 bg-stone-100 text-stone-500 shadow-sm shrink-0 md:order-1 transition-colors group-hover:bg-stone-900 group-hover:text-white group-hover:border-stone-900 ${isEven ? 'md:-translate-x-1/2' : 'md:translate-x-1/2'}`}>
                        <Clock className="w-4 h-4" />
                      </div>
                      <div className="w-[calc(100%-4rem)] md:w-[calc(50%-2.5rem)] bg-white p-4 rounded-xl shadow-sm border border-stone-100 transition-all hover:shadow-md hover:border-stone-300">
                        <div className="flex items-center justify-between mb-1">
                          {renderTime(item, index, 'horizontal')}
                        </div>
                        <div className="font-medium text-lg mb-1 group-hover:text-stone-900">{item.title}</div>
                        <div className="text-stone-500 text-sm line-clamp-2">{item.description}</div>
                        {renderExtras(item)}
                      </div>
                    </div>
                  );
                });
              })()}
            </div>
          )}

          {viewMode === 'list' && (
            <div className="flex flex-col gap-4">
              {rundown.map((item: any, index: number) => {
                if (item.type === 'header') {
                  return (
                    <div key={item.id || index} className="flex items-center gap-4 py-2 mt-4">
                      <div className="font-bold text-stone-900 w-16 shrink-0">{item.time}</div>
                      <div className="h-px bg-stone-300 flex-grow"></div>
                      <div className="font-bold text-stone-800 uppercase tracking-wider text-sm">{item.title}</div>
                      <div className="h-px bg-stone-300 flex-grow"></div>
                    </div>
                  );
                }
                return (
                  <div 
                    key={item.id || index} 
                    className="flex gap-4 p-4 bg-white rounded-xl border border-stone-100 shadow-sm cursor-pointer transition-all hover:shadow-md hover:border-stone-300 group"
                    onClick={() => setSelectedItem(item)}
                  >
                    {renderTime(item, index, 'vertical')}
                    <div className="flex-grow">
                      <div className="font-medium text-lg mb-1 group-hover:text-stone-900">{item.title}</div>
                      <div className="text-stone-500 text-sm line-clamp-2">{item.description}</div>
                      {renderExtras(item)}
                    </div>
                  </div>
                );
              })}
            </div>
          )}

          {viewMode === 'card' && (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {rundown.map((item: any, index: number) => {
                if (item.type === 'header') {
                  return (
                    <div key={item.id || index} className="col-span-1 sm:col-span-2 lg:col-span-3 flex items-center gap-4 py-2 mt-2">
                      <div className="font-bold text-stone-900">{item.time}</div>
                      <div className="h-px bg-stone-300 flex-grow"></div>
                      <div className="font-bold text-stone-800 uppercase tracking-wider text-sm">{item.title}</div>
                      <div className="h-px bg-stone-300 flex-grow"></div>
                    </div>
                  );
                }
                return (
                  <div 
                    key={item.id || index} 
                    className="p-4 bg-white rounded-xl border border-stone-100 shadow-sm flex flex-col cursor-pointer transition-all hover:shadow-md hover:border-stone-300 group"
                    onClick={() => setSelectedItem(item)}
                  >
                    <div className="flex items-start gap-2 mb-3">
                      <Clock className="w-4 h-4 text-stone-400 shrink-0 mt-1 transition-colors group-hover:text-stone-900" />
                      {renderTime(item, index, 'horizontal')}
                    </div>
                    <div className="font-medium text-lg mb-1 group-hover:text-stone-900">{item.title}</div>
                    <div className="text-stone-500 text-sm flex-grow line-clamp-3">{item.description}</div>
                    {renderExtras(item)}
                  </div>
                );
              })}
            </div>
          )}
        </>
      )}
      {renderDetailModal()}
    </div>
  );
}
