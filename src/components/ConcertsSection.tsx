import React, { useState } from 'react';
import { CONCERTS_DATA } from '../data/toursData';
import { ContentSlider } from './ContentSlider';
import { useApp } from '../context/AppContext';
import { Flame, Calendar, MapPin, Users, Skull, Sparkles } from 'lucide-react';

export const ConcertsSection: React.FC = () => {
  const { lang } = useApp();
  const [filterType, setFilterType] = useState<'all' | 'joint' | 'solo'>('all');

  const filteredConcerts = CONCERTS_DATA.filter((c) => {
    if (filterType === 'solo') return c.tour.toLowerCase().includes('solo') || c.tour.toLowerCase().includes('sosmula');
    if (filterType === 'joint') return !c.tour.toLowerCase().includes('solo') && !c.tour.toLowerCase().includes('sosmula');
    return true;
  });

  return (
    <section className="space-y-10">
      {/* Slider */}
      <ContentSlider />

      {/* Concerts & Live Shows Catalog */}
      <div className="space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-zinc-800 pb-4">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-rose-950/50 border border-rose-800/40 text-rose-400 text-xs font-mono-code mb-2">
              <Skull className="w-3.5 h-3.5" />
              <span>LIVE CARNAGE & ARCHIVE</span>
            </div>
            <h2 className="font-heading text-3xl sm:text-4xl text-white tracking-wider">
              {lang === 'ru' ? 'СОВМЕСТНЫЕ И СОЛЬНЫЕ КОНЦЕРТЫ' : 'JOINT & SOLO CONCERTS'}
            </h2>
          </div>

          {/* Filter Pills */}
          <div className="flex items-center gap-2 bg-zinc-900 p-1 rounded-xl border border-zinc-800">
            <button
              type="button"
              onClick={() => setFilterType('all')}
              className={`px-3 py-1.5 rounded-lg text-xs font-mono-code font-bold transition-colors cursor-pointer ${
                filterType === 'all'
                  ? 'bg-rose-600 text-white'
                  : 'text-zinc-400 hover:text-white'
              }`}
            >
              {lang === 'ru' ? 'Все туры' : 'All Tours'}
            </button>
            <button
              type="button"
              onClick={() => setFilterType('joint')}
              className={`px-3 py-1.5 rounded-lg text-xs font-mono-code font-bold transition-colors cursor-pointer ${
                filterType === 'joint'
                  ? 'bg-rose-600 text-white'
                  : 'text-zinc-400 hover:text-white'
              }`}
            >
              {lang === 'ru' ? 'Совместные City Morgue' : 'Joint City Morgue'}
            </button>
            <button
              type="button"
              onClick={() => setFilterType('solo')}
              className={`px-3 py-1.5 rounded-lg text-xs font-mono-code font-bold transition-colors cursor-pointer ${
                filterType === 'solo'
                  ? 'bg-rose-600 text-white'
                  : 'text-zinc-400 hover:text-white'
              }`}
            >
              {lang === 'ru' ? 'Сольные сеты' : 'Solo Sets'}
            </button>
          </div>
        </div>

        {/* Concerts Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {filteredConcerts.map((concert) => (
            <div
              key={concert.id}
              className="p-5 rounded-xl bg-zinc-900/60 border border-zinc-800 hover:border-rose-900/80 transition-all space-y-3"
            >
              <div className="flex items-start justify-between gap-2">
                <div>
                  <span className="text-[11px] font-mono-code text-rose-400 font-bold block mb-1">
                    {concert.date}
                  </span>
                  <h3 className="font-heading text-2xl text-white tracking-wide">
                    {concert.tour}
                  </h3>
                </div>
                <span
                  className={`px-2.5 py-1 rounded text-[10px] font-mono-code font-bold uppercase ${
                    concert.status === 'legendary'
                      ? 'bg-rose-600 text-white shadow-md shadow-rose-900/50'
                      : concert.status === 'sold-out'
                      ? 'bg-amber-500 text-zinc-950'
                      : 'bg-zinc-800 text-zinc-300'
                  }`}
                >
                  {concert.status}
                </span>
              </div>

              <div className="flex items-center gap-4 text-xs text-zinc-400 font-mono-code">
                <span className="flex items-center gap-1">
                  <MapPin className="w-3.5 h-3.5 text-rose-500" />
                  {concert.venue}, {concert.city} ({concert.country})
                </span>
                <span className="flex items-center gap-1">
                  <Users className="w-3.5 h-3.5 text-zinc-500" />
                  {concert.attendance}
                </span>
              </div>

              <p className="text-xs sm:text-sm text-zinc-300 bg-zinc-950/70 p-3 rounded-lg border border-zinc-800/80 leading-relaxed">
                {concert.recap[lang]}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
