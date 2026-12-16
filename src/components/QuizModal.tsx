import React, { useState } from 'react';
import { CheckCircle2, RotateCcw, X, XCircle } from 'lucide-react';
import { QUIZ_QUESTIONS } from '../data/curriculumData';
import { soundEngine } from '../utils/soundEngine';

interface QuizModalProps {
  open: boolean;
  onClose: () => void;
}

export const QuizModal: React.FC<QuizModalProps> = ({ open, onClose }) => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [selectedAnswers, setSelectedAnswers] = useState<Record<string, number>>(
    {}
  );
  const [showSummary, setShowSummary] = useState(false);

  if (!open) return null;

  const currentQ = QUIZ_QUESTIONS[currentIndex];
  const chosenIdx = selectedAnswers[currentQ.id];
  const hasAnswered = chosenIdx !== undefined;
  const isCorrect = chosenIdx === currentQ.correctIndex;

  const totalCorrect = QUIZ_QUESTIONS.filter(
    (q) => selectedAnswers[q.id] === q.correctIndex
  ).length;

  const handleSelectOption = (idx: number) => {
    if (hasAnswered) return;
    setSelectedAnswers((prev) => ({ ...prev, [currentQ.id]: idx }));
    if (idx === currentQ.correctIndex) {
      soundEngine.playSuccessChime();
    } else {
      soundEngine.playTryAgainTone();
    }
  };

  const handleNext = () => {
    if (currentIndex < QUIZ_QUESTIONS.length - 1) {
      soundEngine.playClickPop();
      setCurrentIndex((i) => i + 1);
    } else {
      soundEngine.playCelebrationFanfare();
      setShowSummary(true);
    }
  };

  const handleRestart = () => {
    soundEngine.playClickPop();
    setSelectedAnswers({});
    setCurrentIndex(0);
    setShowSummary(false);
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Kuis Uji Pemahaman Gelombang Bunyi dan Cahaya"
      className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-sm flex items-center justify-center p-4 overflow-y-auto"
    >
      <div className="bg-gradient-to-br from-sky-50 via-white to-amber-50 border-4 border-amber-300 rounded-2xl max-w-2xl w-full p-6 sm:p-8 shadow-xl my-auto">
        <div className="flex items-center justify-between gap-4 pb-4 border-b-2 border-amber-200/70">
          <div>
            <p className="text-xs font-bold text-sky-800">
              {showSummary
                ? 'Hasil Evaluasi Akhir'
                : `${currentQ.tpTag} · Soal ${currentIndex + 1} dari ${
                    QUIZ_QUESTIONS.length
                  }`}
            </p>
            <h2 className="font-display text-xl font-bold text-slate-900">
              Uji Pemahaman Bunyi &amp; Cahaya
            </h2>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Tutup jendela kuis"
            className="p-2 rounded-xl text-slate-600 bg-white border border-slate-200 hover:bg-rose-50 hover:text-rose-700 min-h-[40px] min-w-[40px] flex items-center justify-center"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {!showSummary ? (
          <div className="pt-5 space-y-5">
            {/* Rainbow Progress bar */}
            <div className="w-full h-3 bg-sky-100 rounded-full overflow-hidden border border-sky-200">
              <div
                className="h-full bg-gradient-to-r from-sky-500 via-amber-400 to-emerald-500 transition-all duration-200"
                style={{
                  width: `${((currentIndex + 1) / QUIZ_QUESTIONS.length) * 100}%`,
                }}
              />
            </div>

            <div className="p-4 rounded-2xl bg-white border-2 border-sky-200">
              <p className="text-base font-bold text-slate-900 leading-relaxed">
                {currentQ.question}
              </p>
            </div>

            <div className="space-y-2.5">
              {currentQ.options.map((opt, idx) => {
                const isThisChosen = chosenIdx === idx;
                const isThisCorrect = idx === currentQ.correctIndex;
                const letter = ['A', 'B', 'C', 'D'][idx] ?? '?';
                const letterColor = [
                  'bg-sky-600 text-white',
                  'bg-amber-400 text-slate-950',
                  'bg-indigo-600 text-white',
                  'bg-emerald-600 text-white',
                ][idx % 4];

                let btnStyle =
                  'border-sky-200 bg-white text-slate-800 hover:border-sky-400 hover:bg-sky-50/70';
                if (hasAnswered) {
                  if (isThisCorrect) {
                    btnStyle =
                      'border-emerald-600 bg-emerald-100 text-emerald-950 font-bold';
                  } else if (isThisChosen) {
                    btnStyle =
                      'border-rose-500 bg-rose-100 text-rose-950 font-bold';
                  } else {
                    btnStyle = 'border-slate-200 bg-slate-50 text-slate-400';
                  }
                }

                return (
                  <button
                    key={idx}
                    type="button"
                    disabled={hasAnswered}
                    onClick={() => handleSelectOption(idx)}
                    className={`w-full text-left px-4 py-3 rounded-2xl border-2 text-sm transition-colors flex items-center justify-between gap-3 min-h-[48px] ${btnStyle}`}
                  >
                    <span className="flex items-center gap-3">
                      <span
                        className={`w-7 h-7 rounded-lg font-mono text-xs font-bold flex items-center justify-center shrink-0 ${letterColor}`}
                      >
                        {letter}
                      </span>
                      <span>{opt}</span>
                    </span>
                    {hasAnswered && isThisCorrect && (
                      <CheckCircle2 className="w-5 h-5 text-emerald-700 shrink-0" />
                    )}
                    {hasAnswered && isThisChosen && !isThisCorrect && (
                      <XCircle className="w-5 h-5 text-rose-700 shrink-0" />
                    )}
                  </button>
                );
              })}
            </div>

            {hasAnswered && (
              <div
                className={`p-4 rounded-2xl border-2 text-sm ${
                  isCorrect
                    ? 'bg-emerald-100/80 border-emerald-300 text-emerald-950'
                    : 'bg-rose-100/80 border-rose-300 text-rose-950'
                }`}
              >
                <p className="font-bold mb-1">
                  {isCorrect ? 'Hebat! Jawaban Benar!' : 'Belum Tepat, Yuk Pelajari:'}
                </p>
                <p className="leading-relaxed">{currentQ.explanation}</p>
              </div>
            )}

            <div className="pt-2 flex items-center justify-between gap-3">
              <span className="text-xs font-bold text-indigo-800 tabular-nums">
                Benar sementara: {totalCorrect}
              </span>
              <button
                type="button"
                disabled={!hasAnswered}
                onClick={handleNext}
                className="px-5 py-2.5 bg-gradient-to-r from-sky-600 to-indigo-600 hover:from-sky-700 hover:to-indigo-700 disabled:from-slate-300 disabled:to-slate-300 disabled:cursor-not-allowed text-white text-sm font-bold rounded-xl min-h-[44px]"
              >
                {currentIndex < QUIZ_QUESTIONS.length - 1
                  ? 'Soal Berikutnya'
                  : 'Lihat Nilai Akhir'}
              </button>
            </div>
          </div>
        ) : (
          <div className="pt-6 space-y-6 text-center">
            <div className="p-6 rounded-2xl bg-gradient-to-br from-sky-50 via-white to-amber-50 border-2 border-amber-300">
              <div className="w-40 h-28 mx-auto mb-3 rounded-xl overflow-hidden border-2 border-amber-300 shadow-sm bg-sky-100">
                <img
                  src="/src/assets/images/sd_ilustrasi_piala_kuis_1797425858269.jpg"
                  alt="Piala Bintang Juara Sains Kelas 5"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover"
                />
              </div>
              <p className="text-sm font-semibold text-sky-800 mb-1">Skor Akhir Kamu</p>
              <p className="font-display text-5xl font-bold text-slate-900 tabular-nums">
                {Math.round((totalCorrect / QUIZ_QUESTIONS.length) * 100)}
              </p>
              <p className="text-sm font-medium text-slate-600 mt-1 tabular-nums">
                {totalCorrect} dari {QUIZ_QUESTIONS.length} soal dijawab benar
              </p>
              <p className="text-sm font-semibold text-slate-800 mt-4 max-w-md mx-auto">
                {totalCorrect >= 8
                  ? 'Luar biasa! Kamu sudah sangat memahami fenomena gelombang bunyi dan cahaya serta sikap ilmiahnya.'
                  : totalCorrect >= 6
                  ? 'Bagus! Coba ulas kembali beberapa percobaan di Lab agar pemahamanmu makin mantap.'
                  : 'Terus semangat! Amati lagi simulasi Lab Bunyi dan Lab Cahaya bersama kelompokmu, lalu coba kuisnya lagi.'}
              </p>
            </div>

            <div className="flex flex-wrap items-center justify-center gap-3">
              <button
                type="button"
                onClick={handleRestart}
                className="inline-flex items-center gap-2 px-5 py-2.5 bg-slate-100 hover:bg-slate-200 text-slate-900 text-sm font-semibold rounded-xl min-h-[44px]"
              >
                <RotateCcw className="w-4 h-4" />
                <span>Ulangi Kuis</span>
              </button>
              <button
                type="button"
                onClick={onClose}
                className="px-5 py-2.5 bg-sky-600 hover:bg-sky-700 text-white text-sm font-semibold rounded-xl min-h-[44px]"
              >
                Kembali ke Pembelajaran
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
