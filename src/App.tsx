/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useEffect, useMemo, useRef, useState } from 'react';
import { CheckCircle2 } from 'lucide-react';
import { AudioControlBar } from './components/AudioControlBar';
import { ComparisonAnalysis } from './components/ComparisonAnalysis';
import { CpTpPage } from './components/CpTpPage';
import { ExperimentHub } from './components/ExperimentHub';
import { GroupCollaboration } from './components/GroupCollaboration';
import { GuidePage } from './components/GuidePage';
import { HomePage } from './components/HomePage';
import { Navbar } from './components/Navbar';
import { ObservationReport } from './components/ObservationReport';
import { QuizModal } from './components/QuizModal';
import { SourceExplorer } from './components/SourceExplorer';
import { ATTITUDE_SCENARIOS } from './data/curriculumData';
import {
  ActivityTabId,
  GroupMember,
  LoggedObservation,
  PageId,
  SectionId,
} from './types/learning';
import { soundEngine } from './utils/soundEngine';

const STORAGE_KEY = 'ipas_kelas5_bunyi_cahaya_v1';

interface SavedWorkspace {
  tp1Done: boolean;
  tp3Done: boolean;
  tp5Presented: boolean;
  groupName: string;
  members: GroupMember[];
  observations: LoggedObservation[];
  soundConclusion: string;
  lightConclusion: string;
  scenarios: Record<string, boolean>;
}

const DEFAULT_MEMBERS: GroupMember[] = [
  { id: 'm1', name: 'Fitri', role: 'Ketua Percobaan' },
  { id: 'm2', name: 'Bima', role: 'Pengamat Alat' },
  { id: 'm3', name: 'Laras', role: 'Pencatat Data' },
  { id: 'm4', name: 'Adi', role: 'Penyaji Hasil' },
];

