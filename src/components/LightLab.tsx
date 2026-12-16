import React, { useRef, useState } from 'react';
import { BookmarkPlus, Check, RotateCcw } from 'lucide-react';
import { LoggedObservation } from '../types/learning';
import { soundEngine } from '../utils/soundEngine';

type LightExpTab = 'lurus' | 'tembus' | 'pantul' | 'bias';
type BarrierType = 'bening' | 'buram' | 'gelap';
type SurfaceType = 'cermin' | 'kasar';
type BiasMode = 'pensil' | 'prisma';
type PrismBeamType = 'putih' | 'merah' | 'biru';

interface LightLabProps {
  onLogObservation: (obs: Omit<LoggedObservation, 'id' | 'timestamp'>) => void;
}

const BARRIER_INFO: Record<
  BarrierType,
  {
    label: string;
    transmission: number;
    categoryText: string;
    shadowText: string;
    color: string;
    explanation: string;
  }
> = {
  bening: {
    label: 'Kaca Bening (Transparan)',
    transmission: 95,
    categoryText: 'Menembus Benda Bening',
    shadowText: 'Tidak Ada Bayangan Gelap',
    color: '#BAE6FD',
    explanation:
      'Benda bening seperti kaca jendela dan air jernih meneruskan hampir seluruh cahaya senter yang datang.',
  },
  buram: {
    label: 'Kertas Minyak / Kaca Buram',
    transmission: 45,
    categoryText: 'Menembus Sebagian (Translucent)',
    shadowText: 'Bayangan Samar-samar',
    color: '#E2E8F0',
    explanation:
      'Benda buram hanya meneruskan sebagian cahaya secara menyebar sehingga benda di belakangnya tampak kabur.',
  },
  gelap: {
    label: 'Papan Kayu (Gelap / Opak)',
    transmission: 0,
    categoryText: 'Cahaya Terhalang Total',
    shadowText: 'Terbentuk Bayangan Tegas',
    color: '#92400E',
    explanation:
      'Benda gelap tidak dapat ditembus cahaya sama sekali. Daerah di belakang benda yang tidak terkena sinar membentuk bayangan gelap.',
  },
};

const PRISM_COLORS = [
  { name: 'Merah', hex: '#EF4444', dy: -36 },
  { name: 'Jingga', hex: '#F97316', dy: -24 },
  { name: 'Kuning', hex: '#EAB308', dy: -12 },
  { name: 'Hijau', hex: '#22C55E', dy: 0 },
  { name: 'Biru', hex: '#0EA5E9', dy: 12 },
  { name: 'Nila', hex: '#4F46E5', dy: 24 },
  { name: 'Ungu', hex: '#9333EA', dy: 36 },
];

