import React from 'react';
import { ArrowRight, BookOpen, CheckCircle2, Circle, Target } from 'lucide-react';
import { CAPAIAN_PEMBELAJARAN, TUJUAN_PEMBELAJARAN } from '../data/curriculumData';
import { SectionId } from '../types/learning';
import { TpIllustration } from './KidIllustrations';

interface CpTpPageProps {
  completedTPs: string[];
  onNavigate: (target: SectionId) => void;
}

const TP_THEMES = [
  {
    bg: 'bg-gradient-to-r from-sky-100/90 to-sky-50 border-sky-300',
    badge: 'bg-sky-600 text-white',
    btn: 'bg-sky-600 hover:bg-sky-700 text-white',
    howTo:
      'Siswa mengamati 10 benda bergambar (gitar, matahari, bel, senter, gendang, kunang-kunang, petir, dll.), mendengar suaranya, bermain Tebak Suara, lalu mengelompokkannya pada Tantangan Klasifikasi.',
  },
  {
    bg: 'bg-gradient-to-r from-amber-100/90 to-amber-50 border-amber-300',
    badge: 'bg-amber-400 text-slate-950',
    btn: 'bg-amber-400 hover:bg-amber-500 text-slate-950',
    howTo:
      'Siswa mencoba 3 percobaan di Lab Bunyi (medium udara/air/kayu/vakum, nada xilofon, pantulan gema) dan 4 percobaan di Lab Cahaya (3 karton berlubang, benda bening/gelap, cermin datar, gelas air & prisma).',
  },
  {
    bg: 'bg-gradient-to-r from-indigo-100/90 to-purple-50 border-indigo-300',
    badge: 'bg-indigo-600 text-white',
    btn: 'bg-indigo-600 hover:bg-indigo-700 text-white',
    howTo:
      'Siswa menguji simulasi Kilat dan Guntur untuk membandingkan kecepatan rambat cahaya vs bunyi, mempelajari tabel perbandingan sifatnya, dan memecahkan 3 kasus nyata sehari-hari.',
  },
  {
    bg: 'bg-gradient-to-r from-emerald-100/90 to-teal-50 border-emerald-300',
    badge: 'bg-emerald-600 text-white',
    btn: 'bg-emerald-600 hover:bg-emerald-700 text-white',
    howTo:
      'Siswa membentuk kelompok, membagi peran (Ketua, Pengamat, Pencatat, Penyaji), serta berlatih mengambil keputusan yang aktif, bekerja sama, bertanggung jawab, dan menghargai pendapat teman.',
  },
  {
    bg: 'bg-gradient-to-r from-rose-100/90 to-pink-50 border-rose-300',
    badge: 'bg-rose-600 text-white',
    btn: 'bg-rose-600 hover:bg-rose-700 text-white',
    howTo:
      'Siswa mencatat bukti pengamatan dari meja percobaan maupun lab virtual, menulis kesimpulan kelompok, lalu menyampaikannya di depan kelas menggunakan Mode Presentasi Kelas.',
  },
];

