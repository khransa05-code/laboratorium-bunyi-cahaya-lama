
import React, { useEffect, useRef, useState } from 'react';
import { CheckCircle2, CloudLightning, Volume2, Zap } from 'lucide-react';
import { COMPARISON_ROWS } from '../data/curriculumData';
import { soundEngine } from '../utils/soundEngine';
import { CaseDetectiveIllustration } from './KidIllustrations';
import petirImage from '../assets/images/sd_petir_pelangi_1797425217213.jpg';

interface ComparisonAnalysisProps {
  isTP3Completed: boolean;
  onCompleteTP3: () => void;
}

const ANALYSIS_CASES = [
  {
    id: 'kasus-1',
    prompt:
      'Astronot di permukaan Bulan yang hampa udara dapat melihat cahaya Matahari dan wajah rekannya melalui kaca helm, tetapi tidak bisa mendengar suara teriakan tanpa alat radio. Mengapa demikian?',
    options: [
      'Cahaya merambat lebih lambat daripada bunyi di luar angkasa',
      'Bunyi memerlukan medium partikel untuk merambat sedangkan cahaya dapat merambat di ruang hampa',
      'Helm astronot menyerap seluruh gelombang cahaya dan bunyi',
    ],
    correctIdx: 1,
    reason:
      'Tepat! Ruang hampa tidak memiliki molekul udara untuk menghantarkan getaran bunyi, tetapi gelombang cahaya tetap dapat merambat tanpa medium.',
  },
  {
    id: 'kasus-2',
    prompt:
      'Saat guru memukul lonceng di ujung lapangan, suara terdengar oleh siswa di seluruh penjuru lapangan, sedangkan cahaya lampu senter yang diarahkan ke papan tulis hanya menerangi bagian tertentu. Kesimpulan yang paling tepat adalah...',
    options: [
      'Bunyi merambat ke segala arah melalui udara, sedangkan cahaya merambat lurus membentuk berkas',
      'Bunyi hanya merambat lurus, sedangkan cahaya membelok ke segala arah',
      'Bunyi dan cahaya memiliki kecepatan rambat yang sama persis',
    ],
    correctIdx: 0,
    reason:
      'Benar! Gelombang bunyi menyebar ke segala arah di udara, sedangkan berkas cahaya merambat lurus dari sumbernya.',
  },
  {
    id: 'kasus-3',
    prompt:
      'Di ruang aula besar yang kosong dan berdinding beton, suara pembicara terdengar berpantul-pantul (gaung), sementara cahaya lampu ruangan tidak terdengar bergaung. Upaya terbaik untuk mengurangi gaung adalah...',
    options: [
      'Mengganti lampu ruangan dengan cahaya warna biru',
      'Melapisi dinding aula dengan bahan berpori seperti karpet, tirai tebal, atau busa peredam',
      'Menutup jendela kaca dengan papan kayu agar cahaya tidak masuk',
    ],
    correctIdx: 1,
    reason:
      'Tepat! Bahan lunak dan berpori menyerap gelombang bunyi yang memantul sehingga suara pembicara terdengar jernih.',
  },
];

