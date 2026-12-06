(function () {
  'use strict';

  const STORAGE_KEYS = {
    lang: 'qamqor_lang_v1',
    fontStep: 'qamqor_font_step_v1',
    contrast: 'qamqor_high_contrast_v1'
  };

  const FONT_LABELS = ['A−', 'A', 'A+', 'A++'];

  const UI_TEXT = {
    ru: {
      title: 'Qamqor Jol — Социальный помощник 50+ (Казахстан)',
      skipLink: 'Перейти к содержимому',
      brandName: 'Qamqor Jol',
      brandTagline: 'Помощник по социальной поддержке для людей 50+ в Казахстане',
      contrastBtn: 'Высокая контрастность',
      call1414: 'Позвонить 1414',
      privacyTitle: 'Безопасность данных:',
      privacyText: 'Не пишите в поле ввода ИИН (12 цифр), номер телефона и домашний адрес. Сервис работает без отправки ваших данных.',
      topicsHeading: '1. Выберите тему помощи',
      topicsSub: 'Нажмите на нужную карточку или напишите свой вопрос простыми словами ниже.',
      freeInputLabel: 'Или напишите свой вопрос (например: «пенсия стаж», «жильё очередь», «работа»):',
      freeInputPlaceholder: 'Введите короткий вопрос...',
      sendBtn: 'Отправить',
      guardIinPhone: 'Похоже, вы ввели ИИН (12 цифр) или номер телефона. Не вводите личные номера и контакты — сообщение не отправлено.',
      guardUnknown: 'Не удалось точно определить тему по словам. Выберите одну из 6 карточек тем выше, чтобы начать маршрут.',
      assistantHeading: '2. Пошаговый помощник и маршрут',
      assistantSub: 'Отвечаем на один уточняющий вопрос за раз и формируем готовый план действий.',
      botLabel: 'Помощник Qamqor Jol',
      userLabel: 'Вы',
      welcomeText: 'Здравствуйте! Выберите тему выше или напишите, что вас интересует. Я задам один простой вопрос и подготовлю понятный маршрут.',
      backStepBtn: 'Назад на шаг',
      restartBtn: 'Начать заново',
      speakBtn: 'Прочитать вслух',
      stopSpeakBtn: 'Стоп',
      copyRouteBtn: 'Скопировать маршрут',
      copiedRouteBtn: 'Скопировано!',
      printRouteBtn: 'Распечатать маршрут',
      downloadTxtBtn: 'Скачать как .txt',
      speechReading: 'Читаю вслух...',
      speechStopped: 'Озвучка остановлена.',
      speechUnavailable: 'Озвучка в этом браузере недоступна. Вы можете прочитать текст на экране или распечатать маршрут.',
      speechNothing: 'Нет текста для озвучки.',
      faqHeading: '3. Что делать, если...',
      faqSub: 'Короткие подсказки на случай частых затруднений.',
      footerDisclaimer: 'Справочный помощник не является государственным органом и не собирает личные данные.',
      footerOfficialNote: 'Актуальные условия уточните на egov.kz или по телефону 1414.',
      footerCall1414: '1414 — Единый контакт-центр',
      footerTson: 'ЦОН / «Правительство для граждан»',
      routeTitle: 'Ваш маршрут действий',
      routeStepsHeading: 'Шаги по порядку',
      routeDocsHeading: 'Документы (отмечайте галочкой)',
      routeWhereHeading: 'Куда обратиться',
      routeNoEgovHeading: 'Что делать, если нет eGov или ЭЦП',
      routeCheckFootnote: 'Актуальные условия уточните на egov.kz или по телефону 1414.',
      whereGov: 'Портал egov.kz (онлайн-услуги при наличии ЭЦП или регистрации в базе мобильных граждан).',
      whereTson: 'Центр обслуживания населения (ЦОН / НАО «Правительство для граждан») — личный приём с удостоверением личности.',
      where1414: 'Единый контакт-центр 1414 — бесплатная справочная консультация по госуслугам.',
      noEgovAdvice: 'Если нет eGov или ЭЦП: возьмите удостоверение личности и обратитесь в ближайший ЦОН (в том числе в сектор самообслуживания Connection Point, где помогают сотрудники) или позвоните на 1414.'
    },
    kz: {
      title: 'Qamqor Jol — 50+ әлеуметтік көмекші (Қазақстан)',
      skipLink: 'Негізгі бөлімге өту',
      brandName: 'Qamqor Jol',
      brandTagline: 'Қазақстандағы 50+ жастағы адамдарға арналған әлеуметтік қолдау көмекшісі',
      contrastBtn: 'Жоғары контраст',
      call1414: '1414-ке қоңырау шалу',
      privacyTitle: 'Деректер қауіпсіздігі:',
      privacyText: 'Жазу жолына ЖСН (12 сан), телефон нөмірін және үй мекенжайын жазбаңыз. Қызмет деректеріңізді жібермейді.',
      topicsHeading: '1. Көмек тақырыбын таңдаңыз',
      topicsSub: 'Қажетті карточканы басыңыз немесе төменде сұрағыңызды қарапайым сөзбен жазыңыз.',
      freeInputLabel: 'Немесе сұрағыңызды жазыңыз (мысалы: «зейнетақы өтіл», «тұрғын үй кезек», «жұмыс»):',
      freeInputPlaceholder: 'Қысқа сұрақ жазыңыз...',
      sendBtn: 'Жіберу',
      guardIinPhone: 'ЖСН (12 сан) немесе телефон нөмірі енгізілген сияқты. Жеке нөмірлер мен байланыс деректерін жазбаңыз — хабарлама жіберілмеді.',
      guardUnknown: 'Сөздер бойынша тақырыпты дәл анықтау мүмкін болмады. Бағытты бастау үшін жоғарыдағы 6 тақырыптың бірін таңдаңыз.',
      assistantHeading: '2. Қадамдық көмекші және бағыт',
      assistantSub: 'Бір уақытта бір нақтылаушы сұрақ қойып, дайын іс-қимыл жоспарын құрамыз.',
      botLabel: 'Qamqor Jol көмекшісі',
      userLabel: 'Сіз',
      welcomeText: 'Сәлеметсіз бе! Жоғарыдан тақырып таңдаңыз немесе сізді не қызықтыратынын жазыңыз. Мен бір қарапайым сұрақ қойып, түсінікті бағыт дайындаймын.',
      backStepBtn: 'Бір қадам артқа',
      restartBtn: 'Қайта бастау',
      speakBtn: 'Дауыстап оқу',
      stopSpeakBtn: 'Тоқтату',
      copyRouteBtn: 'Бағытты көшіру',
      copiedRouteBtn: 'Көшірілді!',
      printRouteBtn: 'Бағытты басып шығару',
      downloadTxtBtn: '.txt етіп жүктеу',
      speechReading: 'Дауыстап оқып тұрмын...',
      speechStopped: 'Оқу тоқтатылды.',
      speechUnavailable: 'Бұл браузерде дауыстап оқу қолжетімсіз. Мәтінді экраннан оқи аласыз немесе басып шығара аласыз.',
      speechNothing: 'Оқуға арналған мәтін жоқ.',
      faqHeading: '3. Егер мына жағдай болса, не істеу керек...',
      faqSub: 'Жиі кездесетін қиындықтарға қысқа кеңестер.',
      footerDisclaimer: 'Анықтамалық көмекші мемлекеттік орган емес және жеке деректерді жинамайды.',
      footerOfficialNote: 'Өзекті шарттарды egov.kz сайтында немесе 1414 телефоны арқылы нақтылаңыз.',
      footerCall1414: '1414 — Бірыңғай байланыс орталығы',
      footerTson: 'ХҚКО / «Азаматтарға арналған үкімет»',
      routeTitle: 'Сіздің іс-қимыл бағытыңыз',
      routeStepsHeading: 'Рет-ретімен қадамдар',
      routeDocsHeading: 'Құжаттар (белгі қойыңыз)',
      routeWhereHeading: 'Қайда жүгіну керек',
      routeNoEgovHeading: 'eGov немесе ЭЦҚ болмаса не істеу керек',
      routeCheckFootnote: 'Өзекті шарттарды egov.kz сайтында немесе 1414 телефоны арқылы нақтылаңыз.',
      whereGov: 'egov.kz порталы (ЭЦҚ немесе мобильді азаматтар базасында тіркелу болса, онлайн қызметтер).',
      whereTson: 'Халыққа қызмет көрсету орталығы (ХҚКО / «Азаматтарға арналған үкімет») — жеке куәлікпен бару.',
      where1414: '1414 бірыңғай байланыс орталығы — мемлекеттік қызметтер бойынша тегін анықтама.',
      noEgovAdvice: 'eGov немесе ЭЦҚ болмаса: жеке куәлікті алып, жақын ХҚКО-ға (соның ішінде өзіне-өзі қызмет көрсету бұрышына) барыңыз немесе 1414 нөміріне қоңырау шалыңыз.'
    }
  };

  const TOPICS = [
    {
      id: 'pension',
      icon: 'doc',
      keywords: ['пенс', 'зейнет', 'стаж', 'өтіл', 'енпф', 'бжзқ', 'выплат', 'возраст', 'жас'],
      ru: {
        title: 'Пенсия и стаж',
        hint: 'Возрастная пенсия, стаж и ЕНПФ',
        question: 'Что именно вы хотите уточнить по пенсии или стажу?',
        options: [
          { id: 'age_check', label: 'Скоро пенсия — проверить стаж и документы' },
          { id: 'enpf_info', label: 'Выплаты из ЕНПФ и базовые правила' }
        ],
        routes: {
          age_check: {
            title: 'Маршрут: подготовка к оформлению пенсии и проверка стажа',
            steps: [
              'Соберите сведения о трудовом стаже, включая периоды до 1998 года (трудовая книжка, архивные справки при необходимости).',
              'Проверьте актуальность данных в личном кабинете на egov.kz либо обратитесь в ЦОН.',
              'Уточните перечень и сроки подачи заявления по телефону 1414 или в ЦОН.'
            ],
            docs: [
              'Удостоверение личности гражданина Республики Казахстан',
              'Трудовая книжка или документы, подтверждающие трудовой стаж',
              'Реквизиты банковского счёта (IBAN)'
            ]
          },
          enpf_info: {
            title: 'Маршрут: уточнение пенсионных накоплений и выплат',
            steps: [
              'Уточните состояние пенсионных накоплений через доступные сервисы или в отделении.',
              'Подготовьте удостоверение личности и банковские реквизиты.',
              'Сверьте порядок обращения и действующие правила по номеру 1414 или на egov.kz.'
            ],
            docs: [
              'Удостоверение личности',
              'Реквизиты действующего банковского счёта (IBAN)',
              'Дополнительные справки по ситуации (уточняются при обращении)'
            ]
          }
        }
      },
      kz: {
        title: 'Зейнетақы және өтіл',
        hint: 'Жасқа байланысты зейнетақы, өтіл және БЖЗҚ',
        question: 'Зейнетақы немесе еңбек өтілі бойынша нақты нені білгіңіз келеді?',
        options: [
          { id: 'age_check', label: 'Зейнет жасы жақын — өтіл мен құжаттарды тексеру' },
          { id: 'enpf_info', label: 'БЖЗҚ төлемдері және негізгі тәртіп' }
        ],
        routes: {
          age_check: {
            title: 'Бағыт: зейнетақы рәсімдеуге дайындық және өтілді тексеру',
            steps: [
              'Еңбек өтілі туралы мәліметтерді, оның ішінде 1998 жылға дейінгі кезеңдерді жинаңыз (еңбек кітапшасы, қажет болса мұрағат анықтамалары).',
              'Деректердің өзектілігін egov.kz жеке кабинетінде тексеріңіз немесе ХҚКО-ға барыңыз.',
              'Өтініш беру тәртібі мен қажетті қадамдарды 1414 нөмірі немесе ХҚКО арқылы нақтылаңыз.'
            ],
            docs: [
              'Қазақстан Республикасы азаматының жеке куәлігі',
              'Еңбек кітапшасы немесе еңбек өтілін растайтын құжаттар',
              'Банк шотының деректемелері (IBAN)'
            ]
          },
          enpf_info: {
            title: 'Бағыт: зейнетақы жинақтары мен төлемдерін нақтылау',
            steps: [
              'Зейнетақы жинақтарының жай-күйін қолжетімді арналар арқылы немесе бөлімшеде нақтылаңыз.',
              'Жеке куәлік пен банк деректемелерін дайындаңыз.',
              'Қолданыстағы тәртіпті 1414 нөмірі немесе egov.kz арқылы тексеріңіз.'
            ],
            docs: [
              'Жеке куәлік',
              'Белсенді банк шотының деректемелері (IBAN)',
              'Жағдайға қарай қосымша құжаттар (жүгінген кезде нақтыланады)'
            ]
          }
        }
      }
    },
    {
      id: 'benefits',
      icon: 'benefit',
      keywords: ['пособ', 'асп', 'жәрдем', 'аәк', 'выплат', 'доход', 'табыс', 'соцпомощ'],
      ru: {
        title: 'Пособия и АСП',
        hint: 'Государственные пособия и адресная помощь',
        question: 'Какой вариант помощи вам ближе?',
        options: [
          { id: 'asp', label: 'Адресная социальная помощь (АСП) для семьи' },
          { id: 'state_benefit', label: 'Государственные социальные пособия' }
        ],
        routes: {
          asp: {
            title: 'Маршрут: оформление адресной социальной помощи (АСП)',
            steps: [
              'Обратитесь в карьерный центр, через egov.kz или в ЦОН для уточнения порядка подачи заявления на АСП.',
              'Подготовьте сведения о составе семьи и доходах за расчётный период.',
              'Уточните актуальные требования и сроки рассмотрения по телефону 1414 или на egov.kz.'
            ],
            docs: [
              'Удостоверение личности заявителя и членов семьи (по ситуации)',
              'Сведения о составе семьи и доходах',
              'Реквизиты банковского счёта (IBAN)'
            ]
          },
          state_benefit: {
            title: 'Маршрут: получение государственных социальных пособий',
            steps: [
              'Определите вид пособия и проверьте доступность услуги на egov.kz или в ЦОН.',
              'Соберите базовый пакет документов и банковские реквизиты.',
              'Уточните детали назначения по номеру 1414.'
            ],
            docs: [
              'Удостоверение личности',
              'Документы, подтверждающие основание для пособия',
              'Реквизиты банковского счёта (IBAN)'
            ]
          }
        }
      },
      kz: {
        title: 'Жәрдемақы және АӘК',
        hint: 'Мемлекеттік жәрдемақылар және атаулы көмек',
        question: 'Көмектің қай түрі сізге жақынырақ?',
        options: [
          { id: 'asp', label: 'Отбасыға арналған атаулы әлеуметтік көмек (АӘК)' },
          { id: 'state_benefit', label: 'Мемлекеттік әлеуметтік жәрдемақылар' }
        ],
        routes: {
          asp: {
            title: 'Бағыт: атаулы әлеуметтік көмек (АӘК) рәсімдеу',
            steps: [
              'АӘК-ке өтініш беру тәртібін нақтылау үшін мансап орталығына, egov.kz арқылы немесе ХҚКО-ға жүгініңіз.',
              'Отбасы құрамы мен есепті кезеңдегі табыстар туралы мәліметтерді дайындаңыз.',
              'Өзекті талаптарды 1414 нөмірі немесе egov.kz арқылы нақтылаңыз.'
            ],
            docs: [
              'Өтініш берушінің және отбасы мүшелерінің жеке куәліктері (жағдайға қарай)',
              'Отбасы құрамы мен табыстар туралы мәліметтер',
              'Банк шотының деректемелері (IBAN)'
            ]
          },
          state_benefit: {
            title: 'Бағыт: мемлекеттік әлеуметтік жәрдемақыларды алу',
            steps: [
              'Жәрдемақы түрін анықтап, қызметтің egov.kz немесе ХҚКО-да қолжетімділігін тексеріңіз.',
              'Негізгі құжаттар мен банк деректемелерін жинаңыз.',
              'Тағайындау мәліметтерін 1414 нөмірі арқылы нақтылаңыз.'
            ],
            docs: [
              'Жеке куәлік',
              'Жәрдемақы алу негізін растайтын құжаттар',
              'Банк шотының деректемелері (IBAN)'
            ]
          }
        }
      }
    },
    {
      id: 'disability',
      icon: 'access',
      keywords: ['инвалид', 'мүгедек', 'тср', 'оңалту', 'реабилит', 'групп', 'топ', 'мсэ', 'мәс', 'коляск'],
      ru: {
        title: 'Инвалидность и ТСР',
        hint: 'Освидетельствование и средства реабилитации',
        question: 'Что именно вам нужно сейчас?',
        options: [
          { id: 'mse_exam', label: 'Направление на освидетельствование / группа' },
          { id: 'tsr_help', label: 'Технические средства реабилитации (ТСР)' }
        ],
        routes: {
          mse_exam: {
            title: 'Маршрут: обращение по вопросу установления или подтверждения инвалидности',
            steps: [
              'Обратитесь в поликлинику по месту прикрепления для обследования и оформления направления на медико-социальную экспертизу (МСЭ).',
              'Пройдите назначенные этапы в установленном порядке.',
              'Уточните дальнейшие шаги по пособиям через 1414, egov.kz или ЦОН.'
            ],
            docs: [
              'Удостоверение личности',
              'Медицинские документы и направление из поликлиники',
              'Выписки по состоянию здоровья (при наличии)'
            ]
          },
          tsr_help: {
            title: 'Маршрут: оформление технических средств реабилитации (ТСР)',
            steps: [
              'Убедитесь, что нужные средства реабилитации отражены в индивидуальной программе.',
              'Подайте заявку через Портал социальных услуг, egov.kz или обратитесь в ЦОН.',
              'Уточните актуальные правила и сроки по номеру 1414.'
            ],
            docs: [
              'Удостоверение личности',
              'Документы / программа с рекомендацией ТСР',
              'Доверенность или документы представителя (если обращается близкий)'
            ]
          }
        }
      },
      kz: {
        title: 'Мүгедектік және ОҚ',
        hint: 'Куәландыру және оңалту құралдары',
        question: 'Қазір сізге нақты не қажет?',
        options: [
          { id: 'mse_exam', label: 'Куәландыруға жолдама / мүгедектік тобы' },
          { id: 'tsr_help', label: 'Техникалық оңалту құралдары (ОҚ)' }
        ],
        routes: {
          mse_exam: {
            title: 'Бағыт: мүгедектікті белгілеу немесе растау бойынша жүгіну',
            steps: [
              'Тексеруден өту және медициналық-әлеуметтік сараптамаға (МӘС) жолдама алу үшін тіркелген емханаға барыңыз.',
              'Белгіленген кезеңдерден тәртіпке сай өтіңіз.',
              'Жәрдемақы бойынша келесі қадамдарды 1414, egov.kz немесе ХҚКО арқылы нақтылаңыз.'
            ],
            docs: [
              'Жеке куәлік',
              'Медициналық құжаттар және емхана жолдамасы',
              'Денсаулық жағдайы бойынша үзінділер (болса)'
            ]
          },
          tsr_help: {
            title: 'Бағыт: техникалық оңалту құралдарын (ОҚ) рәсімдеу',
            steps: [
              'Қажетті оңалту құралдарының жеке бағдарламада көрсетілгенін тексеріңіз.',
              'Әлеуметтік қызметтер порталы, egov.kz арқылы өтінім беріңіз немесе ХҚКО-ға жүгініңіз.',
              'Өзекті тәртіпті 1414 нөмірі арқылы нақтылаңыз.'
            ],
            docs: [
              'Жеке куәлік',
              'Оңалту құралдары ұсынылған құжаттар / бағдарлама',
              'Жақын адам жүгінсе — өкілдің құжаттары'
            ]
          }
        }
      }
    },
    {
      id: 'housing',
      icon: 'home',
      keywords: ['жиль', 'очеред', 'кварт', 'дом', 'тұрғын', 'үй', 'кезек', 'коммун'],
      ru: {
        title: 'Жильё и очередь',
        hint: 'Очередь на жильё и жилищная помощь',
        question: 'Какой вопрос по жилью вас интересует?',
        options: [
          { id: 'queue', label: 'Постановка в очередь на жильё' },
          { id: 'utility_aid', label: 'Жилищная помощь на оплату коммунальных услуг' }
        ],
        routes: {
          queue: {
            title: 'Маршрут: постановка в очередь на жильё',
            steps: [
              'Проверьте основания для постановки на учёт нуждающихся в жилище на egov.kz или в ЦОН.',
              'Подготовьте документы и подайте заявление онлайн через egov.kz либо в ЦОН.',
              'Уточните актуальные правила и перечень документов по телефону 1414.'
            ],
            docs: [
              'Удостоверение личности заявителя и членов семьи',
              'Документы, подтверждающие статус / основание постановки',
              'Справки о наличии или отсутствии жилья (по ситуации)'
            ]
          },
          utility_aid: {
            title: 'Маршрут: обращение за жилищной помощью на коммунальные услуги',
            steps: [
              'Уточните местный порядок начисления жилищной помощи в акимате, через ЦОН или по номеру 1414.',
              'Соберите квитанции по коммунальным расходам и сведения о доходах.',
              'Подайте заявление в установленный порядок обращения.'
            ],
            docs: [
              'Удостоверение личности',
              'Счета / квитанции на оплату коммунальных услуг',
              'Сведения о доходах и банковский счёт (IBAN)'
            ]
          }
        }
      },
      kz: {
        title: 'Тұрғын үй және кезек',
        hint: 'Тұрғын үй кезегі және коммуналдық көмек',
        question: 'Тұрғын үйге қатысты қандай сұрақ қызықтырады?',
        options: [
          { id: 'queue', label: 'Тұрғын үй кезегіне тұру' },
          { id: 'utility_aid', label: 'Коммуналдық қызметтерге тұрғын үй көмегі' }
        ],
        routes: {
          queue: {
            title: 'Бағыт: тұрғын үй кезегіне тұру',
            steps: [
              'Тұрғын үйге мұқтаж ретінде есепке тұру негіздерін egov.kz сайтында немесе ХҚКО-да тексеріңіз.',
              'Құжаттарды дайындап, өтінімді egov.kz арқылы онлайн немесе ХҚКО-да беріңіз.',
              'Өзекті ережелер мен құжат тізімін 1414 телефоны арқылы нақтылаңыз.'
            ],
            docs: [
              'Өтініш беруші мен отбасы мүшелерінің жеке куәліктері',
              'Есепке тұру негізін / мәртебесін растайтын құжаттар',
              'Тұрғын үйдің бар-жоғы туралы анықтамалар (жағдайға қарай)'
            ]
          },
          utility_aid: {
            title: 'Бағыт: коммуналдық қызметтерге тұрғын үй көмегіне жүгіну',
            steps: [
              'Тұрғын үй көмегін есептеу тәртібін ХҚКО арқылы немесе 1414 нөмірі бойынша нақтылаңыз.',
              'Коммуналдық төлем түбіртектері мен табыс мәліметтерін жинаңыз.',
              'Белгіленген тәртіппен өтініш беріңіз.'
            ],
            docs: [
              'Жеке куәлік',
              'Коммуналдық қызмет төлемдерінің түбіртектері / шоттары',
              'Табыс мәліметтері және банк шоты (IBAN)'
            ]
          }
        }
      }
    },
    {
      id: 'work',
      icon: 'work',
      keywords: ['работ', 'увол', 'занят', 'безработ', 'жұмыс', 'жұмыссыз', 'мансап', 'күміс', 'серебр'],
      ru: {
        title: 'Потеря работы и занятость',
        hint: 'Статус безработного и поиск работы',
        question: 'Какая ситуация у вас сейчас?',
        options: [
          { id: 'job_search', label: 'Нужна помощь с трудоустройством и программами занятости' },
          { id: 'lost_job', label: 'Потерял работу — хочу узнать порядок регистрации' }
        ],
        routes: {
          job_search: {
            title: 'Маршрут: поиск работы и участие в программах занятости',
            steps: [
              'Обратитесь в карьерный центр по месту жительства или посмотрите вакансии и программы на портале enbek.kz.',
              'Подготовьте документы об образовании и опыте работы.',
              'Уточните доступные программы для вашего возраста по номеру 1414.'
            ],
            docs: [
              'Удостоверение личности',
              'Документ об образовании или квалификации (при наличии)',
              'Трудовая книжка или сведения о трудовой деятельности'
            ]
          },
          lost_job: {
            title: 'Маршрут: регистрация при потере работы',
            steps: [
              'Обратитесь в карьерный центр или проверьте порядок онлайн-обращения через enbek.kz / egov.kz.',
              'Подготовьте удостоверение личности и сведения о прежней работе.',
              'Уточните актуальные условия и сроки по телефону 1414.'
            ],
            docs: [
              'Удостоверение личности',
              'Документ, подтверждающий прекращение трудовых отношений (при наличии)',
              'Реквизиты банковского счёта (IBAN)'
            ]
          }
        }
      },
      kz: {
        title: 'Жұмыстан айырылу және жұмыспен қамту',
        hint: 'Жұмыссыз мәртебесі және жұмыс іздеу',
        question: 'Қазір сізде қандай жағдай?',
        options: [
          { id: 'job_search', label: 'Жұмысқа орналасу және жұмыспен қамту бағдарламалары' },
          { id: 'lost_job', label: 'Жұмыстан айырылдым — тіркелу тәртібін білу' }
        ],
        routes: {
          job_search: {
            title: 'Бағыт: жұмыс іздеу және жұмыспен қамту бағдарламалары',
            steps: [
              'Тұрғылықты жеріңіз бойынша мансап орталығына жүгініңіз немесе enbek.kz порталынан бос орындар мен бағдарламаларды қараңыз.',
              'Біліміңіз бен еңбек тәжірибеңіз туралы құжаттарды дайындаңыз.',
              'Қолжетімді бағдарламаларды 1414 нөмірі арқылы нақтылаңыз.'
            ],
            docs: [
              'Жеке куәлік',
              'Білімі немесе біліктілігі туралы құжат (болса)',
              'Еңбек кітапшасы немесе еңбек қызметі туралы мәліметтер'
            ]
          },
          lost_job: {
            title: 'Бағыт: жұмыстан айырылған кезде тіркелу',
            steps: [
              'Мансап орталығына барыңыз немесе enbek.kz / egov.kz арқылы онлайн тәртіпті тексеріңіз.',
              'Жеке куәлік пен бұрынғы жұмыс туралы мәліметтерді дайындаңыз.',
              'Өзекті шарттарды 1414 телефоны арқылы нақтылаңыз.'
            ],
            docs: [
              'Жеке куәлік',
              'Еңбек шартының тоқтатылғанын растайтын құжат (болса)',
              'Банк шотының деректемелері (IBAN)'
            ]
          }
        }
      }
    },
    {
      id: 'family',
      icon: 'family',
      keywords: ['семь', 'опек', 'ребен', 'ребён', 'внук', 'отбас', 'қамқор', 'бала', 'көпбала'],
      ru: {
        title: 'Семья и опека',
        hint: 'Помощь семьям с детьми и опека',
        question: 'Какой вопрос связан с семьёй или опекой?',
        options: [
          { id: 'family_support', label: 'Пособия и поддержка семьям с детьми' },
          { id: 'guardianship', label: 'Оформление опеки или попечительства' }
        ],
        routes: {
          family_support: {
            title: 'Маршрут: уточнение помощи семьям с детьми',
            steps: [
              'Определите нужную услугу и проверьте порядок подачи на egov.kz или в ЦОН.',
              'Соберите документы на заявителя и ребёнка.',
              'Уточните актуальные требования и сроки по телефону 1414.'
            ],
            docs: [
              'Удостоверение личности заявителя',
              'Свидетельство о рождении ребёнка (или документы по ситуации)',
              'Реквизиты банковского счёта (IBAN)'
            ]
          },
          guardianship: {
            title: 'Маршрут: оформление опеки или попечительства',
            steps: [
              'Обратитесь в орган, осуществляющий функции по опеке и попечительству, либо уточните порядок через 1414 / ЦОН.',
              'Подготовьте документы о здоровье, бытовых условиях и личности.',
              'Пройдите установленные проверки и получите разъяснения по шагам.'
            ],
            docs: [
              'Удостоверение личности',
              'Медицинские справки об отсутствии противопоказаний',
              'Справки и характеристики по установленному перечню'
            ]
          }
        }
      },
      kz: {
        title: 'Отбасы және қамқорлық',
        hint: 'Балалы отбасыларға көмек және қамқорлық',
        question: 'Отбасы немесе қамқорлыққа қатысты қандай сұрақ?',
        options: [
          { id: 'family_support', label: 'Балалы отбасыларға жәрдемақы және қолдау' },
          { id: 'guardianship', label: 'Қамқорлық немесе қорғаншылық рәсімдеу' }
        ],
        routes: {
          family_support: {
            title: 'Бағыт: балалы отбасыларға көмекті нақтылау',
            steps: [
              'Қажетті қызметті анықтап, өтінім беру тәртібін egov.kz сайтында немесе ХҚКО-да тексеріңіз.',
              'Өтініш беруші мен балаға қатысты құжаттарды жинаңыз.',
              'Өзекті талаптарды 1414 телефоны арқылы нақтылаңыз.'
            ],
            docs: [
              'Өтініш берушінің жеке куәлігі',
              'Баланың туу туралы куәлігі (немесе жағдайға сай құжаттар)',
              'Банк шотының деректемелері (IBAN)'
            ]
          },
          guardianship: {
            title: 'Бағыт: қамқорлық немесе қорғаншылық рәсімдеу',
            steps: [
              'Қамқоршылық және қорғаншылық функциясын атқаратын органға жүгініңіз немесе тәртібін 1414 / ХҚКО арқылы нақтылаңыз.',
              'Денсаулық, тұрмыс жағдайы және жеке басы туралы құжаттарды дайындаңыз.',
              'Белгіленген тексерулерден өтіп, келесі қадамдарды нақтылаңыз.'
            ],
            docs: [
              'Жеке куәлік',
              'Қарсы көрсетілімдердің жоқтығы туралы медициналық анықтамалар',
              'Белгіленген тізім бойынша анықтамалар мен құжаттар'
            ]
          }
        }
      }
    }
  ];

  const FAQ_ITEMS = {
    ru: [
      {
        q: 'Нет ЭЦП или доступа в eGov — что делать?',
        a: 'Вы можете обратиться лично в ЦОН с удостоверением личности. В ЦОНе есть зоны самообслуживания, где сотрудники помогают оформить ЭЦП и зарегистрироваться в базе мобильных граждан. Также можно позвонить на 1414.'
      },
      {
        q: 'Потерял документ или не хватает справки о стаже — что делать?',
        a: 'Не откладывайте обращение: уточните по телефону 1414 или в ЦОН, какие документы можно восстановить или запросить через архив и электронные сервисы. Актуальные условия уточните на egov.kz или по телефону 1414.'
      },
      {
        q: 'Не открывается или зависает eGov — что делать?',
        a: 'Попробуйте обновить страницу или зайти позже, так как на портале бывают технические работы. Для срочных вопросов позвоните на 1414 или обратитесь в ближайший ЦОН.'
      }
    ],
    kz: [
      {
        q: 'ЭЦҚ немесе eGov-қа кіру мүмкіндігі жоқ — не істеу керек?',
        a: 'Жеке куәлікпен ХҚКО-ға жеке баруға болады. ХҚКО-да өзіне-өзі қызмет көрсету бұрышы бар, онда мамандар ЭЦҚ алуға және мобильді азаматтар базасына тіркелуге көмектеседі. Сондай-ақ 1414 нөміріне қоңырау шалуға болады.'
      },
      {
        q: 'Құжат жоғалды немесе еңбек өтілі туралы анықтама жетпейді — не істеу керек?',
        a: '1414 телефоны немесе ХҚКО арқылы қандай құжатты қалпына келтіруге немесе мұрағат пен электрондық қызметтер арқылы сұратуға болатынын нақтылаңыз. Өзекті шарттарды egov.kz сайтында немесе 1414 телефоны арқылы нақтылаңыз.'
      },
      {
        q: 'eGov ашылмай тұр немесе қатып қалды — не істеу керек?',
        a: 'Бетті жаңартып көріңіз немесе кейінірек кіріңіз, өйткені порталда техникалық жұмыстар болуы мүмкін. Шұғыл сұрақтар бойынша 1414 нөміріне хабарласыңыз немесе жақын ХҚКО-ға барыңыз.'
      }
    ]
  };

  const state = {
    lang: 'ru',
    fontStep: 1,
    highContrast: false,
    topicId: null,
    selectedOptionId: null,
    history: [],
    messages: [],
    checkedDocs: {}
  };

  function loadPreferences() {
    try {
      const savedLang = localStorage.getItem(STORAGE_KEYS.lang);
      if (savedLang === 'ru' || savedLang === 'kz') {
        state.lang = savedLang;
      }
      const savedFont = Number(localStorage.getItem(STORAGE_KEYS.fontStep));
      if (Number.isInteger(savedFont) && savedFont >= 0 && savedFont <= 3) {
        state.fontStep = savedFont;
      }
      const savedContrast = localStorage.getItem(STORAGE_KEYS.contrast);
      if (savedContrast === 'true') {
        state.highContrast = true;
      }
    } catch (e) {}
  }

  function savePreferences() {
    try {
      localStorage.setItem(STORAGE_KEYS.lang, state.lang);
      localStorage.setItem(STORAGE_KEYS.fontStep, String(state.fontStep));
      localStorage.setItem(STORAGE_KEYS.contrast, String(state.highContrast));
    } catch (e) {}
  }

  function getTopicIconSvg(iconName) {
    switch (iconName) {
      case 'doc':
        return '<svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/><line x1="8" y1="13" x2="16" y2="13"/><line x1="8" y1="17" x2="13" y2="17"/></svg>';
      case 'benefit':
        return '<svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 7v10"/><path d="M15 9.5a3 3 0 0 0-6 0c0 2.5 6 2 6 4.5a3 3 0 0 1-6 0"/></svg>';
      case 'access':
        return '<svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="5" r="2"/><path d="M12 7v6l4 5"/><path d="M8 11h8"/><circle cx="9.5" cy="17.5" r="3.5"/></svg>';
      case 'home':
        return '<svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 10.5L12 3l9 7.5"/><path d="M5 9.5V20h14V9.5"/><path d="M10 20v-6h4v6"/></svg>';
      case 'work':
        return '<svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="2" y="7" width="20" height="13" rx="2"/><path d="M16 7V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v2"/><line x1="2" y1="13" x2="22" y2="13"/></svg>';
      case 'family':
      default:
        return '<svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="8" cy="8" r="3"/><circle cx="16" cy="9" r="2.5"/><path d="M3 20v-1a4 4 0 0 1 4-4h2a4 4 0 0 1 4 4v1"/><path d="M14 20v-1a3.5 3.5 0 0 1 3.5-3.5h1A3.5 3.5 0 0 1 22 19v1"/></svg>';
    }
  }

  function applyVisualSettings() {
    document.documentElement.setAttribute('data-font-step', String(state.fontStep));
    document.documentElement.classList.toggle('high-contrast', state.highContrast);
    document.documentElement.lang = state.lang === 'kz' ? 'kk' : 'ru';

    const fontBtn = document.getElementById('font-step-label');
    fontBtn.textContent = FONT_LABELS[state.fontStep] || 'A';
    document.getElementById('btn-font-dec').disabled = state.fontStep <= 0;
    document.getElementById('btn-font-inc').disabled = state.fontStep >= 3;

    const contrastBtn = document.getElementById('btn-contrast');
    contrastBtn.setAttribute('aria-pressed', String(state.highContrast));
    contrastBtn.classList.toggle('btn-primary', state.highContrast);
  }

  function applyTexts() {
    const t = UI_TEXT[state.lang];
    document.title = t.title;
    document.getElementById('skip-link').textContent = t.skipLink;
    document.getElementById('brand-name').textContent = t.brandName;
    document.getElementById('brand-tagline').textContent = t.brandTagline;

    document.getElementById('btn-lang-ru').setAttribute('aria-pressed', String(state.lang === 'ru'));
    document.getElementById('btn-lang-kz').setAttribute('aria-pressed', String(state.lang === 'kz'));

    document.getElementById('contrast-label').textContent = t.contrastBtn;
    document.getElementById('call-1414-label').textContent = t.call1414;

    document.getElementById('privacy-title').textContent = t.privacyTitle + ' ';
    document.getElementById('privacy-text').textContent = t.privacyText;

    document.getElementById('topics-heading').textContent = t.topicsHeading;
    document.getElementById('topics-sub').textContent = t.topicsSub;
    document.getElementById('free-input-label').textContent = t.freeInputLabel;
    document.getElementById('free-input').placeholder = t.freeInputPlaceholder;
    document.getElementById('send-btn-label').textContent = t.sendBtn;

    document.getElementById('assistant-heading').textContent = t.assistantHeading;
    document.getElementById('assistant-sub').textContent = t.assistantSub;
    document.getElementById('back-step-label').textContent = t.backStepBtn;
    document.getElementById('restart-label').textContent = t.restartBtn;
    document.getElementById('speak-label').textContent = t.speakBtn;
    document.getElementById('stop-speak-label').textContent = t.stopSpeakBtn;
    document.getElementById('copy-route-label').textContent = t.copyRouteBtn;
    document.getElementById('print-route-label').textContent = t.printRouteBtn;
    document.getElementById('download-txt-label').textContent = t.downloadTxtBtn;

    document.getElementById('faq-heading').textContent = t.faqHeading;
    document.getElementById('faq-sub').textContent = t.faqSub;

    document.getElementById('footer-disclaimer').textContent = t.footerDisclaimer;
    document.getElementById('footer-official-note').textContent = t.footerOfficialNote;
    document.getElementById('footer-call-1414').textContent = t.footerCall1414;
    document.getElementById('footer-tson').textContent = t.footerTson;
  }

  function renderTopics() {
    const grid = document.getElementById('topics-grid');
    grid.innerHTML = '';

    TOPICS.forEach((topic) => {
      const localized = topic[state.lang];
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'topic-card';
      btn.setAttribute('aria-pressed', String(state.topicId === topic.id));
      btn.setAttribute('aria-label', `${localized.title}. ${localized.hint}`);

      const iconWrap = document.createElement('span');
      iconWrap.className = 'topic-icon';
      iconWrap.innerHTML = getTopicIconSvg(topic.icon);

      const textWrap = document.createElement('span');
      textWrap.className = 'topic-text';

      const titleEl = document.createElement('span');
      titleEl.className = 'topic-title';
      titleEl.textContent = localized.title;

      const hintEl = document.createElement('span');
      hintEl.className = 'topic-hint';
      hintEl.textContent = localized.hint;

      textWrap.appendChild(titleEl);
      textWrap.appendChild(hintEl);
      btn.appendChild(iconWrap);
      btn.appendChild(textWrap);

      btn.addEventListener('click', () => {
        selectTopic(topic.id);
      });

      grid.appendChild(btn);
    });
  }

  function ensureInitialMessages() {
    if (state.messages.length === 0) {
      state.messages.push({
        sender: 'bot',
        key: 'welcome'
      });
    }
  }

  function pushHistorySnapshot() {
    state.history.push({
      topicId: state.topicId,
      selectedOptionId: state.selectedOptionId,
      messages: JSON.parse(JSON.stringify(state.messages))
    });
  }

  function selectTopic(topicId) {
    stopSpeech();
    hideGuardAlert();
    pushHistorySnapshot();

    const topic = TOPICS.find((item) => item.id === topicId);
    if (!topic) return;

    state.topicId = topic.id;
    state.selectedOptionId = null;

    const localized = topic[state.lang];
    state.messages.push({ sender: 'user', text: localized.title });
    state.messages.push({ sender: 'bot', text: localized.question });

    renderTopics();
    renderAssistant();
  }

  function chooseOption(optionId) {
    stopSpeech();
    const topic = TOPICS.find((item) => item.id === state.topicId);
    if (!topic) return;

    const localized = topic[state.lang];
    const chosen = localized.options.find((opt) => opt.id === optionId);
    if (!chosen || !localized.routes[optionId]) return;

    pushHistorySnapshot();
    state.selectedOptionId = optionId;
    state.messages.push({ sender: 'user', text: chosen.label });
    state.messages.push({ sender: 'bot', text: localized.routes[optionId].title });

    renderAssistant();
  }

  function goBackStep() {
    stopSpeech();
    if (state.history.length === 0) return;
    const prev = state.history.pop();
    state.topicId = prev.topicId;
    state.selectedOptionId = prev.selectedOptionId;
    state.messages = prev.messages;
    hideGuardAlert();
    renderTopics();
    renderAssistant();
  }

  function restartAssistant() {
    stopSpeech();
    hideGuardAlert();
    state.topicId = null;
    state.selectedOptionId = null;
    state.history = [];
    state.messages = [{ sender: 'bot', key: 'welcome' }];
    renderTopics();
    renderAssistant();
  }

  function getCurrentRouteData() {
    if (!state.topicId || !state.selectedOptionId) return null;
    const topic = TOPICS.find((item) => item.id === state.topicId);
    if (!topic) return null;
    const route = topic[state.lang].routes[state.selectedOptionId];
    return route ? { topic, route } : null;
  }

  function buildPlainRouteText() {
    const t = UI_TEXT[state.lang];
    const current = getCurrentRouteData();
    if (!current) {
      return state.messages
        .map((m) => (m.key === 'welcome' ? t.welcomeText : m.text || ''))
        .filter(Boolean)
        .join('\n\n');
    }

    const { topic, route } = current;
    const lines = [
      `${t.brandName} — ${route.title}`,
      '',
      `${t.routeStepsHeading}:`
    ];

    route.steps.forEach((step, idx) => {
      lines.push(`${idx + 1}. ${step}`);
    });

    lines.push('', `${t.routeDocsHeading}:`);
    route.docs.forEach((doc, idx) => {
      const docKey = `${topic.id}_${state.selectedOptionId}_${idx}`;
      const mark = state.checkedDocs[docKey] ? '[x]' : '[ ]';
      lines.push(`${mark} ${doc}`);
    });

    lines.push(
      '',
      `${t.routeWhereHeading}:`,
      `- ${t.whereGov}`,
      `- ${t.whereTson}`,
      `- ${t.where1414}`,
      '',
      `${t.routeNoEgovHeading}:`,
      t.noEgovAdvice,
      '',
      t.routeCheckFootnote,
      t.footerDisclaimer
    );

    return lines.join('\n');
  }

  function renderAssistant() {
    ensureInitialMessages();
    const t = UI_TEXT[state.lang];
    const logEl = document.getElementById('chat-log');
    const optionsEl = document.getElementById('step-options');
    const routeContainer = document.getElementById('route-container');

    logEl.innerHTML = '';
    state.messages.forEach((m) => {
      const item = document.createElement('div');
      item.className = `msg ${m.sender === 'bot' ? 'msg-bot' : 'msg-user'}`;

      const role = document.createElement('div');
      role.className = 'msg-role';
      role.textContent = m.sender === 'bot' ? t.botLabel : t.userLabel;

      const body = document.createElement('div');
      body.textContent = m.key === 'welcome' ? t.welcomeText : m.text;

      item.appendChild(role);
      item.appendChild(body);
      logEl.appendChild(item);
    });

    optionsEl.innerHTML = '';
    routeContainer.innerHTML = '';

    const currentRoute = getCurrentRouteData();

    if (state.topicId && !state.selectedOptionId) {
      const topic = TOPICS.find((item) => item.id === state.topicId);
      if (topic) {
        topic[state.lang].options.forEach((opt) => {
          const btn = document.createElement('button');
          btn.type = 'button';
          btn.className = 'btn btn-primary';
          btn.textContent = opt.label;
          btn.addEventListener('click', () => chooseOption(opt.id));
          optionsEl.appendChild(btn);
        });
      }
    } else if (currentRoute) {
      const { topic, route } = currentRoute;
      const box = document.createElement('div');
      box.className = 'route-box';

      const heading = document.createElement('h3');
      heading.className = 'route-heading';
      heading.innerHTML = '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="20 6 9 17 4 12"/></svg>';
      const headingText = document.createElement('span');
      headingText.textContent = route.title;
      heading.appendChild(headingText);
      box.appendChild(heading);

      const stepsTitle = document.createElement('h4');
      stepsTitle.textContent = t.routeStepsHeading;
      stepsTitle.style.margin = '12px 0 6px';
      box.appendChild(stepsTitle);

      const stepsList = document.createElement('ol');
      stepsList.className = 'route-list';
      route.steps.forEach((step) => {
        const li = document.createElement('li');
        li.textContent = step;
        stepsList.appendChild(li);
      });
      box.appendChild(stepsList);

      const docsTitle = document.createElement('h4');
      docsTitle.textContent = t.routeDocsHeading;
      docsTitle.style.margin = '12px 0 6px';
      box.appendChild(docsTitle);

      const checklist = document.createElement('div');
      checklist.className = 'checklist';
      route.docs.forEach((doc, idx) => {
        const docKey = `${topic.id}_${state.selectedOptionId}_${idx}`;
        const label = document.createElement('label');
        label.className = 'check-item';

        const cb = document.createElement('input');
        cb.type = 'checkbox';
        cb.checked = Boolean(state.checkedDocs[docKey]);
        cb.addEventListener('change', () => {
          state.checkedDocs[docKey] = cb.checked;
        });

        const span = document.createElement('span');
        span.textContent = doc;

        label.appendChild(cb);
        label.appendChild(span);
        checklist.appendChild(label);
      });
      box.appendChild(checklist);

      const wherePanel = document.createElement('div');
      wherePanel.className = 'info-panel';
      const whereH = document.createElement('h4');
      whereH.textContent = t.routeWhereHeading;
      const whereUl = document.createElement('ul');
      whereUl.style.margin = '6px 0 0';
      whereUl.style.paddingLeft = '20px';
      [t.whereGov, t.whereTson, t.where1414].forEach((entry) => {
        const li = document.createElement('li');
        li.textContent = entry;
        whereUl.appendChild(li);
      });
      wherePanel.appendChild(whereH);
      wherePanel.appendChild(whereUl);
      box.appendChild(wherePanel);

      const noEgovPanel = document.createElement('div');
      noEgovPanel.className = 'info-panel';
      const noEgovH = document.createElement('h4');
      noEgovH.textContent = t.routeNoEgovHeading;
      const noEgovP = document.createElement('p');
      noEgovP.style.margin = '4px 0 0';
      noEgovP.textContent = t.noEgovAdvice;
      noEgovPanel.appendChild(noEgovH);
      noEgovPanel.appendChild(noEgovP);
      box.appendChild(noEgovPanel);

      const footNote = document.createElement('p');
      footNote.style.margin = '8px 0 0';
      footNote.style.fontWeight = '700';
      footNote.textContent = t.routeCheckFootnote;
      box.appendChild(footNote);

      routeContainer.appendChild(box);
    }

    const hasRoute = Boolean(currentRoute);
    document.getElementById('btn-back-step').disabled = state.history.length === 0;
    document.getElementById('btn-copy-route').disabled = !hasRoute;
    document.getElementById('btn-print-route').disabled = !hasRoute;
    document.getElementById('btn-download-txt').disabled = !hasRoute;
  }

  function renderFaq() {
    const list = document.getElementById('faq-list');
    list.innerHTML = '';

    FAQ_ITEMS[state.lang].forEach((item) => {
      const details = document.createElement('details');
      details.className = 'faq-item';

      const summary = document.createElement('summary');
      const qSpan = document.createElement('span');
      qSpan.textContent = item.q;
      const iconSpan = document.createElement('span');
      iconSpan.setAttribute('aria-hidden', 'true');
      iconSpan.textContent = '+';

      summary.appendChild(qSpan);
      summary.appendChild(iconSpan);

      details.addEventListener('toggle', () => {
        iconSpan.textContent = details.open ? '−' : '+';
      });

      const body = document.createElement('div');
      body.className = 'faq-body';
      body.textContent = item.a;

      details.appendChild(summary);
      details.appendChild(body);
      list.appendChild(details);
    });
  }

  function showGuardAlert(message) {
    const box = document.getElementById('guard-alert');
    box.textContent = message;
    box.hidden = false;
  }

  function hideGuardAlert() {
    const box = document.getElementById('guard-alert');
    box.textContent = '';
    box.hidden = true;
  }

  function containsSensitiveData(rawText) {
    if (/\d{12}/.test(rawText)) {
      return true;
    }
    const digitsOnly = rawText.replace(/\D/g, '');
    if (digitsOnly.length >= 10 && /(?:^|\D)(?:\+?7|8)?[\s()-]*\d{3}[\s()-]*\d{3}[\s()-]*\d{2}[\s()-]*\d{2}(?:\D|$)/.test(rawText)) {
      return true;
    }
    return false;
  }

  function matchTopicByKeywords(queryText) {
    const normalized = queryText.toLowerCase().replace(/ё/g, 'е');
    let bestTopic = null;
    let bestScore = 0;

    TOPICS.forEach((topic) => {
      let score = 0;
      topic.keywords.forEach((kw) => {
        if (normalized.includes(kw.toLowerCase())) {
          score += 1;
        }
      });
      if (score > bestScore) {
        bestScore = score;
        bestTopic = topic;
      }
    });

    return bestScore > 0 ? bestTopic : null;
  }

  function handleFreeSubmit() {
    const t = UI_TEXT[state.lang];
    const input = document.getElementById('free-input');
    const raw = input.value.trim();
    if (!raw) return;

    hideGuardAlert();

    if (containsSensitiveData(raw)) {
      showGuardAlert(t.guardIinPhone);
      return;
    }

    const matched = matchTopicByKeywords(raw);
    if (!matched) {
      showGuardAlert(t.guardUnknown);
      return;
    }

    stopSpeech();
    pushHistorySnapshot();
    state.topicId = matched.id;
    state.selectedOptionId = null;
    state.messages.push({ sender: 'user', text: raw });
    state.messages.push({ sender: 'bot', text: matched[state.lang].question });

    input.value = '';
    renderTopics();
    renderAssistant();
  }

  function speakCurrentText() {
    const t = UI_TEXT[state.lang];
    const statusEl = document.getElementById('speech-status');

    if (!('speechSynthesis' in window) || typeof SpeechSynthesisUtterance === 'undefined') {
      statusEl.textContent = t.speechUnavailable;
      return;
    }

    const textToRead = buildPlainRouteText().trim();
    if (!textToRead) {
      statusEl.textContent = t.speechNothing;
      return;
    }

    window.speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(textToRead);
    utterance.lang = state.lang === 'kz' ? 'kk-KZ' : 'ru-RU';
    utterance.rate = 0.95;

    utterance.onstart = () => {
      document.getElementById('btn-stop-speak').disabled = false;
      statusEl.textContent = t.speechReading;
    };

    utterance.onend = () => {
      document.getElementById('btn-stop-speak').disabled = true;
      statusEl.textContent = '';
    };

    utterance.onerror = () => {
      document.getElementById('btn-stop-speak').disabled = true;
      statusEl.textContent = t.speechUnavailable;
    };

    try {
      window.speechSynthesis.speak(utterance);
    } catch (err) {
      document.getElementById('btn-stop-speak').disabled = true;
      statusEl.textContent = t.speechUnavailable;
    }
  }

  function stopSpeech() {
    const t = UI_TEXT[state.lang];
    if ('speechSynthesis' in window) {
      try {
        window.speechSynthesis.cancel();
      } catch (e) {}
    }
    document.getElementById('btn-stop-speak').disabled = true;
    const statusEl = document.getElementById('speech-status');
    if (statusEl.textContent === t.speechReading) {
      statusEl.textContent = t.speechStopped;
    }
  }

  async function copyRouteText() {
    const t = UI_TEXT[state.lang];
    const current = getCurrentRouteData();
    if (!current) return;

    const text = buildPlainRouteText();
    const copyBtnLabel = document.getElementById('copy-route-label');

    try {
      if (navigator.clipboard && typeof navigator.clipboard.writeText === 'function') {
        await navigator.clipboard.writeText(text);
      } else {
        const ta = document.createElement('textarea');
        ta.value = text;
        ta.setAttribute('readonly', '');
        ta.style.position = 'fixed';
        ta.style.opacity = '0';
        document.body.appendChild(ta);
        ta.select();
        document.execCommand('copy');
        document.body.removeChild(ta);
      }
      copyBtnLabel.textContent = t.copiedRouteBtn;
      window.setTimeout(() => {
        copyBtnLabel.textContent = UI_TEXT[state.lang].copyRouteBtn;
      }, 2000);
    } catch (e) {
      copyBtnLabel.textContent = t.copyRouteBtn;
    }
  }

  function downloadRouteTxt() {
    const current = getCurrentRouteData();
    if (!current) return;

    const text = buildPlainRouteText();
    const blob = new Blob([text], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `qamqor-jol-${current.topic.id}-${state.lang}.txt`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    window.setTimeout(() => URL.revokeObjectURL(url), 1000);
  }

  function bindEvents() {
    document.getElementById('btn-lang-ru').addEventListener('click', () => {
      stopSpeech();
      state.lang = 'ru';
      savePreferences();
      renderAll();
    });

    document.getElementById('btn-lang-kz').addEventListener('click', () => {
      stopSpeech();
      state.lang = 'kz';
      savePreferences();
      renderAll();
    });

    document.getElementById('btn-font-dec').addEventListener('click', () => {
      if (state.fontStep > 0) {
        state.fontStep -= 1;
        savePreferences();
        applyVisualSettings();
      }
    });

    document.getElementById('btn-font-inc').addEventListener('click', () => {
      if (state.fontStep < 3) {
        state.fontStep += 1;
        savePreferences();
        applyVisualSettings();
      }
    });

    document.getElementById('btn-contrast').addEventListener('click', () => {
      state.highContrast = !state.highContrast;
      savePreferences();
      applyVisualSettings();
    });

    document.getElementById('btn-send-free').addEventListener('click', handleFreeSubmit);
    document.getElementById('free-input').addEventListener('keydown', (e) => {
      if (e.key === 'Enter') {
        e.preventDefault();
        handleFreeSubmit();
      }
    });

    document.getElementById('btn-back-step').addEventListener('click', goBackStep);
    document.getElementById('btn-restart').addEventListener('click', restartAssistant);
    document.getElementById('btn-speak').addEventListener('click', speakCurrentText);
    document.getElementById('btn-stop-speak').addEventListener('click', stopSpeech);
    document.getElementById('btn-copy-route').addEventListener('click', copyRouteText);
    document.getElementById('btn-print-route').addEventListener('click', () => {
      window.print();
    });
    document.getElementById('btn-download-txt').addEventListener('click', downloadRouteTxt);
  }

  function renderAll() {
    applyVisualSettings();
    applyTexts();
    renderTopics();
    renderAssistant();
    renderFaq();
  }

  loadPreferences();
  bindEvents();
  renderAll();
})();
