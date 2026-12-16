import React, { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { PageId } from '../types/learning';

interface NavbarProps {
  activePage: PageId;
  onSelectPage: (page: PageId) => void;
  onOpenQuiz: () => void;
}

const NAV_ITEMS: { id: PageId; label: string }[] = [
  { id: 'beranda', label: 'Beranda' },
  { id: 'cp-tp', label: 'CP & TP' },
  { id: 'petunjuk', label: 'Petunjuk' },
  { id: 'materi', label: 'Materi & Lab' },
  { id: 'laporan', label: 'Laporan' },
];

export const Navbar: React.FC<NavbarProps> = ({
  activePage,
  onSelectPage,
  onOpenQuiz,
}) => {
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleNavClick = (id: PageId) => {
    setMobileOpen(false);
    onSelectPage(id);
  };

  return (
    <header className="sticky top-0 z-40 bg-gradient-to-r from-sky-50 via-white to-amber-50 backdrop-blur border-b-4 border-amber-300 no-print">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-8">
        <button
          type="button"
          onClick={() => handleNavClick('beranda')}
          className="font-display text-lg font-bold tracking-tight text-sky-800 whitespace-nowrap shrink-0 hover:text-amber-600 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-600 rounded"
        >
          Lab Bunyi &amp; Cahaya
        </button>

        <nav
          aria-label="Navigasi Utama"
          className="hidden md:flex items-center gap-6 text-sm font-semibold text-slate-700"
        >
          {NAV_ITEMS.map((item) => {
            const isActive = activePage === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handleNavClick(item.id)}
                className={`py-1.5 whitespace-nowrap shrink-0 border-b-[3px] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-600 ${
                  isActive
                    ? 'border-amber-500 text-sky-900 font-bold'
                    : 'border-transparent hover:text-sky-700 hover:border-sky-400'
                }`}
              >
                {item.label}
              </button>
            );
          })}
        </nav>

        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={onOpenQuiz}
            className="px-4 py-2 text-sm font-bold text-white bg-gradient-to-r from-sky-600 to-indigo-600 hover:from-sky-700 hover:to-indigo-700 rounded-xl shadow-sm transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-sky-600 min-h-[40px]"
          >
            Uji Pemahaman
          </button>

          <button
            type="button"
            aria-label={mobileOpen ? 'Tutup menu navigasi' : 'Buka menu navigasi'}
            onClick={() => setMobileOpen((prev) => !prev)}
            className="md:hidden p-2 rounded-xl text-sky-800 bg-sky-100 hover:bg-sky-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-600 min-h-[44px] min-w-[44px] flex items-center justify-center"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <nav
          aria-label="Menu Seluler"
          className="md:hidden border-t border-sky-200 bg-gradient-to-b from-white to-sky-50 px-4 py-3 flex flex-col gap-1.5"
        >
          {NAV_ITEMS.map((item) => {
            const isActive = activePage === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handleNavClick(item.id)}
                className={`text-left px-3.5 py-2.5 rounded-xl text-sm font-semibold transition-colors min-h-[44px] ${
                  isActive
                    ? 'bg-amber-300 text-slate-950 font-bold'
                    : 'text-slate-700 hover:bg-sky-100'
                }`}
              >
                {item.label}
              </button>
            );
          })}
        </nav>
      )}
    </header>
  );
};
