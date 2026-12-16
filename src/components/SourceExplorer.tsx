import React, { useMemo, useState } from 'react';
import { CheckCircle2, Headphones, RotateCcw, Sun, Volume2 } from 'lucide-react';
import { EVERYDAY_SOURCES } from '../data/curriculumData';
import { EverydaySourceItem, SourceCategory } from '../types/learning';
import { soundEngine } from '../utils/soundEngine';
import { SourceIllustration } from './SourceIllustration';

interface SourceExplorerProps {
  onCompleteTP1: () => void;
  isCompleted: boolean;
}

const CHALLENGE_IDS = [
  'gitar',
  'matahari',
  'bel',
  'senter',
  'kunang',
  'petir',
  'gendang',
  'api-unggun',
];

const SOUND_MYSTERY_IDS = ['gitar', 'bel', 'gendang', 'peluit', 'petir', 'api-unggun'];

const CATEGORY_LABEL: Record<SourceCategory, string> = {
  bunyi: 'Sumber Bunyi',
  cahaya: 'Sumber Cahaya',
  keduanya: 'Bunyi & Cahaya',
};

export const SourceExplorer: React.FC<SourceExplorerProps> = ({
  onCompleteTP1,
  isCompleted,
}) => {
  const [filter, setFilter] = useState<'semua' | SourceCategory>('semua');
  const [selectedItem, setSelectedItem] = useState<EverydaySourceItem>(
    EVERYDAY_SOURCES[0]
  );
  const [activeMode, setActiveMode] = useState<
    'eksplorasi' | 'tebak-suara' | 'tantangan'
  >('eksplorasi');
  const [litPreviewId, setLitPreviewId] = useState<string | null>(null);
  const [soundBannerFailed, setSoundBannerFailed] = useState(false);
  const [lightBannerFailed, setLightBannerFailed] = useState(false);

  // Mystery sound game state
  const [mysteryIdx, setMysteryIdx] = useState(0);
  const [mysteryGuess, setMysteryGuess] = useState<string | null>(null);
  const [mysteryScore, setMysteryScore] = useState(0);

  // Sorting challenge state
  const [answers, setAnswers] = useState<Record<string, SourceCategory>>({});
  const [checkedChallenge, setCheckedChallenge] = useState(false);

  const filteredItems = useMemo(() => {
    if (filter === 'semua') return EVERYDAY_SOURCES;
    return EVERYDAY_SOURCES.filter((item) => item.category === filter);
  }, [filter]);

  const challengeItems = useMemo(
    () => EVERYDAY_SOURCES.filter((item) => CHALLENGE_IDS.includes(item.id)),
    []
  );

  const mysteryItems = useMemo(
    () => EVERYDAY_SOURCES.filter((item) => SOUND_MYSTERY_IDS.includes(item.id)),
    []
  );

  const currentMystery = mysteryItems[mysteryIdx % mysteryItems.length];

  const handleSelectAndTest = (item: EverydaySourceItem) => {
    setSelectedItem(item);
    if (item.soundFreq) {
      soundEngine.playSourceEffect(item.id, item.soundFreq);
    } else {
      soundEngine.playClickPop();
    }
    if (item.lightColor) {
      setLitPreviewId(item.id);
      window.setTimeout(() => {
        setLitPreviewId((curr) => (curr === item.id ? null : curr));
      }, 1200);
    }
  };

  const handlePlayMysterySound = () => {
    soundEngine.playSourceEffect(
      currentMystery.id,
      currentMystery.soundFreq || 440
    );
  };

  const handleGuessMystery = (itemId: string) => {
    if (mysteryGuess !== null) return;
    setMysteryGuess(itemId);
    if (itemId === currentMystery.id) {
      setMysteryScore((s) => s + 1);
      soundEngine.playSuccessChime();
    } else {
      soundEngine.playTryAgainTone();
    }
  };

  const handleNextMystery = () => {
    setMysteryGuess(null);
    setMysteryIdx((i) => (i + 1) % mysteryItems.length);
  };

  const handleAnswerPick = (itemId: string, cat: SourceCategory) => {
    soundEngine.playClickPop();
    setCheckedChallenge(false);
    setAnswers((prev) => ({ ...prev, [itemId]: cat }));
  };

  const correctCount = useMemo(() => {
    return challengeItems.filter((item) => answers[item.id] === item.category)
      .length;
  }, [answers, challengeItems]);

  const handleCheckChallenge = () => {
    setCheckedChallenge(true);
    if (correctCount >= 6) {
      soundEngine.playCelebrationFanfare();
      onCompleteTP1();
    } else {
      soundEngine.playTryAgainTone();
    }
  };

  const handleResetChallenge = () => {
    soundEngine.playClickPop();
    setAnswers({});
    setCheckedChallenge(false);
  };

  return (
    <section
      id="sumber"
      className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 border-t-2 border-sky-100"
    >
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 mb-6">
        <div>
          <p className="text-xs font-semibold text-sky-700 mb-1">
            Tujuan Pembelajaran 1 · Mengidentifikasi Sumber Bunyi &amp; Cahaya
          </p>
          <h2 className="font-display text-2xl sm:text-3xl font-bold text-slate-900">
            Detektif Sumber Bunyi dan Cahaya di Sekitar Kita
          </h2>
          <p className="text-sm sm:text-base text-slate-600 mt-1 max-w-3xl">
            Benda yang bergetar menghasilkan <strong>bunyi</strong>, sedangkan benda yang memancarkan sinar disebut <strong>sumber cahaya</strong>. Klik benda untuk mendengar suaranya atau mainkan Tebak Suara Misteri!
          </p>
        </div>

        <div
          role="tablist"
          aria-label="Mode Kegiatan TP 1"
          className="inline-flex flex-wrap items-center gap-1.5 p-1.5 bg-gradient-to-r from-sky-100 via-indigo-100 to-amber-100 border border-sky-200 rounded-xl self-start shrink-0"
        >
          <button
            type="button"
            role="tab"
            aria-selected={activeMode === 'eksplorasi'}
            onClick={() => {
              soundEngine.playClickPop();
              setActiveMode('eksplorasi');
            }}
            className={`px-3.5 py-2 text-xs sm:text-sm font-bold rounded-lg transition-colors whitespace-nowrap shrink-0 min-h-[40px] ${
              activeMode === 'eksplorasi'
                ? 'bg-sky-600 text-white shadow-sm'
                : 'text-slate-700 hover:bg-white/70'
            }`}
          >
            Eksplorasi Benda
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={activeMode === 'tebak-suara'}
            onClick={() => {
              soundEngine.playClickPop();
              setActiveMode('tebak-suara');
            }}
            className={`px-3.5 py-2 text-xs sm:text-sm font-bold rounded-lg transition-colors whitespace-nowrap shrink-0 min-h-[40px] ${
              activeMode === 'tebak-suara'
                ? 'bg-indigo-600 text-white shadow-sm'
                : 'text-slate-700 hover:bg-white/70'
            }`}
          >
            Tebak Suara
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={activeMode === 'tantangan'}
            onClick={() => {
              soundEngine.playClickPop();
              setActiveMode('tantangan');
            }}
            className={`px-3.5 py-2 text-xs sm:text-sm font-bold rounded-lg transition-colors whitespace-nowrap shrink-0 min-h-[40px] ${
              activeMode === 'tantangan'
                ? 'bg-amber-400 text-slate-950 shadow-sm'
                : 'text-slate-700 hover:bg-white/70'
            }`}
          >
            Klasifikasi
          </button>
        </div>
      </div>

      {/* Illustrated Quick Guide Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5 mb-6">
        <button
          type="button"
          onClick={() => {
            soundEngine.playSourceEffect('gitar', 330);
            setActiveMode('eksplorasi');
            setFilter('bunyi');
          }}
          className="group text-left bg-gradient-to-r from-sky-100 to-sky-50 border-2 border-sky-300 hover:border-sky-500 rounded-2xl overflow-hidden grid grid-cols-1 sm:grid-cols-12 items-stretch transition-colors"
        >
          <div className="sm:col-span-5 h-36 sm:h-auto bg-sky-100 overflow-hidden">
            {!soundBannerFailed ? (
              <img
                src="/src/assets/images/sd_ilustrasi_bunyi_1797425215420.jpg"
                alt="Ilustrasi sumber bunyi: gitar, gendang, bel, dan peluit"
                referrerPolicy="no-referrer"
                onError={() => setSoundBannerFailed(true)}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-200"
              />
            ) : (
              <div className="w-full h-full flex items-center justify-center">
                <Volume2 className="w-10 h-10 text-sky-700" />
              </div>
            )}
          </div>
          <div className="sm:col-span-7 p-4 sm:p-5 flex flex-col justify-center">
            <p className="text-xs font-bold text-sky-800 mb-1">Kelompok Sumber Bunyi</p>
            <h3 className="font-display text-lg font-bold text-slate-900">
              Benda Bergetar Menghasilkan Suara
            </h3>
            <p className="text-xs text-slate-700 mt-1">
              Contohnya gitar, gendang, bel sekolah, dan peluit. Klik untuk menyaring semua sumber bunyi!
            </p>
          </div>
        </button>

        <button
          type="button"
          onClick={() => {
            soundEngine.playClickPop();
            setActiveMode('eksplorasi');
            setFilter('cahaya');
          }}
          className="group text-left bg-gradient-to-r from-amber-100 to-amber-50 border-2 border-amber-300 hover:border-amber-500 rounded-2xl overflow-hidden grid grid-cols-1 sm:grid-cols-12 items-stretch transition-colors"
        >
          <div className="sm:col-span-5 h-36 sm:h-auto bg-amber-100 overflow-hidden">
            {!lightBannerFailed ? (
              <img
                src="/src/assets/images/sd_ilustrasi_cahaya_1797425217191.jpg"
                alt="Ilustrasi sumber cahaya: matahari, senter, lilin, dan kunang-kunang"
                referrerPolicy="no-referrer"
                onError={() => setLightBannerFailed(true)}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-200"
              />
            ) : (
              <div className="w-full h-full flex items-center justify-center">
                <Sun className="w-10 h-10 text-amber-600" />
              </div>
            )}
          </div>
          <div className="sm:col-span-7 p-4 sm:p-5 flex flex-col justify-center">
            <p className="text-xs font-bold text-amber-800 mb-1">Kelompok Sumber Cahaya</p>
            <h3 className="font-display text-lg font-bold text-slate-900">
              Benda yang Memancarkan Sinar
            </h3>
            <p className="text-xs text-slate-700 mt-1">
              Contohnya matahari, senter, lilin, dan kunang-kunang. Klik untuk menyaring semua sumber cahaya!
            </p>
          </div>
        </button>
      </div>

      {activeMode === 'eksplorasi' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* Daftar Kartu Benda Bergambar */}
          <div className="lg:col-span-7 bg-gradient-to-br from-white via-sky-50/40 to-amber-50/40 border-2 border-sky-200 rounded-2xl p-5">
            <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-sky-200/70">
              <div className="flex items-center gap-1.5 p-1 bg-sky-100/80 rounded-xl overflow-x-auto">
                {(
                  [
                    { id: 'semua', label: 'Semua (10)' },
                    { id: 'bunyi', label: 'Bunyi' },
                    { id: 'cahaya', label: 'Cahaya' },
                    { id: 'keduanya', label: 'Keduanya' },
                  ] as const
                ).map((tab) => (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => {
                      soundEngine.playClickPop();
                      setFilter(tab.id);
                    }}
                    className={`px-3 py-1.5 text-xs font-bold rounded-lg transition-colors whitespace-nowrap shrink-0 min-h-[36px] ${
                      filter === tab.id
                        ? 'bg-sky-600 text-white shadow-sm'
                        : 'text-slate-700 hover:bg-white/80'
                    }`}
                  >
                    {tab.label}
                  </button>
                ))}
              </div>
              <span className="text-xs font-semibold text-sky-800">
                Klik gambar untuk mendengar / menyalakan
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-4">
              {filteredItems.map((item) => {
                const isSelected = selectedItem.id === item.id;
                const isLit = litPreviewId === item.id;
                const categoryColors =
                  item.category === 'cahaya'
                    ? isSelected
                      ? 'border-amber-500 bg-amber-100 shadow-sm'
                      : 'border-amber-200 bg-amber-50/60 hover:border-amber-400'
                    : item.category === 'keduanya'
                    ? isSelected
                      ? 'border-emerald-500 bg-emerald-100 shadow-sm'
                      : 'border-emerald-200 bg-emerald-50/60 hover:border-emerald-400'
                    : isSelected
                    ? 'border-sky-500 bg-sky-100 shadow-sm'
                    : 'border-sky-200 bg-sky-50/60 hover:border-sky-400';

                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => handleSelectAndTest(item)}
                    className={`text-left p-3.5 rounded-2xl border-2 transition-all flex items-center gap-3.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-600 ${categoryColors}`}
                  >
                    <SourceIllustration
                      id={item.id}
                      lit={isLit}
                      className={`w-16 h-16 shrink-0 transition-transform ${
                        isSelected ? 'scale-105' : ''
                      }`}
                    />
                    <div className="min-w-0">
                      <p className="font-display font-bold text-sm text-slate-900">
                        {item.name}
                      </p>
                      <p className="text-xs font-medium text-slate-700 mt-0.5">
                        {CATEGORY_LABEL[item.category]} · {item.originType}
                      </p>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Panel Pengamatan Detail */}
          <div className="lg:col-span-5 bg-gradient-to-br from-amber-50 via-white to-sky-50 border-2 border-amber-300 rounded-2xl p-6">
            <div className="flex items-start justify-between gap-4 pb-4 border-b border-amber-200/70">
              <div>
                <p className="text-xs font-bold text-sky-800 mb-1">
                  {CATEGORY_LABEL[selectedItem.category]} · Sumber {selectedItem.originType}
                </p>
                <h3 className="font-display text-xl font-bold text-slate-900">
                  {selectedItem.name}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => handleSelectAndTest(selectedItem)}
                className="px-4 py-2 rounded-xl bg-gradient-to-r from-sky-600 to-indigo-600 hover:from-sky-700 hover:to-indigo-700 text-white text-xs font-bold whitespace-nowrap shrink-0 min-h-[40px]"
              >
                Bunyikan / Nyalakan
              </button>
            </div>

            <div className="py-5 space-y-4">
              <div className="rounded-2xl bg-gradient-to-br from-sky-100/80 via-white to-amber-100/80 border-2 border-sky-200 p-5 flex items-center gap-5">
                <SourceIllustration
                  id={selectedItem.id}
                  lit={litPreviewId === selectedItem.id}
                  className="w-24 h-24 shrink-0"
                />
                <div className="space-y-2">
                  {selectedItem.soundFreq && (
                    <div className="flex items-center gap-2 text-sky-900">
                      <Volume2 className="w-5 h-5 shrink-0 text-sky-600" />
                      <div>
                        <p className="text-xs font-bold">Gelombang Bunyi</p>
                        <p className="font-mono text-xs text-slate-700 tabular-nums">
                          Nada uji: {selectedItem.soundFreq} Hz
                        </p>
                      </div>
                    </div>
                  )}
                  {selectedItem.lightColor && (
                    <div className="flex items-center gap-2 text-amber-900">
                      <Sun className="w-5 h-5 shrink-0 text-amber-500" />
                      <div>
                        <p className="text-xs font-bold">Pancaran Cahaya</p>
                        <p className="text-xs text-slate-700">
                          {selectedItem.originType === 'Alami'
                            ? 'Bersinar secara alami'
                            : 'Bersinar dengan bantuan energi'}
                        </p>
                      </div>
                    </div>
                  )}
                </div>
              </div>

              <div className="p-4 rounded-xl bg-white border border-sky-200">
                <h4 className="text-xs font-bold text-sky-800 mb-1">
                  Bagaimana Bunyi / Cahaya Dihasilkan?
                </h4>
                <p className="text-sm text-slate-700 leading-relaxed">
                  {selectedItem.mechanism}
                </p>
              </div>

              <div className="p-4 rounded-xl bg-white border border-amber-200">
                <h4 className="text-xs font-bold text-amber-800 mb-1">
                  Contoh dalam Kehidupan Sehari-hari
                </h4>
                <p className="text-sm text-slate-700 leading-relaxed">
                  {selectedItem.everydayContext}
                </p>
              </div>
            </div>

            <div className="pt-4 border-t border-amber-200/70 flex items-center justify-between gap-3">
              <span className="text-xs font-semibold text-slate-700">
                Uji telingamu di permainan suara!
              </span>
              <button
                type="button"
                onClick={() => {
                  soundEngine.playClickPop();
                  setActiveMode('tebak-suara');
                }}
                className="px-4 py-2 bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-bold rounded-xl whitespace-nowrap shrink-0 min-h-[40px]"
              >
                Main Tebak Suara
              </button>
            </div>
          </div>
        </div>
      )}

      {activeMode === 'tebak-suara' && (
        <div className="bg-gradient-to-br from-indigo-50 via-white to-sky-50 border-2 border-indigo-300 rounded-2xl p-6 space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-indigo-200">
            <div>
              <h3 className="font-display text-xl font-bold text-slate-900">
                Permainan Tebak Suara Misteri
              </h3>
              <p className="text-sm text-slate-700">
                Dengarkan bunyinya baik-baik, lalu klik gambar benda yang menghasilkan suara tersebut!
              </p>
            </div>
            <div className="text-sm font-bold text-indigo-800 tabular-nums shrink-0">
              Skor Tebakan: {mysteryScore} benar
            </div>
          </div>

          <div className="p-6 rounded-2xl bg-gradient-to-r from-indigo-100 via-sky-100 to-amber-100 border-2 border-indigo-300 flex flex-col sm:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-4">
              <div className="w-14 h-14 rounded-2xl bg-indigo-600 text-white flex items-center justify-center shrink-0">
                <Headphones className="w-7 h-7" />
              </div>
              <div>
                <p className="text-xs font-bold text-indigo-800">
                  Suara Misteri #{(mysteryIdx % mysteryItems.length) + 1}
                </p>
                <p className="font-display text-lg font-bold text-slate-900">
                  Benda apakah yang berbunyi ini?
                </p>
              </div>
            </div>

            <button
              type="button"
              onClick={handlePlayMysterySound}
              className="inline-flex items-center gap-2 px-5 py-3 bg-indigo-600 hover:bg-indigo-700 text-white text-sm font-bold rounded-xl transition-colors whitespace-nowrap shrink-0 min-h-[44px]"
            >
              <Volume2 className="w-5 h-5" />
              <span>Putar Suara Misteri</span>
            </button>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
            {mysteryItems.map((item) => {
              const isPicked = mysteryGuess === item.id;
              const isTarget = item.id === currentMystery.id;
              let cardStyle =
                'border-sky-200 bg-sky-50/50 hover:border-indigo-400 hover:bg-indigo-50';

              if (mysteryGuess !== null) {
                if (isTarget) {
                  cardStyle = 'border-emerald-500 bg-emerald-100';
                } else if (isPicked) {
                  cardStyle = 'border-rose-500 bg-rose-100';
                } else {
                  cardStyle = 'border-slate-200 bg-white opacity-60';
                }
              }

              return (
                <button
                  key={item.id}
                  type="button"
                  disabled={mysteryGuess !== null}
                  onClick={() => handleGuessMystery(item.id)}
                  className={`p-4 rounded-2xl border-2 text-left flex items-center gap-3 transition-all min-h-[76px] ${cardStyle}`}
                >
                  <SourceIllustration
                    id={item.id}
                    className="w-14 h-14 shrink-0"
                  />
                  <span className="font-display font-bold text-sm text-slate-900">
                    {item.name}
                  </span>
                </button>
              );
            })}
          </div>

          {mysteryGuess !== null && (
            <div className="pt-4 border-t border-indigo-200 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <p
                className={`text-sm font-bold ${
                  mysteryGuess === currentMystery.id
                    ? 'text-emerald-800'
                    : 'text-rose-800'
                }`}
              >
                {mysteryGuess === currentMystery.id
                  ? `Tepat sekali! Itu adalah suara ${currentMystery.name}. ${currentMystery.mechanism}`
                  : `Belum tepat. Suara tadi berasal dari ${currentMystery.name}.`}
              </p>

              <button
                type="button"
                onClick={handleNextMystery}
                className="px-5 py-2.5 bg-indigo-600 hover:bg-indigo-700 text-white text-sm font-bold rounded-xl whitespace-nowrap shrink-0 min-h-[44px]"
              >
                Suara Berikutnya
              </button>
            </div>
          )}
        </div>
      )}

      {activeMode === 'tantangan' && (
        <div className="bg-gradient-to-br from-amber-50 via-white to-emerald-50 border-2 border-amber-300 rounded-2xl p-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b border-amber-200">
            <div>
              <h3 className="font-display text-lg font-bold text-slate-900">
                Tantangan Seru: Kelompokkan Gambar Sumber Bunyi &amp; Cahaya!
              </h3>
              <p className="text-sm text-slate-700">
                Pilih kategori yang tepat untuk 8 gambar benda di bawah ini. Minimal 6 benar untuk menyelesaikan TP 1.
              </p>
            </div>
            <div className="flex items-center gap-3">
              {isCompleted && (
                <span className="inline-flex items-center gap-1.5 text-xs font-bold text-emerald-700">
                  <CheckCircle2 className="w-4 h-4" />
                  <span>TP 1 Tercapai</span>
                </span>
              )}
              <button
                type="button"
                onClick={handleResetChallenge}
                className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-bold text-amber-950 bg-amber-200 hover:bg-amber-300 rounded-lg min-h-[40px]"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span>Ulangi</span>
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 py-5">
            {challengeItems.map((item) => {
              const userChoice = answers[item.id];
              const isCorrect = userChoice === item.category;

              return (
                <div
                  key={item.id}
                  className="p-4 rounded-2xl border-2 border-sky-200 bg-white flex flex-col justify-between gap-3"
                >
                  <div className="flex items-center gap-3">
                    <SourceIllustration id={item.id} className="w-14 h-14 shrink-0" />
                    <div>
                      <span className="font-display font-bold text-sm text-slate-900 block">
                        {item.name}
                      </span>
                      <span className="text-xs text-slate-600">
                        Sumber {item.originType}
                      </span>
                    </div>
                  </div>

                  <div className="grid grid-cols-3 gap-2">
                    {(['bunyi', 'cahaya', 'keduanya'] as SourceCategory[]).map(
                      (cat) => {
                        const selected = userChoice === cat;
                        const activeColor =
                          cat === 'bunyi'
                            ? 'bg-sky-600 text-white border-sky-600'
                            : cat === 'cahaya'
                            ? 'bg-amber-400 text-slate-950 border-amber-500'
                            : 'bg-emerald-600 text-white border-emerald-600';

                        return (
                          <button
                            key={cat}
                            type="button"
                            onClick={() => handleAnswerPick(item.id, cat)}
                            className={`px-2.5 py-2 rounded-xl text-xs font-bold border-2 transition-colors min-h-[40px] ${
                              selected
                                ? activeColor
                                : 'bg-sky-50/50 text-slate-700 border-slate-200 hover:border-sky-300'
                            }`}
                          >
                            {cat === 'bunyi'
                              ? 'Bunyi'
                              : cat === 'cahaya'
                              ? 'Cahaya'
                              : 'Keduanya'}
                          </button>
                        );
                      }
                    )}
                  </div>

                  {checkedChallenge && (
                    <p
                      className={`text-xs font-bold ${
                        isCorrect ? 'text-emerald-700' : 'text-rose-700'
                      }`}
                    >
                      {isCorrect
                        ? `Hebat, benar! ${item.mechanism}`
                        : `Belum tepat. Jawaban benar: ${CATEGORY_LABEL[item.category]}.`}
                    </p>
                  )}
                </div>
              );
            })}
          </div>

          <div className="pt-4 border-t border-slate-100 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              {checkedChallenge ? (
                <p className="text-sm font-bold text-slate-900 tabular-nums">
                  Skor Klasifikasi: {correctCount} / {challengeItems.length} benar{' '}
                  {correctCount >= 6
                    ? '— Keren! Kamu sudah menguasai TP 1!'
                    : '— Ayo periksa lagi gambar yang masih keliru.'}
                </p>
              ) : (
                <p className="text-sm text-slate-600 tabular-nums">
                  Terisi: {Object.keys(answers).length} dari {challengeItems.length} benda
                </p>
              )}
            </div>

            <button
              type="button"
              disabled={Object.keys(answers).length < challengeItems.length}
              onClick={handleCheckChallenge}
              className="px-5 py-2.5 bg-sky-600 hover:bg-sky-700 disabled:bg-slate-300 disabled:cursor-not-allowed text-white text-sm font-semibold rounded-xl transition-colors whitespace-nowrap shrink-0 min-h-[44px]"
            >
              Periksa Jawabanku
            </button>
          </div>
        </div>
      )}
    </section>
  );
};
