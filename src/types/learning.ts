export type PageId = 'beranda' | 'cp-tp' | 'petunjuk' | 'materi' | 'laporan';

export type ActivityTabId = 'sumber' | 'percobaan' | 'perbandingan' | 'kelompok';

export type SectionId = PageId | ActivityTabId;

export type SourceCategory = 'bunyi' | 'cahaya' | 'keduanya';

export interface EverydaySourceItem {
  id: string;
  name: string;
  category: SourceCategory;
  originType: 'Alami' | 'Buatan';
  mechanism: string;
  everydayContext: string;
  soundFreq?: number;
  soundWaveform?: OscillatorType;
  lightColor?: string;
}

export interface LoggedObservation {
  id: string;
  topic: 'Bunyi' | 'Cahaya';
  experimentTitle: string;
  parameters: string;
  finding: string;
  timestamp: string;
}

export interface GroupMember {
  id: string;
  name: string;
  role: 'Ketua Percobaan' | 'Pengamat Alat' | 'Pencatat Data' | 'Penyaji Hasil';
}

export interface AttitudeScenario {
  id: string;
  valueFocus: 'Aktif' | 'Bekerja Sama' | 'Bertanggung Jawab' | 'Menghargai Pendapat';
  situation: string;
  options: {
    id: string;
    label: string;
    isRecommended: boolean;
    feedback: string;
  }[];
}

export interface QuizQuestion {
  id: string;
  tpTag: string;
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

export interface ComparisonRow {
  id: string;
  aspect: string;
  soundBehavior: string;
  lightBehavior: string;
  dailyExample: string;
}
