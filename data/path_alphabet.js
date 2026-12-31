// ==================== STAGE 1: ALPHABET & WORDS PATH (6 chapters + Smart Review + Gate Exam) ====================
window.GEORGIAN_ALPHA_PATH = {
  chapters: [
    {
      id: 'ch1',
      num: 1,
      title: 'Первые звуки',
      titleEn: 'First sounds',
      desc: '5 гласных + 7 простых согласных — первые настоящие слова с первого урока.',
      descEn: '5 vowels + 7 simple consonants — real words from lesson one.',
      newLetters: ['ა', 'ე', 'ი', 'ო', 'უ', 'მ', 'ნ', 'ბ', 'დ', 'ლ', 'რ', 'ს'],
      focus: 'Базовое чтение',
      color: 'blue',
      nodes: [
        { id: 'a1_n1', title: 'Знакомство', titleEn: 'Intro', level: 1, icon: 'ა', types: ['quiz', 'read_traps'], len: [2, 4], size: 8, hints: true, speakTiles: true },
        { id: 'a1_n2', title: 'Практика', titleEn: 'Practice', level: 2, icon: '🔊', types: ['quiz', 'read_traps', 'build_word', 'dictation_blind'], len: [2, 5], size: 9, hints: true, speakTiles: true },
        { id: 'a1_n3', title: 'Испытание', titleEn: 'Challenge', level: 3, icon: '👑', types: ['read_traps', 'build_word', 'dictation_blind'], len: [3, 6], size: 9, hints: false, speakTiles: false }
      ],
      reviewId: 'rev_ch1'
    },
    {
      id: 'ch2',
      num: 2,
      title: 'Все простые согласные',
      titleEn: 'Simple consonants',
      desc: 'გ, ვ, ზ, ჟ, შ — разгоняем скорость чтения и первые диктанты.',
      descEn: 'გ, ვ, ზ, ჟ, შ — faster reading and early dictation.',
      newLetters: ['გ', 'ვ', 'ზ', 'ჟ', 'შ'],
      focus: 'Разгон чтения',
      color: 'emerald',
      nodes: [
        { id: 'a2_n1', title: 'Новые буквы', titleEn: 'New letters', level: 1, icon: 'გ', types: ['quiz', 'read_traps'], len: [2, 5], size: 8, hints: true, speakTiles: true },
        { id: 'a2_n2', title: 'Слова и слух', titleEn: 'Words & ear', level: 2, icon: '🎧', types: ['quiz', 'read_traps', 'build_word', 'dictation_blind'], len: [3, 6], size: 9, hints: true, speakTiles: true },
        { id: 'a2_n3', title: 'Испытание', titleEn: 'Challenge', level: 3, icon: '👑', types: ['read_traps', 'build_word', 'dictation_blind'], len: [3, 7], size: 9, hints: false, speakTiles: false }
      ],
      reviewId: 'rev_ch2'
    },
    {
      id: 'ch3',
      num: 3,
      title: 'Опасные пары I (смычные)',
      titleEn: 'Tricky pairs I (stops)',
      desc: 'კ/ქ, ტ/თ, პ/ფ — резкие абруптивные против придыхательных с выдохом.',
      descEn: 'კ/ქ, ტ/თ, პ/ფ — ejective vs aspirated stops.',
      newLetters: ['კ', 'ქ', 'ტ', 'თ', 'პ', 'ფ'],
      focus: 'კ/ქ • ტ/თ • პ/ფ',
      color: 'orange',
      nodes: [
        { id: 'a3_n1', title: 'Знакомство с парами', titleEn: 'Meet the pairs', level: 1, icon: 'კ', types: ['quiz', 'pair_listen', 'read_traps'], len: [2, 5], size: 8, hints: true, speakTiles: true },
        { id: 'a3_n2', title: 'Битва на слух', titleEn: 'Ear battle', level: 2, icon: '⚔️', types: ['pair_listen', 'read_traps', 'build_word', 'dictation_blind'], len: [3, 6], size: 10, hints: true, speakTiles: true },
        { id: 'a3_n3', title: 'Испытание', titleEn: 'Challenge', level: 3, icon: '👑', types: ['pair_listen', 'read_traps', 'dictation_blind', 'build_word'], len: [3, 7], size: 10, hints: false, speakTiles: false }
      ],
      reviewId: 'rev_ch3'
    },
    {
      id: 'ch4',
      num: 4,
      title: 'Опасные пары II (шипящие/свистящие)',
      titleEn: 'Tricky pairs II (affricates)',
      desc: 'ჩ/ჭ и ც/წ — плюс главный контраст новичка: კ («к’») vs ჩ («ч»).',
      descEn: 'ჩ/ჭ and ც/წ — plus the classic trap: კ vs ჩ.',
      newLetters: ['ჩ', 'ჭ', 'ც', 'წ'],
      focus: 'ჩ/ჭ • ც/წ',
      color: 'orange',
      nodes: [
        { id: 'a4_n1', title: 'Новые аффрикаты', titleEn: 'New affricates', level: 1, icon: 'ჩ', types: ['quiz', 'pair_listen', 'read_traps'], len: [2, 6], size: 8, hints: true, speakTiles: true },
        { id: 'a4_n2', title: 'Микс всех пар', titleEn: 'All pairs mix', level: 2, icon: '⚔️', types: ['pair_listen', 'read_traps', 'build_word', 'dictation_blind'], len: [3, 7], size: 10, hints: true, speakTiles: true },
        { id: 'a4_n3', title: 'Испытание', titleEn: 'Challenge', level: 3, icon: '👑', types: ['pair_listen', 'read_traps', 'dictation_blind', 'build_word'], len: [3, 8], size: 10, hints: false, speakTiles: false }
      ],
      reviewId: 'rev_ch4'
    },
    {
      id: 'ch5',
      num: 5,
      title: 'Особые звуки',
      titleEn: 'Unique sounds',
      desc: 'ხ, ღ, ყ, ძ, ჯ, ჰ — горловые звуки, звонкие аффрикаты и лёгкий выдох ჰ.',
      descEn: 'ხ, ღ, ყ, ძ, ჯ, ჰ — uvulars, voiced affricates and soft ჰ.',
      newLetters: ['ხ', 'ღ', 'ყ', 'ძ', 'ჯ', 'ჰ'],
      focus: 'Все 33 открыты',
      color: 'violet',
      nodes: [
        { id: 'a5_n1', title: 'Знакомство', titleEn: 'Intro', level: 1, icon: 'ყ', types: ['quiz', 'read_traps'], len: [2, 6], size: 8, hints: true, speakTiles: true },
        { id: 'a5_n2', title: 'Слова с особыми', titleEn: 'Practice', level: 2, icon: '🎧', types: ['quiz', 'read_traps', 'build_word', 'dictation_blind'], len: [3, 7], size: 10, hints: true, speakTiles: true },
        { id: 'a5_n3', title: 'Испытание', titleEn: 'Challenge', level: 3, icon: '👑', types: ['read_traps', 'dictation_blind', 'build_word', 'pair_listen'], len: [3, 8], size: 10, hints: false, speakTiles: false }
      ],
      reviewId: 'rev_ch5'
    },
    {
      id: 'ch6',
      num: 6,
      title: 'Кластеры и беглое чтение',
      titleEn: 'Clusters & fluent reading',
      desc: 'Длинные слова (6–11 букв), «слепой режим» и диктанты без озвучки букв.',
      descEn: 'Long words (6–11 letters), blind reading and dictation without hints.',
      newLetters: [],
      focus: 'Беглость',
      color: 'rose',
      nodes: [
        { id: 'a6_n1', title: 'Длинные слова', titleEn: 'Long words', level: 2, icon: '📖', types: ['read_traps', 'build_word', 'dictation_blind'], len: [5, 9], size: 9, hints: false, speakTiles: true },
        { id: 'a6_n2', title: 'Слепой диктант', titleEn: 'Blind dictation', level: 3, icon: '🎧', types: ['dictation_blind', 'pair_listen'], len: [4, 9], size: 9, hints: false, speakTiles: false },
        { id: 'a6_n3', title: 'Генеральная репетиция', titleEn: 'Dress rehearsal', level: 3, icon: '🔥', types: ['read_traps', 'dictation_blind', 'pair_listen', 'build_word'], len: [4, 11], size: 10, hints: false, speakTiles: false }
      ],
      reviewId: null
    }
  ],
  gate: {
    id: 'alpha_exam',
    title: 'Экзамен алфавита',
    titleEn: 'Alphabet Mastery Exam',
    desc: '15 заданий: 5 диктантов + 5 чтений без подсказок + 5 битв пар. Порог: 14/15.',
    descEn: '15 items: 5 dictations + 5 blind reads + 5 pair battles. Pass: 14/15.',
    passScore: 14,
    total: 15
  }
};