export const LightLab: React.FC<LightLabProps> = ({ onLogObservation }) => {
  const [activeExp, setActiveExp] = useState<LightExpTab>('lurus');

  // Exp 1: Merambat Lurus (hole offset in px, directly draggable on SVG!)
  const [cardOffset, setCardOffset] = useState(0);
  const [draggingCard, setDraggingCard] = useState(false);
  const cardSvgRef = useRef<SVGSVGElement | null>(null);
  const isAligned = Math.abs(cardOffset) <= 10;

  // Exp 2: Menembus Benda
  const [barrier, setBarrier] = useState<BarrierType>('bening');

  // Exp 3: Pemantulan (directly draggable angle on protractor!)
  const [angleDeg, setAngleDeg] = useState(40);
  const [draggingRay, setDraggingRay] = useState(false);
  const reflectSvgRef = useRef<SVGSVGElement | null>(null);
  const [surface, setSurface] = useState<SurfaceType>('cermin');

  // Exp 4: Pembiasan & Penguraian
  const [biasMode, setBiasMode] = useState<BiasMode>('pensil');
  const [waterFill, setWaterFill] = useState(65);
  const [prismBeam, setPrismBeam] = useState<PrismBeamType>('putih');

  const [savedNotice, setSavedNotice] = useState(false);

  // Geometry calculation for reflection SVG
  const mirrorY = 230;
  const hitX = 280;
  const rad = (angleDeg * Math.PI) / 180;
  const rayLen = 170;
  const inX = hitX - Math.sin(rad) * rayLen;
  const inY = mirrorY - Math.cos(rad) * rayLen;
  const outX = hitX + Math.sin(rad) * rayLen;
  const outY = mirrorY - Math.cos(rad) * rayLen;

  const handleCardPointerMove = (e: React.PointerEvent<SVGSVGElement>) => {
    if (!draggingCard || !cardSvgRef.current) return;
    const rect = cardSvgRef.current.getBoundingClientRect();
    const svgY = ((e.clientY - rect.top) / rect.height) * 280;
    const clamped = Math.max(-42, Math.min(42, Math.round((svgY - 145) / 2) * 2));
    setCardOffset(clamped);
  };

  const handleRayPointerMove = (e: React.PointerEvent<SVGSVGElement>) => {
    if (!draggingRay || !reflectSvgRef.current) return;
    const rect = reflectSvgRef.current.getBoundingClientRect();
    const svgX = ((e.clientX - rect.left) / rect.width) * 560;
    const svgY = ((e.clientY - rect.top) / rect.height) * 280;
    const dx = Math.max(10, hitX - svgX);
    const dy = Math.max(10, mirrorY - svgY);
    const deg = Math.round((Math.atan2(dx, dy) * 180) / Math.PI);
    const clamped = Math.max(15, Math.min(75, Math.round(deg / 5) * 5));
    setAngleDeg(clamped);
  };

  const handleSaveObservation = () => {
    soundEngine.playSuccessChime();
    let experimentTitle = '';
    let parameters = '';
    let finding = '';

    if (activeExp === 'lurus') {
      experimentTitle = 'Cahaya Merambat Lurus (3 Karton Berlubang)';
      parameters = `Pergeseran karton tengah: ${cardOffset} mm`;
      finding = isAligned
        ? 'Ketika ketiga lubang karton sejajar dalam satu garis lurus, berkas cahaya senter menembus hingga ke layar.'
        : 'Ketika karton tengah digeser, cahaya terhalang karton sehingga layar menjadi gelap dan terbentuk bayangan.';
    } else if (activeExp === 'tembus') {
      const b = BARRIER_INFO[barrier];
      experimentTitle = 'Cahaya Menembus Benda Bening, Buram, & Gelap';
      parameters = `Penghalang: ${b.label} · Transmisi: ${b.transmission}%`;
      finding = `${b.categoryText} (${b.shadowText}). ${b.explanation}`;
    } else if (activeExp === 'pantul') {
      experimentTitle = 'Pemantulan Cahaya pada Permukaan';
      parameters = `Permukaan: ${
        surface === 'cermin' ? 'Cermin Datar' : 'Kertas Kasar'
      } · Sudut Datang: ${angleDeg}°`;
      finding =
        surface === 'cermin'
          ? `Pemantulan teratur: besar sudut pantul sama dengan sudut datang (${angleDeg}°).`
          : 'Pemantulan baur (difus): permukaan kasar memantulkan cahaya ke berbagai arah acak.';
    } else {
      if (biasMode === 'pensil') {
        experimentTitle = 'Pembiasan Cahaya (Pensil dalam Gelas Air)';
        parameters = `Tinggi air di gelas: ${waterFill}%`;
        finding =
          waterFill > 15
            ? 'Bagian pensil yang tercelup air tampak membengkok atau patah karena cahaya dibelokkan saat berpindah dari air ke udara.'
            : 'Saat gelas hampir kosong (hanya udara), pensil tetap tampak lurus karena tidak ada perbedaan medium.';
      } else {
        experimentTitle = 'Penguraian Cahaya oleh Prisma (Dispersi)';
        parameters = `Sinar senter: ${
          prismBeam === 'putih'
            ? 'Cahaya Putih'
            : prismBeam === 'merah'
            ? 'Sinar Merah'
            : 'Sinar Biru'
        }`;
        finding =
          prismBeam === 'putih'
            ? 'Cahaya putih terurai menjadi spektrum 7 warna pelangi (Merah, Jingga, Kuning, Hijau, Biru, Nila, Ungu).'
            : 'Cahaya satu warna (monokromatik) hanya dibelokkan oleh prisma dan tetap berwarna tunggal tanpa membentuk pelangi.';
      }
    }

    onLogObservation({
      topic: 'Cahaya',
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
      <div className="inline-flex flex-wrap items-center gap-1 p-1 bg-amber-100/80 rounded-xl">
        {(
          [
            { id: 'lurus', label: '1. Merambat Lurus' },
            { id: 'tembus', label: '2. Menembus Benda' },
            { id: 'pantul', label: '3. Pemantulan' },
            { id: 'bias', label: '4. Pembiasan & Pelangi' },
          ] as const
        ).map((tab) => (
          <button
            key={tab.id}
            type="button"
            onClick={() => {
              soundEngine.playClickPop();
              setActiveExp(tab.id);
              setSavedNotice(false);
            }}
            className={`px-3.5 py-2 text-xs sm:text-sm font-semibold rounded-lg transition-colors whitespace-nowrap shrink-0 min-h-[40px] ${
              activeExp === tab.id
                ? 'bg-white text-amber-950 shadow-sm'
                : 'text-slate-700 hover:text-amber-900'
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* Two-zone sandbox */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
        {/* Interactive Optics Stage */}
        <div className="lg:col-span-7 bg-white border-2 border-amber-200 rounded-2xl p-4 flex flex-col justify-between">
          <div className="rounded-xl overflow-hidden border-2 border-amber-200 bg-sky-900 select-none">
            {activeExp === 'lurus' && (
              <svg
                ref={cardSvgRef}
                viewBox="0 0 560 280"
                onPointerMove={handleCardPointerMove}
                onPointerUp={() => setDraggingCard(false)}
                onPointerLeave={() => setDraggingCard(false)}
                className="w-full h-[270px] sm:h-[310px] block touch-none"
                role="img"
                aria-label="Simulasi percobaan cahaya merambat lurus melalui tiga karton berlubang"
              >
                <defs>
                  <linearGradient id="classroomWall" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#1E3A8A" />
                    <stop offset="100%" stopColor="#1D4ED8" />
                  </linearGradient>
                </defs>
                <rect width="560" height="280" fill="url(#classroomWall)" />
                {/* Wooden desk */}
                <rect x="0" y="220" width="560" height="60" fill="#B45309" />
                <rect x="0" y="220" width="560" height="6" fill="#F59E0B" />

                {/* Colorful Cartoon Flashlight */}
                <rect x="26" y="132" width="46" height="26" rx="6" fill="#F97316" stroke="#FFEDD5" strokeWidth="2" />
                <polygon points="72,130 88,122 88,168 72,160" fill="#FACC15" />
                <circle cx="88" cy="145" r="9" fill="#FEF08A" />

                {/* Beam 1 */}
                <polygon
                  points="88,136 165,137 165,153 88,154"
                  fill="#FDE047"
                  opacity="0.92"
                />

                {/* Card 1 (Red-Orange) */}
                <rect x="165" y="70" width="14" height="68" rx="3" fill="#FB7185" stroke="#FFF1F2" strokeWidth="1.5" />
                <rect x="165" y="152" width="14" height="70" rx="3" fill="#FB7185" stroke="#FFF1F2" strokeWidth="1.5" />
                <text x="172" y="58" fill="#FECDD3" fontSize="11" fontWeight="600" textAnchor="middle">
                  Karton A
                </text>

                {/* Beam 2 */}
                <polygon
                  points="179,138 275,138 275,152 179,152"
                  fill="#FDE047"
                  opacity="0.88"
                />

                {/* Draggable Card 2 (Emerald Green) */}
                <g
                  transform={`translate(0, ${cardOffset})`}
                  onPointerDown={() => setDraggingCard(true)}
                  className="cursor-ns-resize"
                >
                  <rect x="268" y="65" width="28" height="165" fill="transparent" />
                  <rect x="275" y="70" width="14" height="68" rx="3" fill="#34D399" stroke="#ECFDF5" strokeWidth="1.5" />
                  <rect x="275" y="152" width="14" height="70" rx="3" fill="#34D399" stroke="#ECFDF5" strokeWidth="1.5" />
                  <circle cx="282" cy="63" r="6" fill="#6EE7B7" />
                  <text x="282" y="51" fill="#A7F3D0" fontSize="11" fontWeight="600" textAnchor="middle">
                    Seret Karton B ↕
                  </text>
                </g>

                {isAligned && (
                  <>
                    <polygon
                      points="289,138 490,135 490,155 289,152"
                      fill="#FDE047"
                      opacity="0.85"
                    />
                    <circle cx="495" cy="145" r="15" fill="#FEF08A" />
                  </>
                )}

                {/* Card 3 (Sky Blue) */}
                <rect x="385" y="70" width="14" height="68" rx="3" fill="#38BDF8" stroke="#F0F9FF" strokeWidth="1.5" />
                <rect x="385" y="152" width="14" height="70" rx="3" fill="#38BDF8" stroke="#F0F9FF" strokeWidth="1.5" />
                <text x="392" y="58" fill="#BAE6FD" fontSize="11" fontWeight="600" textAnchor="middle">
                  Karton C
                </text>

                {/* Target Screen */}
                <rect x="492" y="65" width="16" height="156" rx="3" fill="#FFFFFF" />
                <text x="500" y="54" fill="#E0F2FE" fontSize="11" fontWeight="600" textAnchor="middle">
                  Layar
                </text>

                <text
                  x="280"
                  y="256"
                  fill="#FEF08A"
                  fontSize="13"
                  fontWeight="700"
                  textAnchor="middle"
                >
                  {isAligned
                    ? 'Ketiga lubang sejajar: Cahaya merambat lurus hingga layar!'
                    : 'Lubang Karton B bergeser: Cahaya terhalang (tidak bisa berbelok)'}
                </text>
              </svg>
            )}

            {activeExp === 'tembus' && (
              <svg
                viewBox="0 0 560 280"
                className="w-full h-[270px] sm:h-[310px] block"
                role="img"
                aria-label="Simulasi cahaya menembus benda bening, buram, dan gelap"
              >
                <rect width="560" height="280" fill="#0F172A" />
                <rect x="0" y="225" width="560" height="55" fill="#1E293B" />

                <rect x="34" y="128" width="50" height="30" rx="4" fill="#475569" />
                <polygon points="84,126 104,116 104,170 84,160" fill="#F59E0B" />

                <polygon
                  points="104,122 255,104 255,182 104,164"
                  fill="#FDE047"
                  opacity="0.88"
                />

                {BARRIER_INFO[barrier].transmission > 0 && (
                  <polygon
                    points="277,104 486,86 486,200 277,182"
                    fill="#FDE047"
                    opacity={BARRIER_INFO[barrier].transmission / 115}
                  />
                )}

                <rect x="486" y="65" width="16" height="160" fill="#F8FAFC" />
                {barrier === 'gelap' && (
                  <rect x="486" y="96" width="16" height="96" fill="#020617" />
                )}
                {barrier === 'buram' && (
                  <rect x="486" y="96" width="16" height="96" fill="#64748B" opacity="0.6" />
                )}
                {barrier === 'bening' && (
                  <rect x="486" y="92" width="16" height="104" fill="#FEF08A" />
                )}

                <rect
                  x="255"
                  y="78"
                  width="22"
                  height="138"
                  rx="3"
                  fill={BARRIER_INFO[barrier].color}
                  opacity={barrier === 'bening' ? 0.55 : barrier === 'buram' ? 0.85 : 1}
                  stroke="#FFFFFF"
                  strokeWidth="1.5"
                />
                <text x="266" y="64" fill="#E2E8F0" fontSize="12" textAnchor="middle">
                  {BARRIER_INFO[barrier].label}
                </text>
                <text x="494" y="54" fill="#CBD5E1" fontSize="11" textAnchor="middle">
                  Layar
                </text>

                <text
                  x="280"
                  y="256"
                  fill="#E2E8F0"
                  fontSize="13"
                  fontWeight="600"
                  textAnchor="middle"
                >
                  {BARRIER_INFO[barrier].categoryText} · {BARRIER_INFO[barrier].shadowText}
                </text>
              </svg>
            )}

            {activeExp === 'pantul' && (
              <svg
                ref={reflectSvgRef}
                viewBox="0 0 560 280"
                onPointerMove={handleRayPointerMove}
                onPointerUp={() => setDraggingRay(false)}
                onPointerLeave={() => setDraggingRay(false)}
                className="w-full h-[270px] sm:h-[310px] block touch-none"
                role="img"
                aria-label="Simulasi pemantulan cahaya teratur dan pemantulan baur"
              >
                <rect width="560" height="280" fill="#0F172A" />

                <path
                  d={`M ${hitX - 95} ${mirrorY} A 95 95 0 0 1 ${hitX + 95} ${mirrorY}`}
                  fill="none"
                  stroke="#334155"
                  strokeWidth="1.5"
                  strokeDasharray="4 4"
                />

                <line
                  x1={hitX}
                  y1={42}
                  x2={hitX}
                  y2={mirrorY}
                  stroke="#94A3B8"
                  strokeWidth="1.5"
                  strokeDasharray="6 4"
                />
                <text x={hitX} y={32} fill="#94A3B8" fontSize="11" textAnchor="middle">
                  Garis Normal (0°)
                </text>

                {/* Incident Ray */}
                <line
                  x1={inX}
                  y1={inY}
                  x2={hitX}
                  y2={mirrorY}
                  stroke="#FACC15"
                  strokeWidth="4"
                />
                {/* Draggable handle */}
                <g
                  onPointerDown={() => setDraggingRay(true)}
                  className="cursor-grab active:cursor-grabbing"
                >
                  <circle cx={inX} cy={inY} r="18" fill="transparent" />
                  <circle
                    cx={inX}
                    cy={inY}
                    r="11"
                    fill="#F59E0B"
                    stroke="#FEF08A"
                    strokeWidth="2"
                  />
                </g>
                <text
                  x={inX - 8}
                  y={inY - 16}
                  fill="#FDE047"
                  fontSize="11"
                  textAnchor="middle"
                >
                  Seret Sinar ({angleDeg}°)
                </text>

                {surface === 'cermin' ? (
                  <>
                    <line
                      x1={hitX}
                      y1={mirrorY}
                      x2={outX}
                      y2={outY}
                      stroke="#38BDF8"
                      strokeWidth="4"
                    />
                    <text
                      x={outX + 6}
                      y={outY - 12}
                      fill="#7DD3FC"
                      fontSize="11"
                      textAnchor="middle"
                    >
                      Sinar Pantul ({angleDeg}°)
                    </text>
                  </>
                ) : (
                  <>
                    {[-55, -25, 10, 38, 64].map((deg, idx) => {
                      const r = (deg * Math.PI) / 180;
                      const rx = hitX + Math.sin(r) * 145;
                      const ry = mirrorY - Math.cos(r) * 145;
                      return (
                        <line
                          key={idx}
                          x1={hitX}
                          y1={mirrorY}
                          x2={rx}
                          y2={ry}
                          stroke="#38BDF8"
                          strokeWidth="2"
                          opacity="0.78"
                        />
                      );
                    })}
                    <text
                      x={hitX + 120}
                      y={75}
                      fill="#7DD3FC"
                      fontSize="11"
                      textAnchor="middle"
                    >
                      Pantulan Baur (Menyebar)
                    </text>
                  </>
                )}

                {surface === 'cermin' ? (
                  <>
                    <rect x="80" y={mirrorY} width="400" height="10" fill="#7DD3FC" />
                    <rect x="80" y={mirrorY + 10} width="400" height="8" fill="#334155" />
                  </>
                ) : (
                  <path
                    d={`M 80 ${mirrorY + 4} ${Array.from({ length: 20 })
                      .map(
                        (_, i) =>
                          `L ${80 + i * 20 + 10} ${mirrorY - 5} L ${
                            80 + (i + 1) * 20
                          } ${mirrorY + 4}`
                      )
                      .join(' ')}`}
                    fill="none"
                    stroke="#D97706"
                    strokeWidth="4"
                  />
                )}

                <text x="280" y="265" fill="#CBD5E1" fontSize="12" textAnchor="middle">
                  {surface === 'cermin'
                    ? `Cermin Datar: Sudut Datang (${angleDeg}°) = Sudut Pantul (${angleDeg}°)`
                    : 'Permukaan Kasar: Sinar dipantulkan ke banyak arah acak'}
                </text>
              </svg>
            )}

            {activeExp === 'bias' && (
              <svg
                viewBox="0 0 560 280"
                className="w-full h-[270px] sm:h-[310px] block"
                role="img"
                aria-label="Simulasi pembiasan cahaya pada gelas air dan penguraian warna pada prisma"
              >
                <defs>
                  <linearGradient id="sunnyPark" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#7DD3FC" />
                    <stop offset="100%" stopColor="#E0F2FE" />
                  </linearGradient>
                </defs>
                <rect width="560" height="280" fill="url(#sunnyPark)" />
                {/* Fluffy clouds */}
                <g fill="#FFFFFF" opacity="0.88">
                  <circle cx="90" cy="48" r="18" />
                  <circle cx="110" cy="44" r="22" />
                  <circle cx="132" cy="49" r="16" />
                  <circle cx="430" cy="45" r="16" />
                  <circle cx="450" cy="41" r="20" />
                  <circle cx="472" cy="46" r="15" />
                </g>

                {biasMode === 'pensil' ? (
                  <>
                    {/* Green grass & wooden table */}
                    <rect x="0" y="210" width="560" height="70" fill="#86EFAC" />
                    <rect x="130" y="226" width="300" height="54" rx="8" fill="#B45309" />
                    <rect x="130" y="226" width="300" height="7" rx="3" fill="#F59E0B" />

                    {/* Glass */}
                    <rect
                      x="205"
                      y="72"
                      width="150"
                      height="156"
                      rx="8"
                      fill="#FFFFFF"
                      fillOpacity="0.45"
                      stroke="#0284C7"
                      strokeWidth="3"
                    />

                    {waterFill > 0 && (
                      <rect
                        x="208"
                        y={226 - (waterFill / 100) * 140}
                        width="144"
                        height={(waterFill / 100) * 140}
                        fill="#38BDF8"
                        opacity="0.55"
                      />
                    )}

                    {(() => {
                      const waterTopY = 226 - (waterFill / 100) * 140;
                      const shift = waterFill > 15 ? 16 : 0;
                      return (
                        <>
                          <line
                            x1="335"
                            y1="42"
                            x2="280"
                            y2={waterTopY}
                            stroke="#F59E0B"
                            strokeWidth="12"
                            strokeLinecap="round"
                          />
                          <line
                            x1={280 + shift}
                            y1={waterTopY}
                            x2={235 + shift}
                            y2="216"
                            stroke="#EA580C"
                            strokeWidth="12"
                            strokeLinecap="round"
                          />
                        </>
                      );
                    })()}

                    <text x="280" y="260" fill="#FFFBEB" fontSize="12.5" fontWeight="700" textAnchor="middle">
                      {waterFill > 15
                        ? 'Di batas air & udara, cahaya dibelokkan sehingga pensil tampak bengkok!'
                        : 'Tanpa air, cahaya tidak dibiaskan sehingga pensil tampak lurus'}
                    </text>
                  </>
                ) : (
                  <>
                    <rect x="0" y="210" width="560" height="70" fill="#4ADE80" />
                    {/* Smiling Sun */}
                    <circle cx="52" cy="52" r="24" fill="#FACC15" stroke="#F59E0B" strokeWidth="3" />
                    <circle cx="45" cy="48" r="2.2" fill="#7C2D12" />
                    <circle cx="59" cy="48" r="2.2" fill="#7C2D12" />
                    <path d="M46 56 Q52 62 58 56" fill="none" stroke="#7C2D12" strokeWidth="2" strokeLinecap="round" />

                    {/* Incoming beam */}
                    <polygon
                      points="72,118 228,136 228,148 72,130"
                      fill={
                        prismBeam === 'putih'
                          ? '#FEF08A'
                          : prismBeam === 'merah'
                          ? '#EF4444'
                          : '#2563EB'
                      }
                    />
                    <text x="128" y="108" fill="#0F172A" fontSize="12" fontWeight="700" textAnchor="middle">
                      {prismBeam === 'putih'
                        ? 'Cahaya Putih'
                        : prismBeam === 'merah'
                        ? 'Sinar Merah'
                        : 'Sinar Biru'}
                    </text>

                    {/* Glass Prism */}
                    <polygon
                      points="280,55 190,210 370,210"
                      fill="#FFFFFF"
                      fillOpacity="0.65"
                      stroke="#0284C7"
                      strokeWidth="3"
                    />

                    {/* Outgoing rays */}
                    {prismBeam === 'putih' ? (
                      <>
                        {PRISM_COLORS.map((c, idx) => (
                          <line
                            key={c.name}
                            x1="318"
                            y1={142 + idx * 2}
                            x2="520"
                            y2={145 + c.dy * 2.1}
                            stroke={c.hex}
                            strokeWidth="7"
                          />
                        ))}
                        <text
                          x="456"
                          y="70"
                          fill="#0F172A"
                          fontSize="11.5"
                          fontWeight="700"
                          textAnchor="middle"
                        >
                          Spektrum Pelangi (Mejikuhibiniu)
                        </text>
                      </>
                    ) : (
                      <line
                        x1="318"
                        y1="146"
                        x2="520"
                        y2={prismBeam === 'merah' ? 112 : 185}
                        stroke={prismBeam === 'merah' ? '#EF4444' : '#2563EB'}
                        strokeWidth="10"
                      />
                    )}

                    <text x="280" y="254" fill="#064E3B" fontSize="13" fontWeight="700" textAnchor="middle">
                      {prismBeam === 'putih'
                        ? 'Prisma menguraikan cahaya putih menjadi 7 warna pelangi!'
                        : 'Cahaya satu warna hanya dibelokkan, tidak terurai menjadi pelangi'}
                    </text>
                  </>
                )}
              </svg>
            )}
          </div>

          <div className="pt-4 grid grid-cols-1 sm:grid-cols-2 gap-3 text-left">
            <div className="p-3 rounded-xl bg-amber-50/70 border border-amber-200">
              <p className="text-xs text-amber-800 font-semibold">Sifat Cahaya yang Diuji</p>
              <p className="font-display text-sm font-bold text-slate-900 mt-0.5">
                {activeExp === 'lurus'
                  ? 'Cahaya Merambat Lurus'
                  : activeExp === 'tembus'
                  ? 'Menembus Benda Bening'
                  : activeExp === 'pantul'
                  ? 'Cahaya Dapat Dipantulkan'
                  : biasMode === 'pensil'
                  ? 'Cahaya Dapat Dibiaskan'
                  : 'Cahaya Dapat Diuraikan'}
              </p>
            </div>
            <div className="p-3 rounded-xl bg-sky-100/80 border border-sky-200">
              <p className="text-xs text-sky-900 font-semibold">Contoh Fenomena Harian</p>
              <p className="text-sm font-bold text-slate-800 mt-0.5">
                {activeExp === 'lurus'
                  ? 'Sorot lampu senter & cahaya masuk celah jendela'
                  : activeExp === 'tembus'
                  ? 'Kaca jendela bening & bayangan pohon siang hari'
                  : activeExp === 'pantul'
                  ? 'Bercermin di pagi hari & kaca spion kendaraan'
                  : biasMode === 'pensil'
                  ? 'Dasar kolam renang tampak lebih dangkal'
                  : 'Munculnya pelangi setelah hujan turun'}
              </p>
            </div>
          </div>
        </div>

        {/* Control & Concept Deck */}
        <div className="lg:col-span-5 bg-gradient-to-br from-amber-50 via-white to-sky-50 border-2 border-amber-300 rounded-2xl p-6 flex flex-col justify-between gap-5">
          <div className="space-y-4">
            <div className="rounded-xl overflow-hidden border-2 border-amber-200 bg-amber-50 h-36">
              <img
                src="/src/assets/images/sd_ilustrasi_prisma_cahaya_1797425855337.jpg"
                alt="Matahari tersenyum menyinari prisma kaca yang menguraikan pelangi dan gelas air berisi pensil"
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover"
              />
            </div>
            {activeExp === 'lurus' && (
              <>
                <div>
                  <h3 className="font-display text-lg font-bold text-slate-900">
                    Geser Posisi Karton Tengah
                  </h3>
                  <p className="text-sm text-slate-600 mt-1">
                    Kamu bisa menyeret Karton B langsung di gambar atau menggeser pengatur di bawah ini!
                  </p>
                </div>

                <div>
                  <div className="flex items-center justify-between text-sm mb-1.5">
                    <label htmlFor="card-offset" className="font-medium text-slate-800">
                      Pergeseran Lubang Karton B
                    </label>
                    <span className="font-mono text-xs font-semibold text-amber-700 tabular-nums">
                      {cardOffset} mm
                    </span>
                  </div>
                  <input
                    id="card-offset"
                    type="range"
                    min={-42}
                    max={42}
                    step={2}
                    value={cardOffset}
                    onChange={(e) => setCardOffset(Number(e.target.value))}
                    className="w-full accent-amber-600 cursor-pointer"
                  />
                  <div className="flex justify-between text-xs text-slate-400 mt-1">
                    <span>-42 mm (Atas)</span>
                    <span>0 mm (Sejajar)</span>
                    <span>+42 mm (Bawah)</span>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => {
                    soundEngine.playClickPop();
                    setCardOffset(0);
                  }}
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-amber-800 hover:text-amber-950"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  <span>Sejajarkan Kembali (0 mm)</span>
                </button>

                <div className="p-4 rounded-xl bg-amber-50/70 border border-amber-200">
                  <p className="text-xs font-bold text-amber-900 mb-1">
                    Kesimpulan Percobaan
                  </p>
                  <p className="text-sm text-slate-700 leading-relaxed">
                    Cahaya merambat menurut garis lurus dan tidak bisa berbelok mengitari penghalang. Itulah sebabnya benda gelap membentuk bayangan.
                  </p>
                </div>
              </>
            )}

            {activeExp === 'tembus' && (
              <>
                <div>
                  <h3 className="font-display text-lg font-bold text-slate-900">
                    Pilih Jenis Benda Penghalang
                  </h3>
                  <p className="text-sm text-slate-600 mt-1">
                    Uji kemampuan cahaya senter melewati benda bening, benda buram, dan benda gelap.
                  </p>
                </div>

                <div className="grid grid-cols-1 gap-2">
                  {(Object.keys(BARRIER_INFO) as BarrierType[]).map((key) => {
                    const active = barrier === key;
                    return (
                      <button
                        key={key}
                        type="button"
                        onClick={() => {
                          soundEngine.playClickPop();
                          setBarrier(key);
                        }}
                        className={`text-left px-4 py-3 rounded-xl border-2 transition-colors flex items-center justify-between min-h-[44px] ${
                          active
                            ? 'border-amber-500 bg-amber-50 text-slate-900 font-bold'
                            : 'border-slate-200 hover:border-amber-300 text-slate-700'
                        }`}
                      >
                        <span className="text-sm">{BARRIER_INFO[key].label}</span>
                        <span className="font-mono text-xs tabular-nums text-slate-500">
                          {BARRIER_INFO[key].transmission}% tembus
                        </span>
                      </button>
                    );
                  })}
                </div>

                <div className="p-4 rounded-xl bg-amber-50/70 border border-amber-200">
                  <p className="text-xs font-bold text-amber-900 mb-1">
                    Penjelasan Konsep
                  </p>
                  <p className="text-sm text-slate-700 leading-relaxed">
                    {BARRIER_INFO[barrier].explanation}
                  </p>
                </div>
              </>
            )}

            {activeExp === 'pantul' && (
              <>
                <div>
                  <h3 className="font-display text-lg font-bold text-slate-900">
                    Uji Sudut &amp; Jenis Permukaan
                  </h3>
                  <p className="text-sm text-slate-600 mt-1">
                    Seret titik kuning langsung di gambar busur atau ubah sudutnya di bawah!
                  </p>
                </div>

                <div className="grid grid-cols-2 gap-2">
                  <button
                    type="button"
                    onClick={() => {
                      soundEngine.playClickPop();
                      setSurface('cermin');
                    }}
                    className={`px-3 py-2.5 rounded-xl border-2 text-xs sm:text-sm font-semibold min-h-[44px] ${
                      surface === 'cermin'
                        ? 'border-amber-500 bg-amber-50 text-slate-900'
                        : 'border-slate-200 text-slate-700'
                    }`}
                  >
                    Cermin Datar
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      soundEngine.playClickPop();
                      setSurface('kasar');
                    }}
                    className={`px-3 py-2.5 rounded-xl border-2 text-xs sm:text-sm font-semibold min-h-[44px] ${
                      surface === 'kasar'
                        ? 'border-amber-500 bg-amber-50 text-slate-900'
                        : 'border-slate-200 text-slate-700'
                    }`}
                  >
                    Kertas Kasar
                  </button>
                </div>

                <div>
                  <div className="flex items-center justify-between text-sm mb-1.5">
                    <label htmlFor="angle-slider" className="font-medium text-slate-800">
                      Sudut Sinar Datang
                    </label>
                    <span className="font-mono text-xs font-semibold text-amber-700 tabular-nums">
                      {angleDeg}°
                    </span>
                  </div>
                  <input
                    id="angle-slider"
                    type="range"
                    min={15}
                    max={75}
                    step={5}
                    value={angleDeg}
                    onChange={(e) => setAngleDeg(Number(e.target.value))}
                    className="w-full accent-amber-600 cursor-pointer"
                  />
                </div>

                <div className="p-4 rounded-xl bg-amber-50/70 border border-amber-200">
                  <p className="text-xs font-bold text-amber-900 mb-1">
                    Hukum Pemantulan Cahaya
                  </p>
                  <p className="text-sm text-slate-700 leading-relaxed">
                    {surface === 'cermin'
                      ? 'Pada permukaan rata mengilap seperti cermin, pemantulan terjadi secara teratur: besar sudut datang selalu sama dengan sudut pantul.'
                      : 'Pada permukaan tidak rata seperti kertas atau aspal, cahaya dipantulkan ke berbagai arah (pemantulan baur) sehingga tidak membentuk bayangan cermin.'}
                  </p>
                </div>
              </>
            )}

            {activeExp === 'bias' && (
              <>
                <div>
                  <h3 className="font-display text-lg font-bold text-slate-900">
                    Pilih Percobaan Pembiasan / Pelangi
                  </h3>
                  <p className="text-sm text-slate-600 mt-1">
                    Amati pembelokan arah cahaya di air dan uji warna senter pada prisma kaca.
                  </p>
                </div>

                <div className="grid grid-cols-2 gap-2">
                  <button
                    type="button"
                    onClick={() => {
                      soundEngine.playClickPop();
                      setBiasMode('pensil');
                    }}
                    className={`px-3 py-2.5 rounded-xl border-2 text-xs sm:text-sm font-semibold min-h-[44px] ${
                      biasMode === 'pensil'
                        ? 'border-amber-500 bg-amber-50 text-slate-900'
                        : 'border-slate-200 text-slate-700'
                    }`}
                  >
                    Pensil di Gelas Air
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      soundEngine.playClickPop();
                      setBiasMode('prisma');
                    }}
                    className={`px-3 py-2.5 rounded-xl border-2 text-xs sm:text-sm font-semibold min-h-[44px] ${
                      biasMode === 'prisma'
                        ? 'border-amber-500 bg-amber-50 text-slate-900'
                        : 'border-slate-200 text-slate-700'
                    }`}
                  >
                    Prisma Pelangi
                  </button>
                </div>

                {biasMode === 'pensil' ? (
                  <div>
                    <div className="flex items-center justify-between text-sm mb-1.5">
                      <label htmlFor="water-slider" className="font-medium text-slate-800">
                        Ketinggian Air di Gelas
                      </label>
                      <span className="font-mono text-xs font-semibold text-amber-700 tabular-nums">
                        {waterFill}%
                      </span>
                    </div>
                    <input
                      id="water-slider"
                      type="range"
                      min={0}
                      max={85}
                      step={5}
                      value={waterFill}
                      onChange={(e) => setWaterFill(Number(e.target.value))}
                      className="w-full accent-amber-600 cursor-pointer"
                    />
                  </div>
                ) : (
                  <div>
                    <p className="text-xs font-bold text-slate-700 mb-2">
                      Pilih Warna Sinar Senter ke Prisma:
                    </p>
                    <div className="grid grid-cols-3 gap-2">
                      {(
                        [
                          { id: 'putih', label: 'Putih (Matahari)' },
                          { id: 'merah', label: 'Merah' },
                          { id: 'biru', label: 'Biru' },
                        ] as const
                      ).map((b) => (
                        <button
                          key={b.id}
                          type="button"
                          onClick={() => {
                            soundEngine.playClickPop();
                            setPrismBeam(b.id);
                          }}
                          className={`px-2.5 py-2 rounded-lg border-2 text-xs font-bold min-h-[40px] ${
                            prismBeam === b.id
                              ? 'border-slate-900 bg-slate-900 text-white'
                              : 'border-slate-200 bg-white text-slate-700'
                          }`}
                        >
                          {b.label}
                        </button>
                      ))}
                    </div>
                  </div>
                )}

                <div className="p-4 rounded-xl bg-amber-50/70 border border-amber-200">
                  <p className="text-xs font-bold text-amber-900 mb-1">
                    Penjelasan Konsep
                  </p>
                  <p className="text-sm text-slate-700 leading-relaxed">
                    {biasMode === 'pensil'
                      ? 'Cahaya merambat lebih lambat di dalam air dibanding di udara, sehingga arah sinarnya membelok di permukaan air (pembiasan) dan membuat pensil tampak patah.'
                      : 'Cahaya putih matahari sebenarnya tersusun atas 7 warna (Mejikuhibiniu). Prisma kaca membelokkan tiap warna dengan sudut berbeda sehingga tampak seperti pelangi.'}
                  </p>
                </div>
              </>
            )}
          </div>

          <div className="pt-4 border-t border-slate-100">
            <button
              type="button"
              onClick={handleSaveObservation}
              className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 bg-amber-500 hover:bg-amber-600 text-slate-950 text-sm font-bold rounded-xl transition-colors min-h-[44px]"
            >
              {savedNotice ? (
                <>
                  <Check className="w-4 h-4 text-emerald-800" />
                  <span>Tercatat ke Laporan TP 5!</span>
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
