import React, { useEffect, useRef } from 'react';
import { useApp } from '../context/AppContext';
import { TRACKS_DATA } from '../data/tracksData';
import { Play, Pause, SkipBack, SkipForward, Volume2, VolumeX, BookOpen, Flame } from 'lucide-react';
import { audioEngine } from '../audio/audioEngine';

export const AudioPlayerBar: React.FC = () => {
  const {
    currentTrack,
    isPlaying,
    togglePlayPause,
    playTrack,
    currentTime,
    seekTrack,
    volume,
    setVolume,
    setActiveModalTrack,
    lang,
  } = useApp();

  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  // Animated visualizer canvas using AnalyserNode from audioEngine
  useEffect(() => {
    let animId: number;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const analyser = audioEngine.getAnalyser();

    const render = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      if (!isPlaying) {
        // Flat chill line
        ctx.fillStyle = '#3f3f46';
        const numBars = 24;
        const barWidth = canvas.width / numBars - 2;
        for (let i = 0; i < numBars; i++) {
          ctx.fillRect(i * (barWidth + 2), canvas.height - 4, barWidth, 3);
        }
        return;
      }

      if (analyser) {
        const bufferLength = analyser.frequencyBinCount;
        const dataArray = new Uint8Array(bufferLength);
        analyser.getByteFrequencyData(dataArray);

        const numBars = 24;
        const barWidth = canvas.width / numBars - 2;

        for (let i = 0; i < numBars; i++) {
          const val = dataArray[i % bufferLength] || (Math.random() * 80 + 30);
          const barHeight = Math.max(3, (val / 255) * canvas.height);
          const x = i * (barWidth + 2);
          const y = canvas.height - barHeight;

          // Gradient color: Red to toxic yellow
          const grad = ctx.createLinearGradient(0, canvas.height, 0, 0);
          grad.addColorStop(0, '#e11d48');
          grad.addColorStop(1, '#f59e0b');

          ctx.fillStyle = grad;
          ctx.fillRect(x, y, barWidth, barHeight);
        }
      } else {
        // Fallback procedural visualizer
        const numBars = 24;
        const barWidth = canvas.width / numBars - 2;
        const time = Date.now() * 0.008;

        for (let i = 0; i < numBars; i++) {
          const sine = Math.sin(time + i * 0.4);
          const barHeight = Math.max(4, Math.abs(sine) * canvas.height * 0.85);
          ctx.fillStyle = i % 2 === 0 ? '#e11d48' : '#f59e0b';
          ctx.fillRect(i * (barWidth + 2), canvas.height - barHeight, barWidth, barHeight);
        }
      }

      animId = requestAnimationFrame(render);
    };

    render();

    return () => {
      cancelAnimationFrame(animId);
    };
  }, [isPlaying]);

  if (!currentTrack) return null;

  const handleNext = () => {
    const currentIndex = TRACKS_DATA.findIndex((t) => t.id === currentTrack.id);
    const nextTrack = TRACKS_DATA[(currentIndex + 1) % TRACKS_DATA.length];
    playTrack(nextTrack);
  };

  const handlePrev = () => {
    const currentIndex = TRACKS_DATA.findIndex((t) => t.id === currentTrack.id);
    const prevTrack = TRACKS_DATA[(currentIndex - 1 + TRACKS_DATA.length) % TRACKS_DATA.length];
    playTrack(prevTrack);
  };

  const formatSec = (sec: number) => {
    const m = Math.floor(sec / 60);
    const s = Math.floor(sec % 60);
    return `${m}:${s < 10 ? '0' : ''}${s}`;
  };

  return (
    <div className="fixed bottom-0 left-0 right-0 z-40 bg-zinc-950/95 backdrop-blur-lg border-t border-rose-950/80 px-4 py-2.5 shadow-2xl">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-2 md:gap-4">
        {/* Track Info */}
        <div className="flex items-center gap-3 w-full md:w-1/3 min-w-0">
          <div className="relative group flex-shrink-0">
            <img
              src={currentTrack.cover}
              alt={currentTrack.title}
              className="w-12 h-12 rounded object-cover border border-rose-900/60 shadow"
            />
            {isPlaying && (
              <div className="absolute inset-0 bg-rose-950/60 flex items-center justify-center rounded">
                <Flame className="w-5 h-5 text-rose-500 animate-bounce" />
              </div>
            )}
          </div>
          <div className="min-w-0 flex-1">
            <div className="flex items-center gap-2">
              <p className="font-heading text-lg text-white truncate tracking-wide">
                {currentTrack.title}
              </p>
              <span className="text-[10px] font-mono-code text-rose-400 bg-rose-950/60 border border-rose-800/40 px-1 py-0.5 rounded">
                {currentTrack.bpm} BPM
              </span>
            </div>
            <p className="text-xs text-zinc-400 truncate">
              {currentTrack.album} • {currentTrack.year}
            </p>
          </div>
          <button
            type="button"
            title={lang === 'ru' ? 'Смысл трека и текст песни' : 'Track lore & lyrics'}
            onClick={() => setActiveModalTrack(currentTrack)}
            className="p-2 text-zinc-400 hover:text-rose-400 hover:bg-zinc-900 rounded-lg transition-colors cursor-pointer flex-shrink-0"
          >
            <BookOpen className="w-4 h-4" />
          </button>
        </div>

        {/* Player Controls & Scrubber */}
        <div className="flex flex-col items-center w-full md:w-1/3">
          <div className="flex items-center gap-4">
            <button
              type="button"
              onClick={handlePrev}
              className="p-1.5 text-zinc-400 hover:text-white transition-colors cursor-pointer"
              title="Previous Track"
            >
              <SkipBack className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={togglePlayPause}
              className="w-10 h-10 rounded-full bg-rose-600 hover:bg-rose-500 text-white flex items-center justify-center transition-transform hover:scale-105 shadow-lg shadow-rose-900/50 cursor-pointer"
              title={isPlaying ? 'Pause' : 'Play'}
            >
              {isPlaying ? <Pause className="w-5 h-5" /> : <Play className="w-5 h-5 ml-0.5" />}
            </button>
            <button
              type="button"
              onClick={handleNext}
              className="p-1.5 text-zinc-400 hover:text-white transition-colors cursor-pointer"
              title="Next Track"
            >
              <SkipForward className="w-4 h-4" />
            </button>
          </div>

          <div className="flex items-center gap-2 w-full max-w-sm mt-1">
            <span className="text-[10px] font-mono-code text-zinc-400 w-8 text-right">
              {formatSec(currentTime)}
            </span>
            <input
              type="range"
              min={0}
              max={currentTrack.duration}
              value={currentTime}
              onChange={(e) => seekTrack(Number(e.target.value))}
              className="w-full h-1.5 bg-zinc-800 rounded-lg appearance-none cursor-pointer accent-rose-600"
            />
            <span className="text-[10px] font-mono-code text-zinc-400 w-8">
              {formatSec(currentTrack.duration)}
            </span>
          </div>
        </div>

        {/* Visualizer & Volume */}
        <div className="hidden md:flex items-center justify-end gap-3 w-1/3">
          {/* Audio Visualizer Canvas */}
          <div className="w-28 h-7 bg-zinc-900/80 rounded border border-zinc-800 p-1 flex items-center justify-center">
            <canvas ref={canvasRef} width={100} height={22} className="w-full h-full" />
          </div>

          {/* Volume */}
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setVolume(volume > 0 ? 0 : 0.8)}
              className="text-zinc-400 hover:text-white"
            >
              {volume === 0 ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4" />}
            </button>
            <input
              type="range"
              min={0}
              max={1}
              step={0.05}
              value={volume}
              onChange={(e) => setVolume(Number(e.target.value))}
              className="w-20 h-1.5 bg-zinc-800 rounded-lg appearance-none cursor-pointer accent-rose-600"
            />
          </div>
        </div>
      </div>
    </div>
  );
};