export default function App() {
  const [activePage, setActivePage] = useState<PageId>('beranda');
  const [activeActivityTab, setActiveActivityTab] =
    useState<ActivityTabId>('sumber');
  const [quizOpen, setQuizOpen] = useState(false);

  const [bgmPlaying, setBgmPlaying] = useState(false);
  const [sfxEnabled, setSfxEnabled] = useState(true);
  const userToggledBgmRef = useRef(false);

  const [tp1Done, setTp1Done] = useState(false);
  const [tp3Done, setTp3Done] = useState(false);
  const [tp5Presented, setTp5Presented] = useState(false);

  const [groupName, setGroupName] = useState('Kelompok Prisma 1');
  const [members, setMembers] = useState<GroupMember[]>(DEFAULT_MEMBERS);
  const [observations, setObservations] = useState<LoggedObservation[]>([]);
  const [soundConclusion, setSoundConclusion] = useState('');
  const [lightConclusion, setLightConclusion] = useState('');
  const [scenarios, setScenarios] = useState<Record<string, boolean>>({});
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    const handleFirstInteraction = () => {
      if (!userToggledBgmRef.current && !soundEngine.isBgmPlaying()) {
        soundEngine.startBacksound();
        setBgmPlaying(true);
      }
      window.removeEventListener('pointerdown', handleFirstInteraction);
      window.removeEventListener('keydown', handleFirstInteraction);
    };

    window.addEventListener('pointerdown', handleFirstInteraction, { once: true });
    window.addEventListener('keydown', handleFirstInteraction, { once: true });

    return () => {
      window.removeEventListener('pointerdown', handleFirstInteraction);
      window.removeEventListener('keydown', handleFirstInteraction);
      soundEngine.stopBacksound();
    };
  }, []);

  useEffect(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw) as Partial<SavedWorkspace>;
        if (typeof parsed.tp1Done === 'boolean') setTp1Done(parsed.tp1Done);
        if (typeof parsed.tp3Done === 'boolean') setTp3Done(parsed.tp3Done);
        if (typeof parsed.tp5Presented === 'boolean')
          setTp5Presented(parsed.tp5Presented);
        if (typeof parsed.groupName === 'string') setGroupName(parsed.groupName);
        if (Array.isArray(parsed.members)) setMembers(parsed.members);
        if (Array.isArray(parsed.observations))
          setObservations(parsed.observations);
        if (typeof parsed.soundConclusion === 'string')
          setSoundConclusion(parsed.soundConclusion);
        if (typeof parsed.lightConclusion === 'string')
          setLightConclusion(parsed.lightConclusion);
        if (parsed.scenarios && typeof parsed.scenarios === 'object') {
          setScenarios(parsed.scenarios);
        }
      }
    } catch {
      // Ignore malformed localStorage
    }
    setHydrated(true);
  }, []);

  useEffect(() => {
    if (!hydrated) return;
    const payload: SavedWorkspace = {
      tp1Done,
      tp3Done,
      tp5Presented,
      groupName,
      members,
      observations,
      soundConclusion,
      lightConclusion,
      scenarios,
    };
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(payload));
    } catch {
      // Ignore storage quota errors
    }
  }, [
    hydrated,
    tp1Done,
    tp3Done,
    tp5Presented,
    groupName,
    members,
    observations,
    soundConclusion,
    lightConclusion,
    scenarios,
  ]);

  const isTP2Completed = observations.length >= 2;
  const isTP4Completed =
    Object.values(scenarios).filter(Boolean).length === ATTITUDE_SCENARIOS.length;
  const isTP5Completed =
    observations.length >= 1 &&
    (tp5Presented ||
      (soundConclusion.trim().length > 10 &&
        lightConclusion.trim().length > 10));

  const completedTPs = useMemo(() => {
    const list: string[] = [];
    if (tp1Done) list.push('TP 1');
    if (isTP2Completed) list.push('TP 2');
    if (tp3Done) list.push('TP 3');
    if (isTP4Completed) list.push('TP 4');
    if (isTP5Completed) list.push('TP 5');
    return list;
  }, [tp1Done, isTP2Completed, tp3Done, isTP4Completed, isTP5Completed]);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSelectPage = (page: PageId) => {
    soundEngine.playClickPop();
    setActivePage(page);
    scrollToTop();
  };

  const handleNavigate = (target: SectionId) => {
    soundEngine.playClickPop();
    if (
      target === 'beranda' ||
      target === 'cp-tp' ||
      target === 'petunjuk' ||
      target === 'materi' ||
      target === 'laporan'
    ) {
      setActivePage(target);
      scrollToTop();
      return;
    }

    setActivePage('materi');
    setActiveActivityTab(target);
    scrollToTop();
  };

  const handleToggleBgm = () => {
    userToggledBgmRef.current = true;
    const nowPlaying = soundEngine.toggleBacksound();
    setBgmPlaying(nowPlaying);
  };

  const handleToggleSfx = () => {
    const next = !sfxEnabled;
    soundEngine.setSfxEnabled(next);
    setSfxEnabled(next);
    if (next) soundEngine.playClickPop();
  };

  const handleLogObservation = (
    obs: Omit<LoggedObservation, 'id' | 'timestamp'>
  ) => {
    const now = new Date();
    const timeStr = now.toLocaleTimeString('id-ID', {
      hour: '2-digit',
      minute: '2-digit',
    });

    setObservations((prev) => [
      {
        ...obs,
        id: `${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
        timestamp: timeStr,
      },
      ...prev,
    ]);
  };

  const handleRemoveObservation = (id: string) => {
    soundEngine.playClickPop();
    setObservations((prev) => prev.filter((item) => item.id !== id));
  };

  const handleCompleteScenario = (scenarioId: string, isRecommended: boolean) => {
    setScenarios((prev) => ({
      ...prev,
      [scenarioId]: isRecommended,
    }));
  };

  const activityTabs: {
    id: ActivityTabId;
    label: string;
    done: boolean;
  }[] = [
    { id: 'sumber', label: '1. Sumber (TP 1)', done: tp1Done },
    { id: 'percobaan', label: '2. Lab Percobaan (TP 2)', done: isTP2Completed },
    { id: 'perbandingan', label: '3. Perbandingan (TP 3)', done: tp3Done },
    { id: 'kelompok', label: '4. Kelompok (TP 4)', done: isTP4Completed },
  ];

  return (
    <div className="min-h-screen flex flex-col bg-gradient-to-br from-[#DFF2FF] via-[#FFF9DC] to-[#DCFCE7] text-slate-900">
      <Navbar
        activePage={activePage}
        onSelectPage={handleSelectPage}
        onOpenQuiz={() => {
          soundEngine.playClickPop();
          setQuizOpen(true);
        }}
      />

      <main className="flex-1">
        {activePage === 'beranda' && (
          <HomePage
            completedTPs={completedTPs}
            observationsCount={observations.length}
            onNavigate={handleNavigate}
            onOpenQuiz={() => {
              soundEngine.playClickPop();
              setQuizOpen(true);
            }}
          />
        )}

        {activePage === 'cp-tp' && (
          <CpTpPage completedTPs={completedTPs} onNavigate={handleNavigate} />
        )}

        {activePage === 'petunjuk' && (
          <GuidePage onNavigate={handleNavigate} />
        )}

        {activePage === 'materi' && (
          <div>
            {/* Workspace Activity Switcher */}
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-6">
              <div className="bg-gradient-to-r from-sky-50 via-white to-amber-50 border-2 border-sky-300 rounded-2xl p-2 flex flex-wrap items-center justify-between gap-2">
                <div
                  role="tablist"
                  aria-label="Pilih Kegiatan Materi & Lab"
                  className="flex flex-wrap items-center gap-1.5"
                >
                  {activityTabs.map((tab, idx) => {
                    const active = activeActivityTab === tab.id;
                    const activeBg = [
                      'bg-sky-600 text-white shadow-sm',
                      'bg-amber-400 text-slate-950 shadow-sm',
                      'bg-indigo-600 text-white shadow-sm',
                      'bg-emerald-600 text-white shadow-sm',
                    ][idx % 4];
                    return (
                      <button
                        key={tab.id}
                        type="button"
                        role="tab"
                        aria-selected={active}
                        onClick={() => {
                          soundEngine.playClickPop();
                          setActiveActivityTab(tab.id);
                        }}
                        className={`inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs sm:text-sm font-bold transition-colors whitespace-nowrap shrink-0 min-h-[40px] ${
                          active
                            ? activeBg
                            : 'bg-white text-slate-700 hover:bg-sky-50 border border-sky-100'
                        }`}
                      >
                        <span>{tab.label}</span>
                        {tab.done && (
                          <CheckCircle2
                            className={`w-4 h-4 ${
                              active && idx !== 1 ? 'text-emerald-200' : 'text-emerald-700'
                            }`}
                          />
                        )}
                      </button>
                    );
                  })}
                </div>

                <button
                  type="button"
                  onClick={() => handleSelectPage('laporan')}
                  className="px-4 py-2 rounded-xl text-xs sm:text-sm font-bold bg-rose-500 text-white hover:bg-rose-600 transition-colors whitespace-nowrap shrink-0 min-h-[40px]"
                >
                  Buka Laporan (TP 5) →
                </button>
              </div>
            </div>

            {activeActivityTab === 'sumber' && (
              <SourceExplorer
                isCompleted={tp1Done}
                onCompleteTP1={() => setTp1Done(true)}
              />
            )}

            {activeActivityTab === 'percobaan' && (
              <ExperimentHub
                observationsCount={observations.length}
                isTP2Completed={isTP2Completed}
                onLogObservation={handleLogObservation}
              />
            )}

            {activeActivityTab === 'perbandingan' && (
              <ComparisonAnalysis
                isTP3Completed={tp3Done}
                onCompleteTP3={() => setTp3Done(true)}
              />
            )}

            {activeActivityTab === 'kelompok' && (
              <GroupCollaboration
                groupName={groupName}
                onGroupNameChange={setGroupName}
                members={members}
                onMembersChange={setMembers}
                completedScenarios={scenarios}
                onCompleteScenario={handleCompleteScenario}
                isTP4Completed={isTP4Completed}
              />
            )}
          </div>
        )}

        {activePage === 'laporan' && (
          <ObservationReport
            groupName={groupName}
            members={members}
            observations={observations}
            onAddManualObservation={handleLogObservation}
            onRemoveObservation={handleRemoveObservation}
            soundConclusion={soundConclusion}
            lightConclusion={lightConclusion}
            onSoundConclusionChange={setSoundConclusion}
            onLightConclusionChange={setLightConclusion}
            isTP5Completed={isTP5Completed}
            onMarkPresented={() => {
              soundEngine.playSuccessChime();
              setTp5Presented(true);
            }}
          />
        )}
      </main>

      <footer className="border-t-2 border-amber-300 bg-gradient-to-r from-sky-50 via-white to-amber-50 py-6 pb-20 sm:pb-6 no-print">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row items-center justify-between gap-3 text-xs text-slate-700">
          <p className="text-center md:text-left">
            Media Pembelajaran IPAS Kelas 5 Fase C · Disusun oleh{' '}
            <strong className="text-sky-900">Khaira Nisa</strong> (NIM{' '}
            <span className="font-mono tabular-nums">24129049</span>) · PGSD FIP Universitas Negeri Padang
          </p>
          <div className="flex flex-wrap items-center justify-center gap-4">
            <button
              type="button"
              onClick={() => {
                handleSelectPage('beranda');
                window.setTimeout(() => {
                  document
                    .getElementById('penulis')
                    ?.scrollIntoView({ behavior: 'smooth', block: 'center' });
                }, 80);
              }}
              className="font-bold text-indigo-800 hover:text-indigo-950 hover:underline"
            >
              Profil Penulis
            </button>
            <button
              type="button"
              onClick={() => handleSelectPage('cp-tp')}
              className="font-bold text-slate-700 hover:text-sky-800 hover:underline"
            >
              CP &amp; TP
            </button>
            <button
              type="button"
              onClick={() => handleSelectPage('petunjuk')}
              className="font-bold text-slate-700 hover:text-sky-800 hover:underline"
            >
              Petunjuk
            </button>
            <button
              type="button"
              onClick={() => setQuizOpen(true)}
              className="font-bold text-sky-700 hover:text-sky-900 hover:underline"
            >
              Buka Kuis Uji Pemahaman
            </button>
          </div>
        </div>
      </footer>

      <AudioControlBar
        bgmPlaying={bgmPlaying}
        sfxEnabled={sfxEnabled}
        onToggleBgm={handleToggleBgm}
        onToggleSfx={handleToggleSfx}
      />

      <QuizModal open={quizOpen} onClose={() => setQuizOpen(false)} />
    </div>
  );
}
