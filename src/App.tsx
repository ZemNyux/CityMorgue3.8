import React from 'react';
import { AppProvider, useApp } from './context/AppContext';
import { Navbar } from './components/Navbar';
import { AudioPlayerBar } from './components/AudioPlayerBar';
import { BioSection } from './components/BioSection';
import { TracksList } from './components/TracksList';
import { ProductList } from './components/ProductList';
import { ConcertsSection } from './components/ConcertsSection';
import { AdminPanel } from './components/AdminPanel';
import { CheckoutPage } from './components/CheckoutPage';
import { CartDrawer } from './components/CartDrawer';
import { ToastContainer } from './components/ToastContainer';
import { Skull, Flame, Shield, Disc3, ExternalLink } from 'lucide-react';

const MainContent: React.FC = () => {
  const { activeTab, lang } = useApp();

  return (
    <main className="min-h-screen bg-zinc-950 text-zinc-100 flex flex-col justify-between selection:bg-rose-600 selection:text-white">
      {/* Top Navigation */}
      <Navbar />

      {/* Primary Page Canvas */}
      <div className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 pt-24 pb-36">
        {activeTab === 'bio' && <BioSection />}
        {activeTab === 'music' && <TracksList />}
        {activeTab === 'merch' && <ProductList />}
        {activeTab === 'concerts' && <ConcertsSection />}
        {activeTab === 'admin' && <AdminPanel />}
        {activeTab === 'checkout' && <CheckoutPage />}
      </div>

      {/* Cart Drawer */}
      <CartDrawer />

      {/* Toast Notifications */}
      <ToastContainer />

      {/* Persistent Audio Engine & Player Bar */}
      <AudioPlayerBar />

      {/* Footer */}
      <footer className="border-t border-zinc-900 bg-black/90 py-10 px-4 text-xs font-mono-code text-zinc-500 mb-20">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-lg bg-rose-950/80 border border-rose-700 flex items-center justify-center text-rose-500">
              <Skull className="w-4 h-4" />
            </div>
            <div>
              <span className="text-white font-heading text-lg tracking-wider block">
                CITY MORGUE // HIKARI-ULTRA
              </span>
              <p className="text-[11px] text-zinc-600">
                {lang === 'ru'
                  ? 'Неофициальная фанатская антология и интерактивный архив (2016 — 2024)'
                  : 'Unofficial tribute anthology & interactive archive (2016 — 2024)'}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-6 text-zinc-400">
            <span className="flex items-center gap-1.5 hover:text-white transition-colors">
              <Flame className="w-3.5 h-3.5 text-rose-500" />
              ZillaKami (Dog Boy)
            </span>
            <span className="flex items-center gap-1.5 hover:text-white transition-colors">
              <Disc3 className="w-3.5 h-3.5 text-rose-500" />
              SosMula (2200 / Sleez)
            </span>
            <span className="flex items-center gap-1.5 hover:text-white transition-colors">
              <Shield className="w-3.5 h-3.5 text-rose-500" />
              Hikari-Ultra
            </span>
          </div>

          <p className="text-zinc-600 text-[10px]">
            &copy; 2026 CITY MORGUE ARCHIVE. ALL RIGHTS BELONG TO RESPECTIVE ARTISTS.
          </p>
        </div>
      </footer>
    </main>
  );
};

export default function App() {
  return (
    <AppProvider>
      <MainContent />
    </AppProvider>
  );
}