export const ComparisonAnalysis: React.FC<ComparisonAnalysisProps> = ({
  isTP3Completed,
  onCompleteTP3,
}) => {
  const [distanceKm, setDistanceKm] = useState(1.7);
  const [lightningActive, setLightningActive] = useState(false);
  const [flashGlow, setFlashGlow] = useState(false);
  const [elapsedSec, setElapsedSec] = useState(0);
  const [thunderArrived, setThunderArrived] = useState(false);
  const [imgError, setImgError] = useState(false);

  const [caseAnswers, setCaseAnswers] = useState<Record<string, number>>({});
  const timerRef = useRef<number | null>(null);

  const expectedThunderSec = Number((distanceKm / 0.34).toFixed(2));

  useEffect(() => {
    return () => {
      if (timerRef.current !== null) {
        window.clearInterval(timerRef.current);
      }
    };
  }, []);

  const handleTriggerLightning = () => {
    if (timerRef.current !== null) {
      window.clearInterval(timerRef.current);
    }

    const targetTime = distanceKm / 0.34;
    const startMs = performance.now();

    setLightningActive(true);
    setFlashGlow(true);
    setThunderArrived(false);
    setElapsedSec(0);

    window.setTimeout(() => setFlashGlow(false), 380);

    let arrivedFlag = false;

    timerRef.current = window.setInterval(() => {
      const nowSec = (performance.now() - startMs) / 1000;

      if (nowSec >= targetTime) {
        setElapsedSec(Number(targetTime.toFixed(2)));

        if (!arrivedFlag) {
          arrivedFlag = true;
          setThunderArrived(true);
          soundEngine.playThunderRumble();
        }

        if (timerRef.current !== null) {
          window.clearInterval(timerRef.current);
          timerRef.current = null;
        }
      } else {
        setElapsedSec(Number(nowSec.toFixed(2)));
      }
    }, 50);
  };

  const handleCaseSelect = (caseId: string, optionIdx: number) => {
    const updated = { ...caseAnswers, [caseId]: optionIdx };
    setCaseAnswers(updated);

    const target = ANALYSIS_CASES.find((c) => c.id === caseId);

    const allCorrect = ANALYSIS_CASES.every(
      (c) => updated[c.id] === c.correctIdx
    );

    if (allCorrect) {
      soundEngine.playCelebrationFanfare();
      onCompleteTP3();
    } else if (target && optionIdx === target.correctIdx) {
      soundEngine.playSuccessChime();
    } else {
      soundEngine.playTryAgainTone();
    }
  };

  const progressPct = lightningActive
    ? Math.min(100, (elapsedSec / expectedThunderSec) * 100)
    : 0;

  return (
    <section
      id="perbandingan"
      className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 border-t-2 border-indigo-100"
    >
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-6">
        <div>
          <p className="text-xs font-semibold text-indigo-700 mb-1">
            Tujuan Pembelajaran 3 · Menganalisis Perbedaan Sifat Bunyi &amp; Cahaya
          </p>

          <h2 className="font-display text-2xl sm:text-3xl font-bold text-slate-900">
            Mengapa Kilat Terlihat Lebih Dulu daripada Guntur?
          </h2>

          <p className="text-sm sm:text-base text-slate-600 mt-1 max-w-3xl">
            Bandingkan kecepatan rambat, kebutuhan medium, dan interaksi terhadap benda antara gelombang bunyi dan cahaya.
          </p>
        </div>

        {isTP3Completed && (
          <span className="inline-flex items-center gap-1.5 text-xs font-bold text-emerald-700 shrink-0">
            <CheckCircle2 className="w-4 h-4" />
            <span>TP 3 Tercapai</span>
          </span>
        )}
      </div>

      {/* Simulasi Kilat dan Guntur */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch mb-8">
        <div className="lg:col-span-6 relative rounded-2xl overflow-hidden border-2 border-indigo-200 bg-sky-900 min-h-[280px]">
          {!imgError ? (
            <img
              src={petirImage}
              alt="Ilustrasi pelangi, bukit hijau, awan hujan, dan kilat petir"
              onError={() => setImgError(true)}
              className="w-full h-full object-cover lg:h-full transition-all duration-150"
              style={{
                filter: flashGlow
                  ? 'brightness(1.45) contrast(1.1)'
                  : 'brightness(1)',
              }}
            />
          ) : (
            <div className="w-full h-full min-h-[280px] bg-indigo-950 flex flex-col items-center justify-center text-white p-6">
              <CloudLightning className="w-12 h-12 text-amber-400 mb-2" />
              <p className="font-display font-semibold">
                Simulasi Kilat &amp; Guntur
              </p>
            </div>
          )}

          <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-slate-950/90 via-slate-950/65 to-transparent p-5 text-white">
            <div className="flex items-center justify-between text-xs mb-1.5">
              <span className="inline-flex items-center gap-1.5 font-semibold text-amber-300">
                <Zap className="w-3.5 h-3.5" />
                <span>Cahaya Kilat: Langsung terlihat (0,00 detik)</span>
              </span>

              <span className="font-mono tabular-nums text-slate-200">
                Jarak: {distanceKm.toFixed(1)} km
              </span>
            </div>

            <div className="w-full h-2.5 bg-slate-800 rounded-full overflow-hidden mb-2">
              <div
                className="h-full bg-sky-400 transition-all duration-75"
                style={{ width: `${progressPct}%` }}
              />
            </div>

            <div className="flex items-center justify-between text-xs">
              <span className="inline-flex items-center gap-1.5 text-sky-300 font-semibold">
                <Volume2 className="w-3.5 h-3.5" />
                <span>
                  {!lightningActive
                    ? 'Tekan "Picu Petir" untuk mengamati selisih waktu'
                    : thunderArrived
                    ? `Bunyi Guntur Tiba pada ${expectedThunderSec} detik`
                    : 'Gelombang bunyi guntur sedang merambat di udara...'}
                </span>
              </span>

              <span className="font-mono tabular-nums text-white font-semibold">
                {elapsedSec.toFixed(2)} dtk
              </span>
            </div>
          </div>
        </div>

        <div className="lg:col-span-6 bg-gradient-to-br from-indigo-50 via-white to-sky-50 border-2 border-indigo-300 rounded-2xl p-6 flex flex-col justify-between gap-5">
          <div>
            <h3 className="font-display text-lg font-bold text-slate-900">
              Simulasi Selisih Waktu Kilat dan Guntur
            </h3>

            <p className="text-sm text-slate-700 mt-1 leading-relaxed">
              Cahaya kilat melaju super cepat (
              <strong className="text-amber-700">300.000 km/detik</strong>)
              sehingga langsung sampai di mata kita. Sementara bunyi guntur
              melaju lebih pelan (
              <strong className="text-sky-700">340 meter/detik</strong>)
              melalui udara.
            </p>

            <div className="mt-5">
              <div className="flex items-center justify-between text-sm mb-1.5">
                <label
                  htmlFor="storm-distance"
                  className="font-semibold text-slate-800"
                >
                  Jarak Awan Petir dari Rumah
                </label>

                <span className="font-mono text-xs font-bold text-indigo-700 tabular-nums">
                  {distanceKm.toFixed(1)} km (
                  {Math.round(distanceKm * 1000)} m)
                </span>
              </div>

              <input
                id="storm-distance"
                type="range"
                min={0.5}
                max={3.4}
                step={0.1}
                value={distanceKm}
                onChange={(e) => {
                  setDistanceKm(Number(e.target.value));
                  setLightningActive(false);
                  setThunderArrived(false);
                  setElapsedSec(0);

                  if (timerRef.current !== null) {
                    window.clearInterval(timerRef.current);
                    timerRef.current = null;
                  }
                }}
                className="w-full accent-indigo-600 cursor-pointer"
              />

              <div className="flex justify-between text-xs text-slate-600 mt-1">
                <span>0,5 km (1,5 dtk)</span>
                <span>1,7 km (5,0 dtk)</span>
                <span>3,4 km (10,0 dtk)</span>
              </div>
            </div>

            <div className="mt-5 grid grid-cols-2 gap-3">
              <div className="p-3.5 rounded-xl bg-amber-100/90 border-2 border-amber-300">
                <p className="text-xs text-amber-900 font-bold">
                  Waktu Tiba Cahaya
                </p>
                <p className="font-mono text-base font-bold text-amber-950 tabular-nums mt-0.5">
                  0,00001 dtk
                </p>
              </div>

              <div className="p-3.5 rounded-xl bg-sky-100/90 border-2 border-sky-300">
                <p className="text-xs text-sky-900 font-bold">
                  Waktu Tiba Guntur
                </p>
                <p className="font-mono text-base font-bold text-sky-950 tabular-nums mt-0.5">
                  {expectedThunderSec.toFixed(2)} dtk
                </p>
              </div>
            </div>
          </div>

          <button
            type="button"
            onClick={handleTriggerLightning}
            className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 bg-gradient-to-r from-indigo-600 to-sky-600 hover:from-indigo-700 hover:to-sky-700 text-white text-sm font-bold rounded-xl shadow-sm transition-colors min-h-[44px]"
          >
            <CloudLightning className="w-4 h-4 text-amber-300" />
            <span>Picu Petir &amp; Hitung Waktu Guntur</span>
          </button>
        </div>
      </div>

      {/* Tabel Perbandingan */}
      <div className="bg-white border-2 border-sky-200 rounded-2xl overflow-hidden mb-8">
        <div className="px-6 py-4 bg-gradient-to-r from-sky-100 via-white to-amber-100 border-b-2 border-sky-200">
          <h3 className="font-display text-lg font-bold text-slate-900">
            Tabel Perbandingan Sifat Bunyi dan Cahaya
          </h3>

          <p className="text-sm text-slate-700">
            Amati perbedaan sifat gelombang bunyi (biru) dan cahaya (kuning)
            dari percobaanmu.
          </p>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b-2 border-slate-200 text-xs font-bold">
                <th className="py-3.5 px-5 bg-indigo-50 text-indigo-950">
                  Aspek Pengamatan
                </th>
                <th className="py-3.5 px-5 bg-sky-100 text-sky-950">
                  Gelombang Bunyi
                </th>
                <th className="py-3.5 px-5 bg-amber-100 text-amber-950">
                  Gelombang Cahaya
                </th>
                <th className="py-3.5 px-5 bg-emerald-100 text-emerald-950">
                  Bukti Sehari-hari
                </th>
              </tr>
            </thead>

            <tbody className="divide-y divide-slate-100 text-sm text-slate-800">
              {COMPARISON_ROWS.map((row) => (
                <tr key={row.id} className="hover:bg-slate-50/70 align-top">
                  <td className="py-4 px-5 font-bold text-indigo-950 bg-indigo-50/30 whitespace-nowrap">
                    {row.aspect}
                  </td>

                  <td className="py-4 px-5 leading-relaxed bg-sky-50/40">
                    {row.soundBehavior}
                  </td>

                  <td className="py-4 px-5 leading-relaxed bg-amber-50/40">
                    {row.lightBehavior}
                  </td>

                  <td className="py-4 px-5 text-slate-700 leading-relaxed bg-emerald-50/30">
                    {row.dailyExample}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Tantangan Detektif */}
      <div className="bg-gradient-to-br from-indigo-50 via-white to-amber-50 border-2 border-indigo-300 rounded-2xl p-6">
        <div className="pb-4 border-b border-indigo-200 mb-5">
          <h3 className="font-display text-lg font-bold text-slate-900">
            Tantangan Detektif Kasus Nyata (Selesaikan 3 Kasus untuk TP 3)
          </h3>

          <p className="text-sm text-slate-700">
            Amati gambar kasus dan pilih alasan ilmiah yang paling tepat!
          </p>
        </div>

        <div className="space-y-5">
          {ANALYSIS_CASES.map((item, idx) => {
            const chosen = caseAnswers[item.id];
            const hasChosen = chosen !== undefined;
            const isCorrect = chosen === item.correctIdx;

            return (
              <div
                key={item.id}
                className="p-5 rounded-2xl border-2 border-indigo-200 bg-white space-y-4"
              >
                <div className="flex items-start gap-4">
                  <CaseDetectiveIllustration
                    index={idx}
                    className="w-16 h-16 shrink-0 rounded-2xl shadow-sm"
                  />

                  <p className="text-sm sm:text-base font-bold text-slate-900 leading-relaxed">
                    {idx + 1}. {item.prompt}
                  </p>
                </div>

                <div className="grid grid-cols-1 gap-2">
                  {item.options.map((opt, optIdx) => {
                    const selected = chosen === optIdx;

                    return (
                      <button
                        key={optIdx}
                        type="button"
                        onClick={() => handleCaseSelect(item.id, optIdx)}
                        className={`text-left px-4 py-3 rounded-xl border-2 text-sm transition-colors min-h-[44px] ${
                          selected
                            ? optIdx === item.correctIdx
                              ? 'border-emerald-600 bg-emerald-100 text-emerald-950 font-bold'
                              : 'border-rose-500 bg-rose-100 text-rose-950 font-bold'
                            : 'border-sky-100 bg-sky-50/40 text-slate-800 hover:border-indigo-400 hover:bg-indigo-50/40'
                        }`}
                      >
                        {opt}
                      </button>
                    );
                  })}
                </div>

                {hasChosen && (
                  <p
                    className={`text-xs sm:text-sm font-bold ${
                      isCorrect ? 'text-emerald-700' : 'text-rose-700'
                    }`}
                  >
                    {isCorrect
                      ? item.reason
                      : 'Yuk baca lagi tabel perbandingan bunyi dan cahaya di atas, lalu pilih jawaban yang paling tepat!'}
                  </p>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
