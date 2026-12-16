import React, { useState } from 'react';
import {
  ArrowRight,
  BookOpen,
  GraduationCap,
  HelpCircle,
  Sun,
  Volume2,
} from 'lucide-react';
import { SectionId } from '../types/learning';
import { TpIllustration } from './KidIllustrations';

interface HomePageProps {
  completedTPs: string[];
  observationsCount: number;
  onNavigate: (target: SectionId) => void;
  onOpenQuiz: () => void;
}

export const HomePage: React.FC<HomePageProps> = ({
  completedTPs,
  observationsCount,
  onNavigate,
  onOpenQuiz,
}) => {
  const [heroError, setHeroError] = useState(false);
  const [authorImgError, setAuthorImgError] = useState(false);

  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 pb-14 space-y-8">
      {/* Main Welcome Hero */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
        <div className="lg:col-span-6 flex flex-col justify-between bg-gradient-to-br from-sky-100 via-amber-50 to-emerald-100 border-2 border-sky-300 rounded-2xl p-6 sm:p-8 shadow-sm">
          <div>
            <p className="text-xs font-bold text-sky-800 tracking-wide mb-3">
              Halaman Beranda · IPAS Kelas 5 SD · Fase C
            </p>
            <h1 className="font-display text-3xl sm:text-4xl font-bold text-slate-900 leading-tight text-balance mb-4">
              Selamat Datang di Lab Gelombang Bunyi dan Cahaya!
            </h1>
            <p className="text-base text-slate-700 leading-relaxed mb-6">
              Ayo bertualang mengamati fenomena bunyi dan cahaya di sekitar kita! Di sini kamu bisa mendengar suara alat musik, menggeser alat percobaan virtual, bekerja sama dengan teman kelompok, dan mencoba kuis seru.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3 pt-2">
            <button
              type="button"
              onClick={() => onNavigate('sumber')}
              className="inline-flex items-center gap-2 px-5 py-3 bg-gradient-to-r from-sky-600 to-indigo-600 hover:from-sky-700 hover:to-indigo-700 text-white text-sm font-bold rounded-xl shadow-sm transition-colors whitespace-nowrap shrink-0 min-h-[44px]"
            >
              <span>Mulai Belajar (TP 1)</span>
              <ArrowRight className="w-4 h-4" />
            </button>

            <button
              type="button"
              onClick={() => onNavigate('cp-tp')}
              className="inline-flex items-center gap-2 px-4 py-3 bg-amber-400 hover:bg-amber-500 text-slate-950 text-sm font-bold rounded-xl transition-colors whitespace-nowrap shrink-0 min-h-[44px]"
            >
              <BookOpen className="w-4 h-4" />
              <span>Lihat CP &amp; TP</span>
            </button>

            <button
              type="button"
              onClick={() => onNavigate('petunjuk')}
              className="inline-flex items-center gap-2 px-4 py-3 bg-white border-2 border-emerald-300 hover:border-emerald-500 text-emerald-900 text-sm font-bold rounded-xl transition-colors whitespace-nowrap shrink-0 min-h-[44px]"
            >
              <HelpCircle className="w-4 h-4 text-emerald-700" />
              <span>Petunjuk</span>
            </button>
          </div>
        </div>

        <div className="lg:col-span-6 relative rounded-2xl overflow-hidden border-2 border-amber-300 bg-sky-50 min-h-[290px] shadow-sm">
          {!heroError ? (
            <img
              src="/src/assets/images/sd_beranda_petualangan_1797426802434.jpg"
              alt="Siswa kelas 5 SD bermain xilofon pelangi dan menyinari prisma cahaya di halaman sekolah yang cerah"
              referrerPolicy="no-referrer"
              onError={() => setHeroError(true)}
              className="w-full h-full object-cover lg:h-full"
            />
          ) : (
            <div className="w-full h-full min-h-[290px] bg-gradient-to-br from-sky-100 via-amber-50 to-emerald-100 flex flex-col items-center justify-center p-8 text-center">
              <div className="flex items-center gap-6 mb-4">
                <div className="w-16 h-16 rounded-2xl bg-sky-500 text-white flex items-center justify-center">
                  <Volume2 className="w-8 h-8" />
                </div>
                <div className="w-16 h-16 rounded-2xl bg-amber-400 text-slate-900 flex items-center justify-center">
                  <Sun className="w-8 h-8" />
                </div>
              </div>
              <p className="font-display text-xl font-bold text-slate-900">
                Lab Bunyi &amp; Cahaya Kelas 5
              </p>
            </div>
          )}
        </div>
      </div>

      {/* Quick Start Menu Cards with Colorful Kid Illustrations */}
      <div className="bg-gradient-to-br from-white via-sky-50/50 to-amber-50/50 border-2 border-sky-200 rounded-2xl p-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-4 border-b-2 border-amber-200/70">
          <div>
            <h2 className="font-display text-xl font-bold text-slate-900">
              Pintu Masuk Pembelajaran
            </h2>
            <p className="text-sm text-slate-600">
              Pilih menu berwarna di bawah ini untuk membaca tujuan belajar, cara penggunaan, atau langsung bereksperimen!
            </p>
          </div>
          <p className="text-sm font-bold text-emerald-700 tabular-nums shrink-0">
            Progresmu: {completedTPs.length} / 5 TP · {observationsCount} catatan lab
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 pt-5">
          <button
            type="button"
            onClick={() => onNavigate('cp-tp')}
            className="text-left p-5 rounded-2xl border-2 border-sky-300 bg-gradient-to-br from-sky-100 to-sky-50 hover:border-sky-500 transition-transform hover:-translate-y-0.5 flex flex-col justify-between gap-4"
          >
            <div>
              <TpIllustration tpIndex={0} className="w-14 h-14 mb-3 rounded-xl shadow-sm" />
              <h3 className="font-display text-base font-bold text-slate-900">
                1. Halaman CP &amp; TP
              </h3>
              <p className="text-xs text-slate-700 mt-1 leading-relaxed">
                Kenali Capaian Pembelajaran dan 5 Tujuan Pembelajaran yang akan kita capai bersama.
              </p>
            </div>
            <span className="text-xs font-bold text-sky-900 inline-flex items-center gap-1">
              <span>Baca CP &amp; TP</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </span>
          </button>

          <button
            type="button"
            onClick={() => onNavigate('petunjuk')}
            className="text-left p-5 rounded-2xl border-2 border-amber-300 bg-gradient-to-br from-amber-100 to-amber-50 hover:border-amber-500 transition-transform hover:-translate-y-0.5 flex flex-col justify-between gap-4"
          >
            <div>
              <TpIllustration tpIndex={1} className="w-14 h-14 mb-3 rounded-xl shadow-sm" />
              <h3 className="font-display text-base font-bold text-slate-900">
                2. Petunjuk Penggunaan
              </h3>
              <p className="text-xs text-slate-700 mt-1 leading-relaxed">
                Pelajari langkah-langkah memakai lab virtual, xilofon nada, musik latar, dan mode presentasi.
              </p>
            </div>
            <span className="text-xs font-bold text-amber-950 inline-flex items-center gap-1">
              <span>Lihat Petunjuk</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </span>
          </button>

          <button
            type="button"
            onClick={() => onNavigate('percobaan')}
            className="text-left p-5 rounded-2xl border-2 border-indigo-300 bg-gradient-to-br from-indigo-100 to-purple-50 hover:border-indigo-500 transition-transform hover:-translate-y-0.5 flex flex-col justify-between gap-4"
          >
            <div>
              <TpIllustration tpIndex={2} className="w-14 h-14 mb-3 rounded-xl shadow-sm" />
              <h3 className="font-display text-base font-bold text-slate-900">
                3. Materi &amp; Lab Virtual
              </h3>
              <p className="text-xs text-slate-700 mt-1 leading-relaxed">
                Jelajahi sumber bunyi/cahaya, coba 7 percobaan interaktif, simulasi petir, dan kerja kelompok.
              </p>
            </div>
            <span className="text-xs font-bold text-indigo-900 inline-flex items-center gap-1">
              <span>Masuk ke Lab</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </span>
          </button>

          <button
            type="button"
            onClick={onOpenQuiz}
            className="text-left p-5 rounded-2xl border-2 border-emerald-300 bg-gradient-to-br from-emerald-100 to-teal-50 hover:border-emerald-500 transition-transform hover:-translate-y-0.5 flex flex-col justify-between gap-4"
          >
            <div>
              <TpIllustration tpIndex={4} className="w-14 h-14 mb-3 rounded-xl shadow-sm" />
              <h3 className="font-display text-base font-bold text-slate-900">
                4. Laporan &amp; Kuis Seru
              </h3>
              <p className="text-xs text-slate-700 mt-1 leading-relaxed">
                Tampilkan hasil pengamatan kelompokmu di depan kelas atau uji pemahaman dengan 10 soal kuis.
              </p>
            </div>
            <span className="text-xs font-bold text-emerald-900 inline-flex items-center gap-1">
              <span>Mulai Kuis</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </span>
          </button>
        </div>
      </div>

      {/* Illustrated Preview Strip of What Students Will Learn */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
        <button
          type="button"
          onClick={() => onNavigate('sumber')}
          className="group text-left bg-sky-50 border-2 border-sky-300 hover:border-sky-500 rounded-2xl overflow-hidden transition-colors"
        >
          <div className="h-44 overflow-hidden bg-sky-100">
            <img
              src="/src/assets/images/sd_ilustrasi_bunyi_1797425215420.jpg"
              alt="Ilustrasi sumber bunyi untuk anak SD"
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-200"
            />
          </div>
          <div className="p-4">
            <p className="text-xs font-bold text-sky-800">TP 1 · Sumber Bunyi</p>
            <h3 className="font-display font-bold text-base text-slate-900 mt-0.5">
              Gitar, Bel, Peluit &amp; Gendang
            </h3>
          </div>
        </button>

        <button
          type="button"
          onClick={() => onNavigate('sumber')}
          className="group text-left bg-amber-50 border-2 border-amber-300 hover:border-amber-500 rounded-2xl overflow-hidden transition-colors"
        >
          <div className="h-44 overflow-hidden bg-amber-100">
            <img
              src="/src/assets/images/sd_ilustrasi_cahaya_1797425217191.jpg"
              alt="Ilustrasi sumber cahaya matahari, senter, lilin, dan kunang-kunang"
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-200"
            />
          </div>
          <div className="p-4">
            <p className="text-xs font-bold text-amber-800">TP 1 · Sumber Cahaya</p>
            <h3 className="font-display font-bold text-base text-slate-900 mt-0.5">
              Matahari, Senter &amp; Lilin
            </h3>
          </div>
        </button>

        <button
          type="button"
          onClick={() => onNavigate('percobaan')}
          className="group text-left bg-indigo-50 border-2 border-indigo-300 hover:border-indigo-500 rounded-2xl overflow-hidden transition-colors"
        >
          <div className="h-44 overflow-hidden bg-indigo-100">
            <img
              src="/src/assets/images/sd_ilustrasi_prisma_cahaya_1797425855337.jpg"
              alt="Ilustrasi pembiasan pensil dan pelangi prisma cahaya"
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-200"
            />
          </div>
          <div className="p-4">
            <p className="text-xs font-bold text-indigo-800">TP 2 &amp; TP 3 · Eksperimen</p>
            <h3 className="font-display font-bold text-base text-slate-900 mt-0.5">
              Sifat Cahaya, Bayangan &amp; Pelangi
            </h3>
          </div>
        </button>

        <button
          type="button"
          onClick={() => onNavigate('kelompok')}
          className="group text-left bg-emerald-50 border-2 border-emerald-300 hover:border-emerald-500 rounded-2xl overflow-hidden transition-colors"
        >
          <div className="h-44 overflow-hidden bg-emerald-100">
            <img
              src="/src/assets/images/ilustrasi_kerja_kelompok_1797424848914.jpg"
              alt="Siswa kelas 5 SD berdiskusi kelompok melakukan percobaan sains"
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-200"
            />
          </div>
          <div className="p-4">
            <p className="text-xs font-bold text-emerald-800">TP 4 &amp; TP 5 · Kolaborasi</p>
            <h3 className="font-display font-bold text-base text-slate-900 mt-0.5">
              Kerja Kelompok &amp; Presentasi
            </h3>
          </div>
        </button>
      </div>

      {/* Identitas Penulis / Pengembang Media */}
      <div
        id="penulis"
        className="bg-gradient-to-br from-indigo-50 via-white to-amber-50 border-2 border-indigo-300 rounded-2xl p-6 sm:p-8"
      >
        <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-center">
          <div className="md:col-span-4 lg:col-span-3">
            <div className="w-44 h-52 sm:w-48 sm:h-56 mx-auto md:mx-0 rounded-2xl overflow-hidden border-4 border-amber-300 bg-sky-50 shadow-sm">
              {!authorImgError ? (
                <img
                  src="/assets/aistudio/WhatsApp_Image_2026-12-16_at_20.08.37_95823f31.jpeg"
                  alt="Foto Khaira Nisa, penulis media pembelajaran IPAS Kelas 5 PGSD FIP UNP"
                  referrerPolicy="no-referrer"
                  onError={() => setAuthorImgError(true)}
                  className="w-full h-full object-cover object-[50%_72%]"
                />
              ) : (
                <div className="w-full h-full flex flex-col items-center justify-center p-4 text-center bg-sky-100 text-sky-900">
                  <GraduationCap className="w-10 h-10 mb-2" />
                  <span className="font-display font-bold text-sm">Khaira Nisa</span>
                </div>
              )}
            </div>
          </div>

          <div className="md:col-span-8 lg:col-span-9 space-y-4">
            <div>
              <p className="text-xs font-bold text-indigo-700 mb-1">
                Identitas Penulis &amp; Pengembang Media Pembelajaran
              </p>
              <h2 className="font-display text-2xl sm:text-3xl font-bold text-slate-900">
                Khaira Nisa
              </h2>
              <p className="text-sm text-slate-700 mt-1">
                Mahasiswa Pendidikan Guru Sekolah Dasar yang merancang media pembelajaran interaktif IPAS Kelas 5 Fase C tentang Gelombang Bunyi dan Cahaya.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 pt-1">
              <div className="p-3.5 rounded-xl bg-sky-100/80 border-2 border-sky-200">
                <p className="text-xs font-bold text-sky-900">NIM</p>
                <p className="font-mono text-sm font-bold text-slate-900 tabular-nums mt-0.5">
                  24129049
                </p>
              </div>
              <div className="p-3.5 rounded-xl bg-amber-100/80 border-2 border-amber-200">
                <p className="text-xs font-bold text-amber-900">Program Studi</p>
                <p className="text-sm font-bold text-slate-900 mt-0.5">
                  Pendidikan Guru Sekolah Dasar
                </p>
              </div>
              <div className="p-3.5 rounded-xl bg-indigo-100/80 border-2 border-indigo-200">
                <p className="text-xs font-bold text-indigo-900">Fakultas</p>
                <p className="text-sm font-bold text-slate-900 mt-0.5">
                  Fakultas Ilmu Pendidikan
                </p>
              </div>
              <div className="p-3.5 rounded-xl bg-emerald-100/80 border-2 border-emerald-200">
                <p className="text-xs font-bold text-emerald-900">Universitas</p>
                <p className="text-sm font-bold text-slate-900 mt-0.5">
                  Universitas Negeri Padang
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
