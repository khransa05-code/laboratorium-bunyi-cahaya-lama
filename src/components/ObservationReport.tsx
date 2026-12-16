import React, { useState } from 'react';
import {
  CheckCircle2,
  Maximize2,
  Minimize2,
  Plus,
  Printer,
  Trash2,
} from 'lucide-react';
import { GroupMember, LoggedObservation } from '../types/learning';

interface ObservationReportProps {
  groupName: string;
  members: GroupMember[];
  observations: LoggedObservation[];
  onAddManualObservation: (obs: Omit<LoggedObservation, 'id' | 'timestamp'>) => void;
  onRemoveObservation: (id: string) => void;
  soundConclusion: string;
  lightConclusion: string;
  onSoundConclusionChange: (val: string) => void;
  onLightConclusionChange: (val: string) => void;
  isTP5Completed: boolean;
  onMarkPresented: () => void;
}

export const ObservationReport: React.FC<ObservationReportProps> = ({
  groupName,
  members,
  observations,
  onAddManualObservation,
  onRemoveObservation,
  soundConclusion,
  lightConclusion,
  onSoundConclusionChange,
  onLightConclusionChange,
  isTP5Completed,
  onMarkPresented,
}) => {
  const [presentationMode, setPresentationMode] = useState(false);
  const [manualTopic, setManualTopic] = useState<'Bunyi' | 'Cahaya'>('Bunyi');
  const [manualTitle, setManualTitle] = useState('');
  const [manualFinding, setManualFinding] = useState('');

  const handleAddManual = (e: React.FormEvent) => {
    e.preventDefault();
    if (!manualTitle.trim() || !manualFinding.trim()) return;
    onAddManualObservation({
      topic: manualTopic,
      experimentTitle: manualTitle.trim(),
      parameters: 'Pengamatan langsung di meja kelompok',
      finding: manualFinding.trim(),
    });
    setManualTitle('');
    setManualFinding('');
  };

  const handleOpenPresentation = () => {
    setPresentationMode(true);
    onMarkPresented();
  };

  return (
    <section
      id="laporan"
      className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 border-t-2 border-rose-100"
    >
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-6 no-print">
        <div>
          <p className="text-xs font-semibold text-rose-700 mb-1">
            Tujuan Pembelajaran 5 · Melakukan Percobaan &amp; Menyampaikan Hasil Pengamatan
          </p>
          <h2 className="font-display text-2xl sm:text-3xl font-bold text-slate-900">
            Lembar Laporan dan Presentasi Hasil Pengamatan
          </h2>
          <p className="text-sm sm:text-base text-slate-600 mt-1 max-w-3xl">
            Tinjau catatan percobaan bunyi dan cahaya kelompokmu, tulis kesimpulan bersama, lalu gunakan <strong>Mode Presentasi</strong> saat menyampaikan hasil di depan kelas.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3 shrink-0">
          {isTP5Completed && (
            <span className="inline-flex items-center gap-1.5 text-xs font-bold text-emerald-700">
              <CheckCircle2 className="w-4 h-4" />
              <span>TP 5 Tercapai</span>
            </span>
          )}
          <button
            type="button"
            onClick={() => window.print()}
            className="inline-flex items-center gap-2 px-4 py-2 text-xs sm:text-sm font-semibold text-slate-700 bg-white border-2 border-slate-200 hover:bg-slate-50 rounded-xl min-h-[40px]"
          >
            <Printer className="w-4 h-4" />
            <span>Cetak Laporan</span>
          </button>
          <button
            type="button"
            onClick={handleOpenPresentation}
            className="inline-flex items-center gap-2 px-4 py-2 text-xs sm:text-sm font-semibold text-white bg-rose-600 hover:bg-rose-700 rounded-xl min-h-[40px]"
          >
            <Maximize2 className="w-4 h-4" />
            <span>Mode Presentasi Kelas</span>
          </button>
        </div>
      </div>

      {/* Main Editable Worksheet */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Logged Observations Table/List */}
        <div className="lg:col-span-7 bg-gradient-to-br from-sky-50/70 via-white to-amber-50/70 border-2 border-sky-200 rounded-2xl p-6 space-y-5">
          <div className="flex items-center justify-between gap-2 pb-3 border-b border-sky-200/70">
            <div>
              <h3 className="font-display text-lg font-bold text-slate-900">
                Catatan Hasil Percobaan ({observations.length})
              </h3>
              <p className="text-xs text-slate-600">
                Otomatis terisi dari tombol &ldquo;Catat Hasil Pengamatan&rdquo; di Lab atau tambah manual di bawah.
              </p>
            </div>
          </div>

          {observations.length === 0 ? (
            <div className="p-6 rounded-2xl bg-sky-50 border-2 border-sky-200 text-center">
              <p className="text-sm font-bold text-slate-800">
                Belum ada pengamatan yang dicatat.
              </p>
              <p className="text-xs text-slate-600 mt-1">
                Kunjungi bagian Lab Percobaan atau tambahkan pengamatan nyata kelompokmu melalui formulir di bawah.
              </p>
            </div>
          ) : (
            <div className="space-y-3">
              {observations.map((obs) => (
                <div
                  key={obs.id}
                  className={`p-4 rounded-2xl border-2 flex items-start justify-between gap-3 ${
                    obs.topic === 'Bunyi'
                      ? 'border-sky-200 bg-sky-50/80'
                      : 'border-amber-200 bg-amber-50/80'
                  }`}
                >
                  <div className="space-y-1">
                    <div className="flex flex-wrap items-center gap-2 text-xs text-slate-600">
                      <span
                        className={`font-bold ${
                          obs.topic === 'Bunyi' ? 'text-sky-800' : 'text-amber-800'
                        }`}
                      >
                        Percobaan {obs.topic}
                      </span>
                      <span aria-hidden="true">·</span>
                      <span>{obs.timestamp}</span>
                    </div>
                    <h4 className="font-display font-bold text-sm text-slate-900">
                      {obs.experimentTitle}
                    </h4>
                    <p className="font-mono text-xs text-slate-600">
                      {obs.parameters}
                    </p>
                    <p className="text-sm text-slate-800 leading-relaxed pt-1">
                      {obs.finding}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => onRemoveObservation(obs.id)}
                    aria-label={`Hapus catatan ${obs.experimentTitle}`}
                    className="p-1.5 text-slate-500 hover:text-rose-600 rounded-md no-print shrink-0"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              ))}
            </div>
          )}

          {/* Add manual classroom experiment observation */}
          <form
            onSubmit={handleAddManual}
            className="pt-4 border-t border-sky-200/70 space-y-3 no-print"
          >
            <p className="text-xs font-bold text-sky-900">
              Tambah Catatan Percobaan Nyata di Meja Kelas
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
              <select
                value={manualTopic}
                onChange={(e) =>
                  setManualTopic(e.target.value as 'Bunyi' | 'Cahaya')
                }
                aria-label="Topik percobaan"
                className="px-3 py-2 text-sm rounded-xl border-2 border-sky-200 bg-white font-semibold"
              >
                <option value="Bunyi">Percobaan Bunyi</option>
                <option value="Cahaya">Percobaan Cahaya</option>
              </select>
              <input
                type="text"
                value={manualTitle}
                onChange={(e) => setManualTitle(e.target.value)}
                placeholder="Nama percobaan (mis: Telepon Gelas)"
                className="sm:col-span-2 px-3 py-2 text-sm rounded-xl border-2 border-sky-200 bg-white"
              />
            </div>
            <div className="flex flex-col sm:flex-row gap-2">
              <input
                type="text"
                value={manualFinding}
                onChange={(e) => setManualFinding(e.target.value)}
                placeholder="Apa yang kelompokmu amati dan dengar/lihat?"
                className="flex-1 px-3 py-2 text-sm rounded-xl border-2 border-sky-200 bg-white"
              />
              <button
                type="submit"
                className="inline-flex items-center justify-center gap-1.5 px-4 py-2 bg-sky-600 hover:bg-sky-700 text-white text-xs sm:text-sm font-bold rounded-xl whitespace-nowrap shrink-0 min-h-[40px]"
              >
                <Plus className="w-4 h-4" />
                <span>Simpan Catatan</span>
              </button>
            </div>
          </form>
        </div>

        {/* Conclusions & Presentation Ready Summary */}
        <div className="lg:col-span-5 bg-gradient-to-br from-rose-50 via-white to-amber-50 border-2 border-rose-300 rounded-2xl p-6 space-y-4">
          <div className="rounded-xl overflow-hidden border-2 border-rose-200 bg-rose-50 h-44">
            <img
              src="/src/assets/images/sd_ilustrasi_presentasi_kelas_1797425856090.jpg"
              alt="Siswa SD kelas 5 mempresentasikan hasil percobaan pelangi dan gelombang bunyi di depan kelas"
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover"
            />
          </div>

          <div className="pb-3 border-b border-rose-200/70">
            <h3 className="font-display text-lg font-bold text-slate-900">
              Kesimpulan untuk Presentasi Kelompok
            </h3>
            <p className="text-xs font-semibold text-rose-800">
              Kelompok: {groupName || 'Belum dinamai'} · {members.length} anggota
            </p>
          </div>

          <div>
            <label
              htmlFor="sound-conclusion"
              className="block text-xs font-bold text-sky-900 mb-1.5"
            >
              Kesimpulan Sifat Gelombang Bunyi
            </label>
            <textarea
              id="sound-conclusion"
              rows={4}
              value={soundConclusion}
              onChange={(e) => onSoundConclusionChange(e.target.value)}
              placeholder="Tuliskan kesimpulan kelompokmu tentang sumber, medium rambat, tinggi-rendah, dan pemantulan bunyi..."
              className="w-full px-3.5 py-2.5 text-sm rounded-xl border-2 border-sky-200 bg-white focus:outline-none focus:ring-2 focus:ring-sky-600"
            />
          </div>

          <div>
            <label
              htmlFor="light-conclusion"
              className="block text-xs font-bold text-amber-900 mb-1.5"
            >
              Kesimpulan Sifat Gelombang Cahaya
            </label>
            <textarea
              id="light-conclusion"
              rows={4}
              value={lightConclusion}
              onChange={(e) => onLightConclusionChange(e.target.value)}
              placeholder="Tuliskan kesimpulan kelompokmu tentang merambat lurus, menembus benda bening, pemantulan, pembiasan, dan penguraian cahaya..."
              className="w-full px-3.5 py-2.5 text-sm rounded-xl border-2 border-amber-200 bg-white focus:outline-none focus:ring-2 focus:ring-amber-600"
            />
          </div>

          <div className="p-4 rounded-xl bg-amber-100/70 border border-amber-300 text-xs text-slate-800 leading-relaxed">
            <strong className="text-amber-950">Tips Presentasi TP 5:</strong>{' '}
            Sampaikan nama kelompok, perkenalkan alat yang diuji, bacakan bukti pengamatan dengan suara jelas, dan beri kesempatan teman sekelas untuk bertanya.
          </div>
        </div>
      </div>

      {/* Classroom Presentation Overlay */}
      {presentationMode && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Mode Presentasi Hasil Pengamatan"
          className="fixed inset-0 z-50 bg-gradient-to-br from-indigo-950 via-sky-950 to-slate-950 text-white overflow-y-auto p-6 sm:p-10"
        >
          <div className="max-w-5xl mx-auto space-y-8">
            <div className="flex flex-wrap items-center justify-between gap-4 pb-6 border-b border-sky-800">
              <div>
                <p className="text-sm text-amber-300 font-bold">
                  Presentasi Pengamatan IPAS Kelas 5 · Fase C
                </p>
                <h2 className="font-display text-3xl sm:text-4xl font-bold text-white mt-1">
                  {groupName || 'Kelompok Sains Kelas 5'}
                </h2>
                {members.length > 0 && (
                  <p className="text-sm text-sky-200 mt-2">
                    Anggota:{' '}
                    {members.map((m) => `${m.name} (${m.role})`).join(' · ')}
                  </p>
                )}
              </div>

              <button
                type="button"
                onClick={() => setPresentationMode(false)}
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-amber-400 hover:bg-amber-500 text-slate-950 text-sm font-bold min-h-[44px]"
              >
                <Minimize2 className="w-4 h-4" />
                <span>Keluar Mode Presentasi</span>
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="p-6 rounded-2xl bg-sky-900/60 border-2 border-sky-500">
                <h3 className="font-display text-xl font-bold text-sky-200 mb-3">
                  Temuan Sifat Gelombang Bunyi
                </h3>
                <p className="text-base text-white leading-relaxed">
                  {soundConclusion ||
                    'Belum ada kesimpulan bunyi tertulis — sampaikan langsung berdasarkan catatan percobaan.'}
                </p>
              </div>
              <div className="p-6 rounded-2xl bg-amber-900/50 border-2 border-amber-400">
                <h3 className="font-display text-xl font-bold text-amber-200 mb-3">
                  Temuan Sifat Gelombang Cahaya
                </h3>
                <p className="text-base text-white leading-relaxed">
                  {lightConclusion ||
                    'Belum ada kesimpulan cahaya tertulis — sampaikan langsung berdasarkan catatan percobaan.'}
                </p>
              </div>
            </div>

            <div>
              <h3 className="font-display text-xl font-bold text-white mb-4">
                Bukti Pengamatan Percobaan ({observations.length})
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {observations.map((obs) => (
                  <div
                    key={obs.id}
                    className={`p-5 rounded-2xl border-2 ${
                      obs.topic === 'Bunyi'
                        ? 'bg-sky-900/40 border-sky-600'
                        : 'bg-amber-900/35 border-amber-500'
                    }`}
                  >
                    <p
                      className={`text-xs font-bold mb-1 ${
                        obs.topic === 'Bunyi'
                          ? 'text-sky-300'
                          : 'text-amber-300'
                      }`}
                    >
                      {obs.topic} · {obs.parameters}
                    </p>
                    <h4 className="font-display text-lg font-bold text-white mb-1.5">
                      {obs.experimentTitle}
                    </h4>
                    <p className="text-sm text-slate-100 leading-relaxed">
                      {obs.finding}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
