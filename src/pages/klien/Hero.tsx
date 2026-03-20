import React, { useState, useEffect } from 'react';
import { Calendar, MapPin } from 'lucide-react';
import { format } from 'date-fns';
import { id } from 'date-fns/locale';

export default function Hero({ event }: { event: any }) {
  const [timeLeft, setTimeLeft] = useState({
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0,
  });

  useEffect(() => {
    if (!event?.date) return;
    const targetDate = new Date(event.date).getTime();

    const calculateTimeLeft = () => {
      const now = new Date().getTime();
      const distance = targetDate - now;

      if (distance < 0) {
        setTimeLeft({ days: 0, hours: 0, minutes: 0, seconds: 0 });
        return false;
      }

      setTimeLeft({
        days: Math.floor(distance / (1000 * 60 * 60 * 24)),
        hours: Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60)),
        minutes: Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60)),
        seconds: Math.floor((distance % (1000 * 60)) / 1000),
      });
      return true;
    };

    calculateTimeLeft();
    const interval = setInterval(() => {
      const shouldContinue = calculateTimeLeft();
      if (!shouldContinue) clearInterval(interval);
    }, 1000);

    return () => clearInterval(interval);
  }, [event?.date]);

  return (
    <div className="bg-stone-900 text-white pt-32 pb-20 px-6 relative overflow-hidden min-h-[60vh] flex flex-col justify-center items-center text-center">
      <div className="absolute inset-0 opacity-20">
        <video 
          src="https://cdn.pixabay.com/video/2022/03/12/110492-689510263_tiny.mp4" 
          autoPlay 
          loop 
          muted 
          playsInline
          className="w-full h-full object-cover"
        />
      </div>
      <div className="max-w-3xl mx-auto relative z-10 w-full flex flex-col items-center">
        <div className="inline-block px-4 py-1.5 bg-white/10 backdrop-blur-sm rounded-full text-xs font-medium tracking-widest uppercase mb-6 border border-white/20">
          Portal Klien
        </div>
        <div className="mb-8">
          <h2 className="text-2xl md:text-3xl font-medium tracking-widest uppercase mb-2 text-stone-200">Wedding</h2>
          <h1 className="text-4xl md:text-6xl font-bold tracking-tight leading-tight mb-8">{event.clientName}</h1>
          
          {/* Countdown Timer */}
          <div className="flex flex-wrap justify-center gap-3 sm:gap-4">
            {[
              { label: 'Hari', value: timeLeft.days },
              { label: 'Jam', value: timeLeft.hours },
              { label: 'Menit', value: timeLeft.minutes },
              { label: 'Detik', value: timeLeft.seconds },
            ].map((item, index) => (
              <div key={index} className="flex flex-col items-center justify-center border border-white/30 rounded-xl w-16 h-16 sm:w-20 sm:h-20 bg-black/20 backdrop-blur-sm">
                <span className="text-xl sm:text-2xl font-bold">{item.value.toString().padStart(2, '0')}</span>
                <span className="text-[10px] sm:text-xs uppercase tracking-wider text-stone-300">{item.label}</span>
              </div>
            ))}
          </div>
        </div>
        <div className="flex flex-col sm:flex-row gap-4 sm:gap-6 text-stone-300 text-base md:text-lg justify-center items-center w-full">
          <div className="flex items-center justify-center gap-2 text-center">
            <Calendar className="w-5 h-5 flex-shrink-0" />
            <span>{format(new Date(event.date), 'EEEE, d MMMM yyyy', { locale: id })}</span>
          </div>
          {event.location && (
            <a 
              href={event.locationUrl || `https://maps.google.com/?q=${encodeURIComponent(event.location)}`}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-2 hover:text-white transition-colors text-center"
            >
              <MapPin className="w-5 h-5 flex-shrink-0" />
              <span className="underline underline-offset-4 decoration-stone-400/50 hover:decoration-white">{event.location}</span>
            </a>
          )}
        </div>
      </div>
    </div>
  );
}