export const CpTpPage: React.FC<CpTpPageProps> = ({
  completedTPs,
  onNavigate,
}) => {
  const progressPct = Math.round((completedTPs.length / 5) * 100);

  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 pb-14 space-y-8">
      {/* Page Header with Progress Bar */}
      <div className="bg-gradient-to-r from-sky-100 via-amber-50 to-emerald-100 border-2 border-sky-300 rounded-2xl p-6 sm:p-8 flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <p className="text-xs font-bold text-sky-800 mb-1">
            Kurikulum Merdeka · IPAS Kelas 5 SD · Fase C
          </p>
          <h1 className="font-display text-2xl sm:text-3xl font-bold text-slate-900">
            Capaian Pembelajaran (CP) &amp; Tujuan Pembelajaran (TP)
          </h1>
          <p className="text-sm sm:text-base text-slate-700 mt-1 max-w-3xl">
            Ketahui apa saja kemampuan dan sikap ilmiah yang akan kamu pelajari dan kuasai melalui media interaktif ini.
          </p>
        </div>

        <div className="p-4 rounded-xl bg-white border-2 border-emerald-300 shrink-0 min-w-[210px]">
          <p className="text-xs font-bold text-emerald-800">Progres Pencapaianmu</p>
          <p className="font-display text-2xl font-bold text-slate-900 tabular-nums mt-0.5">
            {completedTPs.length} / 5 TP Tercapai
          </p>
          <div className="w-full h-2.5 bg-slate-100 rounded-full overflow-hidden mt-2">
            <div
              className="h-full bg-gradient-to-r from-sky-500 via-amber-400 to-emerald-500 transition-all duration-300"
              style={{ width: `${progressPct}%` }}
            />
          </div>
        </div>
      </div>

      {/* Capaian Pembelajaran (CP) Card + Illustration */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
        <div className="lg:col-span-7 bg-gradient-to-br from-sky-600 via-blue-600 to-indigo-700 text-white rounded-2xl p-6 sm:p-8 flex flex-col justify-between gap-5 shadow-sm">
          <div>
            <div className="inline-flex items-center gap-2 text-xs font-bold text-amber-300 mb-3">
              <BookOpen className="w-4 h-4" />
              <span>Capaian Pembelajaran (CP) Fase C</span>
            </div>
            <h2 className="font-display text-2xl sm:text-3xl font-bold leading-snug text-balance">
              &ldquo;{CAPAIAN_PEMBELAJARAN}&rdquo;
            </h2>
            <p className="text-sm sm:text-base text-sky-100 mt-4 leading-relaxed">
              Artinya, setelah belajar menggunakan media ini, kamu diharapkan mampu mengenali asal bunyi dan cahaya, membuktikan sifat-sifatnya lewat percobaan nyata maupun virtual, membandingkan keduanya, serta bekerja sama dengan baik bersama teman.
            </p>
          </div>

          <div className="flex flex-wrap gap-3 pt-2">
            <button
              type="button"
              onClick={() => onNavigate('petunjuk')}
              className="px-4 py-2.5 bg-amber-400 hover:bg-amber-500 text-slate-950 text-sm font-bold rounded-xl transition-colors min-h-[44px]"
            >
              Baca Petunjuk Penggunaan
            </button>
            <button
              type="button"
              onClick={() => onNavigate('sumber')}
              className="px-4 py-2.5 bg-white/20 hover:bg-white/30 text-white text-sm font-bold rounded-xl transition-colors min-h-[44px]"
            >
              Langsung Mulai TP 1
            </button>
          </div>
        </div>

        <div className="lg:col-span-5 rounded-2xl overflow-hidden border-2 border-amber-300 bg-amber-50 min-h-[240px]">
          <img
            src="/src/assets/images/sd_hero_bunyi_cahaya_1797425215667.jpg"
            alt="Ilustrasi dua siswa SD kelas 5 bermain gitar bergetar dan menyinari prisma pelangi"
            referrerPolicy="no-referrer"
            className="w-full h-full object-cover lg:h-full"
          />
        </div>
      </div>

      {/* Daftar Lengkap 5 Tujuan Pembelajaran */}
      <div className="space-y-4">
        <div className="flex items-center gap-2">
          <Target className="w-5 h-5 text-sky-700" />
          <h2 className="font-display text-xl sm:text-2xl font-bold text-slate-900">
            5 Tujuan Pembelajaran (TP) yang Harus Dicapai
          </h2>
        </div>

        <div className="grid grid-cols-1 gap-4">
          {TUJUAN_PEMBELAJARAN.map((tp, idx) => {
            const theme = TP_THEMES[idx % TP_THEMES.length];
            const isDone = completedTPs.includes(tp.code);

            return (
              <div
                key={tp.code}
                className={`rounded-2xl border-2 p-5 sm:p-6 flex flex-col lg:flex-row lg:items-center justify-between gap-5 ${theme.bg}`}
              >
                <div className="flex items-start gap-4 max-w-3xl">
                  <TpIllustration
                    tpIndex={idx}
                    className="w-14 h-14 sm:w-16 sm:h-16 shrink-0 rounded-2xl shadow-sm"
                  />

                  <div className="space-y-2">
                    <div className="flex flex-wrap items-center gap-3">
                      <span
                        className={`font-mono text-xs font-bold px-3 py-1 rounded-lg ${theme.badge}`}
                      >
                        {tp.code}
                      </span>
                      <h3 className="font-display text-lg font-bold text-slate-900">
                        {tp.shortTitle}
                      </h3>
                      {isDone ? (
                        <span className="inline-flex items-center gap-1 text-xs font-bold text-emerald-800">
                          <CheckCircle2 className="w-4 h-4" />
                          <span>Sudah Tercapai</span>
                        </span>
                      ) : (
                        <span className="inline-flex items-center gap-1 text-xs font-semibold text-slate-600">
                          <Circle className="w-3.5 h-3.5" />
                          <span>Belum Selesai</span>
                        </span>
                      )}
                    </div>

                    <p className="text-sm sm:text-base font-semibold text-slate-900 leading-relaxed">
                      {idx + 1}. {tp.description}
                    </p>
                    <p className="text-xs sm:text-sm text-slate-700 leading-relaxed">
                      <strong>Aktivitas di Media Belajar:</strong> {theme.howTo}
                    </p>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => onNavigate(tp.section)}
                  className={`inline-flex items-center justify-center gap-2 px-5 py-3 text-sm font-bold rounded-xl transition-colors whitespace-nowrap shrink-0 min-h-[44px] ${theme.btn}`}
                >
                  <span>Buka Kegiatan {tp.code}</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
