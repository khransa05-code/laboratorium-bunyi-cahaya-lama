import React, { useState } from 'react';
import {
  ArrowRight,
  BookmarkPlus,
  Hand,
  Music,
  Printer,
  SlidersHorizontal,
  Users,
  Volume2,
} from 'lucide-react';
import { SectionId } from '../types/learning';
import { TpIllustration } from './KidIllustrations';

interface GuidePageProps {
  onNavigate: (target: SectionId) => void;
}

const STEPS = [
  {
    num: '01',
    tpIdx: 0,
    title: 'Baca CP & Tujuan Belajar',
    desc: 'Buka menu CP & TP agar kamu mengetahui hal apa saja yang akan kita pelajari hari ini.',
    color: 'bg-sky-600 text-white',
    card: 'bg-gradient-to-br from-sky-100 to-sky-50 border-sky-300',
    target: 'cp-tp' as SectionId,
  },
  {
    num: '02',
    tpIdx: 0,
    title: 'Kenali Sumber & Tebak Suara',
    desc: 'Masuk ke Materi & Lab bagian Sumber (TP 1). Klik gambar benda untuk mendengar suaranya dan mainkan Tebak Suara serta Klasifikasi.',
    color: 'bg-amber-400 text-slate-950',
    card: 'bg-gradient-to-br from-amber-100 to-amber-50 border-amber-300',
    target: 'sumber' as SectionId,
  },
  {
    num: '03',
    tpIdx: 1,
    title: 'Lakukan Percobaan di Lab Virtual',
    desc: 'Buka Lab Bunyi dan Lab Cahaya (TP 2). Ubah medium, tekan bilah Xilofon, geser karton berlubang, dan arahkan cermin serta prisma.',
    color: 'bg-indigo-600 text-white',
    card: 'bg-gradient-to-br from-indigo-100 to-indigo-50 border-indigo-300',
    target: 'percobaan' as SectionId,
  },
  {
    num: '04',
    tpIdx: 2,
    title: 'Bandingkan Bunyi & Cahaya',
    desc: 'Pada menu Perbandingan (TP 3), tekan tombol Picu Petir untuk melihat mengapa kilat lebih cepat terlihat daripada suara guntur.',
    color: 'bg-purple-600 text-white',
    card: 'bg-gradient-to-br from-purple-100 to-purple-50 border-purple-300',
    target: 'perbandingan' as SectionId,
  },
  {
    num: '05',
    tpIdx: 3,
    title: 'Atur Kelompok & Sikap Ilmiah',
    desc: 'Di bagian Kelompok (TP 4), tulis nama teman sekelompok dan pilih peran masing-masing agar semua aktif, bekerja sama, dan saling menghargai.',
    color: 'bg-emerald-600 text-white',
    card: 'bg-gradient-to-br from-emerald-100 to-emerald-50 border-emerald-300',
    target: 'kelompok' as SectionId,
  },
  {
    num: '06',
    tpIdx: 4,
    title: 'Catat Laporan, Presentasi & Kuis',
    desc: 'Tekan tombol Catat Hasil Pengamatan di Lab, tulis kesimpulan di Laporan (TP 5), lalu tampilkan Mode Presentasi Kelas dan kerjakan Kuis!',
    color: 'bg-rose-600 text-white',
    card: 'bg-gradient-to-br from-rose-100 to-rose-50 border-rose-300',
    target: 'laporan' as SectionId,
  },
];

