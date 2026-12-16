import {
  AttitudeScenario,
  ComparisonRow,
  EverydaySourceItem,
  QuizQuestion,
} from '../types/learning';

export const CAPAIAN_PEMBELAJARAN =
  'Menjelaskan fenomena gelombang bunyi dan cahaya dalam kehidupan sehari-hari.';

export const TUJUAN_PEMBELAJARAN = [
  {
    code: 'TP 1',
    shortTitle: 'Identifikasi Sumber',
    description:
      'Mengidentifikasi sumber bunyi dan cahaya yang ditemukan dalam kehidupan sehari-hari dengan benar.',
    section: 'sumber' as const,
  },
  {
    code: 'TP 2',
    shortTitle: 'Sifat Bunyi & Cahaya',
    description:
      'Menjelaskan sifat-sifat bunyi dan cahaya melalui pengamatan atau percobaan sederhana dengan tepat.',
    section: 'percobaan' as const,
  },
  {
    code: 'TP 3',
    shortTitle: 'Analisis Perbedaan',
    description:
      'Menganalisis perbedaan sifat bunyi dan cahaya berdasarkan hasil pengamatan atau percobaan sederhana dengan benar.',
    section: 'perbandingan' as const,
  },
  {
    code: 'TP 4',
    shortTitle: 'Sikap & Kerja Sama',
    description:
      'Menunjukkan sikap aktif, bekerja sama, bertanggung jawab, dan menghargai pendapat teman selama kegiatan pengamatan dan percobaan.',
    section: 'kelompok' as const,
  },
  {
    code: 'TP 5',
    shortTitle: 'Percobaan & Penyajian',
    description:
      'Melakukan percobaan sederhana tentang sifat bunyi dan cahaya serta menyampaikan hasil pengamatan dengan baik.',
    section: 'laporan' as const,
  },
];

export const EVERYDAY_SOURCES: EverydaySourceItem[] = [
  {
    id: 'gitar',
    name: 'Gitar Akustik',
    category: 'bunyi',
    originType: 'Buatan',
    mechanism: 'Senar yang dipetik bergetar dan menggetarkan udara di dalam kotak resonansi.',
    everydayContext: 'Dimainkan saat bernyanyi bersama di kelas atau acara seni sekolah.',
    soundFreq: 330,
    soundWaveform: 'triangle',
  },
  {
    id: 'matahari',
    name: 'Matahari',
    category: 'cahaya',
    originType: 'Alami',
    mechanism: 'Reaksi energi panas di inti matahari memancarkan cahaya terang ke Bumi.',
    everydayContext: 'Menerangi halaman sekolah di siang hari dan membantu fotosintesis tumbuhan.',
    lightColor: '#F59E0B',
  },
  {
    id: 'bel',
    name: 'Bel Sekolah',
    category: 'bunyi',
    originType: 'Buatan',
    mechanism: 'Pemukul logam mengetuk mangkuk bel sehingga logam bergetar cepat menghasilkan bunyi nyaring.',
    everydayContext: 'Menandai waktu masuk kelas, istirahat, dan pulang sekolah.',
    soundFreq: 660,
    soundWaveform: 'sine',
  },
  {
    id: 'senter',
    name: 'Lampu Senter',
    category: 'cahaya',
    originType: 'Buatan',
    mechanism: 'Energi listrik dari baterai mengalir ke lampu LED sehingga memancarkan berkas cahaya lurus.',
    everydayContext: 'Digunakan saat listrik padam atau menerangi ruangan gelap saat percobaan.',
    lightColor: '#FBBF24',
  },
  {
    id: 'gendang',
    name: 'Gendang Tradisional',
    category: 'bunyi',
    originType: 'Buatan',
    mechanism: 'Kulit membran gendang bergetar ketika dipukul dengan telapak tangan atau pemukul.',
    everydayContext: 'Digunakan dalam pementasan musik daerah Nusantara.',
    soundFreq: 130,
    soundWaveform: 'sine',
  },
  {
    id: 'lilin',
    name: 'Lilin Menyala',
    category: 'cahaya',
    originType: 'Buatan',
    mechanism: 'Pembakaran sumbu lilin menghasilkan nyala api yang memancarkan cahaya.',
    everydayContext: 'Penerangan darurat saat lampu mati dan sumber cahaya percobaan optik.',
    lightColor: '#FB923C',
  },
  {
    id: 'peluit',
    name: 'Peluit Olahraga',
    category: 'bunyi',
    originType: 'Buatan',
    mechanism: 'Tiupan udara menggetarkan bola kecil dan kolom udara di dalam rongga peluit.',
    everydayContext: 'Digunakan guru PJOK saat memimpin pemanasan atau pertandingan.',
    soundFreq: 1040,
    soundWaveform: 'sine',
  },
  {
    id: 'kunang',
    name: 'Kunang-kunang',
    category: 'cahaya',
    originType: 'Alami',
    mechanism: 'Reaksi kimia alami (bioluminesensi) di bagian perut menghasilkan cahaya lembut.',
    everydayContext: 'Terlihat berkelip di area persawahan atau kebun pada malam hari.',
    lightColor: '#A3E635',
  },
  {
    id: 'petir',
    name: 'Kilat & Guntur',
    category: 'keduanya',
    originType: 'Alami',
    mechanism: 'Loncatan muatan listrik di awan memancarkan kilat cahaya terang sekaligus memanaskan udara hingga menggelegar menjadi guntur.',
    everydayContext: 'Terjadi saat hujan deras disertai badai.',
    soundFreq: 95,
    soundWaveform: 'sawtooth',
    lightColor: '#FDE047',
  },
  {
    id: 'api-unggun',
    name: 'Api Unggun Berderak',
    category: 'keduanya',
    originType: 'Buatan',
    mechanism: 'Kayu yang terbakar memancarkan cahaya api sekaligus mengeluarkan bunyi gemeretak letupan uap air di kayu.',
    everydayContext: 'Menghangatkan dan menerangi kegiatan berkemah Pramuka di malam hari.',
    soundFreq: 210,
    soundWaveform: 'triangle',
    lightColor: '#F97316',
  },
];

