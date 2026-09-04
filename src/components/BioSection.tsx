import React, { useState } from 'react';
import { BIO_CHAPTERS, MEMBERS_DATA } from '../data/bioData';
import { useApp } from '../context/AppContext';
import { Flame, Skull, Quote, Disc, ArrowRight, UserCheck, Play, Sparkles } from 'lucide-react';
import { TRACKS_DATA } from '../data/tracksData';
import { audioEngine } from '../audio/audioEngine';

export const BioSection: React.FC = () => {
  const { lang, playTrack, setActiveTab } = useApp();
  const [selectedMember, setSelectedMember] = useState<string>('zillakami');

  const currentMember = MEMBERS_DATA.find((m) => m.id === selectedMember) || MEMBERS_DATA[0];

  return (
    <section className="space-y-12">
      {/* Hero Banner */}
      <div className="relative overflow-hidden rounded-3xl bg-gradient-to-b from-rose-950/40 via-zinc-950 to-zinc-950 border border-rose-900/40 p-6 sm:p-12">
        <div className="max-w-4xl relative z-10 space-y-4">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-rose-900/60 border border-rose-600/50 text-rose-300 text-xs font-mono-code tracking-wider">
            <Flame className="w-3.5 h-3.5 text-rose-500 animate-pulse" />
            <span>HIKARI-ULTRA OFFICIAL ARCHIVE</span>
          </div>

          <h1 className="font-heading text-5xl sm:text-7xl text-white tracking-wider leading-none">
            CITY MORGUE
          </h1>
          <p className="font-heading text-2xl sm:text-3xl text-rose-500 tracking-wide">
            {lang === 'ru' ? 'АНТОЛОГИЯ TRAP METAL (2016 — 2024)' : 'TRAP METAL ANTHOLOGY (2016 — 2024)'}
          </p>

          <p className="text-zinc-300 text-sm sm:text-base leading-relaxed max-w-2xl">
            {lang === 'ru'
              ? 'От подпольных бруклинских сквотов и запрещенного на YouTube клипа "Shinners13" до многотысячных мошпитов на аренах и финального прощального альбома "My Bloody America". Полная история взлета, философии и распада легендарного дуэта.'
              : 'From derelict Brooklyn squats and the notorious banned "Shinners13" visual to thunderous arena circle pits and their farewell opus "My Bloody America". The complete chronicle of rise, philosophy, and disbandment.'}
          </p>

          <div className="flex flex-wrap items-center gap-3 pt-2">
            <button
              type="button"
              onClick={() => {
                audioEngine.playGunCock();
                setActiveTab('music');
              }}
              className="px-6 py-3 rounded-xl bg-rose-600 hover:bg-rose-500 text-white font-heading text-lg tracking-wider transition-transform hover:scale-102 cursor-pointer shadow-lg shadow-rose-950/60 flex items-center gap-2"
            >
              <Play className="w-4 h-4 ml-0.5" />
              <span>{lang === 'ru' ? 'СЛУШАТЬ ТРЕКИ' : 'LISTEN TO TRACKS'}</span>
            </button>
            <button
              type="button"
              onClick={() => {
                audioEngine.playGunCock();
                setActiveTab('merch');
              }}
              className="px-6 py-3 rounded-xl bg-zinc-900 hover:bg-zinc-800 text-zinc-200 border border-zinc-800 font-heading text-lg tracking-wider transition-colors cursor-pointer flex items-center gap-2"
            >
              <span>{lang === 'ru' ? 'КАТАЛОГ МЕРЧА' : 'MERCH STORE'}</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Decorative backdrop glow */}
        <div className="absolute -right-20 -bottom-20 w-96 h-96 bg-rose-600/10 rounded-full blur-3xl pointer-events-none" />
      </div>

      {/* Band Members Interactive Showcase (Портреты и профили реперов) */}
      <div className="space-y-6">
        <div className="flex items-center justify-between border-b border-zinc-800 pb-3">
          <h2 className="font-heading text-3xl sm:text-4xl text-white flex items-center gap-2">
            <UserCheck className="w-6 h-6 text-rose-500" />
            {lang === 'ru' ? 'УЧАСТНИКИ & СОЛЬНЫЕ ЭПОХИ' : 'MEMBERS & SOLO ERAS'}
          </h2>
          <span className="text-xs font-mono-code text-zinc-400">
            ZillaKami • SosMula • Thraxx
          </span>
        </div>

        {/* Member Selector Tabs */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          {MEMBERS_DATA.map((member) => (
            <button
              key={member.id}
              type="button"
              onClick={() => {
                audioEngine.playGunCock();
                setSelectedMember(member.id);
              }}
              className={`flex items-center gap-3.5 p-3.5 rounded-xl border text-left transition-all cursor-pointer ${
                selectedMember === member.id
                  ? 'bg-rose-950/60 border-rose-500 bloody-glow'
                  : 'bg-zinc-900/60 border-zinc-800 hover:bg-zinc-900 text-zinc-400'
              }`}
            >
              <img
                src={member.photo}
                alt={member.alias}
                className="w-12 h-12 rounded-lg object-cover border border-zinc-700"
              />
              <div className="min-w-0">
                <h3 className="font-heading text-lg text-white truncate">{member.alias}</h3>
                <p className="text-[11px] text-zinc-400 truncate">{member.name}</p>
              </div>
            </button>
          ))}
        </div>

        {/* Selected Member Detail View */}
        <div className="p-6 sm:p-8 rounded-2xl bg-zinc-900/80 border border-zinc-800 space-y-6">
          <div className="flex flex-col md:flex-row gap-6 items-start">
            <img
              src={currentMember.photo}
              alt={currentMember.alias}
              className="w-full md:w-56 h-64 rounded-xl object-cover border border-rose-900/60 shadow-xl"
            />
            <div className="space-y-3 flex-1">
              <div className="flex items-center justify-between flex-wrap gap-2">
                <div>
                  <h3 className="font-heading text-3xl sm:text-4xl text-white">
                    {currentMember.alias}
                  </h3>
                  <p className="text-xs font-mono-code text-rose-400">
                    {currentMember.name} • {currentMember.origin}
                  </p>
                </div>
                <span className="px-3 py-1 rounded-full bg-zinc-800 text-zinc-300 font-mono-code text-xs">
                  {currentMember.role}
                </span>
              </div>

              {/* Bio text */}
              <p className="text-xs sm:text-sm text-zinc-300 leading-relaxed">
                {currentMember.bio[lang]}
              </p>

              {/* Signature style */}
              <div className="bg-zinc-950 p-3 rounded-lg border border-zinc-800 text-xs text-zinc-300">
                <span className="font-mono-code text-zinc-400 uppercase block mb-1">
                  {lang === 'ru' ? 'Фирменный стиль & Атрибуты:' : 'Signature Aesthetic:'}
                </span>
                {currentMember.signatureStyle}
              </div>

              {/* Solo Era / После распада */}
              <div className="bg-rose-950/30 p-3.5 rounded-lg border border-rose-900/40 text-xs text-zinc-200">
                <span className="font-mono-code text-rose-400 uppercase font-bold block mb-1">
                  {lang === 'ru' ? 'Сольный путь & Настоящее время:' : 'Solo Era & Post-Split:'}
                </span>
                {currentMember.soloEra[lang]}
              </div>

              {/* Quotes */}
              <div className="space-y-1 pt-1">
                {currentMember.quotes.map((q, idx) => (
                  <p key={idx} className="text-xs italic text-zinc-400 flex items-center gap-1.5">
                    <Quote className="w-3 h-3 text-rose-500 flex-shrink-0" />
                    "{q}"
                  </p>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Chapters Timeline (Хроника от начала до конца) */}
      <div className="space-y-8">
        <div className="border-b border-zinc-800 pb-3">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-rose-950/40 border border-rose-800/40 text-rose-400 text-xs font-mono-code mb-2">
            <Skull className="w-3.5 h-3.5" />
            <span>FULL CHRONICLE & TIMELINE</span>
          </div>
          <h2 className="font-heading text-3xl sm:text-4xl text-white tracking-wider">
            {lang === 'ru' ? 'ПОЛНАЯ ИСТОРИЯ CITY MORGUE' : 'THE FULL CITY MORGUE HISTORY'}
          </h2>
        </div>

        <div className="space-y-6">
          {BIO_CHAPTERS.map((chapter, index) => (
            <div
              key={chapter.id}
              className="p-6 sm:p-8 rounded-2xl bg-zinc-900/50 border border-zinc-800/80 hover:border-rose-900/60 transition-all space-y-4"
            >
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-zinc-800/80 pb-3">
                <div>
                  <span className="text-xs font-mono-code text-rose-500 font-bold tracking-wider">
                    {chapter.period}
                  </span>
                  <h3 className="font-heading text-2xl sm:text-3xl text-white tracking-wide mt-0.5">
                    {chapter.title[lang]}
                  </h3>
                </div>
                <span className="text-xs font-mono-code text-zinc-400">
                  {chapter.subtitle[lang]}
                </span>
              </div>

              {/* Paragraphs */}
              <div className="space-y-3 text-xs sm:text-sm text-zinc-300 leading-relaxed">
                {chapter.paragraphs[lang].map((p, pIdx) => (
                  <p key={pIdx}>{p}</p>
                ))}
              </div>

              {/* Quote if present */}
              {chapter.quote && (
                <div className="p-4 rounded-xl bg-zinc-950 border border-zinc-800/80 italic text-xs sm:text-sm text-zinc-300 flex items-start gap-2.5">
                  <Quote className="w-4 h-4 text-rose-500 flex-shrink-0 mt-0.5" />
                  <div>
                    <p>"{chapter.quote.text}"</p>
                    <span className="font-mono-code text-xs text-rose-400 not-italic block mt-1">
                      — {chapter.quote.author}
                    </span>
                  </div>
                </div>
              )}

              {/* Highlighted tracks in this era */}
              {chapter.highlightedTracks.length > 0 && (
                <div className="pt-2 flex items-center gap-2 flex-wrap text-xs">
                  <span className="font-mono-code text-zinc-400">
                    {lang === 'ru' ? 'Ключевые треки эпохи:' : 'Key Tracks of this Era:'}
                  </span>
                  {chapter.highlightedTracks.map((trId) => {
                    const trackObj = TRACKS_DATA.find((t) => t.id === trId);
                    if (!trackObj) return null;
                    return (
                      <button
                        key={trId}
                        type="button"
                        onClick={() => {
                          audioEngine.playGunCock();
                          playTrack(trackObj);
                        }}
                        className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-zinc-800/90 hover:bg-rose-600 text-zinc-200 hover:text-white transition-colors cursor-pointer font-mono-code"
                      >
                        <Play className="w-3 h-3" />
                        <span>{trackObj.title}</span>
                      </button>
                    );
                  })}
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
