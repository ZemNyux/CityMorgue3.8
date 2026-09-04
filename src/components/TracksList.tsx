import React, { useState, useMemo } from 'react';
import { TRACKS_DATA, ALBUMS_DATA } from '../data/tracksData';
import { Track } from '../types';
import { TrackCard } from './TrackCard';
import { useApp } from '../context/AppContext';
import { RadixModal } from './RadixDialog';
import { Search, Flame, Disc, Music2, Quote, BookOpen, Play } from 'lucide-react';

export const TracksList: React.FC = () => {
  const { lang, currentTrack, isPlaying, playTrack, togglePlayPause } = useApp();
  const [selectedAlbum, setSelectedAlbum] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [loreModalTrack, setLoreModalTrack] = useState<Track | null>(null);

  // Filter tracks by album and search term
  const filteredTracks = useMemo(() => {
    return TRACKS_DATA.filter((track) => {
      const matchesAlbum =
        selectedAlbum === 'all' ||
        track.album.toLowerCase().includes(selectedAlbum.toLowerCase());

      const cleanQuery = searchQuery.toLowerCase().trim();
      const matchesSearch =
        !cleanQuery ||
        track.title.toLowerCase().includes(cleanQuery) ||
        track.album.toLowerCase().includes(cleanQuery) ||
        track.lyricsSnippet.toLowerCase().includes(cleanQuery) ||
        track.tags.some((t) => t.toLowerCase().includes(cleanQuery));

      return matchesAlbum && matchesSearch;
    });
  }, [selectedAlbum, searchQuery]);

  const handlePlayToggle = (track: Track) => {
    if (currentTrack?.id === track.id) {
      togglePlayPause();
    } else {
      playTrack(track);
    }
  };

  return (
    <section className="space-y-8">
      {/* Header Banner */}
      <div className="relative overflow-hidden rounded-2xl bg-gradient-to-r from-zinc-950 via-rose-950/40 to-zinc-950 border border-rose-950/60 p-6 sm:p-8">
        <div className="max-w-3xl relative z-10">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-rose-900/40 border border-rose-700/50 text-rose-300 text-xs font-mono-code mb-3">
            <Flame className="w-3.5 h-3.5 text-rose-500" />
            <span>DISCOGRAPHY & INTERACTIVE AUDIO ENGINE</span>
          </div>
          <h2 className="font-heading text-4xl sm:text-5xl text-white tracking-wider">
            {lang === 'ru' ? 'ДИСКОГРАФИЯ & АУДИОПЛЕЕР' : 'DISCOGRAPHY & AUDIO PLAYER'}
          </h2>
          <p className="text-zinc-300 text-sm sm:text-base mt-2 leading-relaxed">
            {lang === 'ru'
              ? 'Полная антология боевиков City Morgue от взрывного "Shinners13" до апокалиптичного "Skull Bash". Нажмите на кнопку воспроизведения на любом треке, чтобы моментально запустить прослушивание через встроенный аудио-движок.'
              : 'The complete canon of City Morgue bangers from the notorious "Shinners13" to apocalyptic "Skull Bash". Click play on any track to trigger instantaneous playback via the built-in trap-metal engine.'}
          </p>
        </div>
      </div>

      {/* Albums Showcase Cards */}
      <div>
        <div className="flex items-center justify-between mb-4">
          <h3 className="font-heading text-2xl text-zinc-100 flex items-center gap-2">
            <Disc className="w-5 h-5 text-rose-500" />
            {lang === 'ru' ? 'СТУДИЙНЫЕ АЛЬБОМЫ' : 'STUDIO ALBUMS'}
          </h3>
          <span className="text-xs text-zinc-400 font-mono-code">
            {ALBUMS_DATA.length} {lang === 'ru' ? 'релизов' : 'releases'}
          </span>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3">
          {ALBUMS_DATA.map((album) => (
            <div
              key={album.id}
              onClick={() => setSelectedAlbum(album.title)}
              className={`group cursor-pointer rounded-xl p-3 border transition-all duration-300 ${
                selectedAlbum.toLowerCase() === album.title.toLowerCase()
                  ? 'bg-rose-950/60 border-rose-500 bloody-glow'
                  : 'bg-zinc-900/60 border-zinc-800 hover:border-rose-900 hover:bg-zinc-900'
              }`}
            >
              <div className="aspect-square rounded-lg overflow-hidden mb-2 relative">
                <img
                  src={album.cover}
                  alt={album.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform"
                />
                <span className="absolute bottom-1.5 right-1.5 px-1.5 py-0.5 rounded bg-black/80 font-mono-code text-[10px] text-zinc-300">
                  {album.year}
                </span>
              </div>
              <h4 className="font-heading text-sm text-white truncate group-hover:text-rose-400">
                {album.title}
              </h4>
              <p className="text-[11px] text-zinc-400 truncate mt-0.5">
                {album.releaseDate}
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* Filter and Search Bar */}
      <div className="flex flex-col sm:flex-row items-center justify-between gap-4 bg-zinc-900/60 p-4 rounded-xl border border-zinc-800">
        {/* Album filter tabs */}
        <div className="flex items-center gap-1.5 flex-wrap w-full sm:w-auto">
          <button
            type="button"
            onClick={() => setSelectedAlbum('all')}
            className={`px-3 py-1.5 rounded-lg text-xs font-medium font-mono-code transition-colors cursor-pointer ${
              selectedAlbum === 'all'
                ? 'bg-rose-600 text-white'
                : 'bg-zinc-800 text-zinc-400 hover:text-white'
            }`}
          >
            {lang === 'ru' ? 'Все треки' : 'All Tracks'}
          </button>
          {ALBUMS_DATA.map((a) => (
            <button
              key={a.id}
              type="button"
              onClick={() => setSelectedAlbum(a.title)}
              className={`px-2.5 py-1.5 rounded-lg text-xs font-mono-code transition-colors cursor-pointer ${
                selectedAlbum.toLowerCase() === a.title.toLowerCase()
                  ? 'bg-rose-600 text-white'
                  : 'bg-zinc-800 text-zinc-400 hover:text-white'
              }`}
            >
              {a.title.replace('City Morgue ', '')}
            </button>
          ))}
        </div>

        {/* Search input */}
        <div className="relative w-full sm:w-64">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-zinc-500" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder={lang === 'ru' ? 'Поиск трека или текста...' : 'Search track or lyrics...'}
            className="w-full bg-zinc-950 border border-zinc-800 rounded-lg pl-9 pr-3 py-1.5 text-xs text-white placeholder-zinc-500 focus:outline-none focus:border-rose-600"
          />
        </div>
      </div>

      {/* Tracks List using data.map */}
      <div className="space-y-3" id="tracks-list-container">
        {filteredTracks.length > 0 ? (
          filteredTracks.map((track) => (
            <TrackCard
              key={track.id}
              track={track}
              isActive={currentTrack?.id === track.id}
              isPlaying={isPlaying}
              onPlay={handlePlayToggle}
              onOpenLore={(t) => setLoreModalTrack(t)}
            />
          ))
        ) : (
          <div className="p-12 text-center bg-zinc-900/40 rounded-xl border border-zinc-800">
            <Music2 className="w-8 h-8 text-zinc-600 mx-auto mb-2" />
            <p className="text-zinc-400 text-sm">
              {lang === 'ru' ? 'Треки по вашему запросу не найдены' : 'No tracks matching your query'}
            </p>
          </div>
        )}
      </div>

      {/* Radix UI Dialog Modal for Track Lore & Lyrics */}
      {loreModalTrack && (
        <RadixModal
          isOpen={!!loreModalTrack}
          onClose={() => setLoreModalTrack(null)}
          title={`${loreModalTrack.title} — Lore & Lyrics`}
          description={`${loreModalTrack.album} (${loreModalTrack.year}) • ${loreModalTrack.bpm} BPM`}
        >
          <div className="space-y-6">
            {/* Header Audio Quick-Trigger */}
            <div className="flex items-center justify-between p-3 rounded-lg bg-zinc-950 border border-zinc-800">
              <div className="flex items-center gap-3">
                <img
                  src={loreModalTrack.cover}
                  alt={loreModalTrack.title}
                  className="w-12 h-12 rounded object-cover"
                />
                <div>
                  <h4 className="font-heading text-lg text-white">{loreModalTrack.title}</h4>
                  <p className="text-xs text-zinc-400 font-mono-code">{loreModalTrack.key} • {loreModalTrack.bpm} BPM</p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => {
                  playTrack(loreModalTrack);
                }}
                className="flex items-center gap-2 px-3.5 py-1.5 rounded-lg bg-rose-600 hover:bg-rose-500 text-white text-xs font-bold transition-colors cursor-pointer"
              >
                <Play className="w-3.5 h-3.5" />
                <span>{lang === 'ru' ? 'Включить трек' : 'Play Track'}</span>
              </button>
            </div>

            {/* Songwriting History (История создания) */}
            <div className="space-y-2">
              <h5 className="text-sm font-bold text-rose-400 flex items-center gap-2 uppercase tracking-wide">
                <BookOpen className="w-4 h-4" />
                {lang === 'ru' ? 'История написания и студийный контекст' : 'Songwriting History & Studio Context'}
              </h5>
              <p className="text-xs sm:text-sm text-zinc-300 leading-relaxed bg-zinc-950/60 p-4 rounded-lg border border-zinc-800">
                {loreModalTrack.writeLore[lang]}
              </p>
            </div>

            {/* Track Meaning (Смысл трека) */}
            <div className="space-y-2">
              <h5 className="text-sm font-bold text-amber-400 flex items-center gap-2 uppercase tracking-wide">
                <Flame className="w-4 h-4" />
                {lang === 'ru' ? 'Смысл трека и посыл' : 'Core Theme & Lyrical Meaning'}
              </h5>
              <p className="text-xs sm:text-sm text-zinc-300 leading-relaxed bg-zinc-950/60 p-4 rounded-lg border border-zinc-800">
                {loreModalTrack.meaning[lang]}
              </p>
            </div>

            {/* Full Lyrics (Полный текст) */}
            <div className="space-y-2">
              <h5 className="text-sm font-bold text-zinc-300 flex items-center gap-2 uppercase tracking-wide">
                <Quote className="w-4 h-4 text-rose-500" />
                {lang === 'ru' ? 'Полный текст песни' : 'Complete Song Lyrics'}
              </h5>
              <pre className="text-xs font-mono-code text-zinc-300 bg-zinc-950 p-4 rounded-lg border border-zinc-800 overflow-x-auto whitespace-pre-wrap leading-relaxed max-h-60 overflow-y-auto">
                {loreModalTrack.fullLyrics}
              </pre>
            </div>
          </div>
        </RadixModal>
      )}
    </section>
  );
};