export const COMPARISON_ROWS: ComparisonRow[] = [
  {
    id: 'medium',
    aspect: 'Kebutuhan Medium Rambat',
    soundBehavior: 'Wajib memerlukan medium (padat, cair, atau gas). Tidak dapat merambat di ruang hampa.',
    lightBehavior: 'Tidak memerlukan medium. Dapat merambat bebas di ruang hampa udara.',
    dailyExample: 'Cahaya matahari sampai ke Bumi melewati ruang hampa, sedangkan bunyi ledakan di luar angkasa tidak terdengar.',
  },
  {
    id: 'arah',
    aspect: 'Arah & Cara Perambatan',
    soundBehavior: 'Berupa gelombang getaran (rapatan dan renggangan) yang menyebar ke segala arah melalui partikel.',
    lightBehavior: 'Merambat lurus dalam berkas cahaya (gelombang elektromagnetik) dari sumbernya.',
    dailyExample: 'Suara guru di depan kelas menyebar ke seluruh sudut, sedangkan cahaya senter membentuk sorot lurus.',
  },
  {
    id: 'kecepatan',
    aspect: 'Kecepatan di Udara',
    soundBehavior: 'Sekitar 340 meter per detik (jauh lebih lambat dibanding cahaya).',
    lightBehavior: 'Sekitar 300.000 kilometer per detik (hampir seketika terlihat mata).',
    dailyExample: 'Saat badai, kilat terlihat lebih dahulu baru disusul bunyi guntur beberapa detik kemudian.',
  },
  {
    id: 'penghalang',
    aspect: 'Saat Mengenai Benda Padat',
    soundBehavior: 'Dapat dipantulkan dinding keras (gema/gaung) atau diserap bahan lunak seperti karpet dan busa.',
    lightBehavior: 'Menembus benda bening, sebagian menembus benda buram, dan terhalang benda gelap membentuk bayangan.',
    dailyExample: 'Studio musik memakai busa peredam bunyi, sementara tirai jendela menghalangi sinar matahari.',
  },
  {
    id: 'pembiasan',
    aspect: 'Pembiasan & Penguraian',
    soundBehavior: 'Tidak membentuk spektrum warna seperti pelangi saat melewati prisma kaca.',
    lightBehavior: 'Dapat dibiaskan saat berpindah medium dan diuraikan menjadi warna pelangi (Mejikuhibiniu).',
    dailyExample: 'Pensil tampak bengkok di gelas berisi air dan pelangi muncul setelah hujan.',
  },
  {
    id: 'indera',
    aspect: 'Alat Indera Penerima',
    soundBehavior: 'Diterima oleh telinga (getaran menggetarkan gendang telinga).',
    lightBehavior: 'Diterima oleh mata sehingga benda di sekitar dapat terlihat.',
    dailyExample: 'Kita mendengar bel sekolah dengan telinga dan melihat tulisan di papan tulis dengan mata.',
  },
];

