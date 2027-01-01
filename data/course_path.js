// ==================== STAGE 2: FULL A1.1 -> A2.2 COURSE (RU + EN -> KA) ====================
// Sections 1–5 fully playable (106 sentences, 31 Morpho-Lego, 8 dialogues). Section 6 planned for B1 bridge.
window.GEORGIAN_COURSE = {
  sections: [
    // ==================== SECTION 1: A1.1 (16 phrases, 5 morpho, 2 dialogues) ====================
    {
      id: 'sec_1',
      level: 'A1.1',
      title: 'Кто я и что это',
      titleEn: 'Who I am & basics',
      topics: ['Люди', 'Вопросы и связки', 'Описания'],
      available: true,
      units: [
        {
          id: 'u1_1',
          title: 'Я есть, ты есть',
          titleEn: 'I am, you are',
          grammarKey: {
            short: 'В настоящем времени связка «быть» обязательна: ვარ (я), ხარ (ты), არის / -ა (он/она/оно).',
            ruBridge: 'В отличие от русского, глагол «быть» не опускается.',
            enBridge: 'Exact match with English: მე სტუდენტი ვარ = I am a student. No gender, no articles!'
          },
          nodes: [
            {
              id: 'n1_1_1',
              type: 'lesson',
              title: 'Связка «быть»',
              titleEn: 'The verb "to be"',
              items: [
                {
                  id: 's_001', ka: 'მე სტუდენტი ვარ', audio: 'audio/sentences/s_001.mp3',
                  ru: 'Я студент', en: 'I am a student',
                  tokens: [
                    { text: 'მე', role: 'subj', dictKey: 'მე', label: 'я' },
                    { text: 'სტუდენტი', role: 'pred', dictKey: 'სტუდენტი', label: 'студент' },
                    { text: 'ვარ', role: 'verb', dictKey: 'ვარ', label: 'есть (я)' }
                  ],
                  distractors: ['ხარ', 'არის'],
                  transferHint: { ru: 'Порядок SOV: Я + студент + есть.', en: "Literally 'I student am' (SOV)." },
                  tags: ['copula_var', 'sov']
                },
                {
                  id: 's_002', ka: 'შენ ექიმი ხარ', audio: 'audio/sentences/s_002.mp3',
                  ru: 'Ты врач', en: 'You are a doctor',
                  tokens: [
                    { text: 'შენ', role: 'subj', dictKey: 'შენ', label: 'ты' },
                    { text: 'ექიმი', role: 'pred', dictKey: 'ექიმი', label: 'врач' },
                    { text: 'ხარ', role: 'verb', dictKey: 'ხარ', label: 'есть (ты)' }
                  ],
                  distractors: ['ვარ', 'არის'],
                  transferHint: { ru: 'С შენ (ты) всегда ხარ.', en: 'With შენ (you, sg.) always use ხარ.' },
                  tags: ['copula_khar', 'sov']
                },
                {
                  id: 's_003', ka: 'ის მასწავლებელი არის', audio: 'audio/sentences/s_003.mp3',
                  ru: 'Он/она учитель', en: 'He/she is a teacher',
                  tokens: [
                    { text: 'ის', role: 'subj', dictKey: 'ის', label: 'он/она' },
                    { text: 'მასწავლებელი', role: 'pred', dictKey: 'მასწავლებელი', label: 'учитель' },
                    { text: 'არის', role: 'verb', dictKey: 'არის', label: 'есть' }
                  ],
                  distractors: ['ვარ', 'ხარ'],
                  transferHint: { ru: 'ის не имеет рода: он, она и оно.', en: 'ის means he, she, or it — no gender!' },
                  tags: ['copula_aris', 'no_gender']
                },
                {
                  id: 's_004', ka: 'მე მეგობარი ვარ', audio: 'audio/sentences/s_004.mp3',
                  ru: 'Я друг', en: 'I am a friend',
                  tokens: [
                    { text: 'მე', role: 'subj', dictKey: 'მე', label: 'я' },
                    { text: 'მეგობარი', role: 'pred', dictKey: 'მეგობარი', label: 'друг' },
                    { text: 'ვარ', role: 'verb', dictKey: 'ვარ', label: 'есть (я)' }
                  ],
                  distractors: ['ხარ', 'არ'],
                  transferHint: { ru: 'Личная форма ვარ сразу указывает на «я».', en: 'ვარ always agrees with მე (I).' },
                  tags: ['copula_var']
                },
                {
                  id: 's_005', ka: 'ეს კარგი ქალაქი არის', audio: 'audio/sentences/s_005.mp3',
                  ru: 'Это хороший город', en: 'This is a good city',
                  tokens: [
                    { text: 'ეს', role: 'subj', dictKey: 'ეს', label: 'это' },
                    { text: 'კარგი', role: 'mod', dictKey: 'კარგი', label: 'хороший' },
                    { text: 'ქალაქი', role: 'pred', dictKey: 'ქალაქი', label: 'город' },
                    { text: 'არის', role: 'verb', dictKey: 'არის', label: 'есть' }
                  ],
                  distractors: ['ვარ', 'ცუდი'],
                  transferHint: { ru: 'В речи არის часто сокращается до -ა: ქალაქია.', en: 'In speech, არის often shortens to -ა (ქალაქია).' },
                  tags: ['copula_aris', 'adj_noun']
                },
                {
                  id: 's_006', ka: 'ბათუმი დიდი ქალაქი არის', audio: 'audio/sentences/s_006.mp3',
                  ru: 'Батуми — большой город', en: 'Batumi is a big city',
                  tokens: [
                    { text: 'ბათუმი', role: 'subj', dictKey: 'ბათუმი', label: 'Батуми' },
                    { text: 'დიდი', role: 'mod', dictKey: 'დიდი', label: 'большой' },
                    { text: 'ქალაქი', role: 'pred', dictKey: 'ქალაქი', label: 'город' },
                    { text: 'არის', role: 'verb', dictKey: 'არის', label: 'есть' }
                  ],
                  distractors: ['პატარა', 'ხარ'],
                  transferHint: { ru: 'Прилагательное ставится перед существительным.', en: 'Adjective (დიდი) goes before the noun.' },
                  tags: ['copula_aris', 'adj_noun']
                }
              ]
            },
            {
              id: 'n1_1_2',
              type: 'morpho',
              title: 'Морфо-Лего: сокращение -ა и «-ში»',
              titleEn: 'Morpho-Lego: -ა & -ში',
              items: [
                {
                  id: 'm_001', ka: 'კარგია', ru: 'Хорошо / это хорошо (კარგი + არის)', en: 'It is good (კარგი + -ა)',
                  pieces: [{ text: 'კარგი', role: 'mod', hint: 'хороший' }, { text: 'ა', role: 'verb', hint: 'короткая არის' }],
                  distractors: ['ში', 'ზე', 'ვარ'],
                  note: 'Суффикс -ა — разговорное сокращение от არის («есть»).',
                  noteEn: 'Suffix -ა at the end is a short form of არის (is).',
                  tags: ['copula_short_a']
                },
                {
                  id: 'm_002', ka: 'სახლში', ru: 'В доме / дома', en: 'In the house / at home',
                  pieces: [{ text: 'სახლ', role: 'obj', hint: 'дом (основа)' }, { text: 'ში', role: 'postpos', hint: 'в (послелог)' }],
                  distractors: ['ზე', 'ა', 'დან'],
                  note: 'Вместо предлога «в» грузинский клеит послелог -ში в конец слова.',
                  noteEn: 'Instead of preposition "in", Georgian attaches -ში to the end.',
                  tags: ['postpos_shi']
                },
                {
                  id: 'm_003', ka: 'ბათუმში', ru: 'В Батуми', en: 'In Batumi',
                  pieces: [{ text: 'ბათუმ', role: 'obj', hint: 'Батуми (без -ი)' }, { text: 'ში', role: 'postpos', hint: 'в' }],
                  distractors: ['ზე', 'ა', 'ხარ'],
                  note: 'Перед -ში именительное -ი часто выпадает: ბათუმი → ბათუმში.',
                  noteEn: 'Final nominative -ი drops before -ში: ბათუმი → ბათუმში.',
                  tags: ['postpos_shi']
                },
                {
                  id: 'm_004', ka: 'მაგიდაზე', ru: 'На столе', en: 'On the table',
                  pieces: [{ text: 'მაგიდა', role: 'obj', hint: 'стол' }, { text: 'ზე', role: 'postpos', hint: 'на (послелог)' }],
                  distractors: ['ში', 'ა', 'ვარ'],
                  note: 'Послелог -ზე означает «на» поверхности.',
                  noteEn: 'Postposition -ზე means "on".',
                  tags: ['postpos_ze']
                },
                {
                  id: 'm_005', ka: 'თბილისია', ru: 'Это Тбилиси', en: 'It is Tbilisi',
                  pieces: [{ text: 'თბილისი', role: 'pred', hint: 'Тбилиси' }, { text: 'ა', role: 'verb', hint: 'сокращ. არის' }],
                  distractors: ['ში', 'ზე', 'არ'],
                  note: 'К слову на -ი просто добавляется -ა.',
                  noteEn: 'Just attach -ა after nouns ending in -ი.',
                  tags: ['copula_short_a']
                }
              ]
            }
          ]
        },
        {
          id: 'u1_2',
          title: 'Отрицание არ и вопросы',
          titleEn: 'Negation არ & questions',
          grammarKey: {
            short: 'Отрицание არ («не») ставится прямо перед глаголом. Общий вопрос задаётся только интонацией.',
            ruBridge: 'Как в русском: «Ты дома?» — без вспомогательного глагола.',
            enBridge: 'No "do/does" needed! Just raise your voice at the end, and put არ right before the verb.'
          },
          nodes: [
            {
              id: 'n1_2_1',
              type: 'lesson',
              title: 'Говорим «не» и спрашиваем',
              titleEn: 'Saying "not" & asking',
              items: [
                {
                  id: 's_007', ka: 'მე ექიმი არ ვარ', audio: 'audio/sentences/s_007.mp3',
                  ru: 'Я не врач', en: 'I am not a doctor',
                  tokens: [
                    { text: 'მე', role: 'subj', dictKey: 'მე', label: 'я' },
                    { text: 'ექიმი', role: 'pred', dictKey: 'ექიმი', label: 'врач' },
                    { text: 'არ', role: 'neg', dictKey: 'არ', label: 'не' },
                    { text: 'ვარ', role: 'verb', dictKey: 'ვარ', label: 'есть (я)' }
                  ],
                  distractors: ['არა', 'ხარ'],
                  transferHint: { ru: 'არ ставится перед глаголом; არა — это «нет».', en: 'Use არ before verbs (not არა, which means "no").' },
                  tags: ['neg_ar', 'copula_var']
                },
                {
                  id: 's_008', ka: 'ეს ბანკი არ არის', audio: 'audio/sentences/s_008.mp3',
                  ru: 'Это не банк', en: 'This is not a bank',
                  tokens: [
                    { text: 'ეს', role: 'subj', dictKey: 'ეს', label: 'это' },
                    { text: 'ბანკი', role: 'pred', dictKey: 'ბანკი', label: 'банк' },
                    { text: 'არ', role: 'neg', dictKey: 'არ', label: 'не' },
                    { text: 'არის', role: 'verb', dictKey: 'არის', label: 'есть' }
                  ],
                  distractors: ['არა', 'ვარ'],
                  transferHint: { ru: 'Отрицание არ всегда рядом с глаголом.', en: 'არ sits right in front of არის.' },
                  tags: ['neg_ar', 'copula_aris']
                },
                {
                  id: 's_009', ka: 'შენ სტუდენტი ხარ?', audio: 'audio/sentences/s_009.mp3',
                  ru: 'Ты студент?', en: 'Are you a student?',
                  tokens: [
                    { text: 'შენ', role: 'subj', dictKey: 'შენ', label: 'ты' },
                    { text: 'სტუდენტი', role: 'pred', dictKey: 'სტუდენტი', label: 'студент' },
                    { text: 'ხარ?', role: 'verb', dictKey: 'ხარ', label: 'есть?' }
                  ],
                  distractors: ['ვარ', 'არის'],
                  transferHint: { ru: 'Порядок слов не меняется — только интонация.', en: 'Word order stays the same — just rising intonation!' },
                  tags: ['question_intonation', 'copula_khar']
                },
                {
                  id: 's_010', ka: 'სად არის აფთიაქი?', audio: 'audio/sentences/s_010.mp3',
                  ru: 'Где аптека?', en: 'Where is the pharmacy?',
                  tokens: [
                    { text: 'სად', role: 'qw', dictKey: 'სად', label: 'где' },
                    { text: 'არის', role: 'verb', dictKey: 'არის', label: 'есть' },
                    { text: 'აფთიაქი?', role: 'subj', dictKey: 'აფთიაქი', label: 'аптека' }
                  ],
                  distractors: ['ვინ', 'რა'],
                  transferHint: { ru: 'სად — «где», ვინ — «кто», რა — «что».', en: 'სად = where, ვინ = who, რა = what.' },
                  tags: ['qw_sad', 'copula_aris']
                },
                {
                  id: 's_011', ka: 'ვინ არის ეს?', audio: 'audio/sentences/s_011.mp3',
                  ru: 'Кто это?', en: 'Who is this?',
                  tokens: [
                    { text: 'ვინ', role: 'qw', dictKey: 'ვინ', label: 'кто' },
                    { text: 'არის', role: 'verb', dictKey: 'არის', label: 'есть' },
                    { text: 'ეს?', role: 'subj', dictKey: 'ეს', label: 'это' }
                  ],
                  distractors: ['სად', 'რა'],
                  transferHint: { ru: 'ვინ используется для людей.', en: 'ვინ is only for people (who).' },
                  tags: ['qw_vin']
                },
                {
                  id: 's_012', ka: 'რა არის ეს?', audio: 'audio/sentences/s_012.mp3',
                  ru: 'Что это?', en: 'What is this?',
                  tokens: [
                    { text: 'რა', role: 'qw', dictKey: 'რა', label: 'что' },
                    { text: 'არის', role: 'verb', dictKey: 'არის', label: 'есть' },
                    { text: 'ეს?', role: 'subj', dictKey: 'ეს', label: 'это' }
                  ],
                  distractors: ['ვინ', 'სად'],
                  transferHint: { ru: 'რა — для предметов и явлений.', en: 'რა is for things and objects (what).' },
                  tags: ['qw_ra']
                }
              ]
            },
            {
              id: 'n1_2_2',
              type: 'listen',
              title: 'Аудио-диктант фраз',
              titleEn: 'Phrase dictation',
              items: [
                {
                  id: 's_013', ka: 'მე სახლში ვარ', audio: 'audio/sentences/s_013.mp3',
                  ru: 'Я дома', en: 'I am at home',
                  tokens: [
                    { text: 'მე', role: 'subj', dictKey: 'მე', label: 'я' },
                    { text: 'სახლში', role: 'postpos', dictKey: 'სახლში', label: 'в доме' },
                    { text: 'ვარ', role: 'verb', dictKey: 'ვარ', label: 'есть (я)' }
                  ],
                  distractors: ['ხარ', 'არის'],
                  transferHint: { ru: 'სახლი + -ში = სახლში (дома).', en: 'სახლი + -ში = სახლში (at home).' },
                  tags: ['postpos_shi', 'copula_var']
                },
                {
                  id: 's_014', ka: 'ეს კაფე კარგი არის', audio: 'audio/sentences/s_014.mp3',
                  ru: 'Это кафе хорошее', en: 'This cafe is good',
                  tokens: [
                    { text: 'ეს', role: 'subj', dictKey: 'ეს', label: 'это' },
                    { text: 'კაფე', role: 'subj', dictKey: 'კაფე', label: 'кафе' },
                    { text: 'კარგი', role: 'mod', dictKey: 'კარგი', label: 'хороший' },
                    { text: 'არის', role: 'verb', dictKey: 'არის', label: 'есть' }
                  ],
                  distractors: ['ცუდი', 'ვარ'],
                  transferHint: { ru: 'Оценка ставится перед связкой არის.', en: 'The predicate adjective precedes არის.' },
                  tags: ['copula_aris', 'adj_noun']
                },
                {
                  id: 's_015', ka: 'დედა აქ არის', audio: 'audio/sentences/s_015.mp3',
                  ru: 'Мама здесь', en: 'Mom is here',
                  tokens: [
                    { text: 'დედა', role: 'subj', dictKey: 'დედა', label: 'мама' },
                    { text: 'აქ', role: 'mod', dictKey: 'აქ', label: 'здесь' },
                    { text: 'არის', role: 'verb', dictKey: 'არის', label: 'есть' }
                  ],
                  distractors: ['იქ', 'ხარ'],
                  transferHint: { ru: 'აქ = здесь, იქ = там.', en: 'აქ = here, იქ = there.' },
                  tags: ['copula_aris']
                },
                {
                  id: 's_016', ka: 'მამა იქ არ არის', audio: 'audio/sentences/s_016.mp3',
                  ru: 'Папа не там', en: 'Dad is not there',
                  tokens: [
                    { text: 'მამა', role: 'subj', dictKey: 'მამა', label: 'папа' },
                    { text: 'იქ', role: 'mod', dictKey: 'იქ', label: 'там' },
                    { text: 'არ', role: 'neg', dictKey: 'არ', label: 'не' },
                    { text: 'არის', role: 'verb', dictKey: 'არის', label: 'есть' }
                  ],
                  distractors: ['აქ', 'არა'],
                  transferHint: { ru: 'არ ставится непосредственно перед არის.', en: 'არ goes directly before არის.' },
                  tags: ['neg_ar', 'copula_aris']
                }
              ]
            }
          ]
        },
        {
          id: 'u1_3',
          title: 'Живые диалоги',
          titleEn: 'Real-life dialogues',
          grammarKey: {
            short: 'Собираем всё вместе: приветствие, знакомство, «как дела» и простой вопрос о месте.',
            ruBridge: 'Слово თქვენ — это и вежливое «Вы», и «вы» (множ. число).',
            enBridge: 'თქვენ covers both polite singular "you" and plural "you".'
          },
          nodes: [
            { id: 'n1_3_1', type: 'dialogue', title: 'Диалог: Знакомство', titleEn: 'Dialogue: Meeting', dialogueId: 'dlg_intro' },
            { id: 'n1_3_2', type: 'dialogue', title: 'Диалог: Где аптека?', titleEn: 'Dialogue: Where is the pharmacy?', dialogueId: 'dlg_pharmacy' }
          ]
        }
      ]
    },

    // ==================== SECTION 2: A1.2 (24 phrases, 6 morpho, 2 dialogues) ====================
    {
      id: 'sec_2',
      level: 'A1.2',
      title: 'Хочу, люблю, покупаю',
      titleEn: 'Want, like & shopping',
      topics: ['Еда', 'Числа', 'Покупки'],
      available: true,
      units: [
        {
          id: 'u2_1',
          title: 'Хочу и нравится (მინდა, მომწონს, მიყვარს)',
          titleEn: 'Want & like (inverse verbs)',
          grammarKey: {
            short: 'მინდა (хочу), მომწონს (нравится), მიყვარს (люблю) — инверсивные глаголы с приставками მ- («мне») и გ- («тебе»).',
            ruBridge: 'Думай буквально: მომწონს = «мне нравится», მინდა = «мне хочется».',
            enBridge: 'Prefix მ- means "to me" (I), გ- means "to you": მინდა / გინდა, მომწონს / მოგწონს.'
          },
          nodes: [
            {
              id: 'n2_1_1',
              type: 'lesson',
              title: 'მინდა, მომწონს, მიყვარს',
              titleEn: 'Want, like & love',
              items: [
                {
                  id: 's_017', ka: 'მე ყავა მინდა', audio: 'audio/sentences/s_017.mp3',
                  ru: 'Я хочу кофе', en: 'I want coffee',
                  tokens: [
                    { text: 'მე', role: 'subj', dictKey: 'მე', label: 'я/мне' },
                    { text: 'ყავა', role: 'obj', dictKey: 'ყავა', label: 'кофе' },
                    { text: 'მინდა', role: 'verb', dictKey: 'მინდა', label: 'хочу' }
                  ],
                  distractors: ['გინდა', 'მაქვს'],
                  transferHint: { ru: 'Буквально: «Мне кофе хочется».', en: 'Literally "to-me coffee is-wanted".' },
                  tags: ['verb_minda', 'sov']
                },
                {
                  id: 's_018', ka: 'შენ ჩაი გინდა?', audio: 'audio/sentences/s_018.mp3',
                  ru: 'Ты хочешь чай?', en: 'Do you want tea?',
                  tokens: [
                    { text: 'შენ', role: 'subj', dictKey: 'შენ', label: 'ты/тебе' },
                    { text: 'ჩაი', role: 'obj', dictKey: 'ჩაი', label: 'чай' },
                    { text: 'გინდა?', role: 'verb', dictKey: 'გინდა', label: 'хочешь?' }
                  ],
                  distractors: ['მინდა', 'გაქვს'],
                  transferHint: { ru: 'მ- меняем на გ-, чтобы спросить «ты хочешь?».', en: 'Swap მ- for გ- to ask "do you want?".' },
                  tags: ['verb_minda', 'question_intonation']
                },
                {
                  id: 's_019', ka: 'მე ბათუმი მომწონს', audio: 'audio/sentences/s_019.mp3',
                  ru: 'Мне нравится Батуми', en: 'I like Batumi',
                  tokens: [
                    { text: 'მე', role: 'subj', dictKey: 'მე', label: 'мне' },
                    { text: 'ბათუმი', role: 'obj', dictKey: 'ბათუმი', label: 'Батуми' },
                    { text: 'მომწონს', role: 'verb', dictKey: 'მომწონს', label: 'нравится' }
                  ],
                  distractors: ['მოგწონს', 'მიყვარს'],
                  transferHint: { ru: 'Прямое совпадение с русским «мне нравится».', en: 'Literally "to-me Batumi appeals".' },
                  tags: ['verb_momtsons']
                },
                {
                  id: 's_020', ka: 'შენ ეს კაფე მოგწონს?', audio: 'audio/sentences/s_020.mp3',
                  ru: 'Тебе нравится это кафе?', en: 'Do you like this cafe?',
                  tokens: [
                    { text: 'შენ', role: 'subj', dictKey: 'შენ', label: 'тебе' },
                    { text: 'ეს', role: 'mod', dictKey: 'ეს', label: 'это' },
                    { text: 'კაფე', role: 'obj', dictKey: 'კაფე', label: 'кафе' },
                    { text: 'მოგწონს?', role: 'verb', dictKey: 'მოგწონს', label: 'нравится?' }
                  ],
                  distractors: ['მომწონს', 'გინდა'],
                  transferHint: { ru: 'С «ты/тебе» используем მო-გ-წონს.', en: 'გ- marks "to you" inside მოგწონს.' },
                  tags: ['verb_momtsons', 'question_intonation']
                },
                {
                  id: 's_021', ka: 'მე ხაჭაპური მიყვარს', audio: 'audio/sentences/s_021.mp3',
                  ru: 'Я люблю хачапури', en: 'I love khachapuri',
                  tokens: [
                    { text: 'მე', role: 'subj', dictKey: 'მე', label: 'мне' },
                    { text: 'ხაჭაპური', role: 'obj', dictKey: 'ხაჭაპური', label: 'хачапури' },
                    { text: 'მიყვარს', role: 'verb', dictKey: 'მიყვარს', label: 'люблю' }
                  ],
                  distractors: ['მომწონს', 'გიყვარს'],
                  transferHint: { ru: 'მიყვარს — сильнее, чем მომწონს (любить, а не просто нравиться).', en: 'მიყვარს is stronger than მომწონს (love vs like).' },
                  tags: ['verb_miqvars']
                },
                {
                  id: 's_022', ka: 'შენ ღვინო გიყვარს?', audio: 'audio/sentences/s_022.mp3',
                  ru: 'Ты любишь вино?', en: 'Do you love wine?',
                  tokens: [
                    { text: 'შენ', role: 'subj', dictKey: 'შენ', label: 'ты' },
                    { text: 'ღვინო', role: 'obj', dictKey: 'ღვინო', label: 'вино' },
                    { text: 'გიყვარს?', role: 'verb', dictKey: 'გიყვარს', label: 'любишь?' }
                  ],
                  distractors: ['მიყვარს', 'მოგწონს'],
                  transferHint: { ru: 'Пара: მიყვარს (я) ↔ გიყვარს (ты).', en: 'Pair: მიყვარს (I love) ↔ გიყვარს (you love).' },
                  tags: ['verb_miqvars']
                },
                {
                  id: 's_023', ka: 'მე წყალი არ მინდა', audio: 'audio/sentences/s_023.mp3',
                  ru: 'Я не хочу воду', en: 'I do not want water',
                  tokens: [
                    { text: 'მე', role: 'subj', dictKey: 'მე', label: 'я' },
                    { text: 'წყალი', role: 'obj', dictKey: 'წყალი', label: 'вода' },
                    { text: 'არ', role: 'neg', dictKey: 'არ', label: 'не' },
                    { text: 'მინდა', role: 'verb', dictKey: 'მინდა', label: 'хочу' }
                  ],
                  distractors: ['ვერ', 'არა'],
                  transferHint: { ru: 'Нежелание выражается через არ перед მინდა.', en: 'Put არ directly before მინდა.' },
                  tags: ['neg_ar', 'verb_minda']
                },
                {
                  id: 's_024', ka: 'მე პური უნდა ვიყიდო', audio: 'audio/sentences/s_024.mp3',
                  ru: 'Мне нужно купить хлеб', en: 'I need to buy bread',
                  tokens: [
                    { text: 'მე', role: 'subj', dictKey: 'მე', label: 'я/мне' },
                    { text: 'პური', role: 'obj', dictKey: 'პური', label: 'хлеб' },
                    { text: 'უნდა', role: 'mod', dictKey: 'უნდა', label: 'нужно' },
                    { text: 'ვიყიდო', role: 'verb', dictKey: 'ვიყიდე', label: 'купить' }
                  ],
                  distractors: ['მინდა', 'მაქვს'],
                  transferHint: { ru: 'უნდა («нужно / должен») стоит перед глаголом.', en: 'უნდა (must/need to) goes before the verb.' },
                  tags: ['modal_unda']
                }
              ]
            },
            {
              id: 'n2_1_2',
              type: 'morpho',
              title: 'Морфо-Лего: მ- (мне) vs გ- (тебе)',
              titleEn: 'Morpho-Lego: მ- vs გ- prefixes',
              items: [
                {
                  id: 'm_006', ka: 'მინდა', ru: 'Я хочу (мне хочется)', en: 'I want',
                  pieces: [{ text: 'მ', role: 'subj', hint: 'мне' }, { text: 'ინდა', role: 'verb', hint: 'хочется' }],
                  distractors: ['გ', 'ვ', 'არ'],
                  note: 'Префикс მ- всегда указывает на «я / мне».',
                  noteEn: 'Prefix მ- marks "I / to me".',
                  tags: ['verb_minda']
                },
                {
                  id: 'm_007', ka: 'გინდა', ru: 'Ты хочешь (тебе хочется)', en: 'You want',
                  pieces: [{ text: 'გ', role: 'subj', hint: 'тебе' }, { text: 'ინდა', role: 'verb', hint: 'хочется' }],
                  distractors: ['მ', 'ხ', 'არ'],
                  note: 'Префикс გ- указывает на «ты / тебе».',
                  noteEn: 'Prefix გ- marks "you / to you".',
                  tags: ['verb_minda']
                },
                {
                  id: 'm_008', ka: 'მომწონს', ru: 'Мне нравится', en: 'I like',
                  pieces: [{ text: 'მო', role: 'verb', hint: 'основа' }, { text: 'მ', role: 'subj', hint: 'мне' }, { text: 'წონს', role: 'verb', hint: 'нравится' }],
                  distractors: ['გ', 'ა', 'ში'],
                  note: 'Обрати внимание: marker მ- прячется внутри глагола.',
                  noteEn: 'Notice მ- sits inside მო-მ-წონს.',
                  tags: ['verb_momtsons']
                }
              ]
            }
          ]
        },
        {
          id: 'u2_2',
          title: 'მაქვს vs მყავს и покупки',
          titleEn: 'Have (thing vs person) & shopping',
          grammarKey: {
            short: '«У меня есть» зависит от одушевлённости: მაქვს (вещь/предмет) vs მყავს (человек или животное).',
            ruBridge: 'Для телефона и денег — მაქვს, для друга, брата и собаки — მყავს.',
            enBridge: 'Georgian splits "I have": მაქვს for objects, მყავს for people & pets.'
          },
          nodes: [
            {
              id: 'n2_2_1',
              type: 'lesson',
              title: 'მაქვს / მყავს и заказ',
              titleEn: 'Have & ordering',
              items: [
                {
                  id: 's_025', ka: 'მე ბარათი მაქვს', audio: 'audio/sentences/s_025.mp3',
                  ru: 'У меня есть карта', en: 'I have a card',
                  tokens: [
                    { text: 'მე', role: 'subj', dictKey: 'მე', label: 'у меня' },
                    { text: 'ბარათი', role: 'obj', dictKey: 'ბარათი', label: 'карта' },
                    { text: 'მაქვს', role: 'verb', dictKey: 'მაქვს', label: 'есть (вещь)' }
                  ],
                  distractors: ['მყავს', 'გაქვს'],
                  transferHint: { ru: 'Карта — неодушевлённый предмет → მაქვს.', en: 'Card is an object → use მაქვს.' },
                  tags: ['have_maqvs']
                },
                {
                  id: 's_026', ka: 'მე ძმა მყავს', audio: 'audio/sentences/s_026.mp3',
                  ru: 'У меня есть брат', en: 'I have a brother',
                  tokens: [
                    { text: 'მე', role: 'subj', dictKey: 'მე', label: 'у меня' },
                    { text: 'ძმა', role: 'obj', dictKey: 'ძმა', label: 'брат' },
                    { text: 'მყავს', role: 'verb', dictKey: 'მყავს', label: 'есть (чел.)' }
                  ],
                  distractors: ['მაქვს', 'გყავს'],
                  transferHint: { ru: 'Брат — человек → обязательно მყავს.', en: 'Brother is a person → always მყავს.' },
                  tags: ['have_mqavs']
                },
                {
                  id: 's_027', ka: 'შენ გასაღები გაქვს?', audio: 'audio/sentences/s_027.mp3',
                  ru: 'У тебя есть ключ?', en: 'Do you have the key?',
                  tokens: [
                    { text: 'შენ', role: 'subj', dictKey: 'შენ', label: 'у тебя' },
                    { text: 'გასაღები', role: 'obj', dictKey: 'გასაღები', label: 'ключ' },
                    { text: 'გაქვს?', role: 'verb', dictKey: 'გაქვს', label: 'есть?' }
                  ],
                  distractors: ['მაქვს', 'გყავს'],
                  transferHint: { ru: 'Вещь у «ты» → გაქვს.', en: 'Object with "you" → გაქვს.' },
                  tags: ['have_maqvs']
                },
                {
                  id: 's_028', ka: 'შენ მეგობარი გყავს?', audio: 'audio/sentences/s_028.mp3',
                  ru: 'У тебя есть друг?', en: 'Do you have a friend?',
                  tokens: [
                    { text: 'შენ', role: 'subj', dictKey: 'შენ', label: 'у тебя' },
                    { text: 'მეგობარი', role: 'obj', dictKey: 'მეგობარი', label: 'друг' },
                    { text: 'გყავს?', role: 'verb', dictKey: 'გყავს', label: 'есть?' }
                  ],
                  distractors: ['გაქვს', 'მყავს'],
                  transferHint: { ru: 'Человек у «ты» → გყავს.', en: 'Person with "you" → გყავს.' },
                  tags: ['have_mqavs']
                },
                {
                  id: 's_029', ka: 'ერთი ყავა თუ შეიძლება', audio: 'audio/sentences/s_029.mp3',
                  ru: 'Один кофе, пожалуйста', en: 'One coffee, please',
                  tokens: [
                    { text: 'ერთი', role: 'mod', dictKey: 'ერთი', label: 'один' },
                    { text: 'ყავა', role: 'obj', dictKey: 'ყავა', label: 'кофе' },
                    { text: 'თუ', role: 'mod', dictKey: 'თუ', label: 'если' },
                    { text: 'შეიძლება', role: 'verb', dictKey: 'შეიძლება', label: 'можно' }
                  ],
                  distractors: ['ორი', 'გთხოვ'],
                  transferHint: { ru: 'თუ შეიძლება буквально «если можно» — самая вежливая форма заказа.', en: 'თუ შეიძლება literally means "if it is possible" = please.' },
                  tags: ['polite_order']
                },
                {
                  id: 's_030', ka: 'ეს რამდენი ღირს?', audio: 'audio/sentences/s_030.mp3',
                  ru: 'Сколько это стоит?', en: 'How much does this cost?',
                  tokens: [
                    { text: 'ეს', role: 'subj', dictKey: 'ეს', label: 'это' },
                    { text: 'რამდენი', role: 'qw', dictKey: 'რამდენი', label: 'сколько' },
                    { text: 'ღირს?', role: 'verb', dictKey: 'ღირს', label: 'стоит?' }
                  ],
                  distractors: ['სად', 'არის'],
                  transferHint: { ru: 'რამდენი ღირს? — универсальный вопрос о цене.', en: 'რამდენი ღირს? works everywhere for prices.' },
                  tags: ['qw_ramdeni', 'shopping']
                },
                {
                  id: 's_031', ka: 'ანგარიში თუ შეიძლება', audio: 'audio/sentences/s_031.mp3',
                  ru: 'Счёт, пожалуйста', en: 'The bill, please',
                  tokens: [
                    { text: 'ანგარიში', role: 'obj', dictKey: 'ანგარიში', label: 'счёт' },
                    { text: 'თუ', role: 'mod', dictKey: 'თუ', label: 'если' },
                    { text: 'შეიძლება', role: 'verb', dictKey: 'შეიძლება', label: 'можно' }
                  ],
                  distractors: ['ხურდა', 'ქვითარი'],
                  transferHint: { ru: 'ანგარიში = и счёт в кафе, и банковский счёт.', en: 'ანგარიში means both cafe bill and bank account.' },
                  tags: ['polite_order', 'shopping']
                },
                {
                  id: 's_032', ka: 'ბარათით გადახდა შეიძლება?', audio: 'audio/sentences/s_032.mp3',
                  ru: 'Можно оплатить картой?', en: 'Can I pay by card?',
                  tokens: [
                    { text: 'ბარათით', role: 'mod', dictKey: 'ბარათით', label: 'картой' },
                    { text: 'გადახდა', role: 'obj', dictKey: 'გადახდა', label: 'оплата' },
                    { text: 'შეიძლება?', role: 'verb', dictKey: 'შეიძლება', label: 'можно?' }
                  ],
                  distractors: ['ნაღდით', 'მინდა'],
                  transferHint: { ru: 'Окончание -ით отвечает на вопрос «чем?»: ბარათი → ბარათით (картой).', en: 'Instrumental -ით means "by/with": card → by card.' },
                  tags: ['inst_it', 'shopping']
                }
              ]
            },
            {
              id: 'n2_2_2',
              type: 'morpho',
              title: 'Морфо-Лего: творительный -ით',
              titleEn: 'Morpho-Lego: instrumental -ით',
              items: [
                {
                  id: 'm_009', ka: 'ბარათით', ru: 'Картой (чем?)', en: 'By card',
                  pieces: [{ text: 'ბარათ', role: 'obj', hint: 'карта' }, { text: 'ით', role: 'postpos', hint: 'чем / с помощью' }],
                  distractors: ['ში', 'ზე', 'ა'],
                  note: 'Инструментальный падеж -ით: ბარათი → ბარათით («картой»).',
                  noteEn: 'Instrumental -ით turns nouns into "by/with X".',
                  tags: ['inst_it']
                },
                {
                  id: 'm_010', ka: 'ნაღდით', ru: 'Наличными', en: 'In cash',
                  pieces: [{ text: 'ნაღდ', role: 'obj', hint: 'наличные' }, { text: 'ით', role: 'postpos', hint: 'чем' }],
                  distractors: ['ში', 'ზე', 'დან'],
                  note: 'Пара для оплаты: ბარათით (картой) / ნაღდით (наличными).',
                  noteEn: 'Payment pair: ბარათით (by card) / ნაღდით (in cash).',
                  tags: ['inst_it']
                },
                {
                  id: 'm_011', ka: 'რძით', ru: 'С молоком', en: 'With milk',
                  pieces: [{ text: 'რძ', role: 'obj', hint: 'молоко' }, { text: 'ით', role: 'postpos', hint: 'с (чем)' }],
                  distractors: ['ზე', 'ში', 'ა'],
                  note: 'В кафе удобно говорить: ყავა რძით — «кофе с молоком».',
                  noteEn: 'Great for cafes: ყავა რძით = coffee with milk.',
                  tags: ['inst_it']
                }
              ]
            },
            {
              id: 'n2_2_3',
              type: 'listen',
              title: 'Диктант: кафе и покупки',
              titleEn: 'Dictation: cafe & shopping',
              items: [
                {
                  id: 's_033', ka: 'ყავა რძით მინდა', audio: 'audio/sentences/s_033.mp3',
                  ru: 'Я хочу кофе с молоком', en: 'I want coffee with milk',
                  tokens: [
                    { text: 'ყავა', role: 'obj', dictKey: 'ყავა', label: 'кофе' },
                    { text: 'რძით', role: 'mod', dictKey: 'რძით', label: 'с молоком' },
                    { text: 'მინდა', role: 'verb', dictKey: 'მინდა', label: 'хочу' }
                  ],
                  distractors: ['უშაქრო', 'გინდა'],
                  transferHint: { ru: 'ყავა რძით — готовый шаблон для любого кафе.', en: 'ყავა რძით is a handy everyday cafe phrase.' },
                  tags: ['inst_it', 'verb_minda']
                },
                {
                  id: 's_034', ka: 'ჩაი უშაქრო მინდა', audio: 'audio/sentences/s_034.mp3',
                  ru: 'Я хочу чай без сахара', en: 'I want tea without sugar',
                  tokens: [
                    { text: 'ჩაი', role: 'obj', dictKey: 'ჩაი', label: 'чай' },
                    { text: 'უშაქრო', role: 'mod', dictKey: 'უშაქრო', label: 'без сахара' },
                    { text: 'მინდა', role: 'verb', dictKey: 'მინდა', label: 'хочу' }
                  ],
                  distractors: ['შაქრით', 'არ'],
                  transferHint: { ru: 'Приставка უ- + -ო значит «без чего-то»: შაქარი → უშაქრო.', en: 'უ-...-ო means "without": sugar → sugar-free.' },
                  tags: ['verb_minda', 'shopping']
                },
                {
                  id: 's_035', ka: 'ეს ძალიან ძვირია', audio: 'audio/sentences/s_035.mp3',
                  ru: 'Это очень дорого', en: 'This is very expensive',
                  tokens: [
                    { text: 'ეს', role: 'subj', dictKey: 'ეს', label: 'это' },
                    { text: 'ძალიან', role: 'mod', dictKey: 'ძალიან', label: 'очень' },
                    { text: 'ძვირია', role: 'verb', dictKey: 'ძვირი', label: 'дорого' }
                  ],
                  distractors: ['იაფი', 'არის'],
                  transferHint: { ru: 'ძვირი + -ა = ძვირია («дорого есть»).', en: 'ძვირი + -ა shortens ძვირი არის.' },
                  tags: ['copula_short_a', 'shopping']
                },
                {
                  id: 's_036', ka: 'ერთი პაკეტი გთხოვ', audio: 'audio/sentences/s_036.mp3',
                  ru: 'Один пакет, пожалуйста', en: 'One bag, please',
                  tokens: [
                    { text: 'ერთი', role: 'mod', dictKey: 'ერთი', label: 'один' },
                    { text: 'პაკეტი', role: 'obj', dictKey: 'პაკეტი', label: 'пакет' },
                    { text: 'გთხოვ', role: 'verb', dictKey: 'გთხოვ', label: 'пожалуйста' }
                  ],
                  distractors: ['ქვითარი', 'ხურდა'],
                  transferHint: { ru: 'გთხოვ — короткое «пожалуйста» на «ты».', en: 'გთხოვ is a quick polite "please".' },
                  tags: ['shopping']
                },
                {
                  id: 's_037', ka: 'მე ნაღდით გადავიხდი', audio: 'audio/sentences/s_037.mp3',
                  ru: 'Я оплачу наличными', en: 'I will pay in cash',
                  tokens: [
                    { text: 'მე', role: 'subj', dictKey: 'მე', label: 'я' },
                    { text: 'ნაღდით', role: 'mod', dictKey: 'ნაღდით', label: 'наличными' },
                    { text: 'გადავიხდი', role: 'verb', dictKey: 'გადავიხდი', label: 'оплачу' }
                  ],
                  distractors: ['ბარათით', 'მინდა'],
                  transferHint: { ru: 'Будущее время оплаты — გადავიხდი.', en: 'გადავიხდი = I will pay.' },
                  tags: ['inst_it', 'shopping']
                },
                {
                  id: 's_038', ka: 'აქ ფასდაკლება არის?', audio: 'audio/sentences/s_038.mp3',
                  ru: 'Здесь есть скидка?', en: 'Is there a discount here?',
                  tokens: [
                    { text: 'აქ', role: 'mod', dictKey: 'აქ', label: 'здесь' },
                    { text: 'ფასდაკლება', role: 'subj', dictKey: 'ფასდაკლება', label: 'скидка' },
                    { text: 'არის?', role: 'verb', dictKey: 'არის', label: 'есть?' }
                  ],
                  distractors: ['ფასი', 'არ'],
                  transferHint: { ru: 'ფასი (цена) + დაკლება (снижение) = скидка.', en: 'ფასი (price) + დაკლება (reduction) = discount.' },
                  tags: ['shopping', 'copula_aris']
                },
                {
                  id: 's_039', ka: 'მე მშია და მწყურია', audio: 'audio/sentences/s_039.mp3',
                  ru: 'Я голоден и хочу пить', en: 'I am hungry and thirsty',
                  tokens: [
                    { text: 'მე', role: 'subj', dictKey: 'მე', label: 'мне' },
                    { text: 'მშია', role: 'verb', dictKey: 'მშია', label: 'голодно' },
                    { text: 'და', role: 'mod', dictKey: 'და', label: 'и' },
                    { text: 'მწყურია', role: 'verb', dictKey: 'მწყურია', label: 'хочу пить' }
                  ],
                  distractors: ['მცივა', 'მცხელა'],
                  transferHint: { ru: 'Как и «мне холодно»: მ-შია, მ-წყურია, მ-ცივა.', en: 'Sensations use the მ- prefix just like მინდა.' },
                  tags: ['feelings']
                },
                {
                  id: 's_040', ka: 'ქვითარი მაქვს', audio: 'audio/sentences/s_040.mp3',
                  ru: 'У меня есть чек', en: 'I have the receipt',
                  tokens: [
                    { text: 'ქვითარი', role: 'obj', dictKey: 'ქვითარი', label: 'чек' },
                    { text: 'მაქვს', role: 'verb', dictKey: 'მაქვს', label: 'есть' }
                  ],
                  distractors: ['მყავს', 'გაქვს'],
                  transferHint: { ru: 'Чек — предмет → მაქვს.', en: 'Receipt is an object → მაქვს.' },
                  tags: ['have_maqvs', 'shopping']
                }
              ]
            }
          ]
        },
        {
          id: 'u2_3',
          title: 'Диалоги: кафе и рынок',
          titleEn: 'Dialogues: cafe & market',
          grammarKey: {
            short: 'Практикуем реальный заказ кофе, оплату картой и покупку на рынке.',
            ruBridge: 'Запоминай связками: «один кофе, пожалуйста», «сколько стоит?».',
            enBridge: 'Practice real chunks: ordering, asking prices, paying by card.'
          },
          nodes: [
            { id: 'n2_3_1', type: 'dialogue', title: 'Диалог: В кафе', titleEn: 'Dialogue: At a cafe', dialogueId: 'dlg_cafe' },
            { id: 'n2_3_2', type: 'dialogue', title: 'Диалог: На рынке', titleEn: 'Dialogue: At the market', dialogueId: 'dlg_market' }
          ]
        }
      ]
    },

    // ==================== SECTION 3: A1.3 (24 phrases, 8 morpho, 2 dialogues) ====================
    {
      id: 'sec_3',
      level: 'A1.3',
      title: 'Город и мой день',
      titleEn: 'City & daily life',
      topics: ['Город', 'Дом и быт', 'Глаголы'],
      available: true,
      units: [
        {
          id: 'u3_1',
          title: 'Послелоги: -ში, -ზე, -იდან, -თან, -თვის',
          titleEn: 'Postpositions: in, on, from, at, for',
          grammarKey: {
            short: 'Предлогов в грузинском почти нет — они клеятся в конец слова: -ში (в), -ზე (на), -იდან (из/от), -თან (у/к/рядом), -თვის (для).',
            ruBridge: 'Представь, что русские «в / на / из / для» переехали в конец слова.',
            enBridge: 'English prepositions become suffixes in Georgian: in-house → სახლ-ში.'
          },
          nodes: [
            {
              id: 'n3_1_1',
              type: 'morpho',
              title: 'Морфо-Лего: все 5 послелогов',
              titleEn: 'Morpho-Lego: 5 postpositions',
              items: [
                { id: 'm_012', ka: 'კაფეში', ru: 'В кафе', en: 'At/in the cafe', pieces: [{ text: 'კაფე', role: 'obj', hint: 'кафе' }, { text: 'ში', role: 'postpos', hint: 'в' }], distractors: ['ზე', 'დან', 'თან'], note: '-ში указывает на нахождение внутри или направление «в».', noteEn: '-ში means "in/into".', tags: ['postpos_shi'] },
                { id: 'm_013', ka: 'სახლიდან', ru: 'Из дома', en: 'From home', pieces: [{ text: 'სახლ', role: 'obj', hint: 'дом' }, { text: 'იდან', role: 'postpos', hint: 'из/от' }], distractors: ['ში', 'ზე', 'თვის'], note: '-იდან отвечает на вопрос «откуда?».', noteEn: '-იდან means "from".', tags: ['postpos_idan'] },
                { id: 'm_014', ka: 'მეგობართან', ru: 'У друга / к другу', en: 'At/to a friend’s', pieces: [{ text: 'მეგობარ', role: 'obj', hint: 'друг' }, { text: 'თან', role: 'postpos', hint: 'у/к/рядом' }], distractors: ['ში', 'ზე', 'იდან'], note: '-თან используется для людей и близости («у врача», «рядом с банком»).', noteEn: '-თან means "at/with/near" (especially people).', tags: ['postpos_tan'] },
                { id: 'm_015', ka: 'ჩემთვის', ru: 'Для меня', en: 'For me', pieces: [{ text: 'ჩემ', role: 'obj', hint: 'меня/мой' }, { text: 'თვის', role: 'postpos', hint: 'для' }], distractors: ['თან', 'ში', 'ზე'], note: '-თვის всегда переводится как «для».', noteEn: '-თვის means "for".', tags: ['postpos_tvis'] },
                { id: 'm_016', ka: 'შენთვის', ru: 'Для тебя', en: 'For you', pieces: [{ text: 'შენ', role: 'obj', hint: 'ты/тебя' }, { text: 'თვის', role: 'postpos', hint: 'для' }], distractors: ['თან', 'ზე', 'იდან'], note: 'ჩემთვის (для меня), შენთვის (для тебя).', noteEn: 'ჩემთვის = for me, შენთვის = for you.', tags: ['postpos_tvis'] },
                { id: 'm_017', ka: 'მაღაზიაში', ru: 'В магазине', en: 'In the shop', pieces: [{ text: 'მაღაზია', role: 'obj', hint: 'магазин' }, { text: 'ში', role: 'postpos', hint: 'в' }], distractors: ['ზე', 'თან', 'თვის'], note: 'После гласной -ა просто добавляем -ში.', noteEn: 'After final -ა, just add -ში.', tags: ['postpos_shi'] },
                { id: 'm_018', ka: 'გზაზე', ru: 'На дороге', en: 'On the road', pieces: [{ text: 'გზა', role: 'obj', hint: 'дорога' }, { text: 'ზე', role: 'postpos', hint: 'на' }], distractors: ['ში', 'იდან', 'თან'], note: 'Послелог -ზე означает «на» поверхности.', noteEn: '-ზე means "on".', tags: ['postpos_ze'] },
                { id: 'm_019', ka: 'სამსახურიდან', ru: 'С работы', en: 'From work', pieces: [{ text: 'სამსახურ', role: 'obj', hint: 'работа' }, { text: 'იდან', role: 'postpos', hint: 'из/с' }], distractors: ['ში', 'ზე', 'თვის'], note: 'სამსახურში (на работе) ↔ სამსახურიდან (с работы).', noteEn: 'სამსახურში (at work) ↔ სამსახურიდან (from work).', tags: ['postpos_idan'] }
              ]
            },
            {
              id: 'n3_1_2',
              type: 'lesson',
              title: 'Куда, где и откуда',
              titleEn: 'Where, to & from',
              items: [
                {
                  id: 's_041', ka: 'მე კაფეში ვარ', audio: 'audio/sentences/s_041.mp3',
                  ru: 'Я в кафе', en: 'I am at the cafe',
                  tokens: [{ text: 'მე', role: 'subj', dictKey: 'მე', label: 'я' }, { text: 'კაფეში', role: 'postpos', dictKey: 'კაფეში', label: 'в кафе' }, { text: 'ვარ', role: 'verb', dictKey: 'ვარ', label: 'есть' }],
                  distractors: ['სახლში', 'არის'],
                  transferHint: { ru: 'კაფე + -ში = კაფეში.', en: 'კაფე + -ში = at the cafe.' },
                  tags: ['postpos_shi']
                },
                {
                  id: 's_042', ka: 'გასაღები მაგიდაზე არის', audio: 'audio/sentences/s_042.mp3',
                  ru: 'Ключ на столе', en: 'The key is on the table',
                  tokens: [{ text: 'გასაღები', role: 'subj', dictKey: 'გასაღები', label: 'ключ' }, { text: 'მაგიდაზე', role: 'postpos', dictKey: 'მაგიდაზე', label: 'на столе' }, { text: 'არის', role: 'verb', dictKey: 'არის', label: 'есть' }],
                  distractors: ['სახლში', 'ვარ'],
                  transferHint: { ru: 'Поверхность → -ზე (მაგიდაზე).', en: 'Surface → -ზე (on the table).' },
                  tags: ['postpos_ze']
                },
                {
                  id: 's_043', ka: 'მე სახლიდან გამოვდივარ', audio: 'audio/sentences/s_043.mp3',
                  ru: 'Я выхожу из дома', en: 'I am leaving home',
                  tokens: [{ text: 'მე', role: 'subj', dictKey: 'მე', label: 'я' }, { text: 'სახლიდან', role: 'postpos', dictKey: 'სახლიდან', label: 'из дома' }, { text: 'გავდივარ', role: 'verb', dictKey: 'გავდივარ', label: 'выхожу' }],
                  distractors: ['სახლში', 'მივდივარ'],
                  transferHint: { ru: '«Откуда?» → -იდან.', en: 'Origin ("from") uses -იდან.' },
                  tags: ['postpos_idan']
                },
                {
                  id: 's_044', ka: 'ეს შენთვის არის', audio: 'audio/sentences/s_044.mp3',
                  ru: 'Это для тебя', en: 'This is for you',
                  tokens: [{ text: 'ეს', role: 'subj', dictKey: 'ეს', label: 'это' }, { text: 'შენთვის', role: 'postpos', dictKey: 'შენთვის', label: 'для тебя' }, { text: 'არის', role: 'verb', dictKey: 'არის', label: 'есть' }],
                  distractors: ['ჩემთვის', 'ვარ'],
                  transferHint: { ru: 'შენ + -თვის = для тебя.', en: 'შენ + -თვის = for you.' },
                  tags: ['postpos_tvis']
                },
                {
                  id: 's_045', ka: 'მე მეგობართან ვარ', audio: 'audio/sentences/s_045.mp3',
                  ru: 'Я у друга', en: 'I am at my friend’s',
                  tokens: [{ text: 'მე', role: 'subj', dictKey: 'მე', label: 'я' }, { text: 'მეგობართან', role: 'postpos', dictKey: 'მეგობართან', label: 'у друга' }, { text: 'ვარ', role: 'verb', dictKey: 'ვარ', label: 'есть' }],
                  distractors: ['სახლში', 'არის'],
                  transferHint: { ru: '«У кого?» → -თან.', en: 'With people ("at X’s") → -თან.' },
                  tags: ['postpos_tan']
                },
                {
                  id: 's_046', ka: 'მე თბილისში ვცხოვრობ', audio: 'audio/sentences/s_046.mp3',
                  ru: 'Я живу в Тбилиси', en: 'I live in Tbilisi',
                  tokens: [{ text: 'მე', role: 'subj', dictKey: 'მე', label: 'я' }, { text: 'თბილისში', role: 'postpos', dictKey: 'თბილისში', label: 'в Тбилиси' }, { text: 'ვცხოვრობ', role: 'verb', dictKey: 'ვცხოვრობ', label: 'живу' }],
                  distractors: ['ბათუმში', 'ვმუშაობ'],
                  transferHint: { ru: 'В настоящем времени для «я» почти всегда стоит приставка ვ-.', en: 'Present tense 1st person almost always takes prefix ვ-.' },
                  tags: ['series1_v', 'postpos_shi']
                },
                {
                  id: 's_047', ka: 'მე ბანკში ვმუშაობ', audio: 'audio/sentences/s_047.mp3',
                  ru: 'Я работаю в банке', en: 'I work at a bank',
                  tokens: [{ text: 'მე', role: 'subj', dictKey: 'მე', label: 'я' }, { text: 'ბანკში', role: 'postpos', dictKey: 'ბანკში', label: 'в банке' }, { text: 'ვმუშაობ', role: 'verb', dictKey: 'ვმუშაობ', label: 'работаю' }],
                  distractors: ['კაფეში', 'ვცხოვრობ'],
                  transferHint: { ru: 'ვ-მუშაობ («я работаю»), ვ-ცხოვრობ («я живу»).', en: 'Notice the ვ- prefix for "I" in both verbs.' },
                  tags: ['series1_v', 'postpos_shi']
                },
                {
                  id: 's_048', ka: 'მე სახლიდან ვმუშაობ', audio: 'audio/sentences/s_048.mp3',
                  ru: 'Я работаю из дома', en: 'I work from home',
                  tokens: [{ text: 'მე', role: 'subj', dictKey: 'მე', label: 'я' }, { text: 'სახლიდან', role: 'postpos', dictKey: 'სახლიდან', label: 'из дома' }, { text: 'ვმუშაობ', role: 'verb', dictKey: 'ვმუშაობ', label: 'работаю' }],
                  distractors: ['სახლში', 'სამსახურში'],
                  transferHint: { ru: 'Полезнейшая фраза для удалёнки: სახლიდან ვმუშაობ.', en: 'Super practical for remote work!' },
                  tags: ['postpos_idan', 'series1_v']
                }
              ]
            }
          ]
        },
        {
          id: 'u3_2',
          title: 'Настоящее время и маршрут по городу',
          titleEn: 'Daily verbs & directions',
          grammarKey: {
            short: 'Базовые глаголы 1-го лица (Серия I): მივდივარ (иду), ვჭამ (ем), ვსვამ (пью), ვყიდულობ (покупаю), ვკითხულობ (читаю). В настоящем времени прямое дополнение получает окончание датива -ს (ხინკალს, წყალს, წიგნს, ფილმს, ქართულს).',
            ruBridge: 'Запоминай ვ- в начале глагола («я») и -ს на конце объекта (что? / кого?).',
            enBridge: 'Look for leading ვ- ("I") and dative -ს on the direct object in Series I.'
          },
          nodes: [
            {
              id: 'n3_2_1',
              type: 'lesson',
              title: 'Мой день (Серия I)',
              titleEn: 'My day (Series I)',
              items: [
                {
                  id: 's_049', ka: 'მე სამსახურში მივდივარ', audio: 'audio/sentences/s_049.mp3',
                  ru: 'Я иду на работу', en: 'I am going to work',
                  tokens: [{ text: 'მე', role: 'subj', dictKey: 'მე', label: 'я' }, { text: 'სამსახურში', role: 'postpos', dictKey: 'სამსახურში', label: 'на работу' }, { text: 'მივდივარ', role: 'verb', dictKey: 'მივდივარ', label: 'иду' }],
                  distractors: ['მოვდივარ', 'ვარ'],
                  transferHint: { ru: 'მი- = туда (от себя), მო- = сюда (к себе).', en: 'მი- = going away, მო- = coming here.' },
                  tags: ['preverb_mi_mo', 'series1_v']
                },
                {
                  id: 's_050', ka: 'მე სახლში მოვდივარ', audio: 'audio/sentences/s_050.mp3',
                  ru: 'Я иду домой (сюда)', en: 'I am coming home',
                  tokens: [{ text: 'მე', role: 'subj', dictKey: 'მე', label: 'я' }, { text: 'სახლში', role: 'postpos', dictKey: 'სახლში', label: 'домой' }, { text: 'მოვდივარ', role: 'verb', dictKey: 'მოვდივარ', label: 'иду сюда' }],
                  distractors: ['მივდივარ', 'ვარ'],
                  transferHint: { ru: 'მო- указывает на движение к говорящему/домой.', en: 'მო- marks motion toward the speaker/home.' },
                  tags: ['preverb_mi_mo']
                },
                {
                  id: 's_051', ka: 'მე ხინკალს ვჭამ', audio: 'audio/sentences/s_051.mp3',
                  ru: 'Я ем хинкали', en: 'I am eating khinkali',
                  tokens: [{ text: 'მე', role: 'subj', dictKey: 'მე', label: 'я' }, { text: 'ხინკალს', role: 'obj', dictKey: 'ხინკალი', label: 'хинкали (-ს)' }, { text: 'ვჭამ', role: 'verb', dictKey: 'ვჭამ', label: 'ем' }],
                  distractors: ['ვსვამ', 'ვჭამე'],
                  transferHint: { ru: 'ვჭამ — «я ем», объект в настоящем времени получает -ს (ხინკალი → ხინკალს).', en: 'ვჭამ = I eat; direct object takes dative -ს in present tense.' },
                  tags: ['series1_v', 'dative_s']
                },
                {
                  id: 's_052', ka: 'მე წყალს ვსვამ', audio: 'audio/sentences/s_052.mp3',
                  ru: 'Я пью воду', en: 'I drink water',
                  tokens: [{ text: 'მე', role: 'subj', dictKey: 'მე', label: 'я' }, { text: 'წყალს', role: 'obj', dictKey: 'წყალი', label: 'воду (-ს)' }, { text: 'ვსვამ', role: 'verb', dictKey: 'ვსვამ', label: 'пью' }],
                  distractors: ['ვჭამ', 'დავლიე'],
                  transferHint: { ru: 'В настоящем времени (Серия I) прямое дополнение принимает -ს: წყალი → წყალს.', en: 'In Series I (present), the direct object takes dative -ს: წყალი → წყალს.' },
                  tags: ['series1_v', 'dative_s']
                },
                {
                  id: 's_053', ka: 'მე მაღაზიაში ვყიდულობ', audio: 'audio/sentences/s_053.mp3',
                  ru: 'Я покупаю в магазине', en: 'I shop / buy at the store',
                  tokens: [{ text: 'მე', role: 'subj', dictKey: 'მე', label: 'я' }, { text: 'მაღაზიაში', role: 'postpos', dictKey: 'მაღაზიაში', label: 'в магазине' }, { text: 'ვყიდულობ', role: 'verb', dictKey: 'ვყიდულობ', label: 'покупаю' }],
                  distractors: ['ვიყიდე', 'ვმუშაობ'],
                  transferHint: { ru: 'ვყიდულობ (сейчас) ↔ ვიყიდე (уже купил).', en: 'ვყიდულობ (buy now) ↔ ვიყიდე (bought).' },
                  tags: ['series1_v']
                },
                {
                  id: 's_054', ka: 'მე წიგნს ვკითხულობ', audio: 'audio/sentences/s_054.mp3',
                  ru: 'Я читаю книгу', en: 'I am reading a book',
                  tokens: [{ text: 'მე', role: 'subj', dictKey: 'მე', label: 'я' }, { text: 'წიგნს', role: 'obj', dictKey: 'წიგნი', label: 'книгу (-ს)' }, { text: 'ვკითხულობ', role: 'verb', dictKey: 'ვკითხულობ', label: 'читаю' }],
                  distractors: ['ვწერ', 'ვუყურებ'],
                  transferHint: { ru: 'წიგნი → წიგნს (-ს у прямого дополнения). კითხვა = и «читать», и «спрашивать».', en: 'წიგნი → წიგნს (dative -ს). ვკითხულობ means both "I read" and "I ask".' },
                  tags: ['series1_v', 'dative_s']
                },
                {
                  id: 's_055', ka: 'მე ფილმს ვუყურებ', audio: 'audio/sentences/s_055.mp3',
                  ru: 'Я смотрю фильм', en: 'I am watching a movie',
                  tokens: [{ text: 'მე', role: 'subj', dictKey: 'მე', label: 'я' }, { text: 'ფილმს', role: 'obj', dictKey: 'ფილმი', label: 'фильм (-ს)' }, { text: 'ვუყურებ', role: 'verb', dictKey: 'ვუყურებ', label: 'смотрю' }],
                  distractors: ['ვკითხულობ', 'ვწერ'],
                  transferHint: { ru: 'ფილმი → ფილმს (-ს у объекта). ვუყურებ — «я смотрю».', en: 'ფილმი → ფილმს (dative -ს). ვუყურებ = I watch.' },
                  tags: ['series1_v', 'dative_s']
                },
                {
                  id: 's_056', ka: 'მე ქართულს ვსწავლობ', audio: 'audio/sentences/s_056.mp3',
                  ru: 'Я учу грузинский', en: 'I am learning Georgian',
                  tokens: [{ text: 'მე', role: 'subj', dictKey: 'მე', label: 'я' }, { text: 'ქართულს', role: 'obj', dictKey: 'ქართული', label: 'грузинский (-ს)' }, { text: 'ვსწავლობ', role: 'verb', dictKey: 'ვსწავლობ', label: 'учу' }],
                  distractors: ['ვმუშაობ', 'ვცხოვრობ'],
                  transferHint: { ru: 'ქართული → ქართულს (-ს в настоящем времени). Главная фраза для жизни в Грузии!', en: 'ქართული → ქართულს (dative -ს in present). Essential phrase for Georgia!' },
                  tags: ['series1_v', 'dative_s']
                }
              ]
            },
            {
              id: 'n3_2_2',
              type: 'listen',
              title: 'Город: право, лево, стоп',
              titleEn: 'City: right, left, stop',
              items: [
                {
                  id: 's_057', ka: 'პირდაპირ და მერე მარჯვნივ', audio: 'audio/sentences/s_057.mp3',
                  ru: 'Прямо и потом направо', en: 'Straight and then right',
                  tokens: [{ text: 'პირდაპირ', role: 'mod', dictKey: 'პირდაპირ', label: 'прямо' }, { text: 'და', role: 'mod', dictKey: 'და', label: 'и' }, { text: 'მერე', role: 'mod', dictKey: 'მერე', label: 'потом' }, { text: 'მარჯვნივ', role: 'mod', dictKey: 'მარჯვნივ', label: 'направо' }],
                  distractors: ['მარცხნივ', 'აქვე'],
                  transferHint: { ru: 'მარჯვნივ — направо, მარცხნივ — налево.', en: 'მარჯვნივ = right, მარცხნივ = left.' },
                  tags: ['directions']
                },
                {
                  id: 's_058', ka: 'აქ მარცხნივ გააჩერე', audio: 'audio/sentences/s_058.mp3',
                  ru: 'Останови здесь слева', en: 'Stop here on the left',
                  tokens: [{ text: 'აქ', role: 'mod', dictKey: 'აქ', label: 'здесь' }, { text: 'მარცხნივ', role: 'mod', dictKey: 'მარცხნივ', label: 'налево' }, { text: 'გააჩერე', role: 'verb', dictKey: 'გააჩერე', label: 'останови' }],
                  distractors: ['მარჯვნივ', 'პირდაპირ'],
                  transferHint: { ru: 'გააჩერე — незаменимое слово в такси и маршрутке.', en: 'Say გააჩერე! to stop a taxi or marshrutka.' },
                  tags: ['directions']
                },
                {
                  id: 's_059', ka: 'სადგური აქვე ახლოსაა', audio: 'audio/sentences/s_059.mp3',
                  ru: 'Станция совсем рядом', en: 'The station is right nearby',
                  tokens: [{ text: 'სადგური', role: 'subj', dictKey: 'სადგური', label: 'станция' }, { text: 'აქვე', role: 'mod', dictKey: 'აქვე', label: 'здесь же' }, { text: 'ახლოსაა', role: 'verb', dictKey: 'ახლოსაა', label: 'близко' }],
                  distractors: ['შორია', 'იქ'],
                  transferHint: { ru: 'ახლოსაა (близко) ↔ შორია (далеко).', en: 'ახლოსაა (close) ↔ შორია (far).' },
                  tags: ['directions']
                },
                {
                  id: 's_060', ka: 'გაჩერება შორია?', audio: 'audio/sentences/s_060.mp3',
                  ru: 'Остановка далеко?', en: 'Is the stop far?',
                  tokens: [{ text: 'გაჩერება', role: 'subj', dictKey: 'გაჩერება', label: 'остановка' }, { text: 'შორია?', role: 'verb', dictKey: 'შორია', label: 'далеко?' }],
                  distractors: ['ახლოსაა', 'არ'],
                  transferHint: { ru: 'Добавь -ა для вопроса «далеко ли?».', en: 'შორი + -ა = is it far?' },
                  tags: ['directions', 'copula_short_a']
                },
                {
                  id: 's_061', ka: 'მეზობელი სახლში არის', audio: 'audio/sentences/s_061.mp3',
                  ru: 'Сосед дома', en: 'The neighbor is at home',
                  tokens: [{ text: 'მეზობელი', role: 'subj', dictKey: 'მეზობელი', label: 'сосед' }, { text: 'სახლში', role: 'postpos', dictKey: 'სახლში', label: 'дома' }, { text: 'არის', role: 'verb', dictKey: 'არის', label: 'есть' }],
                  distractors: ['ბინა', 'ვარ'],
                  transferHint: { ru: 'მეზობელი — полезное бытовое слово при аренде.', en: 'მეზობელი = neighbor.' },
                  tags: ['postpos_shi']
                },
                {
                  id: 's_062', ka: 'ინტერნეტი გაფუჭდა', audio: 'audio/sentences/s_062.mp3',
                  ru: 'Интернет сломался', en: 'The internet broke',
                  tokens: [{ text: 'ინტერნეტი', role: 'subj', dictKey: 'ინტერნეტი', label: 'интернет' }, { text: 'გაფუჭდა', role: 'verb', dictKey: 'გაფუჭდა', label: 'сломался' }],
                  distractors: ['არის', 'მუშაობს'],
                  transferHint: { ru: 'გაფუჭდა подходит и для техники, и для крана/лифта.', en: 'Use გაფუჭდა when anything breaks down.' },
                  tags: ['flat']
                },
                {
                  id: 's_063', ka: 'პაროლი რა არის?', audio: 'audio/sentences/s_063.mp3',
                  ru: 'Какой пароль?', en: 'What is the password?',
                  tokens: [{ text: 'პაროლი', role: 'subj', dictKey: 'პაროლი', label: 'пароль' }, { text: 'რა', role: 'qw', dictKey: 'რა', label: 'что/какой' }, { text: 'არის?', role: 'verb', dictKey: 'არის', label: 'есть?' }],
                  distractors: ['ვინ', 'სად'],
                  transferHint: { ru: 'Интернационализм პაროლი легко узнать сразу.', en: 'Cognate პაროლი = password.' },
                  tags: ['qw_ra', 'flat']
                },
                {
                  id: 's_064', ka: 'ლიფტი არ მუშაობს', audio: 'audio/sentences/s_064.mp3',
                  ru: 'Лифт не работает', en: 'The elevator is not working',
                  tokens: [{ text: 'ლიფტი', role: 'subj', dictKey: 'ლიფტი', label: 'лифт' }, { text: 'არ', role: 'neg', dictKey: 'არ', label: 'не' }, { text: 'მუშაობს', role: 'verb', dictKey: 'ვმუშაობ', label: 'работает' }],
                  distractors: ['ვერ', 'არა'],
                  transferHint: { ru: 'არ მუშაობს = не работает.', en: 'არ მუშაობს = does not work.' },
                  tags: ['neg_ar', 'flat']
                }
              ]
            }
          ]
        },
        {
          id: 'u3_3',
          title: 'Диалоги: такси и квартира',
          titleEn: 'Dialogues: taxi & flat',
          grammarKey: {
            short: 'Закрепляем маршруты, адрес, бытовые поломки и общение с водителем / хозяином квартиры.',
            ruBridge: 'Запомни тройку: გააჩერე (останови), მარჯვნივ (направо), მარცხნივ (налево).',
            enBridge: 'Practical survival dialogues for taxis and rented apartments.'
          },
          nodes: [
            { id: 'n3_3_1', type: 'dialogue', title: 'Диалог: В такси', titleEn: 'Dialogue: In a taxi', dialogueId: 'dlg_taxi' },
            { id: 'n3_3_2', type: 'dialogue', title: 'Диалог: Вопрос по квартире', titleEn: 'Dialogue: Apartment issue', dialogueId: 'dlg_flat' }
          ]
        }
      ]
    },

    // ==================== SECTION 4: A2.1 (22 phrases, 6 morpho, 1 dialogue) ====================
    {
      id: 'sec_4',
      level: 'A2.1',
      title: 'Планы и возможности',
      titleEn: 'Plans & abilities',
      topics: ['Время', 'Глаголы', 'Природа'],
      available: true,
      units: [
        {
          id: 'u4_1',
          title: 'არ vs ვერ и შემიძლია',
          titleEn: 'არ vs ვერ & can',
          grammarKey: {
            short: 'არ = не делаю / не хочу (выбор). ვერ = не могу (физически или по обстоятельствам). შემიძლია = я могу.',
            ruBridge: 'Разница критичная: არ მოვალ («не приду»), ვერ მოვალ («не смогу прийти»).',
            enBridge: 'არ = don’t/won’t, ვერ = can’t (unable), შემიძლია = I can.'
          },
          nodes: [
            {
              id: 'n4_1_1',
              type: 'lesson',
              title: 'Могу, не могу, не хочу',
              titleEn: 'Can, cannot, won’t',
              items: [
                {
                  id: 's_065', ka: 'მე დღეს ვერ მოვალ', audio: 'audio/sentences/s_065.mp3',
                  ru: 'Я сегодня не смогу прийти', en: 'I cannot come today',
                  tokens: [{ text: 'მე', role: 'subj', dictKey: 'მე', label: 'я' }, { text: 'დღეს', role: 'mod', dictKey: 'დღეს', label: 'сегодня' }, { text: 'ვერ', role: 'neg', dictKey: 'ვერ', label: 'не могу' }, { text: 'მოვალ', role: 'verb', dictKey: 'მოვალ', label: 'приду' }],
                  distractors: ['არ', 'წავალ'],
                  transferHint: { ru: 'ვერ значит именно «не могу по обстоятельствам».', en: 'ვერ expresses inability ("cannot").' },
                  tags: ['neg_ver']
                },
                {
                  id: 's_066', ka: 'მე ხვალ არ ვიქნები', audio: 'audio/sentences/s_066.mp3',
                  ru: 'Меня завтра не будет', en: 'I will not be here tomorrow',
                  tokens: [{ text: 'მე', role: 'subj', dictKey: 'მე', label: 'я' }, { text: 'ხვალ', role: 'mod', dictKey: 'ხვალ', label: 'завтра' }, { text: 'არ', role: 'neg', dictKey: 'არ', label: 'не' }, { text: 'ვიქნები', role: 'verb', dictKey: 'ვიქნები', label: 'буду' }],
                  distractors: ['ვერ', 'გუშინ'],
                  transferHint: { ru: 'Обычное отрицание факта в будущем → არ.', en: 'Simple negation of fact → არ.' },
                  tags: ['neg_ar']
                },
                {
                  id: 's_067', ka: 'მე ბარათით გადახდა შემიძლია', audio: 'audio/sentences/s_067.mp3',
                  ru: 'Я могу оплатить картой', en: 'I can pay by card',
                  tokens: [{ text: 'მე', role: 'subj', dictKey: 'მე', label: 'я' }, { text: 'ბარათით', role: 'mod', dictKey: 'ბარათით', label: 'картой' }, { text: 'გადახდა', role: 'obj', dictKey: 'გადახდა', label: 'оплата' }, { text: 'შემიძლია', role: 'verb', dictKey: 'შემიძლია', label: 'могу' }],
                  distractors: ['შეგიძლია', 'ნაღდით'],
                  transferHint: { ru: 'შე-მი-ძლია (я могу) ↔ შე-გი-ძლია (ты можешь).', en: 'Notice მ- vs გ- again inside შემიძლია / შეგიძლია.' },
                  tags: ['modal_can']
                },
                {
                  id: 's_068', ka: 'შეგიძლია დამეხმარო?', audio: 'audio/sentences/s_068.mp3',
                  ru: 'Ты можешь мне помочь?', en: 'Can you help me?',
                  tokens: [{ text: 'შეგიძლია', role: 'verb', dictKey: 'შეგიძლია', label: 'можешь?' }, { text: 'დამეხმარო?', role: 'verb', dictKey: 'შემიძლია', label: 'помочь' }],
                  distractors: ['შემიძლია', 'ვერ'],
                  transferHint: { ru: 'Очень вежливая просьба о помощи.', en: 'Very natural polite request.' },
                  tags: ['modal_can']
                },
                {
                  id: 's_069', ka: 'მე ვერ მესმის', audio: 'audio/sentences/s_069.mp3',
                  ru: 'Я не понимаю / не слышу', en: 'I cannot understand/hear',
                  tokens: [{ text: 'მე', role: 'subj', dictKey: 'მე', label: 'я' }, { text: 'ვერ', role: 'neg', dictKey: 'ვერ', label: 'не могу' }, { text: 'მესმის', role: 'verb', dictKey: 'მესმის', label: 'слышу/понимаю' }],
                  distractors: ['არ', 'გესმის'],
                  transferHint: { ru: 'Скажи ვერ მესმის, если собеседник говорит слишком быстро.', en: 'Use when someone speaks too fast.' },
                  tags: ['neg_ver']
                },
                {
                  id: 's_070', ka: 'შენ გესმის ქართული?', audio: 'audio/sentences/s_070.mp3',
                  ru: 'Ты понимаешь грузинский?', en: 'Do you understand Georgian?',
                  tokens: [{ text: 'შენ', role: 'subj', dictKey: 'შენ', label: 'ты' }, { text: 'გესმის', role: 'verb', dictKey: 'გესმის', label: 'понимаешь?' }, { text: 'ქართული?', role: 'obj', dictKey: 'ქართული', label: 'грузинский' }],
                  distractors: ['მესმის', 'იცი'],
                  transferHint: { ru: 'მესმის (я понимаю) ↔ გესმის (ты понимаешь).', en: 'მესმის (I) ↔ გესმის (you).' },
                  tags: ['question_intonation']
                },
                {
                  id: 's_071', ka: 'მე თავი მტკივა', audio: 'audio/sentences/s_071.mp3',
                  ru: 'У меня болит голова', en: 'I have a headache',
                  tokens: [{ text: 'მე', role: 'subj', dictKey: 'მე', label: 'у меня' }, { text: 'თავი', role: 'obj', dictKey: 'თავი', label: 'голова' }, { text: 'მტკივა', role: 'verb', dictKey: 'მტკივა', label: 'болит' }],
                  distractors: ['მუცელი', 'ყელი'],
                  transferHint: { ru: 'Подставляй любую часть тела: თავი / მუცელი / ყელი + მტკივა.', en: 'Pattern: [body part] + მტკივა.' },
                  tags: ['feelings']
                },
                {
                  id: 's_072', ka: 'მე ძალიან მცივა', audio: 'audio/sentences/s_072.mp3',
                  ru: 'Мне очень холодно', en: 'I am very cold',
                  tokens: [{ text: 'მე', role: 'subj', dictKey: 'მე', label: 'мне' }, { text: 'ძალიან', role: 'mod', dictKey: 'ძალიან', label: 'очень' }, { text: 'მცივა', role: 'verb', dictKey: 'მცივა', label: 'холодно' }],
                  distractors: ['მცხელა', 'მშია'],
                  transferHint: { ru: 'მცივა (холодно) ↔ მცხელა (жарко).', en: 'მცივა (cold) ↔ მცხელა (hot).' },
                  tags: ['feelings']
                }
              ]
            },
            {
              id: 'n4_1_2',
              type: 'morpho',
              title: 'Морфо-Лего: превербы მი- / მო- / წა- / და-',
              titleEn: 'Morpho-Lego: preverbs',
              items: [
                { id: 'm_020', ka: 'მოვალ', ru: 'Я приду (сюда)', en: 'I will come', pieces: [{ text: 'მო', role: 'verb', hint: 'сюда' }, { text: 'ვალ', role: 'verb', hint: 'пойду' }], distractors: ['წა', 'და', 'არ'], note: 'Преверб მო- задаёт направление «к себе / сюда» и будущее время.', noteEn: 'Preverb მო- = toward speaker + future.', tags: ['preverb_mi_mo'] },
                { id: 'm_021', ka: 'წავალ', ru: 'Я пойду / уйду', en: 'I will go / leave', pieces: [{ text: 'წა', role: 'verb', hint: 'прочь/туда' }, { text: 'ვალ', role: 'verb', hint: 'пойду' }], distractors: ['მო', 'და', 'ვერ'], note: 'წავალ = «уйду / отправлюсь».', noteEn: 'წავალ = I will leave/go.', tags: ['preverb_mi_mo'] },
                { id: 'm_022', ka: 'დავრეკავ', ru: 'Я позвоню', en: 'I will call', pieces: [{ text: 'და', role: 'verb', hint: 'действие/буд.' }, { text: 'ვ', role: 'subj', hint: 'я' }, { text: 'რეკავ', role: 'verb', hint: 'звонить' }], distractors: ['მო', 'წა', 'ში'], note: 'Преверб და- очень часто образует будущее время.', noteEn: 'Preverb და- commonly forms the future tense.', tags: ['preverb_da'] },
                { id: 'm_023', ka: 'შემიძლია', ru: 'Я могу', en: 'I can', pieces: [{ text: 'შე', role: 'verb', hint: 'преверб' }, { text: 'მი', role: 'subj', hint: 'мне' }, { text: 'ძლია', role: 'verb', hint: 'возможно' }], distractors: ['გი', 'არ', 'ვერ'], note: 'Смени მი на გი → შეგიძლია («ты можешь»).', noteEn: 'Swap მი for გი → შეგიძლია (you can).', tags: ['modal_can'] },
                { id: 'm_024', ka: 'შეგიძლია', ru: 'Ты можешь', en: 'You can', pieces: [{ text: 'შე', role: 'verb', hint: 'преверб' }, { text: 'გი', role: 'subj', hint: 'тебе' }, { text: 'ძლია', role: 'verb', hint: 'возможно' }], distractors: ['მი', 'არ', 'და'], note: 'Основа вежливых просьб в грузинском.', noteEn: 'Key piece for polite requests.', tags: ['modal_can'] },
                { id: 'm_025', ka: 'დავწერე', ru: 'Я написал(а)', en: 'I wrote', pieces: [{ text: 'და', role: 'verb', hint: 'преверб' }, { text: 'ვ', role: 'subj', hint: 'я' }, { text: 'წერ', role: 'verb', hint: 'писать' }, { text: 'ე', role: 'verb', hint: 'прош.' }], distractors: ['მო', 'ში', 'ა'], note: 'Классическая 4-детальная сборка грузинского глагола!', noteEn: 'Classic 4-part Georgian verb assembly!', tags: ['aorist'] }
              ]
            }
          ]
        },
        {
          id: 'u4_2',
          title: 'Время, планы и причины (რადგან, რომ)',
          titleEn: 'Time, plans & reasons',
          grammarKey: {
            short: 'Связки: რომ («что/чтобы»), თუ («если»), რადგან («потому что»), მაგრამ («но»). Время: დილით (утром), საღამოს (вечером), ხვალ (завтра).',
            ruBridge: 'Очень удобно строить длинные фразы: «Я не могу, потому что работаю».',
            enBridge: 'Combine clauses easily with მაგრამ (but), რადგან (because), თუ (if).'
          },
          nodes: [
            {
              id: 'n4_2_1',
              type: 'lesson',
              title: 'Планы на день и неделю',
              titleEn: 'Day & week plans',
              items: [
                {
                  id: 's_073', ka: 'ხვალ დილით ბანკში წავალ', audio: 'audio/sentences/s_073.mp3',
                  ru: 'Завтра утром я пойду в банк', en: 'Tomorrow morning I will go to the bank',
                  tokens: [{ text: 'ხვალ', role: 'mod', dictKey: 'ხვალ', label: 'завтра' }, { text: 'დილით', role: 'mod', dictKey: 'დილით', label: 'утром' }, { text: 'ბანკში', role: 'postpos', dictKey: 'ბანკში', label: 'в банк' }, { text: 'წავალ', role: 'verb', dictKey: 'წავალ', label: 'пойду' }],
                  distractors: ['გუშინ', 'მოვალ'],
                  transferHint: { ru: 'Время обычно ставится в начало фразы.', en: 'Time expressions naturally lead the sentence.' },
                  tags: ['time_adv', 'preverb_mi_mo']
                },
                {
                  id: 's_074', ka: 'საღამოს კაფეში შევხვდებით', audio: 'audio/sentences/s_074.mp3',
                  ru: 'Вечером встретимся в кафе', en: 'We will meet at the cafe in the evening',
                  tokens: [{ text: 'საღამოს', role: 'mod', dictKey: 'საღამოს', label: 'вечером' }, { text: 'კაფეში', role: 'postpos', dictKey: 'კაფეში', label: 'в кафе' }, { text: 'შევხვდებით', role: 'verb', dictKey: 'შევხვდებით', label: 'встретимся' }],
                  distractors: ['დილით', 'წავალ'],
                  transferHint: { ru: 'შევხვდებით — «увидимся / встретимся».', en: 'შევხვდებით = we will meet.' },
                  tags: ['time_adv']
                },
                {
                  id: 's_075', ka: 'ახლავე დავრეკავ', audio: 'audio/sentences/s_075.mp3',
                  ru: 'Я сейчас позвоню', en: 'I will call right now',
                  tokens: [{ text: 'ახლავე', role: 'mod', dictKey: 'ახლავე', label: 'прямо сейчас' }, { text: 'დავრეკავ', role: 'verb', dictKey: 'დავრეკავ', label: 'позвоню' }],
                  distractors: ['მერე', 'არ'],
                  transferHint: { ru: 'ახლავე — более срочное «прямо сейчас».', en: 'ახლავე = right away.' },
                  tags: ['preverb_da', 'time_adv']
                },
                {
                  id: 's_076', ka: 'დღეს ორშაბათი არის', audio: 'audio/sentences/s_076.mp3',
                  ru: 'Сегодня понедельник', en: 'Today is Monday',
                  tokens: [{ text: 'დღეს', role: 'mod', dictKey: 'დღეს', label: 'сегодня' }, { text: 'ორშაბათი', role: 'pred', dictKey: 'ორშაბათი', label: 'понедельник' }, { text: 'არის', role: 'verb', dictKey: 'არის', label: 'есть' }],
                  distractors: ['ხვალ', 'გუშინ'],
                  transferHint: { ru: 'Дни недели со слова ორი (2) → ორ-შაბათი (пн), სამ-შაბათი (вт)…', en: 'Georgian weekdays count from 2: ორ-შაბათი = Mon, სამ-შაბათი = Tue!' },
                  tags: ['time_adv']
                },
                {
                  id: 's_077', ka: 'ხვალ პარასკევი იქნება', audio: 'audio/sentences/s_077.mp3',
                  ru: 'Завтра будет пятница', en: 'Tomorrow will be Friday',
                  tokens: [{ text: 'ხვალ', role: 'mod', dictKey: 'ხვალ', label: 'завтра' }, { text: 'პარასკევი', role: 'pred', dictKey: 'პარასკევი', label: 'пятница' }, { text: 'იქნება', role: 'verb', dictKey: 'ვიქნები', label: 'будет' }],
                  distractors: ['არის', 'იყო'],
                  transferHint: { ru: 'Тройка связки: იყო (был) • არის (есть) • იქნება (будет).', en: 'Tense trio: იყო (was) • არის (is) • იქნება (will be).' },
                  tags: ['time_adv']
                },
                {
                  id: 's_078', ka: 'ვერ მოვალ რადგან ვმუშაობ', audio: 'audio/sentences/s_078.mp3',
                  ru: 'Не смогу прийти, потому что работаю', en: 'I cannot come because I am working',
                  tokens: [{ text: 'ვერ', role: 'neg', dictKey: 'ვერ', label: 'не могу' }, { text: 'მოვალ', role: 'verb', dictKey: 'მოვალ', label: 'приду' }, { text: 'რადგან', role: 'mod', dictKey: 'რადგან', label: 'потому что' }, { text: 'ვმუშაობ', role: 'verb', dictKey: 'ვმუშაობ', label: 'работаю' }],
                  distractors: ['არ', 'მაგრამ'],
                  transferHint: { ru: 'რადგან — книжное/чёткое «потому что».', en: 'რადგან = because / since.' },
                  tags: ['conj_radgan', 'neg_ver']
                },
                {
                  id: 's_079', ka: 'მინდა მაგრამ არ შემიძლია', audio: 'audio/sentences/s_079.mp3',
                  ru: 'Хочу, но не могу', en: 'I want to, but I cannot',
                  tokens: [{ text: 'მინდა', role: 'verb', dictKey: 'მინდა', label: 'хочу' }, { text: 'მაგრამ', role: 'mod', dictKey: 'მაგრამ', label: 'но' }, { text: 'არ', role: 'neg', dictKey: 'არ', label: 'не' }, { text: 'შემიძლია', role: 'verb', dictKey: 'შემიძლია', label: 'могу' }],
                  distractors: ['რადგან', 'თუ'],
                  transferHint: { ru: 'მაგრამ = «но».', en: 'მაგრამ = but.' },
                  tags: ['modal_can']
                },
                {
                  id: 's_080', ka: 'მე ხვალ წავალ თუ არ წვიმს', audio: 'audio/sentences/s_080.mp3',
                  ru: 'Завтра пойду, если не будет дождя', en: 'I will go tomorrow if it does not rain',
                  tokens: [{ text: 'მე', role: 'subj', dictKey: 'მე', label: 'я' }, { text: 'ხვალ', role: 'mod', dictKey: 'ხვალ', label: 'завтра' }, { text: 'წავალ', role: 'verb', dictKey: 'წავალ', label: 'пойду' }, { text: 'თუ', role: 'mod', dictKey: 'თუ', label: 'если' }],
                  distractors: ['რომ', 'მაგრამ'],
                  transferHint: { ru: 'თუ = «если».', en: 'თუ = if.' },
                  tags: ['conj_tu']
                },
                {
                  id: 's_081', ka: 'მე მგონი კარგი იდეაა', audio: 'audio/sentences/s_081.mp3',
                  ru: 'Мне кажется, это хорошая идея', en: 'I think it is a good idea',
                  tokens: [{ text: 'მე', role: 'subj', dictKey: 'მე', label: 'мне' }, { text: 'მგონი', role: 'verb', dictKey: 'მგონი', label: 'кажется' }, { text: 'კარგი', role: 'mod', dictKey: 'კარგი', label: 'хороший' }],
                  distractors: ['მაგრამ', 'არა'],
                  transferHint: { ru: 'მგონი = «кажется / думаю».', en: 'მგონი = I think / probably.' },
                  tags: ['opinion']
                },
                {
                  id: 's_082', ka: 'არაუშავს მერე შევხვდებით', audio: 'audio/sentences/s_082.mp3',
                  ru: 'Ничего страшного, встретимся потом', en: 'No worries, we will meet later',
                  tokens: [{ text: 'არაუშავს', role: 'mod', dictKey: 'არაუშავს', label: 'ничего' }, { text: 'მერე', role: 'mod', dictKey: 'მერე', label: 'потом' }, { text: 'შევხვდებით', role: 'verb', dictKey: 'შევხვდებით', label: 'встретимся' }],
                  distractors: ['ახლავე', 'გუშინ'],
                  transferHint: { ru: 'არაუშავს — одно из самых тёплых слов в Грузии!', en: 'არაუშავს = no worries / it is fine.' },
                  tags: ['time_adv']
                },
                {
                  id: 's_083', ka: 'მე გვიან მოვალ სახლში', audio: 'audio/sentences/s_083.mp3',
                  ru: 'Я приду домой поздно', en: 'I will come home late',
                  tokens: [{ text: 'მე', role: 'subj', dictKey: 'მე', label: 'я' }, { text: 'გვიან', role: 'mod', dictKey: 'გვიან', label: 'поздно' }, { text: 'მოვალ', role: 'verb', dictKey: 'მოვალ', label: 'приду' }, { text: 'სახლში', role: 'postpos', dictKey: 'სახლში', label: 'домой' }],
                  distractors: ['ადრე', 'წავალ'],
                  transferHint: { ru: 'გვიან (поздно) ↔ ადრე (рано).', en: 'გვიან (late) ↔ ადრე (early).' },
                  tags: ['time_adv', 'preverb_mi_mo']
                },
                {
                  id: 's_084', ka: 'საღამოს ცოტა ცივა', audio: 'audio/sentences/s_084.mp3',
                  ru: 'Вечером немного холодно', en: 'It is a little cold in the evening',
                  tokens: [{ text: 'საღამოს', role: 'mod', dictKey: 'საღამოს', label: 'вечером' }, { text: 'ცოტა', role: 'mod', dictKey: 'ცოტა', label: 'немного' }, { text: 'მცივა', role: 'verb', dictKey: 'მცივა', label: 'холодно' }],
                  distractors: ['ძალიან', 'მცხელა'],
                  transferHint: { ru: 'ცოტა (немного) ↔ ბევრი (много).', en: 'ცოტა (a little) ↔ ბევრი (a lot).' },
                  tags: ['feelings', 'time_adv']
                },
                {
                  id: 's_085', ka: 'ექიმთან უნდა წავიდე', audio: 'audio/sentences/s_085.mp3',
                  ru: 'Мне нужно пойти к врачу', en: 'I need to go to the doctor',
                  tokens: [{ text: 'ექიმი', role: 'postpos', dictKey: 'ექიმი', label: 'к врачу' }, { text: 'უნდა', role: 'mod', dictKey: 'უნდა', label: 'нужно' }, { text: 'წავალ', role: 'verb', dictKey: 'წავალ', label: 'пойти' }],
                  distractors: ['მინდა', 'მოვალ'],
                  transferHint: { ru: 'К человеку всегда идём с -თან (ექიმთან).', en: 'Going to a person uses -თან.' },
                  tags: ['postpos_tan', 'modal_unda']
                },
                {
                  id: 's_086', ka: 'წამალი მჭირდება', audio: 'audio/sentences/s_086.mp3',
                  ru: 'Мне нужно лекарство', en: 'I need medicine',
                  tokens: [{ text: 'წამალი', role: 'obj', dictKey: 'წამალი', label: 'лекарство' }, { text: 'მჭირდება', role: 'verb', dictKey: 'მჭირდება', label: 'мне нужно' }],
                  distractors: ['მინდა', 'რეცეპტი'],
                  transferHint: { ru: 'მჭირდება — именно «мне необходимо / требуется».', en: 'მჭირდება = I need (necessary).' },
                  tags: ['feelings']
                }
              ]
            }
          ]
        },
        {
          id: 'u4_3',
          title: 'Диалог: самочувствие и аптека',
          titleEn: 'Dialogue: feeling sick & pharmacy',
          grammarKey: {
            short: 'Учимся спокойно объяснять, что болит (თავი/მუცელი/ყელი მტკივა), и просить лекарство.',
            ruBridge: 'Инверсивные глаголы: მტკივა (болит), მცივა (холодно), მცხელა (жарко).',
            enBridge: 'Key medical phrases for everyday life in Georgia.'
          },
          nodes: [
            { id: 'n4_3_1', type: 'dialogue', title: 'Диалог: Самочувствие', titleEn: 'Dialogue: At the pharmacy', dialogueId: 'dlg_doctor' }
          ]
        }
      ]
    },

    // ==================== SECTION 5: A2.2 (20 phrases, 6 morpho, 1 dialogue) ====================
    {
      id: 'sec_5',
      level: 'A2.2',
      title: 'Что было вчера',
      titleEn: 'Past stories (Aorist)',
      topics: ['Все 12 тем в историях'],
      available: true,
      units: [
        {
          id: 'u5_1',
          title: 'Прошедшее простое (აორისტი — Серия II)',
          titleEn: 'Simple past (Aorist — Series II)',
          grammarKey: {
            short: 'Самые частые глаголы в прошлом («я сделал»): ვიყიდე (купил), წავედი (пошёл), გავაკეთე (сделал), ვთქვი (сказал), ვნახე (увидел), ვჭამე (съел), დავლიე (выпил).',
            ruBridge: 'Окончание -ე почти всегда сигнализирует о завершённом действии «я сделал(а)».',
            enBridge: 'Finished past events in 1st person very often end in -ე (or -ი).'
          },
          nodes: [
            {
              id: 'n5_1_1',
              type: 'lesson',
              title: 'Что я сделал вчера',
              titleEn: 'What I did yesterday',
              items: [
                {
                  id: 's_087', ka: 'გუშინ მე პური ვიყიდე', audio: 'audio/sentences/s_087.mp3',
                  ru: 'Вчера я купил хлеб', en: 'Yesterday I bought bread',
                  tokens: [{ text: 'გუშინ', role: 'mod', dictKey: 'გუშინ', label: 'вчера' }, { text: 'მე', role: 'subj', dictKey: 'მე', label: 'я' }, { text: 'პური', role: 'obj', dictKey: 'პური', label: 'хлеб' }, { text: 'ვიყიდე', role: 'verb', dictKey: 'ვიყიდე', label: 'купил' }],
                  distractors: ['ვყიდულობ', 'იყიდა'],
                  transferHint: { ru: 'ვიყიდე (я купил) ↔ იყიდა (он/она купил).', en: 'ვიყიდე (I bought) ↔ იყიდა (he/she bought).' },
                  tags: ['aorist']
                },
                {
                  id: 's_088', ka: 'გუშინ მე ბათუმში წავედი', audio: 'audio/sentences/s_088.mp3',
                  ru: 'Вчера я поехал в Батуми', en: 'Yesterday I went to Batumi',
                  tokens: [{ text: 'გუშინ', role: 'mod', dictKey: 'გუშინ', label: 'вчера' }, { text: 'მე', role: 'subj', dictKey: 'მე', label: 'я' }, { text: 'ბათუმში', role: 'postpos', dictKey: 'ბათუმში', label: 'в Батуми' }, { text: 'წავედი', role: 'verb', dictKey: 'წავედი', label: 'поехал' }],
                  distractors: ['წავალ', 'მოვედი'],
                  transferHint: { ru: 'წავედი (ушёл/поехал) ↔ მოვედი (пришёл).', en: 'წავედი (went) ↔ მოვედი (came).' },
                  tags: ['aorist', 'postpos_shi']
                },
                {
                  id: 's_089', ka: 'მე სახლში გვიან მოვედი', audio: 'audio/sentences/s_089.mp3',
                  ru: 'Я пришёл домой поздно', en: 'I came home late',
                  tokens: [{ text: 'მე', role: 'subj', dictKey: 'მე', label: 'я' }, { text: 'სახლში', role: 'postpos', dictKey: 'სახლში', label: 'домой' }, { text: 'გვიან', role: 'mod', dictKey: 'გვიან', label: 'поздно' }, { text: 'მოვედი', role: 'verb', dictKey: 'მოვედი', label: 'пришёл' }],
                  distractors: ['წავედი', 'მოვალ'],
                  transferHint: { ru: 'მო- = сюда, -ვედი = пришёл.', en: 'მო- (here) + ვედი (came).' },
                  tags: ['aorist', 'time_adv']
                },
                {
                  id: 's_090', ka: 'მე ეს უკვე გავაკეთე', audio: 'audio/sentences/s_090.mp3',
                  ru: 'Я это уже сделал', en: 'I already did this',
                  tokens: [{ text: 'მე', role: 'subj', dictKey: 'მე', label: 'я' }, { text: 'ეს', role: 'obj', dictKey: 'ეს', label: 'это' }, { text: 'უკვე', role: 'mod', dictKey: 'უკვე', label: 'уже' }, { text: 'გავაკეთე', role: 'verb', dictKey: 'გავაკეთე', label: 'сделал' }],
                  distractors: ['ვაკეთებ', 'გააკეთა'],
                  transferHint: { ru: 'ვაკეთებ (делаю) → გავაკეთე (сделал).', en: 'ვაკეთებ (do) → გავაკეთე (did).' },
                  tags: ['aorist']
                },
                {
                  id: 's_091', ka: 'მე მეგობარი ვნახე', audio: 'audio/sentences/s_091.mp3',
                  ru: 'Я увидел друга', en: 'I saw a friend',
                  tokens: [{ text: 'მე', role: 'subj', dictKey: 'მე', label: 'я' }, { text: 'მეგობარი', role: 'obj', dictKey: 'მეგობარი', label: 'друг' }, { text: 'ვნახე', role: 'verb', dictKey: 'ვნახე', label: 'увидел' }],
                  distractors: ['ნახა', 'ვუყურებ'],
                  transferHint: { ru: 'ვნახე = «увидел / встретился».', en: 'ვნახე = I saw / met up with.' },
                  tags: ['aorist']
                },
                {
                  id: 's_092', ka: 'მე სიმართლე ვთქვი', audio: 'audio/sentences/s_092.mp3',
                  ru: 'Я сказал правду', en: 'I told the truth',
                  tokens: [{ text: 'მე', role: 'subj', dictKey: 'მე', label: 'я' }, { text: 'სიმართლე', role: 'obj', dictKey: 'კარგი', label: 'правду' }, { text: 'ვთქვი', role: 'verb', dictKey: 'ვთქვი', label: 'сказал' }],
                  distractors: ['თქვა', 'ვნახე'],
                  transferHint: { ru: 'ვთქვი (я сказал) ↔ თქვა (он/она сказал).', en: 'ვთქვი (I said) ↔ თქვა (he/she said).' },
                  tags: ['aorist']
                },
                {
                  id: 's_093', ka: 'დილით მე ყავა დავლიე', audio: 'audio/sentences/s_093.mp3',
                  ru: 'Утром я выпил кофе', en: 'In the morning I drank coffee',
                  tokens: [{ text: 'დილით', role: 'mod', dictKey: 'დილით', label: 'утром' }, { text: 'მე', role: 'subj', dictKey: 'მე', label: 'я' }, { text: 'ყავა', role: 'obj', dictKey: 'ყავა', label: 'кофе' }, { text: 'დავლიე', role: 'verb', dictKey: 'დავლიე', label: 'выпил' }],
                  distractors: ['ვსვამ', 'ვჭამე'],
                  transferHint: { ru: 'ვსვამ (пью) → დავლიე (выпил).', en: 'ვსვამ (drink) → დავლიე (drank).' },
                  tags: ['aorist', 'time_adv']
                },
                {
                  id: 's_094', ka: 'მე ხაჭაპური ვჭამე', audio: 'audio/sentences/s_094.mp3',
                  ru: 'Я съел хачапури', en: 'I ate khachapuri',
                  tokens: [{ text: 'მე', role: 'subj', dictKey: 'მე', label: 'я' }, { text: 'ხაჭაპური', role: 'obj', dictKey: 'ხაჭაპური', label: 'хачапури' }, { text: 'ვჭამე', role: 'verb', dictKey: 'ვჭამე', label: 'съел' }],
                  distractors: ['ვჭამ', 'დავლიე'],
                  transferHint: { ru: 'ვჭამ (ем) → ვჭამე (съел).', en: 'ვჭამ (eat) → ვჭამე (ate).' },
                  tags: ['aorist']
                },
                {
                  id: 's_095', ka: 'მე წიგნი წავიკითხე', audio: 'audio/sentences/s_095.mp3',
                  ru: 'Я прочитал книгу', en: 'I read the book',
                  tokens: [{ text: 'მე', role: 'subj', dictKey: 'მე', label: 'я' }, { text: 'წიგნი', role: 'obj', dictKey: 'წიგნი', label: 'книга' }, { text: 'წავიკითხე', role: 'verb', dictKey: 'წავიკითხე', label: 'прочитал' }],
                  distractors: ['ვკითხულობ', 'დავწერე'],
                  transferHint: { ru: 'Окончание -ე снова указывает на завершённое прошлое.', en: 'Again, -ე signals finished past action.' },
                  tags: ['aorist']
                },
                {
                  id: 's_096', ka: 'გუშინ კარგი დღე იყო', audio: 'audio/sentences/s_096.mp3',
                  ru: 'Вчера был хороший день', en: 'Yesterday was a good day',
                  tokens: [{ text: 'გუშინ', role: 'mod', dictKey: 'გუშინ', label: 'вчера' }, { text: 'კარგი', role: 'mod', dictKey: 'კარგი', label: 'хороший' }, { text: 'დღე', role: 'subj', dictKey: 'დღე', label: 'день' }, { text: 'იყო', role: 'verb', dictKey: 'იყო', label: 'был' }],
                  distractors: ['არის', 'იქნება'],
                  transferHint: { ru: 'იყო — простое прошедшее от არის («был/было»).', en: 'იყო is the simple past of არის (was).' },
                  tags: ['aorist']
                }
              ]
            },
            {
              id: 'n5_1_2',
              type: 'morpho',
              title: 'Морфо-Лего: аорист и эргатив -მა/-მ',
              titleEn: 'Morpho-Lego: aorist & ergative',
              items: [
                { id: 'm_026', ka: 'ვიყიდე', ru: 'Я купил(а)', en: 'I bought', pieces: [{ text: 'ვ', role: 'subj', hint: 'я' }, { text: 'იყიდ', role: 'verb', hint: 'купить' }, { text: 'ე', role: 'verb', hint: 'прош.' }], distractors: ['ა', 'ში', 'მო'], note: 'ვ- + основа + -ე = завершённое действие в прошлом.', noteEn: 'ვ- + stem + -ე = completed past.', tags: ['aorist'] },
                { id: 'm_027', ka: 'გავაკეთე', ru: 'Я сделал(а)', en: 'I did/made', pieces: [{ text: 'გა', role: 'verb', hint: 'преверб' }, { text: 'ვ', role: 'subj', hint: 'я' }, { text: 'აკეთ', role: 'verb', hint: 'делать' }, { text: 'ე', role: 'verb', hint: 'прош.' }], distractors: ['ა', 'წა', 'და'], note: 'Замени -ე на -ა → გააკეთა («он/она сделал»).', noteEn: 'Swap -ე for -ა → გააკეთა (he/she made).', tags: ['aorist'] },
                { id: 'm_028', ka: 'დავლიე', ru: 'Я выпил(а)', en: 'I drank', pieces: [{ text: 'და', role: 'verb', hint: 'преверб' }, { text: 'ვ', role: 'subj', hint: 'я' }, { text: 'ლი', role: 'verb', hint: 'пить' }, { text: 'ე', role: 'verb', hint: 'прош.' }], distractors: ['მო', 'ა', 'ზე'], note: 'Пара: დავლიე (выпил) vs ვსვამ (пью).', noteEn: 'Pair: დავლიე (drank) vs ვსვამ (drink).', tags: ['aorist'] },
                { id: 'm_029', ka: 'ნინომ', ru: 'Нино (кто сделал?)', en: 'Nino (ergative)', pieces: [{ text: 'ნინო', role: 'subj', hint: 'Нино' }, { text: 'მ', role: 'subj', hint: 'эргатив' }], distractors: ['მა', 'ში', 'ზე'], note: 'После гласной эргатив — просто -მ (ნინო → ნინომ).', noteEn: 'After a vowel, ergative suffix is just -მ.', tags: ['ergative'] },
                { id: 'm_030', ka: 'მეგობარმა', ru: 'Друг (кто сделал?)', en: 'Friend (ergative)', pieces: [{ text: 'მეგობარ', role: 'subj', hint: 'друг' }, { text: 'მა', role: 'subj', hint: 'эргатив' }], distractors: ['მ', 'ში', 'თან'], note: 'После согласной эргатив — -მა (მეგობარი → მეგობარმა).', noteEn: 'After a consonant, ergative suffix is -მა.', tags: ['ergative'] },
                { id: 'm_031', ka: 'გიორგიმ', ru: 'Гиорги (кто сделал?)', en: 'Giorgi (ergative)', pieces: [{ text: 'გიორგი', role: 'subj', hint: 'Гиорги' }, { text: 'მ', role: 'subj', hint: 'эргатив' }], distractors: ['მა', 'ზე', 'თვის'], note: 'Мягкое знакомство с эргативом на живых именах!', noteEn: 'Gentle intro to ergative case with real names.', tags: ['ergative'] }
              ]
            }
          ]
        },
        {
          id: 'u5_2',
          title: 'Короткие истории (мягкий эргатив -მა/-მ)',
          titleEn: 'Short stories (gentle ergative)',
          grammarKey: {
            short: 'В прошедшем времени (аористе) у того, кто совершил действие, появляется метка -მა / -მ: ნინომ წიგნი იყიდა (Нино купила книгу).',
            ruBridge: 'Для მე/შენ/ჩვენ/თქვენ форма местоимения НЕ меняется — -მა/-მ нужно только в 3-м лице!',
            enBridge: 'I/you/we don’t change! Only 3rd-person actors take -მა/-მ in past transitive verbs.'
          },
          nodes: [
            {
              id: 'n5_2_1',
              type: 'lesson',
              title: 'Истории про друзей и семью',
              titleEn: 'Stories about friends & family',
              items: [
                {
                  id: 's_097', ka: 'ნინომ წიგნი იყიდა', audio: 'audio/sentences/s_097.mp3',
                  ru: 'Нино купила книгу', en: 'Nino bought a book',
                  tokens: [{ text: 'ნინომ', role: 'subj', dictKey: 'ნინომ', label: 'Нино (эрг.)' }, { text: 'წიგნი', role: 'obj', dictKey: 'წიგნი', label: 'книга' }, { text: 'იყიდა', role: 'verb', dictKey: 'იყიდა', label: 'купила' }],
                  distractors: ['ვიყიდე', 'თქვა'],
                  transferHint: { ru: 'ნინო → ნინომ (метка деятеля -მ в прошлом).', en: 'ნინო adds -მ as the actor in past tense.' },
                  tags: ['ergative', 'aorist']
                },
                {
                  id: 's_098', ka: 'გიორგიმ ყავა გააკეთა', audio: 'audio/sentences/s_098.mp3',
                  ru: 'Гиорги приготовил кофе', en: 'Giorgi made coffee',
                  tokens: [{ text: 'გიორგიმ', role: 'subj', dictKey: 'გიორგიმ', label: 'Гиорги' }, { text: 'ყავა', role: 'obj', dictKey: 'ყავა', label: 'кофе' }, { text: 'გააკეთა', role: 'verb', dictKey: 'გააკეთა', label: 'сделал' }],
                  distractors: ['გავაკეთე', 'იყიდა'],
                  transferHint: { ru: 'გააკეთა = «он/она сделал(а)».', en: 'გააკეთა = he/she made.' },
                  tags: ['ergative', 'aorist']
                },
                {
                  id: 's_099', ka: 'მეგობარმა ფილმი ნახა', audio: 'audio/sentences/s_099.mp3',
                  ru: 'Друг посмотрел фильм', en: 'My friend watched a movie',
                  tokens: [{ text: 'მეგობარმა', role: 'subj', dictKey: 'მეგობარმა', label: 'друг' }, { text: 'ფილმი', role: 'obj', dictKey: 'ფილმი', label: 'фильм' }, { text: 'ნახა', role: 'verb', dictKey: 'ნახა', label: 'посмотрел' }],
                  distractors: ['ვნახე', 'დაწერა'],
                  transferHint: { ru: 'მეგობარი → მეგობარ-მა (после согласной -მა).', en: 'After consonant, ergative is -მა.' },
                  tags: ['ergative', 'aorist']
                },
                {
                  id: 's_100', ka: 'დედამ ხაჭაპური გააკეთა', audio: 'audio/sentences/s_100.mp3',
                  ru: 'Мама приготовила хачапури', en: 'Mom made khachapuri',
                  tokens: [{ text: 'დედამ', role: 'subj', dictKey: 'დედამ', label: 'мама' }, { text: 'ხაჭაპური', role: 'obj', dictKey: 'ხაჭაპური', label: 'хачапури' }, { text: 'გააკეთა', role: 'verb', dictKey: 'გააკეთა', label: 'сделала' }],
                  distractors: ['გავაკეთე', 'იყიდა'],
                  transferHint: { ru: 'დედა → დედამ.', en: 'დედა takes -მ → დედამ.' },
                  tags: ['ergative', 'aorist']
                },
                {
                  id: 's_101', ka: 'მამამ წერილი დაწერა', audio: 'audio/sentences/s_101.mp3',
                  ru: 'Папа написал письмо', en: 'Dad wrote a letter',
                  tokens: [{ text: 'მამამ', role: 'subj', dictKey: 'მამამ', label: 'папа' }, { text: 'წერილი', role: 'obj', dictKey: 'წერილი', label: 'письмо' }, { text: 'დაწერა', role: 'verb', dictKey: 'დაწერა', label: 'написал' }],
                  distractors: ['დავწერე', 'თქვა'],
                  transferHint: { ru: 'დავწერე (я написал) ↔ დაწერა (он написал).', en: 'დავწერე (I wrote) ↔ დაწერა (he/she wrote).' },
                  tags: ['ergative', 'aorist']
                },
                {
                  id: 's_102', ka: 'მან კარგი სიტყვა თქვა', audio: 'audio/sentences/s_102.mp3',
                  ru: 'Он/она сказал(а) хорошее слово', en: 'He/she said a good word',
                  tokens: [{ text: 'კარგი', role: 'mod', dictKey: 'კარგი', label: 'хороший' }, { text: 'თქვა', role: 'verb', dictKey: 'თქვა', label: 'сказал(а)' }],
                  distractors: ['ვთქვი', 'ნახა'],
                  transferHint: { ru: 'თქვა — одна из самых частых форм в речи.', en: 'თქვა = he/she said.' },
                  tags: ['aorist']
                },
                {
                  id: 's_103', ka: 'მე გუშინ სახლში ვიყავი', audio: 'audio/sentences/s_103.mp3',
                  ru: 'Я вчера был дома', en: 'I was at home yesterday',
                  tokens: [{ text: 'მე', role: 'subj', dictKey: 'მე', label: 'я' }, { text: 'გუშინ', role: 'mod', dictKey: 'გუშინ', label: 'вчера' }, { text: 'სახლში', role: 'postpos', dictKey: 'სახლში', label: 'дома' }, { text: 'ვიყავი', role: 'verb', dictKey: 'ვიყავი', label: 'был' }],
                  distractors: ['ვიქნები', 'ვარ'],
                  transferHint: { ru: 'ვიყავი (был) • ვარ (есть) • ვიქნები (буду).', en: 'I was / am / will be: ვიყავი / ვარ / ვიქნები.' },
                  tags: ['aorist']
                },
                {
                  id: 's_104', ka: 'გუშინ მეგობართან მივედი', audio: 'audio/sentences/s_104.mp3',
                  ru: 'Вчера я пришёл к другу', en: 'Yesterday I visited my friend',
                  tokens: [{ text: 'გუშინ', role: 'mod', dictKey: 'გუშინ', label: 'вчера' }, { text: 'მეგობართან', role: 'postpos', dictKey: 'მეგობართან', label: 'к другу' }, { text: 'მივედი', role: 'verb', dictKey: 'მივედი', label: 'дошёл/пришёл' }],
                  distractors: ['მოვედი', 'წავედი'],
                  transferHint: { ru: 'მივედი = дошёл туда (к кому-то).', en: 'მივედი = arrived there.' },
                  tags: ['aorist', 'postpos_tan']
                },
                {
                  id: 's_105', ka: 'ჩვენ ბევრი ვიმუშავეთ', audio: 'audio/sentences/s_105.mp3',
                  ru: 'Мы много поработали', en: 'We worked a lot',
                  tokens: [{ text: 'ჩვენ', role: 'subj', dictKey: 'ჩვენ', label: 'мы' }, { text: 'ბევრი', role: 'mod', dictKey: 'ბევრი', label: 'много' }, { text: 'ვმუშაობ', role: 'verb', dictKey: 'ვმუშაობ', label: 'поработали' }],
                  distractors: ['ცოტა', 'მარტო'],
                  transferHint: { ru: 'ბევრი (много) ↔ ცოტა (немного).', en: 'ბევრი = a lot.' },
                  tags: ['aorist']
                },
                {
                  id: 's_106', ka: 'მე ეს დავწერე', audio: 'audio/sentences/s_106.mp3',
                  ru: 'Я это написал(а)', en: 'I wrote this',
                  tokens: [{ text: 'მე', role: 'subj', dictKey: 'მე', label: 'я' }, { text: 'ეს', role: 'obj', dictKey: 'ეს', label: 'это' }, { text: 'დავწერე', role: 'verb', dictKey: 'დავწერე', label: 'написал' }],
                  distractors: ['დაწერა', 'ვწერ'],
                  transferHint: { ru: 'Поздравляем — ты дошёл до уверенного уровня A2!', en: 'Congrats — you reached solid A2!' },
                  tags: ['aorist']
                }
              ]
            }
          ]
        },
        {
          id: 'u5_3',
          title: 'Диалог: как прошёл день вчера',
          titleEn: 'Dialogue: yesterday & tomorrow',
          grammarKey: {
            short: 'Смешиваем прошлое (აორისტი) и планы на завтра.',
            ruBridge: 'Глаголы-опоры: ვიყავი, ვიყიდე, ვნახე, წავალ.',
            enBridge: 'Mix past actions and tomorrow’s plans naturally.'
          },
          nodes: [
            { id: 'n5_3_1', type: 'dialogue', title: 'Диалог: Вчерашний день', titleEn: 'Dialogue: Yesterday', dialogueId: 'dlg_yesterday' }
          ]
        }
      ]
    },

    // ==================== SECTION 6: B1 BRIDGE (Planned) ====================
    {
      id: 'sec_6',
      level: 'B1',
      title: 'Мостик к свободному общению',
      titleEn: 'Bridge to B1',
      topics: ['Сложные фразы', 'Союзы', 'III серия'],
      available: false,
      planned: 'Сложноподчинённые фразы с რომ / თუ / რადგან, косвенная речь и первые формы перфекта (III серия).',
      units: []
    }
  ]
};
