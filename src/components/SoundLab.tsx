import React, { useEffect, useRef, useState } from 'react';
import {
  BookmarkPlus,
  Check,
  Pause,
  Play,
  RotateCcw,
  Volume2,
  VolumeX,
} from 'lucide-react';
import { LoggedObservation } from '../types/learning';
import { soundEngine } from '../utils/soundEngine';

type SoundExpTab = 'medium' | 'nada' | 'pantul';
type MediumType = 'udara' | 'air' | 'kayu' | 'vakum';
type WallType = 'beton' | 'ruang-sempit' | 'busa';

interface SoundLabProps {
  onLogObservation: (obs: Omit<LoggedObservation, 'id' | 'timestamp'>) => void;
}

const MEDIUM_DATA: Record<
  MediumType,
  {
    label: string;
    speed: number;
    audibilityLabel: string;
    gainFactor: number;
    particleRows: number;
    particleCols: number;
    particleColor: string;
    bgClass: string;
    description: string;
  }
> = {
  udara: {
    label: 'Udara (Gas)',
    speed: 340,
    audibilityLabel: 'Terdengar Normal',
    gainFactor: 0.7,
    particleRows: 4,
    particleCols: 14,
    particleColor: '#0284C7',
    bgClass: 'bg-sky-50/50',
    description:
      'Partikel gas berjarak agak renggang. Bunyi dapat merambat ke segala arah dengan kecepatan sekitar 340 m/s.',
  },
  air: {
    label: 'Air (Zat Cair)',
    speed: 1480,
    audibilityLabel: 'Terdengar Lebih Cepat',
    gainFactor: 0.85,
    particleRows: 5,
    particleCols: 18,
    particleColor: '#0369A1',
    bgClass: 'bg-cyan-50/70',
    description:
      'Partikel zat cair lebih rapat dibanding udara, sehingga bunyi merambat lebih cepat (sekitar 1.480 m/s).',
  },
  kayu: {
    label: 'Meja Kayu (Zat Padat)',
    speed: 4000,
    audibilityLabel: 'Terdengar Paling Cepat & Jelas',
    gainFactor: 1.0,
    particleRows: 6,
    particleCols: 22,
    particleColor: '#92400E',
    bgClass: 'bg-amber-50/60',
    description:
      'Partikel zat padat tersusun sangat rapat dan teratur. Getaran berpindah sangat cepat (hingga 4.000 m/s pada kayu).',
  },
  vakum: {
    label: 'Ruang Hampa (Tanpa Udara)',
    speed: 0,
    audibilityLabel: 'Tidak Terdengar (Hening)',
    gainFactor: 0,
    particleRows: 0,
    particleCols: 0,
    particleColor: '#94A3B8',
    bgClass: 'bg-slate-900',
    description:
      'Tidak ada partikel gas, cair, maupun padat di ruang hampa. Getaran tidak dapat diteruskan sehingga bunyi tidak terdengar.',
  },
};

const WALL_DATA: Record<
  WallType,
  {
    label: string;
    reflectRatio: number;
    phenomenon: string;
    echoDelay: number;
    explanation: string;
  }
> = {
  beton: {
    label: 'Dinding Tebing / Beton Jauh',
    reflectRatio: 0.85,
    phenomenon: 'Terjadi Gema (Pantulan Terdengar Jelas Setelah Bunyi Asli)',
    echoDelay: 0.35,
    explanation:
      'Permukaan keras dan berjarak jauh memantulkan kembali gelombang bunyi setelah bunyi asli selesai diucapkan.',
  },
  'ruang-sempit': {
    label: 'Ruangan Kosong Berdinding Keras',
    reflectRatio: 0.65,
    phenomenon: 'Terjadi Gaung / Kerdam (Pantulan Bertumpuk dengan Bunyi Asli)',
    echoDelay: 0.11,
    explanation:
      'Jarak dinding dekat sehingga bunyi pantul tiba hampir bersamaan dengan bunyi asli dan membuat suara terdengar kurang jelas.',
  },
  busa: {
    label: 'Dinding Busa Peredam / Karpet',
    reflectRatio: 0.1,
    phenomenon: 'Bunyi Diserap (Pantulan Sangat Lemah)',
    echoDelay: 0,
    explanation:
      'Permukaan lunak dan berpori seperti busa, karpet, dan kain wol meredam getaran bunyi sehingga tidak menimbulkan gaung.',
  },
};