export const ATTITUDE_SCENARIOS: AttitudeScenario[] = [
  {
    id: 'skenario-1',
    valueFocus: 'Menghargai Pendapat',
    situation:
      'Saat percobaan celah karton dan senter, temanmu berpendapat bahwa cahaya bisa berbelok melewati karton yang digeser. Padahal hasil pengamatanmu menunjukkan cahaya berhenti di karton.',
    options: [
      {
        id: 'a',
        label: 'Menertawakannya karena jawabannya jelas salah.',
        isRecommended: false,
        feedback:
          'Menertawakan teman membuat suasana kelompok tidak nyaman. Dalam kegiatan ilmiah, setiap dugaan perlu diuji bersama dengan santun.',
      },
      {
        id: 'b',
        label: 'Mendengarkan alasannya, lalu mengajak mengulang penyinaran senter bersama agar semua melihat buktinya.',
        isRecommended: true,
        feedback:
          'Tepat! Kamu menghargai pendapat teman sekaligus membuktikan kebenaran melalui pengamatan langsung secara objektif.',
      },
      {
        id: 'c',
        label: 'Diam saja dan langsung menulis jawaban sendiri tanpa berdiskusi.',
        isRecommended: false,
        feedback:
          'Kurang tepat. Diskusi kelompok penting agar seluruh anggota memahami konsep percobaan dengan benar.',
      },
    ],
  },
  {
    id: 'skenario-2',
    valueFocus: 'Bekerja Sama',
    situation:
      'Kelompokmu mendapat tugas melakukan tiga percobaan sekaligus: cermin datar, gelas berisi air, dan garpu tala. Waktu pengamatan tinggal 15 menit.',
    options: [
      {
        id: 'a',
        label: 'Mengerjakan semuanya sendirian agar cepat selesai tanpa melibatkan teman.',
        isRecommended: false,
        feedback:
          'Mengerjakan sendirian tidak mencerminkan kerja sama dan membuat teman lain tidak belajar dari pengalaman langsung.',
      },
      {
        id: 'b',
        label: 'Membagi tugas bersama: ada yang memegang senter, mengukur sudut cermin, mencatat data, dan bergantian mengamati.',
        isRecommended: true,
        feedback:
          'Hebat! Pembagian peran yang adil membuat percobaan selesai tepat waktu dan semua anggota ikut aktif belajar.',
      },
      {
        id: 'c',
        label: 'Menunggu kelompok lain selesai lalu menyalin catatan mereka.',
        isRecommended: false,
        feedback:
          'Menyalin hasil kelompok lain tidak melatih keterampilan mengamati dan tidak jujur secara ilmiah.',
      },
    ],
  },
  {
    id: 'skenario-3',
    valueFocus: 'Bertanggung Jawab',
    situation:
      'Setelah selesai melakukan percobaan pembiasan dengan gelas air dan prisma kaca, bel istirahat berbunyi.',
    options: [
      {
        id: 'a',
        label: 'Langsung berlari keluar kelas dan membiarkan alat percobaan berantakan di meja.',
        isRecommended: false,
        feedback:
          'Alat kaca seperti gelas dan prisma berisiko pecah jika dibiarkan berantakan. Sikap tanggung jawab berarti merapikan alat setelah dipakai.',
      },
      {
        id: 'b',
        label: 'Merapikan kembali alat percobaan, mengelap tumpahan air, dan memastikan catatan kelompok sudah lengkap sebelum istirahat.',
        isRecommended: true,
        feedback:
          'Luar biasa! Kamu menunjukkan tanggung jawab terhadap keselamatan alat dan kelengkapan hasil kerja kelompok.',
      },
      {
        id: 'c',
        label: 'Menyuruh teman satu orang saja untuk membereskan semua alat.',
        isRecommended: false,
        feedback:
          'Membersihkan dan merapikan meja percobaan adalah tanggung jawab bersama seluruh anggota kelompok.',
      },
    ],
  },
  {
    id: 'skenario-4',
    valueFocus: 'Aktif',
    situation:
      'Ketika guru meminta salah satu kelompok mempresentasikan hasil percobaan perambatan bunyi pada kayu dan udara, kelompokmu ditunjuk maju.',
    options: [
      {
        id: 'a',
        label: 'Menunduk dan saling menunjuk karena malu berbicara di depan kelas.',
        isRecommended: false,
        feedback:
          'Keaktifan dalam belajar juga mencakup keberanian menyampaikan hasil pengamatan kepada teman-teman sekelas.',
      },
      {
        id: 'b',
        label: 'Maju bersama dengan percaya diri, menunjukkan hasil percobaan, dan membuka kesempatan teman lain bertanya.',
        isRecommended: true,
        feedback:
          'Bagus sekali! Menyampaikan hasil pengamatan dengan jelas membantu teman sekelas ikut memahami fenomena bunyi.',
      },
      {
        id: 'c',
        label: 'Hanya membaca judul laporan tanpa menjelaskan apa yang diamati.',
        isRecommended: false,
        feedback:
          'Penyampaian hasil yang baik perlu menjelaskan alat, cara pengamatan, serta kesimpulan sifat yang ditemukan.',
      },
    ],
  },
];

