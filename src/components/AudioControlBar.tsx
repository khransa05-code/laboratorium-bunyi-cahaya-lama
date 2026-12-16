import React from 'react';
import { Music, Volume2, VolumeX } from 'lucide-react';

interface AudioControlBarProps {
  bgmPlaying: boolean;
  sfxEnabled: boolean;
  onToggleBgm: () => void;
  onToggleSfx: () => void;
}

export const AudioControlBar: React.FC<AudioControlBarProps> = ({
  bgmPlaying,
  sfxEnabled,
  onToggleBgm,
  onToggleSfx,
}) => {
  return (
    <div
      aria-label="Pengaturan Musik Latar dan Efek Suara"
      className="fixed bottom-4 right-4 z-30 flex items-center gap-2 bg-gradient-to-r from-sky-50 via-white to-amber-50 backdrop-blur border-2 border-amber-300 rounded-2xl p-1.5 shadow-lg no-print"
    >
      <button
        type="button"
        onClick={onToggleBgm}
        className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-bold transition-colors whitespace-nowrap shrink-0 min-h-[40px] ${
          bgmPlaying
            ? 'bg-gradient-to-r from-sky-600 to-indigo-600 text-white hover:from-sky-700 hover:to-indigo-700'
            : 'bg-sky-100 text-sky-800 hover:bg-sky-200'
        }`}
      >
        <Music className="w-4 h-4" />
        <span>{bgmPlaying ? 'Musik: Nyala' : 'Musik: Mati'}</span>
      </button>

      <button
        type="button"
        onClick={onToggleSfx}
        aria-label={sfxEnabled ? 'Matikan efek suara' : 'Nyalakan efek suara'}
        className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-bold transition-colors whitespace-nowrap shrink-0 min-h-[40px] ${
          sfxEnabled
            ? 'bg-amber-400 text-slate-950 hover:bg-amber-500'
            : 'bg-amber-100 text-amber-900 hover:bg-amber-200'
        }`}
      >
        {sfxEnabled ? (
          <Volume2 className="w-4 h-4" />
        ) : (
          <VolumeX className="w-4 h-4" />
        )}
        <span>{sfxEnabled ? 'Efek: Nyala' : 'Efek: Mati'}</span>
      </button>
    </div>
  );
};