export const SoundLab: React.FC<SoundLabProps> = ({ onLogObservation }) => {
  const [activeExp, setActiveExp] = useState<SoundExpTab>('medium');
  const [isPlaying, setIsPlaying] = useState(true);
  const [audioOn, setAudioOn] = useState(false);

  // Exp 1: Medium
  const [medium, setMedium] = useState<MediumType>('udara');

  // Exp 2: Frequency & Amplitude
  const [frequency, setFrequency] = useState(440);
  const [amplitude, setAmplitude] = useState(65);

  // Exp 3: Reflection & Absorption
  const [wallType, setWallType] = useState<WallType>('beton');
  const [pulseStartMs, setPulseStartMs] = useState<number>(0);

  const [savedNotice, setSavedNotice] = useState(false);

  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const animRef = useRef<number>(0);

  // Sync audio playback when audioOn or parameters change
  useEffect(() => {
    if (!audioOn || !isPlaying) {
      soundEngine.stopContinuous();
      return;
    }

    if (activeExp === 'medium') {
      const m = MEDIUM_DATA[medium];
      soundEngine.startContinuousTone(360, 60, m.gainFactor);
    } else if (activeExp === 'nada') {
      soundEngine.startContinuousTone(frequency, amplitude, 1);
    } else {
      soundEngine.stopContinuous();
    }

    return () => {
      soundEngine.stopContinuous();
    };
  }, [audioOn, isPlaying, activeExp, medium]);

  useEffect(() => {
    if (audioOn && isPlaying && activeExp === 'nada') {
      soundEngine.updateContinuousTone(frequency, amplitude, 1);
    }
  }, [frequency, amplitude, audioOn, isPlaying, activeExp]);

  // Canvas animation loop
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let startTime = performance.now();

    const draw = (now: number) => {
      const dpr = window.devicePixelRatio || 1;
      const rect = canvas.getBoundingClientRect();
      if (canvas.width !== Math.floor(rect.width * dpr)) {
        canvas.width = Math.floor(rect.width * dpr);
        canvas.height = Math.floor(rect.height * dpr);
      }

      ctx.save();
      ctx.scale(dpr, dpr);
      const w = rect.width;
      const h = rect.height;
      const elapsed = isPlaying ? (now - startTime) / 1000 : 0;

      ctx.clearRect(0, 0, w, h);

      if (activeExp === 'medium') {
        const m = MEDIUM_DATA[medium];
        const isVacuum = medium === 'vakum';

        // Illustrated colorful background per medium
        if (medium === 'udara') {
          const skyGrad = ctx.createLinearGradient(0, 0, 0, h);
          skyGrad.addColorStop(0, '#BAE6FD');
          skyGrad.addColorStop(1, '#F0F9FF');
          ctx.fillStyle = skyGrad;
          ctx.fillRect(0, 0, w, h);

          // Fluffy white clouds
          ctx.fillStyle = 'rgba(255,255,255,0.85)';
          [
            [w * 0.28, 44, 20],
            [w * 0.33, 38, 24],
            [w * 0.39, 46, 18],
            [w * 0.68, 56, 18],
            [w * 0.73, 50, 22],
            [w * 0.78, 56, 16],
          ].forEach(([cx, cy, r]) => {
            ctx.beginPath();
            ctx.arc(cx, cy, r, 0, Math.PI * 2);
            ctx.fill();
          });
        } else if (medium === 'air') {
          const waterGrad = ctx.createLinearGradient(0, 0, 0, h);
          waterGrad.addColorStop(0, '#67E8F9');
          waterGrad.addColorStop(1, '#0891B2');
          ctx.fillStyle = waterGrad;
          ctx.fillRect(0, 0, w, h);

          // Cute swimming fish silhouettes
          ctx.fillStyle = '#FBBF24';
          ctx.beginPath();
          ctx.ellipse(w * 0.36, 42, 12, 7, 0, 0, Math.PI * 2);
          ctx.fill();
          ctx.beginPath();
          ctx.moveTo(w * 0.36 - 10, 42);
          ctx.lineTo(w * 0.36 - 19, 35);
          ctx.lineTo(w * 0.36 - 19, 49);
          ctx.closePath();
          ctx.fill();

          ctx.fillStyle = '#FB7185';
          ctx.beginPath();
          ctx.ellipse(w * 0.68, h - 38, 11, 6, 0, 0, Math.PI * 2);
          ctx.fill();
          ctx.beginPath();
          ctx.moveTo(w * 0.68 - 9, h - 38);
          ctx.lineTo(w * 0.68 - 17, h - 44);
          ctx.lineTo(w * 0.68 - 17, h - 32);
          ctx.closePath();
          ctx.fill();
        } else if (medium === 'kayu') {
          ctx.fillStyle = '#FEF3C7';
          ctx.fillRect(0, 0, w, h);
          ctx.fillStyle = '#FDE68A';
          for (let y = 18; y < h; y += 28) {
            ctx.fillRect(0, y, w, 6);
          }
        } else {
          // Outer space vacuum with stars & planet
          const spaceGrad = ctx.createLinearGradient(0, 0, w, h);
          spaceGrad.addColorStop(0, '#1E1B4B');
          spaceGrad.addColorStop(1, '#0F172A');
          ctx.fillStyle = spaceGrad;
          ctx.fillRect(0, 0, w, h);

          ctx.fillStyle = '#FDE047';
          [
            [95, 42],
            [180, 72],
            [240, 35],
            [330, 58],
            [420, 40],
            [145, h - 45],
            [360, h - 38],
          ].forEach(([sx, sy]) => {
            ctx.beginPath();
            ctx.arc(sx, sy, 2.2, 0, Math.PI * 2);
            ctx.fill();
          });

          // Ringed planet
          ctx.fillStyle = '#F59E0B';
          ctx.beginPath();
          ctx.arc(w * 0.72, 54, 15, 0, Math.PI * 2);
          ctx.fill();
          ctx.strokeStyle = '#FDE68A';
          ctx.lineWidth = 2;
          ctx.beginPath();
          ctx.ellipse(w * 0.72, 54, 24, 6, -0.25, 0, Math.PI * 2);
          ctx.stroke();
        }

        // Source speaker on left
        const centerY = h / 2;
        const conePulse = isPlaying ? Math.sin(elapsed * 14) * 4 : 0;

        ctx.fillStyle = '#F97316';
        ctx.fillRect(20, centerY - 38, 30, 76);
        ctx.beginPath();
        ctx.moveTo(50, centerY - 24);
        ctx.lineTo(74 + conePulse, centerY - 46);
        ctx.lineTo(74 + conePulse, centerY + 46);
        ctx.lineTo(50, centerY + 24);
        ctx.closePath();
        ctx.fillStyle = '#0284C7';
        ctx.fill();

        // Receiver ear zone on right
        const receiverX = w - 62;
        ctx.beginPath();
        ctx.arc(receiverX, centerY, 26, 0, Math.PI * 2);
        ctx.fillStyle = isVacuum ? '#312E81' : '#FEF08A';
        ctx.fill();
        ctx.strokeStyle = isVacuum ? '#818CF8' : '#D97706';
        ctx.lineWidth = 2.5;
        ctx.stroke();

        // Simple smiling ear curve inside circle
        ctx.beginPath();
        ctx.arc(receiverX - 2, centerY, 10, -1.2, 1.4);
        ctx.strokeStyle = isVacuum ? '#C7D2FE' : '#92400E';
        ctx.lineWidth = 3;
        ctx.stroke();

        ctx.fillStyle = isVacuum ? '#E2E8F0' : medium === 'air' ? '#FFFFFF' : '#0F172A';
        ctx.font = '700 12px "Plus Jakarta Sans", sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText('Telinga', receiverX, centerY + 44);
        ctx.fillText('Sumber', 46, centerY + 62);

        if (isVacuum) {
          ctx.fillStyle = '#FEF08A';
          ctx.font = '600 14px "Plus Jakarta Sans", sans-serif';
          ctx.fillText(
            'Luar angkasa hampa partikel — bunyi tidak bisa merambat!',
            w / 2,
            centerY - 6
          );
        } else {
          const waveSpeed =
            medium === 'kayu' ? 5.5 : medium === 'air' ? 3.5 : 2.1;
          const startX = 110;
          const endX = w - 115;
          const spanX = Math.max(100, endX - startX);
          const spanY = h - 70;

          for (let r = 0; r < m.particleRows; r++) {
            const baseY = 38 + (r / Math.max(1, m.particleRows - 1)) * spanY;
            for (let c = 0; c < m.particleCols; c++) {
              const normX = c / Math.max(1, m.particleCols - 1);
              const baseX = startX + normX * spanX;
              const phase = normX * 14 - elapsed * waveSpeed * 3.2;
              const dispX = isPlaying ? Math.sin(phase) * 9 : 0;

              ctx.beginPath();
              ctx.arc(baseX + dispX, baseY, 5, 0, Math.PI * 2);
              ctx.fillStyle = medium === 'air' ? '#FEF08A' : m.particleColor;
              ctx.fill();
            }
          }
        }
      } else if (activeExp === 'nada') {
        const bgGrad = ctx.createLinearGradient(0, 0, w, h);
        bgGrad.addColorStop(0, '#EFF6FF');
        bgGrad.addColorStop(0.5, '#FFFBEB');
        bgGrad.addColorStop(1, '#FDF2F8');
        ctx.fillStyle = bgGrad;
        ctx.fillRect(0, 0, w, h);

        // Coordinate grid
        ctx.strokeStyle = '#E2E8F0';
        ctx.lineWidth = 1;
        for (let y = 30; y < h; y += 30) {
          ctx.beginPath();
          ctx.moveTo(0, y);
          ctx.lineTo(w, y);
          ctx.stroke();
        }
        ctx.strokeStyle = '#CBD5E1';
        ctx.beginPath();
        ctx.moveTo(0, h / 2);
        ctx.lineTo(w, h / 2);
        ctx.stroke();

        // Sine waveform representing frequency & amplitude
        const cycles = (frequency / 220) * 2.5;
        const maxAmpPx = (h * 0.36) * (amplitude / 100);

        ctx.beginPath();
        ctx.strokeStyle = '#0284C7';
        ctx.lineWidth = 3;

        for (let x = 0; x <= w; x += 3) {
          const t = x / w;
          const y =
            h / 2 +
            Math.sin(t * Math.PI * 2 * cycles - elapsed * 6) * maxAmpPx;
          if (x === 0) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
        }
        ctx.stroke();

        ctx.fillStyle = '#334155';
        ctx.font = '500 12px "IBM Plex Mono", monospace';
        ctx.textAlign = 'left';
        ctx.fillText(
          `Frekuensi: ${frequency} Hz (${
            frequency < 340
              ? 'Nada Rendah'
              : frequency > 600
              ? 'Nada Tinggi'
              : 'Nada Sedang'
          })`,
          16,
          24
        );
        ctx.textAlign = 'right';
        ctx.fillText(
          `Amplitudo: ${amplitude}% (${
            amplitude < 35 ? 'Pelan' : amplitude > 75 ? 'Keras' : 'Sedang'
          })`,
          w - 16,
          24
        );
      } else {
        // Exp 3: Reflection vs Absorption
        ctx.fillStyle = '#F8FAFC';
        ctx.fillRect(0, 0, w, h);

        const wall = WALL_DATA[wallType];
        const sourceX = 76;
        const wallX =
          wallType === 'ruang-sempit' ? w * 0.56 : w - 72;
        const cy = h / 2;

        // Draw Source
        ctx.beginPath();
        ctx.arc(sourceX, cy, 20, 0, Math.PI * 2);
        ctx.fillStyle = '#0284C7';
        ctx.fill();
        ctx.fillStyle = '#FFFFFF';
        ctx.font = '600 11px "Plus Jakarta Sans", sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText('Bunyi', sourceX, cy + 4);

        // Draw Wall
        if (wallType === 'busa') {
          ctx.fillStyle = '#F59E0B';
          for (let y = 26; y < h - 26; y += 18) {
            ctx.beginPath();
            ctx.moveTo(wallX, y);
            ctx.lineTo(wallX - 16, y + 9);
            ctx.lineTo(wallX, y + 18);
            ctx.closePath();
            ctx.fill();
          }
          ctx.fillStyle = '#92400E';
          ctx.fillRect(wallX, 24, 18, h - 48);
        } else {
          ctx.fillStyle = '#475569';
          ctx.fillRect(wallX, 24, 24, h - 48);
        }

        ctx.fillStyle = '#334155';
        ctx.font = '600 12px "Plus Jakarta Sans", sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText(
          wallType === 'busa' ? 'Busa Peredam' : 'Dinding Keras',
          wallX,
          h - 8
        );

        // Traveling & reflected wave arcs
        const timeSincePulse =
          pulseStartMs > 0
            ? (now - pulseStartMs) / 1000
            : (elapsed % 2.6);
        const speedPx = 220;
        const travelDist = timeSincePulse * speedPx;
        const distToWall = wallX - sourceX;

        if (travelDist <= distToWall) {
          const arcX = sourceX + travelDist;
          ctx.strokeStyle = '#0284C7';
          ctx.lineWidth = 3;
          ctx.beginPath();
          ctx.arc(sourceX, cy, travelDist, -0.55, 0.55);
          ctx.stroke();

          ctx.fillStyle = '#0284C7';
          ctx.font = '500 12px "Plus Jakarta Sans", sans-serif';
          ctx.fillText('Gelombang Datang →', Math.min(arcX, wallX - 60), cy - 58);
        } else {
          const returnDist = travelDist - distToWall;
          if (returnDist < distToWall) {
            ctx.strokeStyle = `rgba(217, 119, 6, ${wall.reflectRatio})`;
            ctx.lineWidth = wall.reflectRatio > 0.4 ? 3 : 1.5;
            ctx.setLineDash(wall.reflectRatio < 0.3 ? [5, 5] : []);
            ctx.beginPath();
            ctx.arc(
              wallX,
              cy,
              returnDist,
              Math.PI - 0.55,
              Math.PI + 0.55
            );
            ctx.stroke();
            ctx.setLineDash([]);

            ctx.fillStyle =
              wall.reflectRatio > 0.4 ? '#B45309' : '#64748B';
            ctx.font = '500 12px "Plus Jakarta Sans", sans-serif';
            ctx.fillText(
              wall.reflectRatio > 0.4
                ? '← Gelombang Pantul Kuat'
                : 'Gelombang Diserap (Redam)',
              Math.max(sourceX + 75, wallX - returnDist),
              cy - 58
            );
          }
        }
      }

      ctx.restore();
      animRef.current = requestAnimationFrame(draw);
    };

    animRef.current = requestAnimationFrame(draw);
    return () => cancelAnimationFrame(animRef.current);
  }, [activeExp, medium, frequency, amplitude, wallType, isPlaying, pulseStartMs]);

  const handleTriggerReflectionPulse = () => {
    setPulseStartMs(performance.now());
    const wall = WALL_DATA[wallType];
    if (audioOn) {
      soundEngine.playShortSample(420, 'triangle', 0.18, 0.16, wall.echoDelay);
    }
  };

  const handleSaveObservation = () => {
    soundEngine.playSuccessChime();
    let parameters = '';
    let finding = '';
    let experimentTitle = '';

    if (activeExp === 'medium') {
      const m = MEDIUM_DATA[medium];
      experimentTitle = 'Perambatan Bunyi pada Berbagai Medium';
      parameters = `Medium: ${m.label} · Kecepatan: ${m.speed} m/s`;
      finding = `${m.audibilityLabel}. ${m.description}`;
    } else if (activeExp === 'nada') {
      experimentTitle = 'Tinggi Rendah & Kuat Lemah Bunyi';
      parameters = `Frekuensi: ${frequency} Hz · Amplitudo: ${amplitude}%`;
      finding = `Semakin tinggi frekuensi, nada bunyi terdengar semakin melengking/tinggi. Semakin besar amplitudo (kekuatan getaran), bunyi terdengar semakin keras.`;
    } else {
      const w = WALL_DATA[wallType];
      experimentTitle = 'Pemantulan dan Penyerapan Bunyi';
      parameters = `Penghalang: ${w.label}`;
      finding = `${w.phenomenon}. ${w.explanation}`;
    }

    onLogObservation({
      topic: 'Bunyi',
      experimentTitle,
      parameters,
      finding,
    });
    setSavedNotice(true);
    window.setTimeout(() => setSavedNotice(false), 2400);
  };

  return (
    <div className="space-y-5">
      {/* Sub-experiment selector */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="inline-flex flex-wrap items-center gap-1.5 p-1.5 bg-sky-100 border border-sky-200 rounded-xl">
          {(
            [
              { id: 'medium', label: '1. Medium Rambat' },
              { id: 'nada', label: '2. Nada & Kekuatan' },
              { id: 'pantul', label: '3. Pantulan & Peredam' },
            ] as const
          ).map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => {
                setActiveExp(tab.id);
                setSavedNotice(false);
              }}
              className={`px-3.5 py-2 text-xs sm:text-sm font-bold rounded-lg transition-colors whitespace-nowrap shrink-0 min-h-[40px] ${
                activeExp === tab.id
                  ? 'bg-sky-600 text-white shadow-sm'
                  : 'text-sky-900 hover:bg-white/70'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => setAudioOn((prev) => !prev)}
            className={`inline-flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs font-bold border-2 transition-colors min-h-[40px] ${
              audioOn
                ? 'bg-emerald-600 text-white border-emerald-600'
                : 'bg-white text-sky-900 border-sky-300 hover:bg-sky-50'
            }`}
          >
            {audioOn ? (
              <Volume2 className="w-4 h-4" />
            ) : (
              <VolumeX className="w-4 h-4" />
            )}
            <span>{audioOn ? 'Suara Aktif' : 'Nyalakan Suara'}</span>
          </button>

          <button
            type="button"
            onClick={() => setIsPlaying((prev) => !prev)}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-bold bg-amber-300 hover:bg-amber-400 text-slate-950 min-h-[40px]"
          >
            {isPlaying ? (
              <Pause className="w-4 h-4" />
            ) : (
              <Play className="w-4 h-4" />
            )}
            <span>{isPlaying ? 'Jeda' : 'Putar'}</span>
          </button>
        </div>
      </div>

      {/* Two-zone sandbox layout */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
        {/* Interactive Stage */}
        <div className="lg:col-span-7 bg-gradient-to-br from-sky-50 via-white to-indigo-50 border-2 border-sky-300 rounded-2xl p-4 flex flex-col justify-between">
          <div className="rounded-xl overflow-hidden border-2 border-sky-200 bg-white">
            <canvas
              ref={canvasRef}
              className="w-full h-[270px] sm:h-[310px] block"
              aria-label="Simulasi interaktif gelombang bunyi"
            />
          </div>

          {/* Live Readout Footer inside stage */}
          <div className="pt-4 grid grid-cols-1 sm:grid-cols-3 gap-3 text-left">
            {activeExp === 'medium' && (
              <>
                <div className="p-3 rounded-xl bg-sky-100/80 border border-sky-300">
                  <p className="text-xs font-semibold text-sky-800">Medium Dipilih</p>
                  <p className="font-display text-sm font-bold text-slate-900 mt-0.5">
                    {MEDIUM_DATA[medium].label}
                  </p>
                </div>
                <div className="p-3 rounded-xl bg-indigo-100/80 border border-indigo-300">
                  <p className="text-xs font-semibold text-indigo-800">Kecepatan Rambat</p>
                  <p className="font-mono text-sm font-bold text-indigo-950 tabular-nums mt-0.5">
                    {MEDIUM_DATA[medium].speed.toLocaleString('id-ID')} m/s
                  </p>
                </div>
                <div className="p-3 rounded-xl bg-emerald-100/80 border border-emerald-300">
                  <p className="text-xs font-semibold text-emerald-800">Status Pendengaran</p>
                  <p className="text-sm font-bold text-slate-900 mt-0.5">
                    {MEDIUM_DATA[medium].audibilityLabel}
                  </p>
                </div>
              </>
            )}

            {activeExp === 'nada' && (
              <>
                <div className="p-3 rounded-xl bg-sky-100/80 border border-sky-300">
                  <p className="text-xs font-semibold text-sky-800">Frekuensi Getaran</p>
                  <p className="font-mono text-sm font-bold text-sky-950 tabular-nums mt-0.5">
                    {frequency} Hz
                  </p>
                </div>
                <div className="p-3 rounded-xl bg-amber-100/80 border border-amber-300">
                  <p className="text-xs font-semibold text-amber-800">Kuat Bunyi (Amplitudo)</p>
                  <p className="font-mono text-sm font-bold text-slate-900 tabular-nums mt-0.5">
                    {amplitude}%
                  </p>
                </div>
                <div className="p-3 rounded-xl bg-indigo-100/80 border border-indigo-300">
                  <p className="text-xs font-semibold text-indigo-800">Ciri Bunyi</p>
                  <p className="text-sm font-bold text-slate-900 mt-0.5">
                    {frequency > 600
                      ? 'Nada Tinggi'
                      : frequency < 340
                      ? 'Nada Rendah'
                      : 'Nada Sedang'}{' '}
                    · {amplitude > 70 ? 'Kuat' : amplitude < 35 ? 'Lemah' : 'Sedang'}
                  </p>
                </div>
              </>
            )}

            {activeExp === 'pantul' && (
              <div className="sm:col-span-3 p-3 rounded-xl bg-sky-100/80 border border-sky-300 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                <div>
                  <p className="text-xs font-bold text-sky-800">Hasil Pengamatan</p>
                  <p className="text-sm font-bold text-slate-900">
                    {WALL_DATA[wallType].phenomenon}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={handleTriggerReflectionPulse}
                  className="px-4 py-2 rounded-xl bg-sky-600 hover:bg-sky-700 text-white text-xs font-bold whitespace-nowrap shrink-0 min-h-[40px]"
                >
                  Bunyikan Pulsa
                </button>
              </div>
            )}
          </div>
        </div>

        {/* Control & Concept Deck */}
        <div className="lg:col-span-5 bg-gradient-to-br from-sky-50 via-white to-amber-50 border-2 border-sky-300 rounded-2xl p-6 flex flex-col justify-between gap-5">
          <div className="space-y-4">
            <div className="rounded-xl overflow-hidden border-2 border-sky-200 bg-sky-50 h-36">
              <img
                src="/src/assets/images/sd_ilustrasi_telinga_bunyi_1797425856920.jpg"
                alt="Anak SD mendengarkan gelombang bunyi yang merambat lewat meja, gelas air, dan udara"
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover"
              />
            </div>
            {activeExp === 'medium' && (
              <>
                <div>
                  <h3 className="font-display text-lg font-bold text-slate-900">
                    Pilih Medium Perambatan
                  </h3>
                  <p className="text-sm text-slate-700 mt-1">
                    Amati bagaimana kerapatan partikel memengaruhi kecepatan rambat bunyi.
                  </p>
                </div>

                <div className="grid grid-cols-1 gap-2">
                  {(Object.keys(MEDIUM_DATA) as MediumType[]).map((key) => {
                    const active = medium === key;
                    return (
                      <button
                        key={key}
                        type="button"
                        onClick={() => setMedium(key)}
                        className={`text-left px-4 py-3 rounded-xl border-2 transition-colors flex items-center justify-between min-h-[44px] ${
                          active
                            ? 'border-sky-600 bg-sky-100 text-slate-900 font-bold'
                            : 'border-sky-100 bg-white hover:border-sky-300 text-slate-700'
                        }`}
                      >
                        <span className="text-sm">{MEDIUM_DATA[key].label}</span>
                        <span className="font-mono text-xs tabular-nums text-sky-800 font-bold">
                          {MEDIUM_DATA[key].speed.toLocaleString('id-ID')} m/s
                        </span>
                      </button>
                    );
                  })}
                </div>

                <div className="p-4 rounded-xl bg-sky-100/70 border border-sky-200">
                  <p className="text-xs font-bold text-sky-900 mb-1">
                    Penjelasan Konsep
                  </p>
                  <p className="text-sm text-slate-800 leading-relaxed">
                    {MEDIUM_DATA[medium].description}
                  </p>
                </div>
              </>
            )}

            {activeExp === 'nada' && (
              <>
                <div>
                  <h3 className="font-display text-lg font-bold text-slate-900">
                    Atur Getaran Sumber Bunyi
                  </h3>
                  <p className="text-sm text-slate-700 mt-1">
                    Tekan bilah xilofon warna-warni atau geser pengatur frekuensi dan amplitudo!
                  </p>
                </div>

                <div className="space-y-4">
                  <div>
                    <p className="text-xs font-bold text-indigo-900 mb-2">
                      Coba Tekan Bilah Xilofon Warna-warni:
                    </p>
                    <div className="grid grid-cols-4 sm:grid-cols-8 gap-1.5">
                      {[
                        { label: 'Do', freq: 262, bg: 'bg-rose-500 hover:bg-rose-600 text-white' },
                        { label: 'Re', freq: 294, bg: 'bg-orange-500 hover:bg-orange-600 text-white' },
                        { label: 'Mi', freq: 330, bg: 'bg-amber-400 hover:bg-amber-500 text-slate-950' },
                        { label: 'Fa', freq: 349, bg: 'bg-emerald-500 hover:bg-emerald-600 text-white' },
                        { label: 'Sol', freq: 392, bg: 'bg-sky-500 hover:bg-sky-600 text-white' },
                        { label: 'La', freq: 440, bg: 'bg-blue-600 hover:bg-blue-700 text-white' },
                        { label: 'Si', freq: 494, bg: 'bg-indigo-600 hover:bg-indigo-700 text-white' },
                        { label: "Do'", freq: 523, bg: 'bg-purple-600 hover:bg-purple-700 text-white' },
                      ].map((note) => (
                        <button
                          key={note.label}
                          type="button"
                          onClick={() => {
                            setFrequency(note.freq);
                            soundEngine.playShortSample(
                              note.freq,
                              'triangle',
                              0.42,
                              (amplitude / 100) * 0.2
                            );
                          }}
                          className={`py-2.5 rounded-xl text-xs font-bold shadow-sm transition-transform active:scale-95 min-h-[42px] ${note.bg}`}
                        >
                          {note.label}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div>
                    <div className="flex items-center justify-between text-sm mb-1.5">
                      <label
                        htmlFor="freq-slider"
                        className="font-semibold text-slate-800"
                      >
                        Frekuensi (Tinggi Nada)
                      </label>
                      <span className="font-mono text-xs font-bold text-sky-800 tabular-nums">
                        {frequency} Hz
                      </span>
                    </div>
                    <input
                      id="freq-slider"
                      type="range"
                      min={200}
                      max={880}
                      step={10}
                      value={frequency}
                      onChange={(e) => setFrequency(Number(e.target.value))}
                      className="w-full accent-sky-600 cursor-pointer"
                    />
                    <div className="flex justify-between text-xs text-slate-500 mt-1">
                      <span>200 Hz (Rendah)</span>
                      <span>880 Hz (Tinggi)</span>
                    </div>
                  </div>

                  <div>
                    <div className="flex items-center justify-between text-sm mb-1.5">
                      <label
                        htmlFor="amp-slider"
                        className="font-semibold text-slate-800"
                      >
                        Amplitudo (Kuat Lemah)
                      </label>
                      <span className="font-mono text-xs font-bold text-amber-800 tabular-nums">
                        {amplitude}%
                      </span>
                    </div>
                    <input
                      id="amp-slider"
                      type="range"
                      min={10}
                      max={100}
                      step={5}
                      value={amplitude}
                      onChange={(e) => setAmplitude(Number(e.target.value))}
                      className="w-full accent-amber-500 cursor-pointer"
                    />
                    <div className="flex justify-between text-xs text-slate-500 mt-1">
                      <span>10% (Pelan)</span>
                      <span>100% (Keras)</span>
                    </div>
                  </div>
                </div>

                <div className="flex items-center justify-between pt-1">
                  <button
                    type="button"
                    onClick={() => {
                      setFrequency(440);
                      setAmplitude(65);
                    }}
                    className="inline-flex items-center gap-1.5 text-xs font-bold text-sky-800 hover:text-sky-950"
                  >
                    <RotateCcw className="w-3.5 h-3.5" />
                    <span>Setel Ulang</span>
                  </button>
                </div>

                <div className="p-4 rounded-xl bg-sky-100/70 border border-sky-200">
                  <p className="text-xs font-bold text-sky-900 mb-1">
                    Hubungan Getaran &amp; Bunyi
                  </p>
                  <p className="text-sm text-slate-800 leading-relaxed">
                    <strong>Frekuensi</strong> menentukan tinggi-rendah nada (semakin rapat gelombang, semakin tinggi nadanya). <strong>Amplitudo</strong> menentukan kuat-lemah bunyi (semakin tinggi simpangan, semakin keras suaranya).
                  </p>
                </div>
              </>
            )}

            {activeExp === 'pantul' && (
              <>
                <div>
                  <h3 className="font-display text-lg font-bold text-slate-900">
                    Uji Dinding Pemantul &amp; Peredam
                  </h3>
                  <p className="text-sm text-slate-700 mt-1">
                    Bandingkan apa yang terjadi saat gelombang bunyi mengenai permukaan keras dan lunak.
                  </p>
                </div>

                <div className="grid grid-cols-1 gap-2">
                  {(Object.keys(WALL_DATA) as WallType[]).map((key) => {
                    const active = wallType === key;
                    return (
                      <button
                        key={key}
                        type="button"
                        onClick={() => {
                          setWallType(key);
                          setPulseStartMs(performance.now());
                        }}
                        className={`text-left px-4 py-3 rounded-xl border-2 transition-colors min-h-[44px] ${
                          active
                            ? 'border-sky-600 bg-sky-100 text-slate-900 font-bold'
                            : 'border-sky-100 bg-white hover:border-sky-300 text-slate-700'
                        }`}
                      >
                        <span className="text-sm">{WALL_DATA[key].label}</span>
                      </button>
                    );
                  })}
                </div>

                <div className="p-4 rounded-xl bg-sky-100/70 border border-sky-200">
                  <p className="text-xs font-bold text-sky-900 mb-1">
                    Penjelasan Konsep
                  </p>
                  <p className="text-sm text-slate-800 leading-relaxed">
                    {WALL_DATA[wallType].explanation}
                  </p>
                </div>
              </>
            )}
          </div>

          <div className="pt-4 border-t border-sky-200 flex items-center justify-between gap-3">
            <button
              type="button"
              onClick={handleSaveObservation}
              className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 bg-gradient-to-r from-sky-600 to-indigo-600 hover:from-sky-700 hover:to-indigo-700 text-white text-sm font-bold rounded-xl shadow-sm transition-colors min-h-[44px]"
            >
              {savedNotice ? (
                <>
                  <Check className="w-4 h-4 text-emerald-300" />
                  <span>Tercatat ke Laporan TP 5</span>
                </>
              ) : (
                <>
                  <BookmarkPlus className="w-4 h-4" />
                  <span>Catat Hasil Pengamatan ini</span>
                </>
              )}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
