import React, { useState } from 'react';
import { CheckCircle2, Sun, Volume2 } from 'lucide-react';
import { LoggedObservation } from '../types/learning';
import { LightLab } from './LightLab';
import { SoundLab } from './SoundLab';

interface ExperimentHubProps {
  observationsCount: number;
  isTP2Completed: boolean;
  onLogObservation: (obs: Omit<LoggedObservation, 'id' | 'timestamp'>) => void;
}

export const ExperimentHub: React.FC<ExperimentHubProps> = ({
  observationsCount,
  isTP2Completed,
  onLogObservation,
}) => {
  const [labTab, setLabTab] = useState<'bunyi' | 'cahaya'>('bunyi');
  const [bannerError, setBannerError] = useState(false);

  return (
    <section
      id="percobaan"
      className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 border-t-2 border-amber-100"
    >
      {/* Colorful Lab Overview Banner */}
      <div className="bg-gradient-to-r from-sky-50 via-white to-amber-50 border-2 border-sky-300 rounded-2xl overflow-hidden grid grid-cols-1 lg:grid-cols-12 items-stretch mb-6">
        <div className="lg:col-span-7 p-6 sm:p-7 flex flex-col justify-between gap-4">
          <div>
            <p className="text-xs font-bold text-amber-800 mb-1">
              Tujuan Pembelajaran 2 &amp; 5 · Sifat &amp; Percobaan Sederhana
            </p>
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-slate-900">
              Laboratorium Percobaan Seru Bunyi &amp; Cahaya
            </h2>
            <p className="text-sm sm:text-base text-slate-700 mt-1.5 leading-relaxed">
              Pilih laboratorium di bawah, geser alat percobaan sesukamu, dan tekan <strong>Catat Hasil Pengamatan</strong> untuk menyimpan data kelompok ke Laporan TP 5!
            </p>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
            <div
              role="tablist"
              aria-label="Pilih Laboratorium"
              className="inline-flex items-center gap-1.5 p-1.5 bg-white border border-sky-200 rounded-xl"
            >
              <button
                type="button"
                role="tab"
                aria-selected={labTab === 'bunyi'}
                onClick={() => setLabTab('bunyi')}
                className={`inline-flex items-center gap-2 px-4 py-2 text-xs sm:text-sm font-bold rounded-lg transition-colors whitespace-nowrap shrink-0 min-h-[40px] ${
                  labTab === 'bunyi'
                    ? 'bg-sky-600 text-white shadow-sm'
                    : 'text-slate-700 hover:bg-sky-50'
                }`}
              >
                <Volume2 className="w-4 h-4" />
                <span>Lab Bunyi</span>
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={labTab === 'cahaya'}
                onClick={() => setLabTab('cahaya')}
                className={`inline-flex items-center gap-2 px-4 py-2 text-xs sm:text-sm font-bold rounded-lg transition-colors whitespace-nowrap shrink-0 min-h-[40px] ${
                  labTab === 'cahaya'
                    ? 'bg-amber-400 text-slate-950 shadow-sm'
                    : 'text-slate-700 hover:bg-amber-50'
                }`}
              >
                <Sun className="w-4 h-4" />
                <span>Lab Cahaya</span>
              </button>
            </div>

            <div className="text-xs font-semibold text-slate-700 tabular-nums">
              {isTP2Completed ? (
                <span className="inline-flex items-center gap-1.5 text-emerald-700">
                  <CheckCircle2 className="w-4 h-4" />
                  <span>TP 2 Tercapai ({observationsCount} catatan)</span>
                </span>
              ) : (
                <span>Catatanmu: {observationsCount} (min. 2 untuk TP 2)</span>
              )}
            </div>
          </div>
        </div>

        <div className="lg:col-span-5 min-h-[200px] bg-amber-50 overflow-hidden">
          {!bannerError ? (
            <img
              src="/src/assets/images/sd_lab_percobaan_1797425216790.jpg"
              alt="Ilustrasi meja percobaan kelas 5 SD dengan 3 karton berlubang, senter, gelas air, cermin, dan garpu tala"
              referrerPolicy="no-referrer"
              onError={() => setBannerError(true)}
              className="w-full h-full object-cover lg:h-full"
            />
          ) : (
            <div className="w-full h-full flex items-center justify-center p-6 text-amber-800 font-display font-semibold">
              Meja Percobaan Bunyi &amp; Cahaya
            </div>
          )}
        </div>
      </div>

      {labTab === 'bunyi' ? (
        <SoundLab onLogObservation={onLogObservation} />
      ) : (
        <LightLab onLogObservation={onLogObservation} />
      )}
    </section>
  );
};
