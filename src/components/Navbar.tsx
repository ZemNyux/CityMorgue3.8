import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { ShoppingBag, Flame, Disc, Radio, ShieldAlert, Calendar, Menu, X, Volume2 } from 'lucide-react';
import { audioEngine } from '../audio/audioEngine';

export const Navbar: React.FC = () => {
  const { lang, setLang, activeTab, setActiveTab, cart, setIsCartOpen } = useApp();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navItems = [
    { id: 'bio', label: lang === 'ru' ? 'Биография' : 'Biography', icon: Flame },
    { id: 'music', label: lang === 'ru' ? 'Треки & Плеер' : 'Tracks & Player', icon: Disc },
    { id: 'concerts', label: lang === 'ru' ? 'Концерты & Медиа' : 'Tours & Media', icon: Calendar },
    { id: 'merch', label: lang === 'ru' ? 'Мерч & Магазин' : 'Merch Store', icon: ShoppingBag },
    { id: 'checkout', label: lang === 'ru' ? 'Оформление' : 'Checkout', icon: Radio },
    { id: 'admin', label: lang === 'ru' ? 'Админка' : 'Admin Panel', icon: ShieldAlert },
  ] as const;

  const handleNavClick = (tabId: typeof navItems[number]['id']) => {
    audioEngine.playGunCock();
    setActiveTab(tabId);
    setMobileMenuOpen(false);
  };

  return (
    <header className="sticky top-0 z-40 bg-zinc-950/90 backdrop-blur-md border-b border-rose-950/40">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-18">
          {/* Logo & Brand */}
          <div
            onClick={() => handleNavClick('bio')}
            className="flex items-center gap-3 cursor-pointer group"
          >
            <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-rose-700 to-zinc-900 border border-rose-500/50 flex items-center justify-center font-heading text-2xl font-black text-white shadow-lg shadow-rose-950/50 group-hover:scale-105 transition-transform">
              CM
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="font-heading text-2xl tracking-wider text-zinc-100 group-hover:text-rose-500 transition-colors">
                  CITY MORGUE
                </span>
                <span className="text-[10px] font-mono-code uppercase px-1.5 py-0.5 rounded bg-rose-950/80 text-rose-300 border border-rose-800/40">
                  HIKARI-ULTRA
                </span>
              </div>
              <p className="text-[11px] text-zinc-400 font-mono-code -mt-1 hidden sm:block">
                ZillaKami × SosMula × Thraxx • Trap Metal Archive
              </p>
            </div>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-1 lg:gap-2">
            {navItems.map((item) => {
              const Icon = item.icon;
              const isActive = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  id={`nav-tab-${item.id}`}
                  onClick={() => handleNavClick(item.id)}
                  className={`flex items-center gap-2 px-3 py-2 rounded-md text-sm font-medium transition-all cursor-pointer ${
                    isActive
                      ? 'bg-rose-950/70 text-rose-400 border border-rose-800/50 bloody-glow'
                      : 'text-zinc-400 hover:text-zinc-100 hover:bg-zinc-900'
                  }`}
                >
                  <Icon className={`w-4 h-4 ${isActive ? 'text-rose-500' : 'text-zinc-500'}`} />
                  <span>{item.label}</span>
                </button>
              );
            })}
          </nav>

          {/* Right Actions: Lang Switcher, Cart button, Gun Cock FX, Mobile toggle */}
          <div className="flex items-center gap-2.5">
            {/* Lang switch */}
            <div className="flex items-center bg-zinc-900 border border-zinc-800 rounded-lg p-0.5">
              <button
                type="button"
                id="lang-btn-ru"
                onClick={() => setLang('ru')}
                className={`px-2 py-1 text-xs font-mono-code font-bold rounded ${
                  lang === 'ru' ? 'bg-rose-600 text-white' : 'text-zinc-400 hover:text-zinc-200'
                }`}
              >
                RU
              </button>
              <button
                type="button"
                id="lang-btn-en"
                onClick={() => setLang('en')}
                className={`px-2 py-1 text-xs font-mono-code font-bold rounded ${
                  lang === 'en' ? 'bg-rose-600 text-white' : 'text-zinc-400 hover:text-zinc-200'
                }`}
              >
                EN
              </button>
            </div>

            {/* Sound FX Button */}
            <button
              type="button"
              title={lang === 'ru' ? 'Звуковой эффект спуска затвора' : 'Play Gun Cock Sound FX'}
              onClick={() => audioEngine.playGunCock()}
              className="p-2 rounded-lg bg-zinc-900 border border-zinc-800 text-zinc-400 hover:text-rose-400 hover:border-rose-900 transition-colors cursor-pointer"
            >
              <Volume2 className="w-4 h-4" />
            </button>

            {/* Cart Button */}
            <button
              type="button"
              id="open-cart-btn"
              onClick={() => {
                audioEngine.playGunCock();
                setIsCartOpen(true);
              }}
              className="relative flex items-center gap-2 px-3 py-2 rounded-lg bg-rose-600/90 hover:bg-rose-600 text-white font-medium text-sm transition-colors cursor-pointer shadow-lg shadow-rose-950/40"
            >
              <ShoppingBag className="w-4 h-4" />
              <span className="hidden sm:inline">${cart.getTotal().toFixed(0)}</span>
              {cart.getItemCount() > 0 && (
                <span className="absolute -top-1.5 -right-1.5 w-5 h-5 rounded-full bg-amber-400 text-zinc-950 font-bold text-xs flex items-center justify-center animate-pulse">
                  {cart.getItemCount()}
                </span>
              )}
            </button>

            {/* Mobile Menu Toggle */}
            <button
              type="button"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="md:hidden p-2 rounded-lg bg-zinc-900 border border-zinc-800 text-zinc-300 hover:text-white"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile dropdown */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-zinc-950 border-b border-rose-950/60 px-4 py-3 space-y-1">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                onClick={() => handleNavClick(item.id)}
                className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium ${
                  isActive ? 'bg-rose-950/80 text-rose-400 border border-rose-800/40' : 'text-zinc-400 hover:bg-zinc-900'
                }`}
              >
                <Icon className="w-4 h-4 text-rose-500" />
                <span>{item.label}</span>
              </button>
            );
          })}
        </div>
      )}
    </header>
  );
};