export const GuidePage: React.FC<GuidePageProps> = ({ onNavigate }) => {
  const [bannerError, setBannerError] = useState(false);

  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 pb-14 space-y-8">
      {/* Header Banner with New Illustrated SD Students Image */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
        <div className="lg:col-span-7 bg-gradient-to-br from-amber-100 via-sky-50 to-emerald-100 border-2 border-amber-300 rounded-2xl p-6 sm:p-8 flex flex-col justify-between gap-4">
          <div>
            <p className="text-xs font-bold text-amber-800 mb-1">
              Panduan Siswa &amp; Guru · Cara Belajar Interaktif
            </p>
            <h1 className="font-display text-2xl sm:text-3xl font-bold text-slate-900">
              Petunjuk Penggunaan Media Pembelajaran
            </h1>
            <p className="text-sm sm:text-base text-slate-700 mt-2 leading-relaxed">
              Ikuti 6 langkah sederhana di bawah ini agar kegiatan mengamati, mencoba, berdiskusi, dan mempresentasikan hasil percobaan gelombang bunyi dan cahaya berjalan lancar serta menyenangkan!
            </p>
          </div>

          <div className="flex flex-wrap gap-3 pt-2">
            <button
              type="button"
              onClick={() => onNavigate('sumber')}
              className="inline-flex items-center gap-2 px-5 py-3 bg-gradient-to-r from-sky-600 to-indigo-600 hover:from-sky-700 hover:to-indigo-700 text-white text-sm font-bold rounded-xl transition-colors min-h-[44px]"
            >
              <span>Siap! Mulai TP 1 Sekarang</span>
              <ArrowRight className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={() => onNavigate('beranda')}
              className="px-4 py-3 bg-white border-2 border-amber-300 hover:bg-amber-50 text-slate-900 text-sm font-bold rounded-xl transition-colors min-h-[44px]"
            >
              Kembali ke Beranda
            </button>
          </div>
        </div>

        <div className="lg:col-span-5 rounded-2xl overflow-hidden border-2 border-sky-300 bg-sky-50 min-h-[240px]">
          {!bannerError ? (
            <img
              src="/src/assets/images/sd_petunjuk_anak_sd_1797426805332.jpg"
              alt="Dua siswa SD berseragam merah putih belajar dengan tablet gelombang bunyi dan headphone musik"
              referrerPolicy="no-referrer"
              onError={() => setBannerError(true)}
              className="w-full h-full object-cover lg:h-full"
            />
          ) : (
            <div className="w-full h-full flex items-center justify-center p-6 text-sky-900 font-display font-bold">
              Petunjuk Belajar Anak SD
            </div>
          )}
        </div>
      </div>

      {/* 6 Langkah Penggunaan */}
      <div className="bg-gradient-to-br from-white via-sky-50/40 to-amber-50/40 border-2 border-sky-200 rounded-2xl p-6">
        <h2 className="font-display text-xl font-bold text-slate-900 mb-1">
          Langkah-Langkah Belajar Berurutan (01 – 06)
        </h2>
        <p className="text-sm text-slate-600 mb-5">
          Klik langkah bergambar mana saja untuk langsung melompat ke bagian tersebut.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {STEPS.map((st) => (
            <button
              key={st.num}
              type="button"
              onClick={() => onNavigate(st.target)}
              className={`text-left p-5 rounded-2xl border-2 transition-transform hover:-translate-y-0.5 flex flex-col justify-between gap-3 ${st.card}`}
            >
              <div>
                <div className="flex items-center gap-3 mb-3">
                  <TpIllustration tpIndex={st.tpIdx} className="w-11 h-11 shrink-0 rounded-xl shadow-sm" />
                  <div>
                    <span
                      className={`inline-block font-mono text-xs font-bold px-2.5 py-0.5 rounded-lg mb-1 ${st.color}`}
                    >
                      Langkah {st.num}
                    </span>
                    <h3 className="font-display text-base font-bold text-slate-900">
                      {st.title}
                    </h3>
                  </div>
                </div>
                <p className="text-xs sm:text-sm text-slate-700 leading-relaxed">
                  {st.desc}
                </p>
              </div>
              <span className="text-xs font-bold text-slate-900 inline-flex items-center gap-1">
                <span>Buka bagian ini</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </span>
            </button>
          ))}
        </div>
      </div>

      {/* Panduan Tombol & Kontrol Interaktif */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="bg-gradient-to-br from-sky-50 via-white to-indigo-50 border-2 border-sky-300 rounded-2xl p-6 space-y-4">
          <h2 className="font-display text-lg font-bold text-slate-900">
            Mengenal Tombol Interaktif di Layar
          </h2>

          <div className="space-y-3 text-sm text-slate-700">
            <div className="flex items-start gap-3 p-3 rounded-xl bg-white border border-sky-200">
              <div className="w-10 h-10 rounded-xl bg-sky-500 text-white flex items-center justify-center shrink-0">
                <Music className="w-5 h-5" />
              </div>
              <div>
                <p className="font-bold text-slate-900">Musik &amp; Efek Suara (Pojok Kanan Bawah)</p>
                <p className="text-xs text-slate-600 mt-0.5">
                  Tekan <strong>Musik</strong> untuk menyalakan atau mematikan backsound ceria selama belajar. Tekan <strong>Efek</strong> untuk mengatur bunyi lonceng jawaban benar.
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3 p-3 rounded-xl bg-white border border-amber-200">
              <div className="w-10 h-10 rounded-xl bg-amber-400 text-slate-950 flex items-center justify-center shrink-0">
                <Hand className="w-5 h-5" />
              </div>
              <div>
                <p className="font-bold text-slate-900">Geser Langsung (Seret) di Lab Cahaya</p>
                <p className="text-xs text-slate-600 mt-0.5">
                  Pada percobaan Karton Berlubang dan Cermin Datar, kamu dapat menyentuh dan menyeret langsung karton hijau atau titik kuning senter di dalam gambar!
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3 p-3 rounded-xl bg-white border border-indigo-200">
              <div className="w-10 h-10 rounded-xl bg-indigo-600 text-white flex items-center justify-center shrink-0">
                <SlidersHorizontal className="w-5 h-5" />
              </div>
              <div>
                <p className="font-bold text-slate-900">Bilah Xilofon &amp; Pengatur Gelombang</p>
                <p className="text-xs text-slate-600 mt-0.5">
                  Tekan bilah nada <strong>Do–Do&rsquo;</strong> di Lab Bunyi untuk mendengar tinggi nada sekaligus melihat kerapatan gelombang berubah langsung.
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3 p-3 rounded-xl bg-white border border-rose-200">
              <div className="w-10 h-10 rounded-xl bg-rose-500 text-white flex items-center justify-center shrink-0">
                <BookmarkPlus className="w-5 h-5" />
              </div>
              <div>
                <p className="font-bold text-slate-900">Catat Hasil Pengamatan &amp; Mode Presentasi</p>
                <p className="text-xs text-slate-600 mt-0.5">
                  Setiap selesai mencoba simulasi, tekan <strong>Catat Hasil Pengamatan ini</strong> agar otomatis tersimpan ke halaman Laporan (TP 5) yang siap dipresentasikan atau dicetak.
                </p>
              </div>
            </div>
          </div>
        </div>

        <div className="bg-gradient-to-br from-emerald-50 via-white to-amber-50 border-2 border-emerald-300 rounded-2xl p-6 space-y-4">
          <h2 className="font-display text-lg font-bold text-slate-900">
            Aturan Belajar Bersama &amp; Tips untuk Guru
          </h2>

          <div className="space-y-3 text-sm text-slate-700">
            <div className="flex items-start gap-3 p-3 rounded-xl bg-white border border-emerald-200">
              <div className="w-10 h-10 rounded-xl bg-emerald-500 text-white flex items-center justify-center shrink-0">
                <Users className="w-5 h-5" />
              </div>
              <div>
                <p className="font-bold text-slate-900">Bergantian Mencoba dengan Adil</p>
                <p className="text-xs text-slate-600 mt-0.5">
                  Gunakan pembagian peran (Ketua, Pengamat Alat, Pencatat Data, Penyaji Hasil) agar semua anggota kelompok aktif terlibat.
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3 p-3 rounded-xl bg-white border border-sky-200">
              <div className="w-10 h-10 rounded-xl bg-sky-500 text-white flex items-center justify-center shrink-0">
                <Volume2 className="w-5 h-5" />
              </div>
              <div>
                <p className="font-bold text-slate-900">Atur Volume Suara Perangkat</p>
                <p className="text-xs text-slate-600 mt-0.5">
                  Jika digunakan berkelompok di ruang kelas yang sama, atur volume speaker secukupnya atau matikan musik latar saat sesi presentasi teman.
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3 p-3 rounded-xl bg-white border border-amber-200">
              <div className="w-10 h-10 rounded-xl bg-amber-400 text-slate-950 flex items-center justify-center shrink-0">
                <Printer className="w-5 h-5" />
              </div>
              <div>
                <p className="font-bold text-slate-900">Proyektor &amp; Cetak Lembar Kerja</p>
                <p className="text-xs text-slate-600 mt-0.5">
                  Guru dapat menampilkan simulasi langsung di layar proyektor saat demonstrasi, dan siswa dapat mencetak laporan kelompoknya sebagai bukti portofolio TP 5.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
