// ==================== STAGE 2: TBLT MINI-DIALOGUES (8 real-life scenarios) ====================
window.GEORGIAN_DIALOGUES = {
  "dlg_intro": {
    "id": "dlg_intro",
    "title": "Знакомство в Батуми",
    "titleEn": "Meeting in Batumi",
    "situation": "Вы встретили нового соседа у входа в дом.",
    "situationEn": "You met a new neighbor outside your building.",
    "lines": [
      {
        "speaker": "A",
        "ka": "გამარჯობა",
        "ru": "Здравствуйте!",
        "en": "Hello!",
        "isPrompt": false,
        "audio": "audio/sentences/dlg_001.mp3"
      },
      {
        "speaker": "B",
        "ka": "გამარჯობა",
        "ru": "Привет!",
        "en": "Hi!",
        "isPrompt": false,
        "audio": "audio/sentences/dlg_001.mp3"
      },
      {
        "speaker": "A",
        "ka": "როგორ ხარ?",
        "ru": "Как дела?",
        "en": "How are you?",
        "isPrompt": true,
        "options": [
          {
            "ka": "კარგად, მადლობა",
            "ru": "Хорошо, спасибо",
            "en": "Good, thanks",
            "ok": true,
            "audio": "audio/sentences/dlg_003.mp3"
          },
          {
            "ka": "ეს ბანკი არ არის",
            "ru": "Это не банк",
            "en": "This is not a bank",
            "ok": false,
            "audio": "audio/sentences/s_008.mp3"
          },
          {
            "ka": "ნახვამდის",
            "ru": "До свидания",
            "en": "Goodbye",
            "ok": false,
            "audio": "audio/sentences/dlg_004.mp3"
          }
        ],
        "audio": "audio/sentences/dlg_002.mp3"
      },
      {
        "speaker": "A",
        "ka": "შენ სტუდენტი ხარ?",
        "ru": "Ты студент?",
        "en": "Are you a student?",
        "isPrompt": true,
        "options": [
          {
            "ka": "დიახ, მე სტუდენტი ვარ",
            "ru": "Да, я студент",
            "en": "Yes, I am a student",
            "ok": true,
            "audio": "audio/sentences/dlg_005.mp3"
          },
          {
            "ka": "სად არის კაფე?",
            "ru": "Где кафе?",
            "en": "Where is the cafe?",
            "ok": false,
            "audio": "audio/sentences/dlg_006.mp3"
          },
          {
            "ka": "არა, კარგი ქალაქია",
            "ru": "Нет, хороший город",
            "en": "No, good city",
            "ok": false,
            "audio": "audio/sentences/dlg_007.mp3"
          }
        ],
        "audio": "audio/sentences/s_009.mp3"
      },
      {
        "speaker": "A",
        "ka": "ძალიან კარგი",
        "ru": "Очень хорошо!",
        "en": "Very good!",
        "isPrompt": false,
        "audio": "audio/sentences/dlg_008.mp3"
      }
    ]
  },
  "dlg_pharmacy": {
    "id": "dlg_pharmacy",
    "title": "В городе: где аптека?",
    "titleEn": "In the city: where is the pharmacy?",
    "situation": "Нужно быстро найти аптеку рядом с банком.",
    "situationEn": "You need to find a pharmacy near the bank.",
    "lines": [
      {
        "speaker": "A",
        "ka": "ბოდიში",
        "ru": "Извините!",
        "en": "Excuse me!",
        "isPrompt": false,
        "audio": "audio/sentences/dlg_009.mp3"
      },
      {
        "speaker": "A",
        "ka": "სად არის აფთიაქი?",
        "ru": "Где аптека?",
        "en": "Where is the pharmacy?",
        "isPrompt": true,
        "options": [
          {
            "ka": "აფთიაქი იქ არის",
            "ru": "Аптека там",
            "en": "The pharmacy is there",
            "ok": true,
            "audio": "audio/sentences/dlg_010.mp3"
          },
          {
            "ka": "მე ექიმი ვარ",
            "ru": "Я врач",
            "en": "I am a doctor",
            "ok": false,
            "audio": "audio/sentences/dlg_011.mp3"
          },
          {
            "ka": "რა არის ეს?",
            "ru": "Что это?",
            "en": "What is this?",
            "ok": false,
            "audio": "audio/sentences/s_012.mp3"
          }
        ],
        "audio": "audio/sentences/s_010.mp3"
      },
      {
        "speaker": "A",
        "ka": "ეს ბანკი არის?",
        "ru": "Это банк?",
        "en": "Is this the bank?",
        "isPrompt": true,
        "options": [
          {
            "ka": "არა, ეს მაღაზია არის",
            "ru": "Нет, это магазин",
            "en": "No, this is a shop",
            "ok": true,
            "audio": "audio/sentences/dlg_013.mp3"
          },
          {
            "ka": "კარგად, მადლობა",
            "ru": "Хорошо, спасибо",
            "en": "Good, thanks",
            "ok": false,
            "audio": "audio/sentences/dlg_003.mp3"
          },
          {
            "ka": "მე სახლში ვარ",
            "ru": "Я дома",
            "en": "I am at home",
            "ok": false,
            "audio": "audio/sentences/s_013.mp3"
          }
        ],
        "audio": "audio/sentences/dlg_012.mp3"
      },
      {
        "speaker": "A",
        "ka": "მადლობა, ნახვამდის",
        "ru": "Спасибо, до свидания!",
        "en": "Thanks, goodbye!",
        "isPrompt": false,
        "audio": "audio/sentences/dlg_014.mp3"
      }
    ]
  },
  "dlg_cafe": {
    "id": "dlg_cafe",
    "title": "Заказ в кафе",
    "titleEn": "Ordering at a cafe",
    "situation": "Вы зашли утром выпить кофе и перекусить.",
    "situationEn": "You stopped by a cafe in the morning for coffee and food.",
    "lines": [
      {
        "speaker": "A",
        "ka": "გამარჯობა, რა გინდათ?",
        "ru": "Здравствуйте, что вы хотите?",
        "en": "Hello, what would you like?",
        "isPrompt": false,
        "audio": "audio/sentences/dlg_015.mp3"
      },
      {
        "speaker": "A",
        "ka": "ყავა თუ ჩაი?",
        "ru": "Кофе или чай?",
        "en": "Coffee or tea?",
        "isPrompt": true,
        "options": [
          {
            "ka": "ერთი ყავა რძით, თუ შეიძლება",
            "ru": "Один кофе с молоком, пожалуйста",
            "en": "One coffee with milk, please",
            "ok": true,
            "audio": "audio/sentences/dlg_017.mp3"
          },
          {
            "ka": "მე სახლში ვარ",
            "ru": "Я дома",
            "en": "I am at home",
            "ok": false,
            "audio": "audio/sentences/s_013.mp3"
          },
          {
            "ka": "ლიფტი არ მუშაობს",
            "ru": "Лифт не работает",
            "en": "Elevator is broken",
            "ok": false,
            "audio": "audio/sentences/s_064.mp3"
          }
        ],
        "audio": "audio/sentences/dlg_016.mp3"
      },
      {
        "speaker": "A",
        "ka": "კიდევ რამე?",
        "ru": "Что-нибудь ещё?",
        "en": "Anything else?",
        "isPrompt": true,
        "options": [
          {
            "ka": "დიახ, ერთი ხაჭაპური და ანგარიში",
            "ru": "Да, один хачапури и счёт",
            "en": "Yes, one khachapuri and the bill",
            "ok": true,
            "audio": "audio/sentences/dlg_019.mp3"
          },
          {
            "ka": "გუშინ კარგი დღე იყო",
            "ru": "Вчера был хороший день",
            "en": "Yesterday was a good day",
            "ok": false,
            "audio": "audio/sentences/s_096.mp3"
          },
          {
            "ka": "სად არის ბანკი?",
            "ru": "Где банк?",
            "en": "Where is the bank?",
            "ok": false,
            "audio": "audio/sentences/dlg_020.mp3"
          }
        ],
        "audio": "audio/sentences/dlg_018.mp3"
      },
      {
        "speaker": "A",
        "ka": "ბარათით თუ ნაღდით?",
        "ru": "Картой или наличными?",
        "en": "By card or cash?",
        "isPrompt": true,
        "options": [
          {
            "ka": "ბარათით, გთხოვ",
            "ru": "Картой, пожалуйста",
            "en": "By card, please",
            "ok": true,
            "audio": "audio/sentences/dlg_022.mp3"
          },
          {
            "ka": "მე თავი მტკივა",
            "ru": "У меня болит голова",
            "en": "I have a headache",
            "ok": false,
            "audio": "audio/sentences/s_071.mp3"
          },
          {
            "ka": "ხვალ დილით",
            "ru": "Завтра утром",
            "en": "Tomorrow morning",
            "ok": false,
            "audio": "audio/sentences/dlg_023.mp3"
          }
        ],
        "audio": "audio/sentences/dlg_021.mp3"
      },
      {
        "speaker": "A",
        "ka": "მადლობა!",
        "ru": "Спасибо!",
        "en": "Thank you!",
        "isPrompt": false,
        "audio": "audio/sentences/dlg_024.mp3"
      }
    ]
  },
  "dlg_market": {
    "id": "dlg_market",
    "title": "На рынке",
    "titleEn": "At the market",
    "situation": "Покупаете свежие фрукты и спрашиваете цену.",
    "situationEn": "Buying fresh fruit and asking about the price.",
    "lines": [
      {
        "speaker": "A",
        "ka": "გამარჯობა, რა გინდა?",
        "ru": "Привет, что нужно?",
        "en": "Hi, what would you like?",
        "isPrompt": false,
        "audio": "audio/sentences/dlg_025.mp3"
      },
      {
        "speaker": "A",
        "ka": "რამდენი კილოგრამი?",
        "ru": "Сколько килограммов?",
        "en": "How many kilograms?",
        "isPrompt": true,
        "options": [
          {
            "ka": "ერთი კილოგრამი, ეს რამდენი ღირს?",
            "ru": "Один килограмм, сколько это стоит?",
            "en": "One kilogram, how much is it?",
            "ok": true,
            "audio": "audio/sentences/dlg_027.mp3"
          },
          {
            "ka": "მე ექიმი ვარ",
            "ru": "Я врач",
            "en": "I am a doctor",
            "ok": false,
            "audio": "audio/sentences/dlg_011.mp3"
          },
          {
            "ka": "პაროლი რა არის?",
            "ru": "Какой пароль?",
            "en": "What is the password?",
            "ok": false,
            "audio": "audio/sentences/s_063.mp3"
          }
        ],
        "audio": "audio/sentences/dlg_026.mp3"
      },
      {
        "speaker": "A",
        "ka": "პაკეტი გინდა?",
        "ru": "Пакет нужен?",
        "en": "Do you need a bag?",
        "isPrompt": true,
        "options": [
          {
            "ka": "დიახ, ერთი პაკეტი გთხოვ",
            "ru": "Да, один пакет, пожалуйста",
            "en": "Yes, one bag please",
            "ok": true,
            "audio": "audio/sentences/dlg_029.mp3"
          },
          {
            "ka": "აქ მარცხნივ გააჩერე",
            "ru": "Останови слева",
            "en": "Stop on the left",
            "ok": false,
            "audio": "audio/sentences/s_058.mp3"
          },
          {
            "ka": "არა, გვიან მოვალ",
            "ru": "Нет, приду поздно",
            "en": "No, I will come late",
            "ok": false,
            "audio": "audio/sentences/dlg_030.mp3"
          }
        ],
        "audio": "audio/sentences/dlg_028.mp3"
      },
      {
        "speaker": "A",
        "ka": "აი ხურდა, მადლობა",
        "ru": "Вот сдача, спасибо!",
        "en": "Here is the change, thanks!",
        "isPrompt": false,
        "audio": "audio/sentences/dlg_031.mp3"
      }
    ]
  },
  "dlg_taxi": {
    "id": "dlg_taxi",
    "title": "В такси: объясняем дорогу",
    "titleEn": "In a taxi: giving directions",
    "situation": "Нужно доехать до адреса и вовремя остановить машину.",
    "situationEn": "You are telling the driver where to turn and stop.",
    "lines": [
      {
        "speaker": "A",
        "ka": "სად მივდივართ?",
        "ru": "Куда едем?",
        "en": "Where are we going?",
        "isPrompt": false,
        "audio": "audio/sentences/dlg_032.mp3"
      },
      {
        "speaker": "A",
        "ka": "პირდაპირ წავიდე?",
        "ru": "Ехать прямо?",
        "en": "Should I go straight?",
        "isPrompt": true,
        "options": [
          {
            "ka": "პირდაპირ და მერე მარჯვნივ",
            "ru": "Прямо и потом направо",
            "en": "Straight and then right",
            "ok": true,
            "audio": "audio/sentences/s_057.mp3"
          },
          {
            "ka": "ერთი ჩაი უშაქრო",
            "ru": "Один чай без сахара",
            "en": "One tea without sugar",
            "ok": false,
            "audio": "audio/sentences/dlg_034.mp3"
          },
          {
            "ka": "გუშინ ბათუმში წავედი",
            "ru": "Вчера я поехал в Батуми",
            "en": "Yesterday I went to Batumi",
            "ok": false,
            "audio": "audio/sentences/dlg_035.mp3"
          }
        ],
        "audio": "audio/sentences/dlg_033.mp3"
      },
      {
        "speaker": "A",
        "ka": "აქ გავაჩერო?",
        "ru": "Здесь остановиться?",
        "en": "Should I stop here?",
        "isPrompt": true,
        "options": [
          {
            "ka": "დიახ, აქ მარცხნივ გააჩერე",
            "ru": "Да, останови здесь слева",
            "en": "Yes, stop here on the left",
            "ok": true,
            "audio": "audio/sentences/dlg_037.mp3"
          },
          {
            "ka": "წამალი მჭირდება",
            "ru": "Мне нужно лекарство",
            "en": "I need medicine",
            "ok": false,
            "audio": "audio/sentences/s_086.mp3"
          },
          {
            "ka": "ეს ძალიან ძვირია",
            "ru": "Это очень дорого",
            "en": "This is very expensive",
            "ok": false,
            "audio": "audio/sentences/s_035.mp3"
          }
        ],
        "audio": "audio/sentences/dlg_036.mp3"
      },
      {
        "speaker": "A",
        "ka": "კარგი, მადლობა",
        "ru": "Хорошо, спасибо!",
        "en": "Okay, thank you!",
        "isPrompt": false,
        "audio": "audio/sentences/dlg_038.mp3"
      }
    ]
  },
  "dlg_flat": {
    "id": "dlg_flat",
    "title": "Квартира: бытовой вопрос",
    "titleEn": "Apartment: quick issue",
    "situation": "Вы пишете или звоните хозяину квартиры насчёт интернета и лифта.",
    "situationEn": "Checking in with your landlord about Wi-Fi and the elevator.",
    "lines": [
      {
        "speaker": "A",
        "ka": "გამარჯობა, ყველაფერი კარგია?",
        "ru": "Привет, всё хорошо?",
        "en": "Hi, is everything okay?",
        "isPrompt": false,
        "audio": "audio/sentences/dlg_039.mp3"
      },
      {
        "speaker": "A",
        "ka": "რა მოხდა?",
        "ru": "Что случилось?",
        "en": "What happened?",
        "isPrompt": true,
        "options": [
          {
            "ka": "ინტერნეტი გაფუჭდა და ლიფტი არ მუშაობს",
            "ru": "Интернет сломался и лифт не работает",
            "en": "The internet broke and the elevator is not working",
            "ok": true,
            "audio": "audio/sentences/dlg_041.mp3"
          },
          {
            "ka": "მე ხინკალი ვჭამე",
            "ru": "Я съел хинкали",
            "en": "I ate khinkali",
            "ok": false,
            "audio": "audio/sentences/dlg_042.mp3"
          },
          {
            "ka": "სადგური აქვე ახლოსაა",
            "ru": "Станция совсем рядом",
            "en": "The station is nearby",
            "ok": false,
            "audio": "audio/sentences/s_059.mp3"
          }
        ],
        "audio": "audio/sentences/dlg_040.mp3"
      },
      {
        "speaker": "A",
        "ka": "გასაღები გაქვს?",
        "ru": "У тебя есть ключ?",
        "en": "Do you have the key?",
        "isPrompt": true,
        "options": [
          {
            "ka": "დიახ, გასაღები მაქვს",
            "ru": "Да, ключ у меня есть",
            "en": "Yes, I have the key",
            "ok": true,
            "audio": "audio/sentences/dlg_044.mp3"
          },
          {
            "ka": "მეგობარი მყავს",
            "ru": "У меня есть друг",
            "en": "I have a friend",
            "ok": false,
            "audio": "audio/sentences/dlg_045.mp3"
          },
          {
            "ka": "ერთი პაკეტი გთხოვ",
            "ru": "Один пакет, пожалуйста",
            "en": "One bag please",
            "ok": false,
            "audio": "audio/sentences/s_036.mp3"
          }
        ],
        "audio": "audio/sentences/dlg_043.mp3"
      },
      {
        "speaker": "A",
        "ka": "არაუშავს, ახლავე დავრეკავ",
        "ru": "Ничего, сейчас позвоню!",
        "en": "No worries, I will call right now!",
        "isPrompt": false,
        "audio": "audio/sentences/dlg_046.mp3"
      }
    ]
  },
  "dlg_doctor": {
    "id": "dlg_doctor",
    "title": "Самочувствие и аптека",
    "titleEn": "Feeling sick & pharmacy",
    "situation": "Вы плохо себя чувствуете и зашли в аптеку за лекарством.",
    "situationEn": "You feel unwell and ask the pharmacist for medicine.",
    "lines": [
      {
        "speaker": "A",
        "ka": "გამარჯობა, შემიძლია დაგეხმაროთ?",
        "ru": "Здравствуйте, могу помочь?",
        "en": "Hello, can I help you?",
        "isPrompt": false,
        "audio": "audio/sentences/dlg_047.mp3"
      },
      {
        "speaker": "A",
        "ka": "რა გტკივათ?",
        "ru": "Что у вас болит?",
        "en": "What hurts?",
        "isPrompt": true,
        "options": [
          {
            "ka": "მე თავი მტკივა და ძალიან მცივა",
            "ru": "У меня болит голова и мне очень холодно",
            "en": "I have a headache and I feel very cold",
            "ok": true,
            "audio": "audio/sentences/dlg_049.mp3"
          },
          {
            "ka": "მე ბანკში ვმუშაობ",
            "ru": "Я работаю в банке",
            "en": "I work at a bank",
            "ok": false,
            "audio": "audio/sentences/s_047.mp3"
          },
          {
            "ka": "ყავა რძით მინდა",
            "ru": "Я хочу кофе с молоком",
            "en": "I want coffee with milk",
            "ok": false,
            "audio": "audio/sentences/s_033.mp3"
          }
        ],
        "audio": "audio/sentences/dlg_048.mp3"
      },
      {
        "speaker": "A",
        "ka": "რეცეპტი გაქვთ?",
        "ru": "У вас есть рецепт?",
        "en": "Do you have a prescription?",
        "isPrompt": true,
        "options": [
          {
            "ka": "არა, მაგრამ წამალი მჭირდება",
            "ru": "Нет, но мне нужно лекарство",
            "en": "No, but I need medicine",
            "ok": true,
            "audio": "audio/sentences/dlg_051.mp3"
          },
          {
            "ka": "ხვალ პარასკევი იქნება",
            "ru": "Завтра будет пятница",
            "en": "Tomorrow will be Friday",
            "ok": false,
            "audio": "audio/sentences/s_077.mp3"
          },
          {
            "ka": "აქ ფასდაკლება არის?",
            "ru": "Здесь есть скидка?",
            "en": "Is there a discount here?",
            "ok": false,
            "audio": "audio/sentences/s_038.mp3"
          }
        ],
        "audio": "audio/sentences/dlg_050.mp3"
      },
      {
        "speaker": "A",
        "ka": "კარგი, აი ეს წამალი",
        "ru": "Хорошо, вот это лекарство.",
        "en": "Okay, here is the medicine.",
        "isPrompt": false,
        "audio": "audio/sentences/dlg_052.mp3"
      }
    ]
  },
  "dlg_yesterday": {
    "id": "dlg_yesterday",
    "title": "Как прошёл день вчера",
    "titleEn": "Talking about yesterday",
    "situation": "Разговор с другом о вчерашнем дне и планах на завтра.",
    "situationEn": "Chatting with a friend about yesterday and tomorrow.",
    "lines": [
      {
        "speaker": "A",
        "ka": "გუშინ სად იყავი?",
        "ru": "Где ты был вчера?",
        "en": "Where were you yesterday?",
        "isPrompt": false,
        "audio": "audio/sentences/dlg_053.mp3"
      },
      {
        "speaker": "A",
        "ka": "რა გააკეთე გუშინ?",
        "ru": "Что ты делал вчера?",
        "en": "What did you do yesterday?",
        "isPrompt": true,
        "options": [
          {
            "ka": "მეგობარი ვნახე და პური ვიყიდე",
            "ru": "Увиделся с другом и купил хлеб",
            "en": "I saw a friend and bought bread",
            "ok": true,
            "audio": "audio/sentences/dlg_055.mp3"
          },
          {
            "ka": "მე ბარათით გადავიხდი",
            "ru": "Я оплачу картой",
            "en": "I will pay by card",
            "ok": false,
            "audio": "audio/sentences/dlg_056.mp3"
          },
          {
            "ka": "ლიფტი არ მუშაობს",
            "ru": "Лифт не работает",
            "en": "The elevator is broken",
            "ok": false,
            "audio": "audio/sentences/s_064.mp3"
          }
        ],
        "audio": "audio/sentences/dlg_054.mp3"
      },
      {
        "speaker": "A",
        "ka": "ხვალ საღამოს შევხვდებით?",
        "ru": "Встретимся завтра вечером?",
        "en": "Shall we meet tomorrow evening?",
        "isPrompt": true,
        "options": [
          {
            "ka": "დიახ, საღამოს კაფეში შევხვდებით",
            "ru": "Да, вечером встретимся в кафе",
            "en": "Yes, let’s meet at the cafe in the evening",
            "ok": true,
            "audio": "audio/sentences/dlg_058.mp3"
          },
          {
            "ka": "გუშინ კარგი დღე იყო",
            "ru": "Вчера был хороший день",
            "en": "Yesterday was a good day",
            "ok": false,
            "audio": "audio/sentences/s_096.mp3"
          },
          {
            "ka": "პაროლი რა არის?",
            "ru": "Какой пароль?",
            "en": "What is the password?",
            "ok": false,
            "audio": "audio/sentences/s_063.mp3"
          }
        ],
        "audio": "audio/sentences/dlg_057.mp3"
      },
      {
        "speaker": "A",
        "ka": "ძალიან კარგი, ნახვამდის!",
        "ru": "Отлично, до встречи!",
        "en": "Great, see you!",
        "isPrompt": false,
        "audio": "audio/sentences/dlg_059.mp3"
      }
    ]
  }
};
