import React, { useState, useEffect, useRef } from 'react';
import { Play, Pause, X, Search, Music, Plus, Minus, Filter, SkipBack, SkipForward, Volume2, VolumeX } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface MusicVersion {
  kategori: string;
  url: string;
}

interface MusicItem {
  id: string;
  title: string;
  artist: string;
  rekomendasi?: string[];
  versions: MusicVersion[];
}

interface CurrentPlay {
  item: MusicItem;
  version: MusicVersion;
}

const categoryIcons: Record<string, string> = {
  "Vokal": "https://imgur.com/5T6LyKX.png",
  "Violin": "https://imgur.com/FYJQYVm.png",
  "Piano": "https://imgur.com/8kAdbdt.png",
  "Saxophone": "https://imgur.com/f4IlL3x.png",
  "Seruling": "https://imgur.com/jF79ssm.png",
  "Suling": "https://imgur.com/jF79ssm.png"
};

export default function MusicPlayer() {
  const [isOpen, setIsOpen] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);
  const [volume, setVolume] = useState(0.2);
  const [musicList, setMusicList] = useState<MusicItem[]>([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [currentPlay, setCurrentPlay] = useState<CurrentPlay | null>(null);
  const [showFilters, setShowFilters] = useState(false);
  const [showVolume, setShowVolume] = useState(false);
  const [activeCategory, setActiveCategory] = useState<string | null>(null);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  
  const audioRef = useRef<HTMLAudioElement | null>(null);

  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [isOpen]);

  useEffect(() => {
    // Fetch music data
    fetch('/data/musik.json')
      .then(res => res.json())
      .then((data: MusicItem[]) => {
        setMusicList(data);
        if (data.length > 0 && data[0].versions.length > 0) {
          const randomItem = data[Math.floor(Math.random() * data.length)];
          const randomVersion = randomItem.versions[Math.floor(Math.random() * randomItem.versions.length)];
          setCurrentPlay({ item: randomItem, version: randomVersion });
        }
      })
      .catch(err => console.error("Failed to load music data", err));
  }, []);

  useEffect(() => {
    if (!currentPlay) return;

    let audio = audioRef.current;
    if (!audio) {
      audio = new Audio(currentPlay.version.url);
      audio.loop = true;
      audioRef.current = audio;
    } else {
      const wasPlaying = !audio.paused;
      audio.pause();
      audio.src = currentPlay.version.url;
      if (wasPlaying || isPlaying) {
        audio.play().catch(console.error);
        setIsPlaying(true);
      }
    }
    audio.volume = volume;

    const updateTime = () => setCurrentTime(audio.currentTime || 0);
    const updateDuration = () => setDuration(audio.duration || 0);

    audio.addEventListener('timeupdate', updateTime);
    audio.addEventListener('loadedmetadata', updateDuration);

    return () => {
      audio.removeEventListener('timeupdate', updateTime);
      audio.removeEventListener('loadedmetadata', updateDuration);
    };
  }, [currentPlay]);

  useEffect(() => {
    return () => {
      if (audioRef.current) {
        audioRef.current.pause();
      }
    };
  }, []);

  useEffect(() => {
    if (audioRef.current) {
      audioRef.current.volume = volume;
    }
  }, [volume]);

  useEffect(() => {
    const handlePlayMusic = () => {
      if (audioRef.current && !isPlaying) {
        const playPromise = audioRef.current.play();
        if (playPromise !== undefined) {
          playPromise.then(() => {
            setIsPlaying(true);
          }).catch(console.error);
        } else {
          setIsPlaying(true);
        }
      }
    };
    window.addEventListener('playGlobalMusic', handlePlayMusic);
    return () => window.removeEventListener('playGlobalMusic', handlePlayMusic);
  }, [isPlaying]);

  const togglePlay = () => {
    if (audioRef.current) {
      if (isPlaying) {
        audioRef.current.pause();
        setIsPlaying(false);
      } else {
        const playPromise = audioRef.current.play();
        if (playPromise !== undefined) {
          playPromise.then(() => {
            setIsPlaying(true);
          }).catch(error => {
            console.error("Gagal memutar musik:", error);
            setIsPlaying(false);
          });
        } else {
          setIsPlaying(true);
        }
      }
    }
  };

  const handleVolumeChange = (delta: number) => {
    setVolume(prev => Math.min(Math.max(prev + delta, 0), 1));
  };

  const handleSeek = (e: React.ChangeEvent<HTMLInputElement>) => {
    const time = Number(e.target.value);
    setCurrentTime(time);
    if (audioRef.current) {
      audioRef.current.currentTime = time;
    }
  };

  const prevTrack = () => {
    if (!currentPlay || musicList.length === 0) return;
    const currentIndex = musicList.findIndex(m => m.id === currentPlay.item.id);
    if (currentIndex === -1) return;
    
    const prevIndex = (currentIndex - 1 + musicList.length) % musicList.length;
    const prevItem = musicList[prevIndex];
    
    // Try to find the same category, otherwise use the first version
    const sameCategoryVersion = prevItem.versions.find(v => v.kategori === currentPlay.version.kategori);
    const versionToPlay = sameCategoryVersion || prevItem.versions[0];
    
    selectTrack(prevItem, versionToPlay);
  };

  const nextTrack = () => {
    if (!currentPlay || musicList.length === 0) return;
    const currentIndex = musicList.findIndex(m => m.id === currentPlay.item.id);
    if (currentIndex === -1) return;
    
    const nextIndex = (currentIndex + 1) % musicList.length;
    const nextItem = musicList[nextIndex];
    
    // Try to find the same category, otherwise use the first version
    const sameCategoryVersion = nextItem.versions.find(v => v.kategori === currentPlay.version.kategori);
    const versionToPlay = sameCategoryVersion || nextItem.versions[0];
    
    selectTrack(nextItem, versionToPlay);
  };

  const formatTime = (time: number) => {
    if (isNaN(time)) return "0:00";
    const minutes = Math.floor(time / 60);
    const seconds = Math.floor(time % 60);
    return `${minutes}:${seconds.toString().padStart(2, '0')}`;
  };

  const selectTrack = (item: MusicItem, version: MusicVersion) => {
    setCurrentPlay({ item, version });
    setIsPlaying(true);
    if (audioRef.current) {
      audioRef.current.src = version.url;
      audioRef.current.play().catch(console.error);
    }
  };

  // Get unique recommendations for filters
  const allCategories = Array.from(
    new Set(musicList.flatMap(m => m.rekomendasi || []))
  ).sort();

  const filteredMusic = musicList.filter(m => {
    const matchesSearch = 
      m.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
      m.artist.toLowerCase().includes(searchQuery.toLowerCase());
    
    const matchesCategory = activeCategory 
      ? m.rekomendasi?.includes(activeCategory) 
      : true;

    return matchesSearch && matchesCategory;
  });

  return (
    <>
      {/* Floating Button */}
      <button
        onClick={() => setIsOpen(true)}
        className={`floating-action-btn fixed bottom-24 right-6 z-40 w-12 h-12 flex items-center justify-center rounded-full shadow-lg transition-all duration-300 ${
          isPlaying 
            ? 'bg-stone-900 text-white hover:bg-stone-800' 
            : 'bg-white text-stone-900 hover:bg-stone-100 border border-stone-200'
        }`}
        aria-label="Open Music Player"
      >
        <Music className="w-5 h-5" />
      </button>

      {/* Popup Modal */}
      <AnimatePresence>
        {isOpen && (
          <div className="fixed inset-0 z-50 flex items-end md:items-center justify-center sm:p-6">
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="absolute inset-0 bg-black/60 backdrop-blur-sm"
              onClick={() => setIsOpen(false)}
            />
            <motion.div 
              layout
              initial={{ opacity: 0, y: "100%" }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: "100%" }}
              transition={{ type: "spring", damping: 25, stiffness: 200, mass: 0.8 }}
              className="relative w-full max-w-md bg-white text-stone-900 rounded-t-3xl md:rounded-3xl shadow-2xl overflow-hidden flex flex-row max-h-[85vh] mt-auto md:mt-0"
            >
              {/* Main Content */}
              <div className="flex flex-col flex-1 overflow-hidden">
                {/* Header */}
                <div className="p-6 border-b border-stone-100 flex items-center justify-between bg-stone-50">
                  <h3 className="font-bold text-lg flex items-center gap-2">
                    <Music className="w-5 h-5 text-stone-500" />
                    Pilih Musik Latar
                  </h3>
                  <button 
                    onClick={() => setIsOpen(false)}
                    className="w-8 h-8 flex items-center justify-center rounded-full hover:bg-stone-200 transition-colors"
                  >
                    <X className="w-5 h-5" />
                  </button>
                </div>

                {/* Search & Filter */}
                <div className="p-4 border-b border-stone-100">
                  <div className="flex gap-2">
                    <div className="relative flex-1">
                      <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-stone-400" />
                      <input 
                        type="text"
                        placeholder="Cari lagu atau artis..."
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        className="w-full pl-9 pr-4 py-2.5 bg-stone-100 border-none rounded-xl text-sm focus:ring-2 focus:ring-stone-900 outline-none"
                      />
                    </div>
                    <button 
                      onClick={() => setShowFilters(!showFilters)}
                      className={`w-10 h-10 flex items-center justify-center rounded-xl transition-colors ${
                        showFilters || activeCategory ? 'bg-stone-900 text-white' : 'bg-stone-100 text-stone-600 hover:bg-stone-200'
                      }`}
                    >
                      <Filter className="w-4 h-4" />
                    </button>
                  </div>

                  {/* Categories */}
                  <AnimatePresence>
                    {showFilters && (
                      <motion.div 
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        className="overflow-hidden"
                      >
                        <div className="flex flex-wrap gap-2 mt-3 pt-3 border-t border-stone-100">
                          <button
                            onClick={() => setActiveCategory(null)}
                            className={`px-3 py-1.5 rounded-full text-xs font-medium transition-colors ${
                              activeCategory === null 
                                ? 'bg-stone-900 text-white' 
                                : 'bg-stone-100 text-stone-600 hover:bg-stone-200'
                            }`}
                          >
                            Semua
                          </button>
                          {allCategories.map(cat => (
                            <button
                              key={cat}
                              onClick={() => setActiveCategory(cat)}
                              className={`px-3 py-1.5 rounded-full text-xs font-medium transition-colors ${
                                activeCategory === cat 
                                  ? 'bg-stone-900 text-white' 
                                  : 'bg-stone-100 text-stone-600 hover:bg-stone-200'
                              }`}
                            >
                              {cat}
                            </button>
                          ))}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>

                {/* Music List */}
                <div className="flex-1 overflow-y-auto scrollbar-hide p-4 space-y-2">
                  {filteredMusic.map(track => (
                    <div
                      key={track.id}
                      className={`w-full text-left px-4 py-3 rounded-xl flex items-center justify-between transition-colors ${
                        currentPlay?.item.id === track.id ? 'bg-stone-50 border border-stone-200' : 'hover:bg-stone-50 border border-transparent'
                      }`}
                    >
                      <div className="flex-1">
                        <div className="font-medium text-sm text-stone-900">{track.title}</div>
                        <div className="text-xs text-stone-500 mt-0.5">
                          {track.artist}
                        </div>
                        {track.rekomendasi && track.rekomendasi.length > 0 && (
                          <div className="flex flex-wrap gap-1 mt-1.5">
                            {track.rekomendasi.map(cat => (
                              <span key={cat} className="text-[10px] inline-block px-2 py-0.5 rounded-full bg-stone-100 text-stone-500">
                                {cat}
                              </span>
                            ))}
                          </div>
                        )}
                      </div>
                      
                      {/* Versions / Modes */}
                      <div className="flex items-center gap-2 ml-4">
                        {track.versions.length > 1 && track.versions.map((version, idx) => {
                          const isSelected = currentPlay?.item.id === track.id && currentPlay?.version.kategori === version.kategori;
                          const iconUrl = categoryIcons[version.kategori] || categoryIcons["Vokal"]; // fallback to vokal
                          
                          return (
                            <button
                              key={idx}
                              onClick={() => selectTrack(track, version)}
                              className={`w-8 h-8 rounded-full flex items-center justify-center transition-all ${
                                isSelected && isPlaying
                                  ? 'bg-stone-900 ring-2 ring-stone-900 ring-offset-2'
                                  : isSelected
                                  ? 'bg-stone-800'
                                  : 'bg-stone-900 hover:bg-stone-800 hover:scale-105'
                              }`}
                              title={version.kategori}
                            >
                              <img 
                                src={iconUrl} 
                                alt={version.kategori} 
                                className="w-4 h-4 object-contain" 
                                loading="lazy"
                              />
                            </button>
                          );
                        })}
                        {track.versions.length === 1 && (
                          <button
                            onClick={() => selectTrack(track, track.versions[0])}
                            className={`px-4 py-1.5 rounded-full text-xs font-medium transition-all ${
                              currentPlay?.item.id === track.id && isPlaying
                                ? 'bg-stone-900 text-white ring-2 ring-stone-900 ring-offset-2'
                                : currentPlay?.item.id === track.id
                                ? 'bg-stone-800 text-white'
                                : 'bg-stone-100 text-stone-600 hover:bg-stone-200'
                            }`}
                          >
                            {currentPlay?.item.id === track.id && isPlaying ? 'Memutar' : 'Putar'}
                          </button>
                        )}
                      </div>
                    </div>
                  ))}

                  {filteredMusic.length === 0 && (
                    <div className="text-center py-8 text-stone-500 text-sm">
                      Tidak ada musik yang ditemukan.
                    </div>
                  )}
                </div>

                {/* Player Controls */}
                <div className="p-4 bg-white border-t border-stone-100 flex flex-col gap-4 shadow-[0_-4px_20px_rgba(0,0,0,0.05)]">
                  
                  {/* Track Info & Mode */}
                  <div className="flex items-center justify-between">
                    <div className="flex-1 min-w-0">
                      <div className="font-bold text-base text-stone-900 truncate">
                        {currentPlay?.item.title || 'Pilih Musik'}
                      </div>
                      <div className="text-sm text-stone-500 truncate">
                        {currentPlay?.item.artist || '-'}
                      </div>
                    </div>
                    {currentPlay && (
                      <div className="flex items-center gap-2 bg-stone-100 px-3 py-1.5 rounded-full">
                        <div className="w-6 h-6 rounded-full bg-stone-900 flex items-center justify-center shrink-0">
                          <img 
                            src={categoryIcons[currentPlay.version.kategori] || categoryIcons["Vokal"]} 
                            alt={currentPlay.version.kategori} 
                            className="w-3 h-3 object-contain"
                            loading="lazy"
                          />
                        </div>
                        <span className="text-xs font-medium text-stone-700">
                          {currentPlay.version.kategori}
                        </span>
                      </div>
                    )}
                  </div>

                  {/* Progress Bar & Controls */}
                  <div className="flex items-center gap-2 text-xs text-stone-500 font-medium">
                    <span className="w-8 text-right shrink-0">{formatTime(currentTime)}</span>
                    
                    <button onClick={prevTrack} className="w-6 h-6 flex items-center justify-center rounded-full hover:bg-stone-100 text-stone-600 transition-colors shrink-0" title="Lagu Sebelumnya">
                      <SkipBack className="w-3 h-3" />
                    </button>
                    
                    <button
                      onClick={togglePlay}
                      className="w-8 h-8 flex items-center justify-center rounded-full bg-stone-900 text-white hover:bg-stone-800 shadow-md transition-transform hover:scale-105 active:scale-95 shrink-0"
                    >
                      {isPlaying ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5 ml-0.5" />}
                    </button>

                    <input 
                      type="range" 
                      min="0" 
                      max={duration || 100} 
                      value={currentTime} 
                      onChange={handleSeek}
                      className="flex-1 h-1.5 bg-stone-200 rounded-full appearance-none [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:w-3 [&::-webkit-slider-thumb]:h-3 [&::-webkit-slider-thumb]:bg-stone-900 [&::-webkit-slider-thumb]:rounded-full cursor-pointer"
                    />

                    <button onClick={nextTrack} className="w-6 h-6 flex items-center justify-center rounded-full hover:bg-stone-100 text-stone-600 transition-colors shrink-0" title="Lagu Selanjutnya">
                      <SkipForward className="w-3 h-3" />
                    </button>
                    
                    <span className="w-8 shrink-0">{formatTime(duration)}</span>
                    
                    <div className="relative flex items-center justify-end">
                      <AnimatePresence>
                        {showVolume && (
                          <motion.div 
                            initial={{ height: 0, opacity: 0, y: 10 }}
                            animate={{ height: 120, opacity: 1, y: 0 }}
                            exit={{ height: 0, opacity: 0, y: 10 }}
                            className="absolute bottom-full right-0 mb-2 flex flex-col items-center justify-between bg-stone-100 rounded-full py-2 w-8 overflow-hidden shadow-lg border border-stone-200 origin-bottom"
                          >
                            <button onClick={() => handleVolumeChange(0.1)} className="shrink-0 hover:text-stone-900 z-10"><Plus className="w-3 h-3" /></button>
                            <div className="flex-1 flex items-center justify-center w-full relative py-2">
                              <input 
                                type="range" 
                                min="0" 
                                max="1" 
                                step="0.01"
                                value={volume} 
                                onChange={(e) => setVolume(parseFloat(e.target.value))}
                                className="absolute w-16 h-1 bg-stone-300 rounded-full appearance-none [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:w-3 [&::-webkit-slider-thumb]:h-3 [&::-webkit-slider-thumb]:bg-stone-900 [&::-webkit-slider-thumb]:rounded-full cursor-pointer -rotate-90"
                              />
                            </div>
                            <button onClick={() => handleVolumeChange(-0.1)} className="shrink-0 hover:text-stone-900 z-10"><Minus className="w-3 h-3" /></button>
                          </motion.div>
                        )}
                      </AnimatePresence>
                      <button 
                        onClick={() => setShowVolume(!showVolume)} 
                        className={`w-6 h-6 flex items-center justify-center rounded-full transition-colors shrink-0 ${showVolume ? 'bg-stone-900 text-white' : 'hover:bg-stone-100 text-stone-600'}`} 
                        title="Volume"
                      >
                        {volume === 0 ? <VolumeX className="w-3.5 h-3.5" /> : <Volume2 className="w-3.5 h-3.5" />}
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </>
  );
}
