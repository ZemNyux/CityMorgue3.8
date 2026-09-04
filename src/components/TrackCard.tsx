import React from 'react';
import { Track } from '../types';
import { Play, Pause, BookOpen, Flame, Music, Sparkles } from 'lucide-react';
import { useApp } from '../context/AppContext';

interface TrackCardProps {
  track: Track;
  isActive: boolean;
  isPlaying: boolean;
  onPlay: (track: Track) => void;
  onOpenLore: (track: Track) => void;
}

export const TrackCard: React.FC<TrackCardProps> = ({
  track,
  isActive,
  isPlaying,
  onPlay,
  onOpenLore,
}) => {
  const { lang } = useApp();

  const formatDuration = (sec: number) => {
    const m = Math.floor(sec / 60);
    const s = Math.floor(sec % 60);
    return `${m}:${s < 10 ? '0' : ''}${s}`;
  };

  return (
    <div
      id={`track-item-${track.id}`}
      className={`group relative overflow-hidden rounded-xl p-4 transition-all duration-300 border ${
        isActive
          ? 'bg-zinc-900/90 border-rose-600 bloody-glow'
          : 'bg-zinc-900/50 border-zinc-800 hover:border-rose-900/60 hover:bg-zinc-900/80'
      }`}
    >
      {/* Background Accent Gradients */}
      {isActive && (
        <div className="absolute top-0 right-0 w-32 h-32 bg-rose-600/10 rounded-full blur-2xl pointer-events-none" />
      )}

      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        {/* Left: Play button, Cover, Title, Info */}
        <div className="flex items-center gap-3.5 min-w-0 flex-1">
          {/* Cover & Play Overlay */}
          <div className="relative w-16 h-16 rounded-lg overflow-hidden flex-shrink-0 border border-zinc-800 group-hover:border-rose-700/60 transition-colors">
            <img
              src={track.cover}
              alt={track.title}
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
            />
            <button
              type="button"
              id={`play-btn-${track.id}`}
              onClick={() => onPlay(track)}
              aria-label={isActive && isPlaying ? 'Pause Track' : 'Play Track'}
              className="absolute inset-0 bg-black/60 hover:bg-black/40 flex items-center justify-center text-white transition-all cursor-pointer"
            >
              {isActive && isPlaying ? (
                <div className="w-8 h-8 rounded-full bg-rose-600 flex items-center justify-center animate-pulse">
                  <Pause className="w-4 h-4 text-white" />
                </div>
              ) : (
                <div className="w-8 h-8 rounded-full bg-rose-600/90 group-hover:bg-rose-600 group-hover:scale-110 flex items-center justify-center transition-all shadow-lg">
                  <Play className="w-4 h-4 text-white ml-0.5" />
                </div>
              )}
            </button>
          </div>

          {/* Details */}
          <div className="min-w-0 flex-1">
            <div className="flex items-center gap-2 flex-wrap">
              <h3 className="font-heading text-xl text-white tracking-wide group-hover:text-rose-400 transition-colors">
                {track.title}
              </h3>
              {isActive && isPlaying && (
                <span className="flex items-center gap-1 text-[11px] font-mono-code text-rose-400 bg-rose-950/80 px-2 py-0.5 rounded-full border border-rose-800/60 animate-pulse">
                  <Flame className="w-3 h-3 text-rose-500" />
                  {lang === 'ru' ? 'В эфире' : 'Live'}
                </span>
              )}
            </div>

            <p className="text-xs text-zinc-400 mt-0.5 truncate">
              {track.album} • {track.year}
            </p>

            <div className="flex items-center gap-2 mt-2 flex-wrap text-[11px] font-mono-code text-zinc-400">
              <span className="bg-zinc-800/80 px-2 py-0.5 rounded text-zinc-300">
                {track.bpm} BPM
              </span>
              <span className="bg-zinc-800/80 px-2 py-0.5 rounded text-zinc-300">
                {track.key}
              </span>
              <span className="text-zinc-400 flex items-center gap-1">
                <Music className="w-3 h-3 text-rose-500" />
                {formatDuration(track.duration)}
              </span>
            </div>
          </div>
        </div>

        {/* Center: Lyrics Snippet (Desktop) */}
        <div className="hidden lg:block flex-1 max-w-sm px-4 border-l border-zinc-800/80">
          <p className="text-xs italic text-zinc-400 line-clamp-2">
            "{track.lyricsSnippet}"
          </p>
          <p className="text-[10px] text-rose-400/80 mt-1 font-mono-code">
            {lang === 'ru' ? 'Смысл: ' : 'Lore: '} {track.meaning[lang].slice(0, 90)}...
          </p>
        </div>

        {/* Right: Action Buttons */}
        <div className="flex items-center gap-2 w-full sm:w-auto justify-end">
          <button
            type="button"
            onClick={() => onOpenLore(track)}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-zinc-800/80 hover:bg-rose-950/60 text-zinc-300 hover:text-rose-300 border border-zinc-700 hover:border-rose-800/60 text-xs font-medium transition-colors cursor-pointer"
          >
            <BookOpen className="w-3.5 h-3.5 text-rose-500" />
            <span>{lang === 'ru' ? 'История & Текст' : 'Lore & Lyrics'}</span>
          </button>

          <button
            type="button"
            onClick={() => onPlay(track)}
            className={`flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer ${
              isActive && isPlaying
                ? 'bg-rose-600 text-white shadow-lg shadow-rose-900/50'
                : 'bg-zinc-800 hover:bg-zinc-700 text-zinc-200'
            }`}
          >
            {isActive && isPlaying ? (
              <>
                <Pause className="w-3.5 h-3.5" />
                <span>{lang === 'ru' ? 'Пауза' : 'Pause'}</span>
              </>
            ) : (
              <>
                <Play className="w-3.5 h-3.5 ml-0.5" />
                <span>{lang === 'ru' ? 'Слушать' : 'Listen'}</span>
              </>
            )}
          </button>
        </div>
      </div>
    </div>
  );
};
