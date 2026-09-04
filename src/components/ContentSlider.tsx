import React, { useState, useEffect } from 'react';
import { GALLERY_SLIDES } from '../data/toursData';
import { useApp } from '../context/AppContext';
import { ChevronLeft, ChevronRight, Pause, Play, Camera, Flame } from 'lucide-react';
import { audioEngine } from '../audio/audioEngine';

export const ContentSlider: React.FC = () => {
  const { lang } = useApp();
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isAutoPlay, setIsAutoPlay] = useState(true);

  useEffect(() => {
    if (!isAutoPlay) return;
    const timer = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % GALLERY_SLIDES.length);
    }, 5000);
    return () => clearInterval(timer);
  }, [isAutoPlay]);

  const handleNext = () => {
    audioEngine.playGunCock();
    setCurrentIndex((prev) => (prev + 1) % GALLERY_SLIDES.length);
  };

  const handlePrev = () => {
    audioEngine.playGunCock();
    setCurrentIndex((prev) => (prev - 1 + GALLERY_SLIDES.length) % GALLERY_SLIDES.length);
  };

  const currentSlide = GALLERY_SLIDES[currentIndex];

  return (
    <div className="relative rounded-2xl overflow-hidden border border-rose-950/80 bg-zinc-950 shadow-2xl">
      {/* Main Slide Image */}
      <div className="relative h-80 sm:h-[420px] md:h-[500px] w-full overflow-hidden">
        <img
          key={currentSlide.id}
          src={currentSlide.imageUrl}
          alt={currentSlide.title}
          className="w-full h-full object-cover object-center filter brightness-90 animate-in fade-in zoom-in-95 duration-700"
        />

        {/* Gradient vignette overlays */}
        <div className="absolute inset-0 bg-gradient-to-t from-zinc-950 via-zinc-950/40 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-r from-zinc-950/70 via-transparent to-transparent" />

        {/* Slide Info & Captions */}
        <div className="absolute bottom-0 left-0 right-0 p-6 sm:p-10 max-w-3xl">
          <div className="flex items-center gap-2 mb-2">
            <span className="px-2.5 py-1 rounded bg-rose-600 text-white font-mono-code text-xs font-bold uppercase tracking-wider flex items-center gap-1 shadow">
              <Flame className="w-3.5 h-3.5" />
              {currentSlide.category} • {currentSlide.year}
            </span>
            <span className="text-zinc-400 font-mono-code text-xs">
              {currentSlide.subtitle}
            </span>
          </div>

          <h3 className="font-heading text-3xl sm:text-5xl text-white tracking-wide drop-shadow-md">
            {currentSlide.title}
          </h3>

          <p className="text-zinc-300 text-xs sm:text-sm mt-2 line-clamp-2 max-w-2xl">
            {currentSlide.description[lang]}
          </p>
        </div>

        {/* Navigation Arrows */}
        <button
          type="button"
          onClick={handlePrev}
          aria-label="Previous Slide"
          className="absolute left-4 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-black/60 hover:bg-rose-600 text-white flex items-center justify-center backdrop-blur-sm transition-all cursor-pointer border border-zinc-700"
        >
          <ChevronLeft className="w-6 h-6" />
        </button>

        <button
          type="button"
          onClick={handleNext}
          aria-label="Next Slide"
          className="absolute right-4 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-black/60 hover:bg-rose-600 text-white flex items-center justify-center backdrop-blur-sm transition-all cursor-pointer border border-zinc-700"
        >
          <ChevronRight className="w-6 h-6" />
        </button>

        {/* Autoplay Pause/Play toggle */}
        <button
          type="button"
          onClick={() => setIsAutoPlay(!isAutoPlay)}
          aria-label={isAutoPlay ? 'Pause Autoplay' : 'Start Autoplay'}
          className="absolute top-4 right-4 p-2 rounded-lg bg-black/60 hover:bg-zinc-800 text-zinc-300 backdrop-blur-sm text-xs flex items-center gap-1.5 transition-colors cursor-pointer border border-zinc-800"
        >
          {isAutoPlay ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
          <span className="font-mono-code text-[10px]">
            {isAutoPlay ? 'AUTO' : 'PAUSED'}
          </span>
        </button>
      </div>

      {/* Thumbnails / Indicators Bar */}
      <div className="bg-zinc-950 px-6 py-3 border-t border-zinc-800/80 flex items-center justify-between">
        <div className="flex items-center gap-2">
          {GALLERY_SLIDES.map((slide, idx) => (
            <button
              key={slide.id}
              onClick={() => {
                audioEngine.playGunCock();
                setCurrentIndex(idx);
              }}
              className={`h-1.5 rounded-full transition-all cursor-pointer ${
                currentIndex === idx ? 'w-8 bg-rose-600' : 'w-2 bg-zinc-800 hover:bg-zinc-600'
              }`}
            />
          ))}
        </div>

        <span className="font-mono-code text-xs text-zinc-500">
          0{currentIndex + 1} / 0{GALLERY_SLIDES.length}
        </span>
      </div>
    </div>
  );
};