export const QUIZ_QUESTIONS: QuizQuestion[] = [
  {
    id: 'q1',
    tpTag: 'TP 1 · Sumber Bunyi & Cahaya',
    question: 'Manakah pasangan benda di bawah ini yang keduanya merupakan sumber cahaya alami?',
    options: [
      'Lampu senter dan lilin',
      'Matahari dan kunang-kunang',
      'Gitar dan peluit',
      'Bel sekolah dan lampu taman',
    ],
    correctIndex: 1,
    explanation:
      'Matahari dan kunang-kunang menghasilkan cahaya sendiri secara alami tanpa bantuan listrik atau buatan manusia.',
  },
  {
    id: 'q2',
    tpTag: 'TP 1 · Sumber Bunyi',
    question: 'Ketika senar gitar dipetik, bunyi dapat terdengar karena senar tersebut mengalami...',
    options: [
      'Pemuaian karena panas',
      'Pembiasan cahaya',
      'Getaran yang menggetarkan udara di sekitarnya',
      'Perubahan warna akibat pantulan',
    ],
    correctIndex: 2,
    explanation:
      'Semua sumber bunyi menghasilkan bunyi karena adanya benda yang bergetar sehingga menggetarkan medium di sekitarnya.',
  },
  {
    id: 'q3',
    tpTag: 'TP 2 · Sifat Bunyi',
    question: 'Saat dua siswa bermain telepon benang dengan benang yang direntangkan kencang, bunyi merambat paling baik melalui...',
    options: [
      'Ruang hampa udara',
      'Benang (benda padat) yang tegang',
      'Cahaya matahari',
      'Bayangan benda',
    ],
    correctIndex: 1,
    explanation:
      'Bunyi merambat paling cepat dan jelas melalui zat padat karena partikel zat padat tersusun sangat rapat.',
  },
  {
    id: 'q4',
    tpTag: 'TP 2 · Sifat Bunyi',
    question: 'Untuk mencegah suara memantul berlebihan (gaung) di dalam gedung bioskop atau studio rekaman, dinding ruangan biasanya dilapisi dengan...',
    options: [
      'Cermin datar dan kaca bening',
      'Pelat besi mengilap',
      'Busa peredam, karpet, atau kain tebal',
      'Dinding keramik licin',
    ],
    correctIndex: 2,
    explanation:
      'Bahan lunak dan berpori seperti busa, karpet, dan wol mampu menyerap gelombang bunyi sehingga mengurangi pantulan.',
  },
  {
    id: 'q5',
    tpTag: 'TP 2 · Sifat Cahaya',
    question: 'Jika tiga karton berlubang disusun sejajar lalu karton tengah digeser ke samping, cahaya senter tidak terlihat di layar. Percobaan ini membuktikan bahwa cahaya...',
    options: [
      'Memerlukan udara untuk merambat',
      'Dapat diuraikan menjadi pelangi',
      'Merambat lurus',
      'Dapat diserap oleh suara',
    ],
    correctIndex: 2,
    explanation:
      'Cahaya merambat menurut garis lurus; saat jalurnya terhalang oleh bagian karton yang tidak berlubang, cahaya tidak dapat berbelok melewatinya.',
  },
  {
    id: 'q6',
    tpTag: 'TP 2 · Sifat Cahaya',
    question: 'Pensil yang dicelupkan sebagian ke dalam gelas berisi air bening tampak seperti patah atau bengkok. Peristiwa ini menunjukkan sifat cahaya yaitu...',
    options: [
      'Dapat dibiaskan',
      'Dapat dipantulkan teratur',
      'Merambat paling lambat di ruang hampa',
      'Dihasilkan oleh getaran air',
    ],
    correctIndex: 0,
    explanation:
      'Cahaya mengalami pembiasan (pembelokan arah rambat) ketika berpindah antara dua medium berbeda kerapatan, yaitu udara dan air.',
  },
  {
    id: 'q7',
    tpTag: 'TP 2 · Sifat Cahaya',
    question: 'Benda manakah yang termasuk benda gelap (tidak dapat ditembus cahaya) sehingga membentuk bayangan tegas saat disinari senter?',
    options: [
      'Kaca jendela bening',
      'Plastik bening pembungkus buku',
      'Papan kayu tebal',
      'Air jernih di akuarium',
    ],
    correctIndex: 2,
    explanation:
      'Papan kayu termasuk benda gelap (opak) yang menahan seluruh cahaya senter sehingga membentuk bayangan di belakangnya.',
  },
  {
    id: 'q8',
    tpTag: 'TP 3 · Analisis Perbedaan',
    question: 'Pada saat terjadi badai petir di kejauhan, kita selalu melihat kilat cahaya terlebih dahulu sebelum mendengar bunyi guntur. Mengapa hal itu terjadi?',
    options: [
      'Cahaya kilat merambat di udara jauh lebih cepat daripada bunyi guntur',
      'Guntur baru terbentuk 10 detik setelah kilat hilang',
      'Telinga manusia bekerja lebih lambat daripada mata selama hujan',
      'Bunyi guntur tidak bisa melewati tetesan air hujan',
    ],
    correctIndex: 0,
    explanation:
      'Kecepatan cahaya di udara sekitar 300.000 km/detik, sedangkan kecepatan bunyi di udara hanya sekitar 340 meter/detik.',
  },
  {
    id: 'q9',
    tpTag: 'TP 3 · Analisis Perbedaan',
    question: 'Mengapa para astronot di luar angkasa (ruang hampa) tidak dapat berbicara langsung tanpa alat komunikasi radio, padahal mereka tetap bisa saling melihat wajah satu sama lain?',
    options: [
      'Karena di luar angkasa terlalu dingin untuk bersuara',
      'Karena bunyi memerlukan medium untuk merambat sedangkan cahaya dapat merambat di ruang hampa',
      'Karena helm astronot menyerap cahaya matahari',
      'Karena cahaya di luar angkasa bergetar lebih pelan daripada bunyi',
    ],
    correctIndex: 1,
    explanation:
      'Ruang hampa tidak memiliki partikel udara sehingga gelombang bunyi tidak dapat merambat, sementara gelombang cahaya tetap dapat merambat tanpa medium.',
  },
  {
    id: 'q10',
    tpTag: 'TP 4 · Sikap Ilmiah',
    question: 'Sikap yang tepat ketika hasil pengamatan temanmu berbeda dengan hasil kelompokmu saat percobaan cermin adalah...',
    options: [
      'Memaksakan pendapat kelompok sendiri agar mendapat nilai tinggi',
      'Mengabaikan teman dan langsung mengganti data tanpa menguji ulang',
      'Mendengarkan penjelasan teman lalu menguji kembali bersama-sama dengan jujur',
      'Menyembunyikan alat agar teman tidak bisa membuktikannya',
    ],
    correctIndex: 2,
    explanation:
      'Menghargai pendapat teman dan melakukan pengujian ulang secara jujur merupakan sikap ilmiah dan kerja sama yang baik.',
  },
];
