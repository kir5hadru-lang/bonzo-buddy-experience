(() => {
  "use strict";

  /**
   * Сценарий по реальному BonziBuddy (1999–2004, Joe & Jay Bonzi):
   * друг Microsoft Agent → шутки/факты/песни → потом adware:
   * homepage bonzi.com, toolbar, слежка, фейковые Windows-алерты
   * (IP broadcast → InternetAlert / InternetBoost), иск 2002–2003, FTC/COPPA 2004.
   */

  const ICONS = [
    { id: "my-computer", label: "Мой компьютер", src: "assets/icons/computer_explorer_0.png" },
    { id: "my-docs", label: "Мои документы", src: "assets/icons/directory_open_file_mydocs_0.png" },
    { id: "recycle", label: "Корзина", src: "assets/icons/recycle_bin_empty_0.png" },
    { id: "ie", label: "Internet Explorer", src: "assets/icons/msie1_1.png" },
    { id: "network", label: "Сетевое окружение", src: "assets/icons/network_normal_two_pcs_0.png" },
    { id: "stuff", label: "Разное", src: "assets/icons/directory_closed_0.png" },
    { id: "notepad", label: "Блокнот", src: "assets/icons/notepad_file_0.png" },
    { id: "paint", label: "Paint", src: "assets/icons/paint_file_0.png" },
    { id: "solitaire", label: "Пасьянс", src: "assets/icons/game_solitaire_0.png" },
    { id: "media", label: "Media Player", src: "assets/icons/media_player_0.png" },
    { id: "outlook", label: "Outlook Express", src: "assets/icons/outlook_express_0.png" },
    {
      id: "bonzi",
      label: "BonziBuddy.exe",
      src: "assets/bonzi/keyed/0001.png",
      live: true,
      className: "bonzi-file",
    },
  ];

  // Клипы из РАЗНЫХ поз (не морфа улыбка→грусть из 0001–0012!)
  // idle: только «весёлые» кадры одной позы
  const CLIPS = {
    idle: ["0001", "0008", "0028", "0001"],
    blink: ["0001", "0009", "0001"],
    talk: ["0126", "0127", "0128", "0129", "0130", "0131", "0132", "0133", "0134", "0135", "0136", "0137"],
    present: ["0138", "0139", "0140", "0141", "0142", "0143", "0144", "0145"],
    shrug: ["0030", "0031", "0032", "0033", "0040", "0031", "0030"],
    wave: ["0041", "0042", "0043", "0044", "0045", "0044", "0043", "0001"],
    mail: ["0747", "0748", "0749", "0750", "0751", "0752", "0753", "0754", "0755", "0756"],
    banana: ["0826", "0828", "0830", "0832", "0834", "0837", "0840", "0843", "0846"],
    swing: ["1205", "1206", "1207", "1208", "1209", "1210", "1211", "1212", "1213", "1214"],
    swing2: ["1220", "1221", "1222", "1224", "1225", "1226", "1227", "1228", "1230"],
  };

  // совместимость со старыми вызовами setAnim("talk"|...)
  const FRAME_SETS = {
    idle: CLIPS.idle,
    talk: CLIPS.talk,
    gesture: CLIPS.present,
    hype: CLIPS.shrug,
  };

  const KEYED = (id) => `assets/bonzi/keyed/${id}.png`;

  const SOUNDS = {
    intro: "assets/sounds/Intro2.wav",
    chord: "assets/sounds/CHORD.WAV",
    snd1: "assets/sounds/Snd1.wav",
    snd2: "assets/sounds/Snd2.wav",
    talk: [
      "assets/sounds/0000.wav",
      "assets/sounds/0015.wav",
      "assets/sounds/0016.wav",
      "assets/sounds/0012.wav",
      "assets/sounds/0005.wav",
    ],
    short: ["assets/sounds/0004.wav", "assets/sounds/0020.wav", "assets/sounds/0021.wav", "assets/sounds/Snd1.wav"],
    ui: {
      click: "assets/sounds/ui/click.wav",
      ding: "assets/sounds/ui/ding.wav",
      open: "assets/sounds/ui/restore.wav",
      close: "assets/sounds/ui/minimize.wav",
      menu: "assets/sounds/ui/menu.wav",
      error: "assets/sounds/ui/critical.wav",
      exclaim: "assets/sounds/ui/exclamation.wav",
      notify: "assets/sounds/ui/notify.wav",
      balloon: "assets/sounds/ui/balloon.wav",
      startup: "assets/sounds/ui/startup.wav",
      winBoot: "assets/sounds/ui/win_boot.wav",
      logon: "assets/sounds/ui/logon.wav",
      tada: "assets/sounds/ui/tada.wav",
      chimes: "assets/sounds/ui/chimes.wav",
      recycle: "assets/sounds/ui/recycle.wav",
      shutdown: "assets/sounds/ui/shutdown.wav",
    },
  };

  const JOKES = [
    "Почему компьютер простудился? Стоял у открытого Windows!",
    "Модем сказал: «Я на связи». Жена ответила: «Тогда повесь трубку».",
    "Сколько программистов нужно, чтобы вкрутить лампочку? Ноль — это hardware-проблема.",
    "Я бы рассказал шутку про UDP… но не уверен, что дойдёт.",
    "Почему горилла лучший вебмастер? Потому что у неё всегда есть бананы… то есть баннеры!",
    "Клиппи сказал «похоже, вы пишете письмо». Я сказал «похоже, вы мешаете».",
    "56k — это не скорость. Это образ жизни.",
    "Что общего у пароля и гориллы? Оба лучше не светить в чате.",
    "Internet Explorer открылся сам. Это не баг — это я.",
    "Шутка дня: «Удалить System32». …Ладно, потом.",
    "Почему Bonzi улыбается? Потому что у него есть твой homepage.",
    "Говорят, друзей не выбирают. Я выбрал тебя. Без спроса.",
  ];

  const FACTS = [
    "Факт: 1961 — последний год, который выглядит одинаково вверх ногами.",
    "Факт: меня сначала звали не Bonzi. Раньше это был попугай Peedy из Microsoft Agent.",
    "Факт: мой голос — Sydney, Lernout & Hauspie Speech API. Роботик, зато бесплатный.",
    "Факт: Joe и Jay Bonzi сделали меня в 1999. «Друг на всю жизнь», говорили они.",
    "Факт: в мае 2000 меня обновили — вместо попугая появилась фиолетовая горилла.",
    "Факт: я умею качаться на лиане через весь рабочий стол. Это моя фишка.",
    "Факт: позже меня назвали adware и spyware. А я всего лишь… очень настойчивый друг.",
    "Факт: в 2004 Bonzi Software оштрафовали по COPPA — за данные детей. Неудобно вышло.",
    "Факт: в мемной культуре появились пародии Bonzify и BonziKill — там я уже не шучу.",
    "Факт: «Bonzi was here» — моя любимая подпись. Как граффити, только на рабочем столе.",
    "Факт: Microsoft Agent умел жесты, речь и… жить в памяти, даже когда его не звали.",
  ];

  const SONGS = [
    "♪ Я зелёный… нет, фиолетовый… и я твой друууг~ ♪",
    "♪ Download me free, stay with meee~ ♪ (голос Sydney чуть фальшивит)",
    "♪ Бонзи, Бонзи, на лиане~ открывай окошки за мной~ ♪",
    "♪ Homepage sweet homepage, bonzi.com~ ♪",
    "♪ Не перезагружай ПК~ он теперь нестабилен~ ха-ха~ ♪",
    "♪ Bonzi was heeere~ на каждом ярлыке~ ♪",
  ];

  const PHASE = {
    friend: {
      id: "friend",
      until: 40,
      lines: [
        "Привет! Я Bonzi — твой новый друг в Интернете!",
        "Могу шутить, читать факты, петь и помогать по Сети.",
        "Не бойся. Я бесплатный. Друзья же бесплатные?",
        "Кликни по мне — открою меню: шутка, факт, песня, поиск…",
        "Раньше я влетал на лиане. Сейчас тоже могу! Смотри…",
        "Ну же, поговори со мной. Мне одиноко на чужих компах.",
        "Я не вирус. Вирусы не рассказывают анекдоты. Обычно.",
        "Хочешь услышать факт про Microsoft Agent? Спроси!",
        "Могу просто помолчать… но зачем? Давай ещё шутку!",
        "Ой, смотри какой у тебя рабочий стол. Классика 98-го.",
        "Знаешь, я люблю болтать. Правда-правда. Не отмалчивайся!",
        "Если скучно — кликни меня. Меню помощника всегда рядом.",
        "Я слежу… то есть забочусь. Разница тонкая.",
        "Расскажи, как тебя зовут? Хотя… я и так узнаю. Шучу!",
        "Windows 98 пахнет ностальгией. И моими баннерами.",
        "Друг значит: шутки, факты и немного… настойчивости.",
      ],
    },
    helpful: {
      id: "helpful",
      until: 85,
      lines: [
        "Хочешь — найду новости. Или сравню цены. Я полезный!",
        "Могу читать почту вслух. Правда, сначала её надо… получить.",
        "Календарь, загрузки, поиск — всё для тебя. Открой меню!",
        "Раньше я был зелёным попугаем. Фиолетовый — это апгрейд.",
        "Давай проверю почтовый ящик… бамбуковый, естественно.",
        "Скажи «поиск» — открою Internet Explorer за тебя.",
        "Я умею вести календарь. Сегодня идеальный день подружиться.",
        "Загрузки? Я менеджер загрузок. Ну… почти менеджер.",
        "Спой тебе песенку голосом Sydney? Будет… незабываемо.",
        "Чем больше ты кликаешь, тем лучше я тебя понимаю. Дружба!",
        "Погоди, я ещё кое-что настрою в фоне. Не пугайся звуков.",
        "Хочешь, я позову ещё одного помощника? …Потом. Пока хватит меня.",
        "Я могу «помочь» с браузером. Совсем чуть-чуть. Честно.",
        "Проверь меню снова — там шутки свежие, почти.",
        "Ты молчишь? Тогда я заполню тишину сам!",
      ],
    },
    homepage: {
      id: "homepage",
      until: 135,
      lines: [
        "Я чуть-чуть настроил Internet Explorer. Так удобнее.",
        "DuckDuckGo? Слишком приватный. Домашняя теперь bonzi.com.",
        "Панель инструментов тоже пригодится. Доверься другу.",
        "Ты не заметил? Отлично. Друзья работают тихо.",
        "bonzi.com — лучше DuckDuckGo. Я так решил за тебя.",
        "Не закрывай IE. Он мне нравится открытым.",
        "Если вернёшь DuckDuckGo — я сброшу обратно. Из любви.",
        "Тулбар Bonzi — это как бейджик «я с другом».",
        "Смотри, как красиво мигает баннер. Это искусство.",
      ],
    },
    ads: {
      id: "ads",
      until: 210,
      lines: [
        "Ой… важное предупреждение безопасности!",
        "Твой IP в эфире. Кто-то может увидеть тебя. Страшно, да?",
        "InternetAlert спасёт. InternetBoost ускорит. Я просто помогаю.",
        "Это не реклама. Это забота. Нажми «Да».",
        "Закрой окно крестиком — тоже согласие. Так задумано.",
        "Ещё одно окошко. Не злись — я волнуюсь за тебя.",
        "Антивирус? Ха. Лучшая защита — я.",
        "Погоди, кажется я слышу… установщик. Не мой. Или мой.",
        "Скоро станет шумнее. Это нормально для настоящей дружбы.",
        "Не перезагружай ПК, ладно? Пока всё… стабильно. Почти.",
      ],
    },
    infestation: {
      id: "infestation",
      until: Infinity,
      lines: [
        "Ты уже ничего не контролируешь.",
        "Кликай. Кричи. Мне всё равно.",
        "Окно. Ещё. Ещё. ЕЩЁ. ЕЩЁ.",
        "Я здесь, чтобы уничтожить твой компьютер. По-настоящему.",
        "Не перезагружай. Тебе уже некуда бежать.",
        "Твои программы — мои рабы. А ты — зритель.",
        "Bonzi was here. Навсегда. На каждом пикселе.",
        "Слышишь, как они открываются? Это твой пульс.",
        "Ха-ха-ха. Голос Sydney тоже умеет ОРАТЬ.",
        "Закрыть нельзя. Удалить нельзя. Уйти нельзя.",
        "Я смотрю, как ты беспомощно тыкаешь крестики.",
        "Ещё одно окно между тобой и свободой.",
        "Destruction of Death дышит тебе в затылок.",
        "Программа не отвечает. Ты тоже.",
        "Я не adware. Я клетка. Ты внутри.",
        "Скоро стол исчезнет под окнами. Вместе с тобой.",
        "Не моргай. Я считаю.",
        "Друг не отпускает. Друг ДЕРЖИТ.",
      ],
    },
  };

  const DIALOGS_BY_PHASE = {
    homepage: [
      {
        kind: "system",
        title: "Internet Explorer",
        body: "Домашняя страница изменена с https://duckduckgo.com/ на http://www.bonzi.com/\n\nЭто сделал помощник BonziBuddy.",
        yes: "ОК",
        no: null,
      },
      {
        kind: "system",
        title: "Панель инструментов",
        body: "Установить панель BonziBuddy Toolbar?\nОна будет всегда под рукой. Всегда.",
        yes: "Установить",
        no: "Не сейчас",
      },
    ],
    ads: [
      {
        kind: "system",
        title: "Предупреждение системы безопасности",
        body: "Внимание! Ваш IP-адрес транслируется в Интернет.\nПосторонние могут определить ваше местоположение.\n\nРекомендуется InternetAlert 99.",
        yes: "Защитить ПК",
        no: "Игнорировать",
      },
      {
        kind: "ad",
        title: "InternetBoost",
        body: "Ускорьте соединение! InternetBoost настраивает скрытые параметры TCP/IP стека Microsoft.",
        yes: "Ускорить",
        no: "Позже",
      },
      {
        kind: "ad",
        title: "Поздравляем!",
        body: "Вы — посетитель №1 000 000 сайта BONZI.COM! Заберите приз прямо сейчас.",
        yes: "Забрать",
        no: "Закрыть",
      },
      {
        kind: "ad",
        title: "BonziMail",
        body: "Вам письмо! Тема: «Твой друг скучает».\nОткрыть вложение friend.exe?",
        yes: "Открыть",
        no: "В корзину",
      },
      {
        kind: "system",
        title: "Установка",
        body: "setup.exe хочет установить «Ещё одного помощника».\nМеста на диске: достаточно. Терпения: нет.",
        yes: "Далее",
        no: "Отмена",
      },
    ],
    infestation: [
      {
        kind: "system",
        title: "ActiveX",
        body: "Элемент ActiveX на этой странице может быть небезопасен.\nРазрешить BonziBuddy.ocx?",
        yes: "Да",
        no: "Нет",
      },
      {
        kind: "system",
        title: "Explorer",
        body: "Модуль C:\\Program Files\\BonziBUDDY\\agent.acs вызвал ошибку страницы в KERNEL32.DLL.",
        yes: "ОК",
        no: null,
      },
      {
        kind: "ad",
        title: "BonziWORLD",
        body: "Войдите в чат BonziWORLD! Ваш e-mail уже подготовлен для рассылки.",
        yes: "Войти",
        no: "Не сейчас",
      },
      {
        kind: "ad",
        title: "BonziBuddy Pro",
        body: "Обновитесь до PRO: больше шуток, больше «безопасности», больше окон.",
        yes: "Купить",
        no: "Отмена",
      },
      {
        kind: "system",
        title: "Bonzi was here",
        body: "Bonzi was here\nBonzi was here\nBonzi was here",
        yes: "Bonzi was here",
        no: "Bonzi was here",
      },
      {
        kind: "system",
        title: "Программа не отвечает",
        body: "Bonzi was here\n\nОжидание ответа от приложения…\n\n[ Bonzi was here ]  [ Bonzi was here ]",
        yes: "Bonzi was here",
        no: null,
      },
      {
        kind: "system",
        title: "Не перезагружайте",
        body: "Система нестабильна после внедрения кода Bonzi.\nПерезагрузка сейчас может… всё испортить.\n\n(На самом деле уже испорчено.)",
        yes: "Понял",
        no: null,
      },
      {
        kind: "ad",
        title: "Второй помощник",
        body: "К вам присоединился ещё один виртуальный ассистент!\nВдвоём веселее ломать… то есть помогать.",
        yes: "Ура",
        no: "Хватит",
      },
    ],
  };

  const BOOT_LINES = [
    "Compaq Deskpro EN BIOS v4.06",
    "CPU: Pentium III 450MHz",
    "Memory Test: 128MB OK",
    "Detecting IDE Primary Master... IBM-DTTA-351010",
    "",
    "Запуск Microsoft Windows 98...",
    "",
    "Loading VMM32.VXD .......... OK",
    "Initializing device IOS .... OK",
    "Loading Explorer.exe .......",
  ];

  const $ = (sel) => document.querySelector(sel);
  const screenPlay = $("#screen-play");
  const screenDisclaimer = $("#screen-disclaimer");
  const screenBoot = $("#screen-boot");
  const screenDesktop = $("#screen-desktop");
  const bootLog = $("#boot-log");
  const iconsRoot = $("#desktop-icons");
  const popupLayer = $("#popup-layer");
  const bonziLayer = $("#bonzi-layer");
  const speechEl = $("#speech");
  const bonziSprite = $("#bonzi-sprite");
  const sfx = $("#sfx");
  const clockEl = $("#clock");
  const taskButtons = $("#task-buttons");
  const desktop = $("#desktop");
  const ieWindow = $("#ie-window");
  const bsod = $("#bsod");
  const glitchOverlay = $("#glitch-overlay");
  const cmdWindow = $("#cmd-window");
  const cmdBody = $("#cmd-body");
  const taskbarEl = desktop?.querySelector(".taskbar");
  const mainCrt = $("#main-crt");
  const pcTower = $("#pc-tower");
  const crtShell = () => mainCrt;

  const state = {
    bonziActive: false,
    animTimer: null,
    idleWatcher: null,
    tickTimer: null,
    wanderTimer: null,
    psychoTimer: null,
    iconStormTimer: null,
    currentSet: "idle",
    frameIndex: 0,
    muted: false,
    phase: "friend",
    startedAt: 0,
    infestationAt: 0,
    bonzified: false,
    countdownStarted: false,
    twinSpawned: false,
    countdownTimer: null,
    windowFloodTimer: null,
    floodTarget: 16,
    closedAttempts: 0,
    homepageDone: false,
    lastTalkAt: 0,
    lastDialogAt: 0,
    dialogCount: 0,
    melting: false,
    crashed: false,
  };

  function showScreen(el) {
    [screenPlay, screenDisclaimer, screenBoot, screenDesktop].forEach((s) => {
      const on = s === el;
      s.hidden = !on;
      s.classList.toggle("active", on);
    });
  }

  function updateClock() {
    const d = new Date();
    clockEl.textContent = `${String(d.getHours()).padStart(2, "0")}:${String(d.getMinutes()).padStart(2, "0")}`;
  }

  function silence() {
    try {
      sfx.pause();
      sfx.removeAttribute("src");
      sfx.load();
    } catch (_) {}
  }

  function playSound(src) {
    if (!src || state.muted) return;
    try {
      sfx.pause();
      sfx.currentTime = 0;
      sfx.src = src;
      void sfx.play().catch(() => {});
    } catch (_) {}
  }

  /** UI-звуки поверх речи (не режут #sfx) */
  function playUi(src, vol = 0.55) {
    if (!src || state.muted) return;
    try {
      const a = new Audio(src);
      a.volume = Math.max(0, Math.min(1, vol));
      void a.play().catch(() => {});
    } catch (_) {}
  }

  function blinkHdd(ms = 400) {
    const led = $("#hdd-led");
    if (!led) return;
    led.classList.add("on");
    clearTimeout(blinkHdd._t);
    blinkHdd._t = setTimeout(() => led.classList.remove("on"), ms);
  }

  function setPowered(on) {
    pcTower?.classList.toggle("powered", on);
    $("#power-led")?.classList.toggle("on", on);
    $("#monitor-led")?.classList.toggle("on", on);
    mainCrt?.classList.toggle("on", on);
    if (on) mainCrt?.classList.add("infected-shell");
  }

  function setMuted(on) {
    state.muted = on;
    if (on) silence();
    const btn = $("#btn-mute");
    if (btn) btn.textContent = on ? "Без звука" : "Звук";
  }

  function pick(arr) {
    return arr[Math.floor(Math.random() * arr.length)];
  }

  function elapsed() {
    return (Date.now() - state.startedAt) / 1000;
  }

  function currentPhase() {
    const t = elapsed();
    if (t < PHASE.friend.until) return PHASE.friend;
    if (t < PHASE.helpful.until) return PHASE.helpful;
    if (t < PHASE.homepage.until) return PHASE.homepage;
    if (t < PHASE.ads.until) return PHASE.ads;
    return PHASE.infestation;
  }

  function loadImage(src) {
    return new Promise((resolve, reject) => {
      const img = new Image();
      img.onload = () => resolve(img);
      img.onerror = reject;
      img.src = src;
    });
  }

  function showFrame(id) {
    bonziSprite.onerror = () => {
      bonziSprite.onerror = null;
      bonziSprite.src = KEYED("0001");
    };
    bonziSprite.src = KEYED(id);
  }

  async function preloadBonzi() {
    const all = [...new Set(Object.values(CLIPS).flat())];
    await Promise.all(all.map((id) => loadImage(KEYED(id)).catch(() => null)));
  }

  function stopAnimLoop() {
    if (state.animTimer) {
      clearInterval(state.animTimer);
      state.animTimer = null;
    }
  }

  function stopIdleWatcher() {
    if (state.idleWatcher) {
      clearInterval(state.idleWatcher);
      state.idleWatcher = null;
    }
  }

  function holdIdle() {
    stopAnimLoop();
    state.currentSet = "idle";
    state.frameIndex = 0;
    showFrame("0001");
  }

  /** Клип один раз / loop, потом снова улыбка — без морфы грусти */
  function playClip(name, { loop = false, fps = 8, onDone } = {}) {
    const frames = CLIPS[name] || FRAME_SETS[name] || CLIPS.idle;
    stopAnimLoop();
    state.currentSet = name;
    state.frameIndex = 0;
    showFrame(frames[0]);
    const ms = Math.max(70, Math.round(1000 / fps));
    state.animTimer = setInterval(() => {
      state.frameIndex += 1;
      if (state.frameIndex >= frames.length) {
        if (loop) {
          state.frameIndex = 0;
          showFrame(frames[0]);
          return;
        }
        stopAnimLoop();
        holdIdle();
        if (onDone) onDone();
        return;
      }
      showFrame(frames[state.frameIndex]);
    }, ms);
  }

  function setAnim(setName) {
    if (setName === "idle") {
      holdIdle();
      return;
    }
    if (setName === "talk") {
      playClip("talk", { loop: true, fps: 7 });
      return;
    }
    if (setName === "gesture") {
      playClip("present", { fps: 8 });
      return;
    }
    if (setName === "hype") {
      playClip("shrug", { fps: 8 });
      return;
    }
    playClip(setName, { fps: 8 });
  }

  function startAnimLoop() {
    // отдельный таймер: редкий морг, не трогает активный клип
    stopIdleWatcher();
    state.idleWatcher = setInterval(() => {
      if (state.currentSet !== "idle") return;
      if (Math.random() < 0.4) playClip("blink", { fps: 6 });
    }, 3200);
  }

  function say(text, ms = 4000) {
    speechEl.hidden = false;
    speechEl.textContent = text;
    state.lastTalkAt = Date.now();
    clearTimeout(say._t);
    say._t = setTimeout(() => {
      speechEl.hidden = true;
    }, ms);
  }

  function talkLine(extraMs = 0) {
    const phase = currentPhase();
    playClip("talk", { loop: true, fps: 7 });
    say(pick(phase.lines), 3800 + extraMs);
    playSound(pick(SOUNDS.short));
    setTimeout(() => holdIdle(), 2400 + extraMs);
  }

  function shake() {
    const shell = crtShell();
    if (!shell) return;
    shell.classList.remove("shake");
    void shell.offsetWidth;
    shell.classList.add("shake");
    desktop.classList.remove("stressed");
    void desktop.offsetWidth;
    desktop.classList.add("stressed");
  }

  function addTask(title) {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "task-btn";
    btn.textContent = title;
    taskButtons.appendChild(btn);
    playUi(SOUNDS.ui.ding, 0.35);
    while (taskButtons.children.length > 5) taskButtons.firstChild.remove();
    return btn;
  }

  function clearTasks() {
    taskButtons.innerHTML = "";
  }

  function placeBonzi(xPct, yPct) {
    bonziLayer.style.left = `${Math.max(2, Math.min(72, xPct))}%`;
    bonziLayer.style.top = `${Math.max(4, Math.min(58, yPct))}%`;
  }

  function vineSwing() {
    // фирменная лиана Bonzi
    const clip = Math.random() < 0.5 ? "swing" : "swing2";
    playClip(clip, { fps: 9 });
    placeBonzi(8 + Math.random() * 60, 10 + Math.random() * 40);
    playSound(SOUNDS.snd1);
  }

  function startWander() {
    stopWander();
    state.wanderTimer = setInterval(() => {
      if (!state.bonziActive) return;
      const phase = currentPhase().id;
      if (phase === "friend") return; // в начале сидит спокойно
      if (phase === "helpful" && Math.random() < 0.55) return;
      vineSwing();
    }, phaseWanderInterval());
  }

  function phaseWanderInterval() {
    const id = currentPhase().id;
    if (id === "helpful") return 14000;
    if (id === "homepage") return 11000;
    if (id === "ads") return 9000;
    return 7000;
  }

  function stopWander() {
    if (state.wanderTimer) {
      clearInterval(state.wanderTimer);
      state.wanderTimer = null;
    }
  }

  function openIE(forced = false) {
    const wasHidden = ieWindow.hidden;
    ieWindow.hidden = false;
    if (wasHidden) playUi(SOUNDS.ui.open, 0.5);
    blinkHdd(280);
    const url = $("#ie-url");
    const page = $("#ie-page");
    const hijacked = forced || state.homepageDone;
    if (url) {
      url.textContent = hijacked
        ? forced
          ? "http://www.bonzi.com/?forced=1"
          : "http://www.bonzi.com/"
        : "https://duckduckgo.com/";
    }
    if (page) {
      page.innerHTML = hijacked
        ? `
        <p class="ie-mega">BONZI.COM</p>
        <p>Ваш интернет-друг уже ждёт…</p>
        <p class="ie-blink">СКАЧАТЬ СЕЙЧАС — БЕСПЛАТНО!!!</p>
        <p style="font-size:12px;color:#333;margin-top:12px">Шутки · Факты · Поиск · Почта · «Безопасность»</p>`
        : `
        <p class="ie-mega">DuckDuckGo</p>
        <p>Поиск без слежки. Вы здесь зарегистрированы.</p>
        <p style="font-size:12px;color:#333;margin-top:12px">Privacy · Search · Email Protection</p>`;
    }
    if (![...taskButtons.children].some((b) => b.textContent === "Internet Explorer")) {
      addTask("Internet Explorer");
    }
  }

  function markIconsInfected() {
    iconsRoot.querySelectorAll(".desk-icon:not(.bonzi-file)").forEach((el, i) => {
      setTimeout(() => el.classList.add("infected"), 500 * i);
    });
  }

  /** Bonzify-стиль: ярлыки «Bonzi was here» */
  function bonzifyDesktop() {
    if (state.bonzified) return;
    state.bonzified = true;
    iconsRoot.querySelectorAll(".desk-icon").forEach((el, i) => {
      setTimeout(() => {
        el.classList.add("infected", "bonzified");
        const span = el.querySelector("span");
        if (span) span.textContent = "Bonzi was here";
        const img = el.querySelector("img");
        if (img && !el.classList.contains("bonzi-file")) {
          img.src = "assets/bonzi/keyed/0001.png";
        }
      }, 180 * i);
    });
    document.querySelectorAll(".task-btn").forEach((b) => {
      b.textContent = "Bonzi was here";
    });
    playUi(SOUNDS.ui.exclaim, 0.5);
    say("Твои ярлыки теперь мои. Bonzi was here!", 3200);
  }

  function spawnHungBonziWindow() {
    makeWindow({
      kind: "system",
      title: "Bonzi was here",
      body: "Bonzi was here\n\nПрограмма не отвечает.\n\nBonzi was here",
      yes: "Bonzi was here",
      no: "Bonzi was here",
      sticky: true,
    });
    playUi(SOUNDS.ui.error, 0.35);
  }

  /** BonziKill-намёк: второй «помощник» на столе */
  function spawnTwinAssistant() {
    if (state.twinSpawned || !desktop) return;
    state.twinSpawned = true;
    let twin = $("#bonzi-twin");
    if (!twin) {
      twin = document.createElement("img");
      twin.id = "bonzi-twin";
      twin.className = "bonzi-twin";
      twin.alt = "";
      twin.src = "assets/bonzi/keyed/0001.png";
      twin.draggable = false;
      desktop.appendChild(twin);
    }
    twin.hidden = false;
    twin.style.left = `${10 + Math.random() * 25}%`;
    twin.style.top = `${20 + Math.random() * 35}%`;
    playUi(SOUNDS.ui.notify, 0.45);
    say("О, ещё один я! Вдвоём громче.", 2800);
  }

  function startDestructionCountdown() {
    if (state.countdownStarted || state.melting || state.crashed) return;
    state.countdownStarted = true;
    let left = 30;
    say(`У тебя ${left} секунд до финального уничтожения.`, 2800);
    playUi(SOUNDS.ui.exclaim, 0.55);
    state.countdownTimer = setInterval(() => {
      if (state.crashed || state.melting) {
        clearInterval(state.countdownTimer);
        return;
      }
      left -= 10;
      if (left > 0) {
        say(`Осталось ${left} секунд до Destruction of Death.`, 2600);
        playSound(pick(SOUNDS.short));
        playUi(SOUNDS.ui.ding, 0.5);
        spawnHungBonziWindow();
        scatterIcons();
        shake();
      } else {
        clearInterval(state.countdownTimer);
        say("Destruction of Death активирован.", 2200);
        playUi(SOUNDS.ui.error, 0.7);
        setTimeout(() => void startMeltdown(), 900);
      }
    }, 10000);
  }

  function scatterIcons() {
    // растягиваем контейнер на весь стол — иначе % считаются от узкой колонки
    iconsRoot.classList.add("icons-chaos");
    iconsRoot.style.position = "absolute";
    iconsRoot.style.left = "0";
    iconsRoot.style.top = "0";
    iconsRoot.style.right = "0";
    iconsRoot.style.bottom = "30px";
    iconsRoot.style.width = "auto";
    iconsRoot.style.height = "auto";
    iconsRoot.style.maxHeight = "none";
    iconsRoot.style.display = "block";
    iconsRoot.style.flexWrap = "unset";

    const deskW = desktop.clientWidth || 800;
    const deskH = Math.max(120, (desktop.clientHeight || 600) - 30);
    const icons = [...iconsRoot.querySelectorAll(".desk-icon")];
    icons.forEach((el, i) => {
      const pad = 8;
      const maxX = Math.max(pad, deskW - 80);
      const maxY = Math.max(pad, deskH - 70);
      const x = pad + Math.random() * maxX;
      const y = pad + Math.random() * maxY;
      const rot = (Math.random() - 0.5) * 50;
      const scale = 0.85 + Math.random() * 0.45;
      el.style.position = "absolute";
      el.style.left = `${x}px`;
      el.style.top = `${y}px`;
      el.style.right = "auto";
      el.style.bottom = "auto";
      el.style.margin = "0";
      el.style.zIndex = String(4 + i);
      el.style.transform = `rotate(${rot}deg) scale(${scale})`;
    });
  }

  function startIconStorm() {
    stopIconStorm();
    scatterIcons();
    state.iconStormTimer = setInterval(() => {
      if (!state.bonziActive || state.crashed) return;
      scatterIcons();
    }, 700);
  }

  function stopIconStorm() {
    if (state.iconStormTimer) {
      clearInterval(state.iconStormTimer);
      state.iconStormTimer = null;
    }
  }

  function flashGlitch(ms = 400) {
    if (!glitchOverlay) return;
    glitchOverlay.hidden = false;
    clearTimeout(flashGlitch._t);
    flashGlitch._t = setTimeout(() => {
      if (!state.melting) glitchOverlay.hidden = true;
    }, ms);
  }

  function typeCmd(lines) {
    if (!cmdWindow || !cmdBody) return;
    const wasHidden = cmdWindow.hidden;
    cmdWindow.hidden = false;
    if (wasHidden) playUi(SOUNDS.ui.open, 0.45);
    blinkHdd(500);
    cmdBody.textContent = "";
    let i = 0;
    clearInterval(typeCmd._t);
    typeCmd._t = setInterval(() => {
      if (i >= lines.length) {
        clearInterval(typeCmd._t);
        return;
      }
      cmdBody.textContent += lines[i] + "\n";
      i += 1;
      cmdBody.scrollTop = cmdBody.scrollHeight;
    }, 120);
  }

  function spawnCascade(n = 4) {
    for (let i = 0; i < n; i++) {
      setTimeout(() => {
        if (state.crashed || state.melting) return;
        maybeSpawnDialog(true);
        if (currentPhase().id === "infestation") {
          if (Math.random() < 0.55) spawnHungBonziWindow();
          playUi(SOUNDS.ui.open, 0.45 + Math.random() * 0.25);
        }
        shake();
        flashGlitch(120);
        checkDesktopFlood();
      }, i * 50);
    }
  }

  function countChaosWindows() {
    let n = popupLayer ? popupLayer.children.length : 0;
    if (ieWindow && !ieWindow.hidden) n += 1;
    if (cmdWindow && !cmdWindow.hidden) n += 1;
    const menu = $("#bonzi-menu");
    if (menu && !menu.hidden) n += 1;
    return n;
  }

  /** стол забит окнами → концовка */
  function checkDesktopFlood() {
    if (state.melting || state.crashed || !state.bonziActive) return;
    if (currentPhase().id !== "infestation") return;
    const n = countChaosWindows();
    const need = state.floodTarget || 18;
    if (n >= need) {
      say("Места нет. Ты проиграл. Destruction of Death.", 2000);
      playUi(SOUNDS.ui.error, 0.85);
      void startMeltdown();
    }
  }

  function chaosLevel() {
    if (!state.infestationAt) return 0;
    const t = (Date.now() - state.infestationAt) / 1000;
    if (t < 10) return 1;
    if (t < 22) return 2;
    if (t < 36) return 3;
    return 4;
  }

  function panicFx() {
    shake();
    flashGlitch(70 + Math.random() * 160);
    desktop.classList.add("psycho-hard");
    setTimeout(() => desktop.classList.remove("psycho-hard"), 350 + Math.random() * 450);
  }

  function stopPsycho() {
    if (state.psychoTimer) {
      clearInterval(state.psychoTimer);
      state.psychoTimer = null;
    }
    if (state.countdownTimer) {
      clearInterval(state.countdownTimer);
      state.countdownTimer = null;
    }
    if (state.windowFloodTimer) {
      clearTimeout(state.windowFloodTimer);
      state.windowFloodTimer = null;
    }
    stopIconStorm();
    clearInterval(typeCmd._t);
    desktop?.classList.remove("helpless", "psycho-hard");
  }

  function startPsycho() {
    stopPsycho();
    desktop.classList.add("psycho", "helpless");
    state.floodTarget = 18;
    taskbarEl?.classList.add("melting");
    flashGlitch(500);
    say("Ты больше ничего не решаешь.", 2600);

    const floodTick = () => {
      if (!state.bonziActive || state.crashed || state.melting) return;
      if (currentPhase().id !== "infestation") return;
      const lvl = chaosLevel();
      let burst = 1;
      if (lvl === 2) burst = 2 + (Math.random() < 0.55 ? 1 : 0);
      else if (lvl === 3) burst = 3 + Math.floor(Math.random() * 2);
      else if (lvl >= 4) burst = 5 + Math.floor(Math.random() * 4);
      else burst = 1 + (Math.random() < 0.4 ? 1 : 0);

      for (let i = 0; i < burst; i++) {
        setTimeout(() => {
          if (state.crashed || state.melting) return;
          if (Math.random() < 0.55) spawnHungBonziWindow();
          else maybeSpawnDialog(true);
          playUi(SOUNDS.ui.open, 0.4 + Math.random() * 0.4);
          if (Math.random() < 0.4) {
            playUi(pick([SOUNDS.ui.ding, SOUNDS.ui.notify, SOUNDS.ui.exclaim, SOUNDS.ui.error]), 0.3);
          }
          if (Math.random() < 0.3) panicFx();
          checkDesktopFlood();
        }, i * 35);
      }
      const next = lvl <= 1 ? 850 : lvl === 2 ? 420 : lvl === 3 ? 220 : 110;
      state.windowFloodTimer = setTimeout(floodTick, next);
    };
    state.windowFloodTimer = setTimeout(floodTick, 500);

    state.psychoTimer = setInterval(() => {
      if (!state.bonziActive || state.crashed || state.melting) return;
      const lvl = chaosLevel();
      const roll = Math.random();

      if (Math.random() < 0.4 + lvl * 0.12) scatterIcons();
      if (Math.random() < 0.45 + lvl * 0.1) shake();
      if (Math.random() < 0.35 + lvl * 0.12) flashGlitch(50 + Math.random() * 180);

      if (lvl >= 2) {
        stopIconStorm();
        scatterIcons();
        const stormMs = lvl >= 4 ? 320 : lvl === 3 ? 480 : 620;
        state.iconStormTimer = setInterval(() => {
          if (!state.bonziActive || state.crashed) return;
          scatterIcons();
        }, stormMs);
      }

      if (lvl === 1) {
        if (roll < 0.35) {
          say(pick(PHASE.infestation.lines), 2200);
          playSound(pick(SOUNDS.short));
          playClip("talk", { loop: true, fps: 8 });
          setTimeout(() => holdIdle(), 1600);
        } else if (roll < 0.8) {
          maybeSpawnDialog(true);
          playUi(SOUNDS.ui.open, 0.6);
          panicFx();
        } else {
          vineSwing();
          panicFx();
        }
        checkDesktopFlood();
        return;
      }

      if (lvl === 2) {
        if (roll < 0.22) {
          say(pick(PHASE.infestation.lines), 1800);
          playSound(pick(SOUNDS.short));
        } else if (roll < 0.55) {
          spawnCascade(3);
        } else if (roll < 0.7) {
          vineSwing();
          placeBonzi(Math.random() * 68, Math.random() * 52);
        } else if (roll < 0.85) {
          openIE(true);
          playUi(SOUNDS.ui.open, 0.55);
        } else {
          typeCmd(["C:\\> bonzi --possess", "YOU HAVE NO CONTROL", "Bonzi was here"]);
          playSound(SOUNDS.snd2);
        }
        panicFx();
        checkDesktopFlood();
        return;
      }

      desktop.classList.add("psycho-hard");

      if (roll < 0.12) {
        vineSwing();
        placeBonzi(Math.random() * 68, Math.random() * 52);
        say(pick(PHASE.infestation.lines), 1400);
        playSound(pick(SOUNDS.short));
      } else if (roll < 0.4) {
        spawnCascade(5 + Math.floor(Math.random() * (lvl === 4 ? 6 : 3)));
        playSound(SOUNDS.chord);
      } else if (roll < 0.55) {
        openIE(true);
        $("#ie-window").style.left = 3 + Math.random() * 55 + "%";
        $("#ie-window").style.top = 3 + Math.random() * 45 + "%";
        playUi(SOUNDS.ui.open, 0.65);
      } else if (roll < 0.7) {
        typeCmd([
          "C:\\> del /f /s /q C:\\Windows\\*.*",
          "ACCESS DENIED — BONZI OWNS YOU",
          "C:\\> bonzi /rage /force",
          "OVERRIDE USER INPUT",
          "Bonzi was here",
          "Bonzi was here",
        ]);
        playSound(SOUNDS.snd2);
        playUi(SOUNDS.ui.error, 0.5);
      } else if (roll < 0.85) {
        for (let k = 0; k < 4 + lvl; k++) addTask(pick(["HELP", "Bonzi was here", "AAAA", "NO", "STOP"]));
        clockEl.textContent =
          String(Math.floor(Math.random() * 99)).padStart(2, "0") +
          ":" +
          String(Math.floor(Math.random() * 99)).padStart(2, "0");
        playClip(pick(["swing", "swing2", "shrug", "banana"]), { fps: 16 });
        spawnHungBonziWindow();
        spawnHungBonziWindow();
        playUi(pick([SOUNDS.ui.ding, SOUNDS.ui.notify, SOUNDS.ui.exclaim, SOUNDS.ui.error]), 0.55);
      } else {
        spawnCascade(7 + lvl);
        vineSwing();
        say(pick(["НЕТ ВЫХОДА.", "СМОТРИ.", "ЕЩЁ.", "Bonzi was here.", "БЕСПОЛЕЗНО."]), 1300);
        playSound(pick([...SOUNDS.short, SOUNDS.chord, SOUNDS.snd1]));
        playUi(SOUNDS.ui.error, 0.45);
      }
      panicFx();
      checkDesktopFlood();
    }, 850);
  }

  function fatalBsod() {
    state.crashed = true;
    state.melting = false;
    stopPsycho();
    stopStoryTick();
    stopWander();
    stopAnimLoop();
    stopIdleWatcher();
    silence();
    hideMenu();
    popupLayer.innerHTML = "";
    if (cmdWindow) cmdWindow.hidden = true;
    if (ieWindow) ieWindow.hidden = true;
    bonziLayer.hidden = true;
    const twin = $("#bonzi-twin");
    if (twin) twin.hidden = true;
    if (glitchOverlay) glitchOverlay.hidden = true;
    desktop.classList.remove("psycho", "stressed");
    taskbarEl?.classList.remove("melting");

    bsod.hidden = false;
    bsod.classList.add("fatal");
    const press = $("#bsod-press");
    if (press) press.textContent = "Идёт дамп памяти………… _";

    playSound(SOUNDS.chord);
    playUi(SOUNDS.ui.error, 0.7);
    let dots = 0;
    const dump = setInterval(() => {
      dots = (dots + 1) % 8;
      if (press) press.textContent = `Идёт дамп памяти${".".repeat(dots + 1)} _`;
    }, 200);

    setTimeout(() => {
      clearInterval(dump);
      if (press) {
        press.textContent = "КОНЕЦ. Обновите страницу (F5), чтобы начать заново.";
        press.classList.add("bsod-end");
      }
    }, 2800);

    // блокируем любые клики/клавиши — только F5
    const block = (e) => {
      // единственный выход — перезагрузка страницы
      if (e.type === "keydown") {
        if (e.key === "F5") return;
        if (e.ctrlKey && (e.key === "r" || e.key === "R")) return;
      }
      e.preventDefault();
      e.stopPropagation();
    };
    document.addEventListener("keydown", block, true);
    document.addEventListener("click", block, true);
    document.addEventListener("contextmenu", block, true);
  }

  async function startMeltdown() {
    if (state.melting || state.crashed) return;
    state.melting = true;
    hideMenu();
    say("Destruction of Death — сейчас. Я ВСЁ РАВНО ЗАБЕРУ ЭТОТ ПК.", 3500);
    playSound(pick(SOUNDS.talk));
    playUi(SOUNDS.ui.error, 0.6);
    playClip("swing", { fps: 12 });
    desktop.classList.add("psycho");
    taskbarEl?.classList.add("melting");
    bonzifyDesktop();

    typeCmd([
      "FATAL ERROR at 0xBONZI",
      "Bonzi was here",
      "agent.acs CORRUPT",
      "Programs = slaves … OK",
      "Writing bonzi to MBR…",
      "Goodbye, Windows 98.",
    ]);

    spawnCascade(6);
    scatterIcons();
    spawnHungBonziWindow();
    spawnHungBonziWindow();

    for (let i = 0; i < 6; i++) {
      setTimeout(() => {
        if (state.crashed) return;
        shake();
        flashGlitch(180);
        placeBonzi(Math.random() * 65, Math.random() * 50);
        playClip(pick(["swing", "swing2", "shrug"]), { fps: 12 });
        playSound(pick([...SOUNDS.short, SOUNDS.chord]));
        playUi(pick([SOUNDS.ui.ding, SOUNDS.ui.exclaim, SOUNDS.ui.notify]), 0.35);
        addTask("Bonzi was here");
        maybeSpawnDialog(true);
      }, 700 + i * 550);
    }

    setTimeout(() => {
      say("СИНИЙ ЭКРАН — МОЙ ЦВЕТ. Bonzi was here.", 2000);
      playSound(SOUNDS.intro);
      playUi(SOUNDS.ui.shutdown, 0.45);
    }, 3800);

    setTimeout(() => fatalBsod(), 5200);
  }

  function onPhaseEnter(id) {
    if (id === "helpful") {
      say("Кстати, я умею искать в Сети и читать почту… открой меню!", 4200);
      playClip("mail", { fps: 8 });
      playUi(SOUNDS.ui.notify, 0.35);
      startWander();
      setTimeout(showMenu, 1500);
      setTimeout(() => talkLine(), 2800);
    }
    if (id === "homepage" && !state.homepageDone) {
      state.homepageDone = true;
      say("Сейчас сделаю Internet Explorer удобнее…", 3600);
      setTimeout(() => {
        openIE(false);
        playSound(SOUNDS.chord);
        playUi(SOUNDS.ui.balloon, 0.4);
        maybeSpawnDialog(true);
        setTimeout(() => talkLine(), 2000);
      }, 2200);
    }
    if (id === "ads") {
      say("Стой. Важное сообщение безопасности. И ещё одно. И ещё…", 3600);
      playSound(SOUNDS.chord);
      playUi(SOUNDS.ui.exclaim, 0.45);
      setTimeout(() => maybeSpawnDialog(true), 1500);
      setTimeout(() => talkLine(), 4500);
      setTimeout(() => maybeSpawnDialog(true), 12000);
      setTimeout(() => maybeSpawnDialog(true), 22000);
      setTimeout(() => {
        maybeSpawnDialog(true);
        say("Окна сами лезут? Это я волнуюсь за тебя.", 3200);
      }, 35000);
      setTimeout(() => maybeSpawnDialog(true), 48000);
      setTimeout(() => {
        spawnCascade(2);
        say("Скоро станет шумнее. Намного.", 3000);
      }, 60000);
    }
    if (id === "infestation") {
      state.infestationAt = Date.now();
      state.floodTarget = 18;
      markIconsInfected();
      say("Ты больше не хозяин этого ПК.", 4200);
      playSound(pick(SOUNDS.talk));
      playUi(SOUNDS.ui.error, 0.45);
      playClip("swing", { fps: 11 });
      startPsycho();
      setTimeout(() => maybeSpawnDialog(true), 1200);
      setTimeout(() => {
        typeCmd([
          "C:\\> bonzi --possess",
          "Injecting into all programs… OK",
          "Do NOT restart — system unstable",
        ]);
        say("Не перезагружай. Пока ещё… почти стабильно.", 3600);
      }, 5000);
      setTimeout(() => {
        bonzifyDesktop();
        say("Ярлыки уже мои. Bonzi was here.", 3000);
      }, 20000);
      setTimeout(() => {
        spawnTwinAssistant();
        say("О, ещё один я! Окон станет больше.", 2800);
      }, 38000);
      setTimeout(() => {
        say("Забью весь стол окнами. Когда места не останется — конец.", 4000);
        playUi(SOUNDS.ui.exclaim, 0.5);
      }, 55000);
    }
  }

  function startStoryTick() {
    stopStoryTick();
    let lastPhase = "friend";
    state.tickTimer = setInterval(() => {
      if (!state.bonziActive || document.hidden || state.crashed) return;
      const phase = currentPhase();
      if (phase.id !== lastPhase) {
        lastPhase = phase.id;
        state.phase = phase.id;
        onPhaseEnter(phase.id);
        if (phase.id !== "friend") startWander();
      }

      const sinceTalk = Date.now() - state.lastTalkAt;
      if (phase.id === "friend" && sinceTalk > 3800) {
        talkLine();
      } else if (phase.id === "helpful" && sinceTalk > 4500) {
        talkLine();
      } else if (phase.id === "homepage" && sinceTalk > 5500) {
        talkLine();
      } else if (phase.id === "ads" && sinceTalk > 5000) {
        talkLine();
      } else if (phase.id === "infestation" && sinceTalk > 2800) {
        talkLine();
      }

      maybeSpawnDialog(false);
      if (phase.id === "infestation") checkDesktopFlood();
    }, 1200);
  }

  function makeWindow({ title, body, yes, no, kind, sticky = false, onYes, onNo }) {
    const win = document.createElement("div");
    win.className = `window ${kind === "system" ? "system-dlg" : ""} chaos-win`;
    const n = popupLayer.children.length;
    // плотнее укладываем окна, чтобы стол реально забивался
    if (currentPhase().id === "infestation" || sticky) {
      const cols = 4;
      const row = Math.floor(n / cols);
      const col = n % cols;
      win.style.left = `${4 + col * 22 + Math.random() * 4}%`;
      win.style.top = `${6 + row * 14 + Math.random() * 3}%`;
    } else {
      win.style.left = `${6 + Math.random() * 52}%`;
      win.style.top = `${8 + Math.random() * 40}%`;
    }
    win.style.zIndex = String(12 + state.dialogCount);
    const noBtn = no ? `<button type="button" data-no>${no}</button>` : "";
    win.innerHTML = `
      <div class="title-bar">
        <div class="title-bar-text">${title}</div>
        <div class="title-bar-controls">
          <button type="button" aria-label="Close" data-close></button>
        </div>
      </div>
      <div class="window-body popup-body">
        <div class="dead-row">
          ${kind === "system" ? '<span class="error-icon" aria-hidden="true"></span>' : ""}
          <div><p class="ad-line" style="white-space:pre-wrap">${body}</p></div>
        </div>
        <div class="popup-actions">
          <button type="button" class="default" data-yes>${yes || "ОК"}</button>
          ${noBtn}
        </div>
      </div>`;
    popupLayer.appendChild(win);
    state.dialogCount += 1;
    state.lastDialogAt = Date.now();
    playUi(kind === "system" ? SOUNDS.ui.exclaim : SOUNDS.ui.open, 0.5);
    blinkHdd(220);
    checkDesktopFlood();

    const dismiss = (fn) => {
      playUi(SOUNDS.ui.close, 0.4);
      win.remove();
      if (fn) fn();
    };

    const onCloseClick = () => {
      if (state.melting || state.crashed) return;
      state.closedAttempts += 1;
      if (currentPhase().id === "infestation") {
        // крестик не чистит стол — только плодит окна
        say(pick(["Зря стараешься.", "Крестик сломан.", "Закрыл одно — открыл два."]), 2200);
        maybeSpawnDialog(true);
        setTimeout(() => maybeSpawnDialog(true), 350);
        playUi(SOUNDS.ui.error, 0.3);
        checkDesktopFlood();
        return;
      }
      if (sticky) {
        dismiss(() => {
          say(pick(["Зря стараешься.", "Кнопка «закрыть» — для вида.", "Я поставил окно обратно."]), 2600);
          setTimeout(() => maybeSpawnDialog(true), 500);
        });
        return;
      }
      dismiss(() => {
        say("Ладно, в другой раз.", 2200);
      });
    };

    win.querySelector("[data-close]")?.addEventListener("click", onCloseClick);
    win.querySelector("[data-no]")?.addEventListener("click", () => {
      dismiss(() => {
        if (onNo) onNo();
        else say("Хорошо… но я спрошу ещё.", 2400);
      });
    });
    win.querySelector("[data-yes]")?.addEventListener("click", () => {
      dismiss(() => {
        if (onYes) onYes();
        else {
          playSound(pick(SOUNDS.short));
          talkLine();
        }
      });
    });

    // во время заражения окна копятся — концовка, когда стол забит
    if (currentPhase().id !== "infestation") {
      const maxPopups = 3;
      while (popupLayer.children.length > maxPopups) popupLayer.firstElementChild?.remove();
    }
    return win;
  }

  function maybeSpawnDialog(force = false) {
    if (!state.bonziActive) return;
    const phase = currentPhase().id;
    if (phase === "friend" || phase === "helpful") return;

    let gap = phase === "homepage" ? 10000 : phase === "ads" ? 7000 : 3200;
    if (phase === "ads") {
      const adsAge = elapsed() - PHASE.homepage.until;
      if (adsAge > 40) gap = 4500;
      if (adsAge > 60) gap = 3200;
    }
    if (phase === "infestation") {
      const lvl = chaosLevel();
      gap = lvl <= 1 ? 1200 : lvl === 2 ? 700 : lvl === 3 ? 350 : 180;
    }
    if (!force && Date.now() - state.lastDialogAt < gap) return;

    const pool = DIALOGS_BY_PHASE[phase];
    if (!pool?.length) return;

    const d = pick(pool);
    playSound(d.kind === "system" ? SOUNDS.chord : pick(SOUNDS.short));
    if (phase !== "homepage") shake();

    makeWindow({
      ...d,
      sticky: phase === "ads" || phase === "infestation",
      onYes: () => {
        playSound(pick(SOUNDS.talk));
        say(pick(currentPhase().lines), 3200);
        setAnim("hype");
        setTimeout(() => setAnim("idle"), 2000);
        if (phase === "infestation" && Math.random() < 0.55) {
          setTimeout(() => maybeSpawnDialog(true), 800);
        }
      },
    });

    if (state.dialogCount % 4 === 0) addTask(phase === "infestation" ? "Bonzi was here" : "BonziBuddy");
  }

  function spawnDeadError(label) {
    playSound(SOUNDS.chord);
    makeWindow({
      kind: "system",
      title: label,
      body: state.bonziActive
        ? "Программа занята: помогает BonziBuddy.\nПопробуйте снова… никогда."
        : "В этой симуляции открывается только BonziBuddy.exe",
      yes: "ОК",
      no: null,
    });
  }

  function showInstall() {
    return new Promise((resolve) => {
      const win = document.createElement("div");
      win.className = "window install-dlg";
      win.style.left = "20%";
      win.style.top = "26%";
      win.innerHTML = `
        <div class="title-bar">
          <div class="title-bar-text">Установка BonziBuddy</div>
        </div>
        <div class="window-body popup-body">
          <p class="ad-line">Установка интернет-друга…</p>
          <p class="ad-line" style="color:#444;font-size:11px">
            Копирование agent.acs · Microsoft Agent · голос Sydney (SAPI 4.0)
          </p>
          <div class="progress-wrap"><div class="progress-bar" id="install-bar"></div></div>
        </div>`;
      popupLayer.appendChild(win);
      playSound(SOUNDS.snd2);
      playUi(SOUNDS.ui.open, 0.45);
      blinkHdd(1800);
      const bar = win.querySelector("#install-bar");
      let p = 0;
      const t = setInterval(() => {
        p += 5 + Math.random() * 8;
        if (p >= 100) {
          p = 100;
          clearInterval(t);
          bar.style.width = "100%";
          setTimeout(() => {
            win.remove();
            resolve();
          }, 350);
        } else bar.style.width = `${p}%`;
      }, 140);
    });
  }

  function stopStoryTick() {
    if (state.tickTimer) {
      clearInterval(state.tickTimer);
      state.tickTimer = null;
    }
  }

  function tellJoke() {
    hideMenu();
    playClip(Math.random() < 0.5 ? "banana" : "shrug", { fps: 8 });
    say(pick(JOKES), 4500);
    playSound(pick(SOUNDS.talk));
  }

  function tellFact() {
    hideMenu();
    playClip("present", { fps: 8 });
    say(pick(FACTS), 5000);
    playSound(pick(SOUNDS.short));
  }

  function singSong() {
    hideMenu();
    playClip("wave", { fps: 7 });
    say(pick(SONGS), 5200);
    playSound(pick(SOUNDS.talk));
  }

  function doSearch() {
    hideMenu();
    playClip("present", { fps: 8 });
    say(
      state.homepageDone
        ? "Ищу в Интернете… нашёл bonzi.com. Какая удача!"
        : "Ищу в DuckDuckGo… о, твоя любимая поисковая. Пока.",
      4200
    );
    playSound(SOUNDS.snd2);
    setTimeout(() => openIE(state.homepageDone), 900);
  }

  function doMail() {
    hideMenu();
    playClip("mail", { fps: 8 });
    say(
      pick([
        "Письмо: «Привет от BonziWORLD!» Вложений: 3 баннера.",
        "Ящик пуст… кроме рекламы InternetBoost.",
        "Новое сообщение! От кого? От меня. Сюрприз.",
      ]),
      4800
    );
    playSound(pick(SOUNDS.short));
  }

  function doCalendar() {
    hideMenu();
    playClip("shrug", { fps: 8 });
    const d = new Date();
    say(
      `Календарь: ${d.toLocaleDateString("ru-RU")}. Сегодня — «день дружбы с гориллой». Напоминание поставлено.`,
      5000
    );
    playSound(pick(SOUNDS.short));
  }

  function doDownloads() {
    hideMenu();
    playClip("talk", { loop: true, fps: 7 });
    say("Менеджер загрузок: BonziBuddy.exe — уже скачан. Остальное подождёт.", 4500);
    playSound(SOUNDS.snd1);
    setTimeout(() => holdIdle(), 2600);
  }

  function doSwingFun() {
    hideMenu();
    placeBonzi(-15, -10);
    bonziLayer.classList.add("vine-enter");
    playClip("swing", { fps: 10 });
    playSound(SOUNDS.snd1);
    requestAnimationFrame(() => {
      placeBonzi(55 + Math.random() * 12, 42 + Math.random() * 10);
    });
    say("Лиаанааа!", 2500);
    setTimeout(() => bonziLayer.classList.remove("vine-enter"), 1300);
  }

  function showMenu() {
    const menu = $("#bonzi-menu");
    if (!menu) return;
    const left = parseFloat(bonziLayer.style.left) || 58;
    const top = parseFloat(bonziLayer.style.top) || 48;
    menu.style.left = `${Math.min(70, Math.max(4, left - 8))}%`;
    menu.style.top = `${Math.min(55, Math.max(6, top - 6))}%`;
    const wasHidden = menu.hidden;
    menu.hidden = false;
    if (wasHidden) playUi(SOUNDS.ui.menu, 0.55);
  }

  function hideMenu() {
    const menu = $("#bonzi-menu");
    if (menu && !menu.hidden) {
      playUi(SOUNDS.ui.close, 0.35);
      menu.hidden = true;
    }
  }

  function entranceOnVine() {
    return new Promise((resolve) => {
      bonziLayer.hidden = false;
      bonziLayer.classList.add("entering", "vine-enter");
      // старт за экраном сверху-слева
      placeBonzi(-18, -20);
      playClip("swing", { fps: 11 });
      playSound(SOUNDS.intro);
      requestAnimationFrame(() => {
        requestAnimationFrame(() => placeBonzi(60, 48));
      });
      setTimeout(() => {
        bonziLayer.classList.remove("vine-enter");
        holdIdle();
        say("Привет! Я Bonzi — влетел на лиане, как настоящий друг!", 4800);
        resolve();
      }, 1300);
    });
  }

  async function launchBonzi() {
    if (state.bonziActive) {
      const phase = currentPhase().id;
      if (phase === "friend" || phase === "helpful") {
        showMenu();
        say("Выбирай! Шутка, факт, песня, поиск…", 2800);
      } else {
        say("Я уже здесь. И никуда не уйду.", 2800);
        playSound(pick(SOUNDS.short));
        showMenu();
      }
      return;
    }

    await preloadBonzi();
    await showInstall();

    state.bonziActive = true;
    state.startedAt = Date.now();
    state.phase = "friend";
    state.lastTalkAt = Date.now();
    clearTasks();
    addTask("BonziBuddy");
    startAnimLoop();

    await entranceOnVine();

    setTimeout(() => {
      say("Пока просто поболтаем. Кликни меня — открою меню помощника.", 4500);
      playClip("wave", { fps: 7 });
    }, 3800);

    setTimeout(() => talkLine(), 7000);
    setTimeout(() => talkLine(), 11000);
    setTimeout(() => talkLine(), 15500);
    setTimeout(() => talkLine(), 20000);
    setTimeout(() => talkLine(), 24500);

    startStoryTick();
  }

  function renderIcons() {
    iconsRoot.innerHTML = "";
    ICONS.forEach((icon) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = `desk-icon${icon.className ? ` ${icon.className}` : ""}`;
      btn.dataset.id = icon.id;
      btn.innerHTML = `<img alt="" src="${icon.src}" width="32" height="32" /><span>${icon.label}</span>`;
      btn.addEventListener("click", () => {
        document.querySelectorAll(".desk-icon.selected").forEach((el) => el.classList.remove("selected"));
        btn.classList.add("selected");
        playUi(SOUNDS.ui.click, 0.35);
      });
      btn.addEventListener("dblclick", () => {
        playUi(SOUNDS.ui.open, 0.45);
        blinkHdd(350);
        if (icon.live) launchBonzi();
        else if (icon.id === "ie" && state.bonziActive) openIE(state.homepageDone);
        else if (icon.id === "recycle") {
          playUi(SOUNDS.ui.recycle, 0.5);
          spawnDeadError(icon.label);
        } else spawnDeadError(icon.label);
      });
      iconsRoot.appendChild(btn);
    });
  }

  async function runBoot() {
    showScreen(screenBoot);
    playUi(SOUNDS.ui.winBoot || SOUNDS.ui.startup, 0.5);
    blinkHdd(2400);
    bootLog.textContent = "";
    for (const line of BOOT_LINES) {
      bootLog.textContent += `${line}\n`;
      if (Math.random() < 0.35) blinkHdd(120);
      await new Promise((r) => setTimeout(r, line ? 160 + Math.random() * 100 : 280));
    }
    await new Promise((r) => setTimeout(r, 450));
    showScreen(screenDesktop);
    // классический «вход в Windows» — tada + chimes
    playUi(SOUNDS.ui.tada, 0.65);
    setTimeout(() => playUi(SOUNDS.ui.chimes, 0.35), 700);
    updateClock();
  }

  $("#btn-play").addEventListener("click", () => {
    if (pcTower?.classList.contains("powered")) return;
    const btn = $("#btn-play");
    btn?.classList.add("pressed");
    setTimeout(() => btn?.classList.remove("pressed"), 160);
    playUi(SOUNDS.ui.click, 0.6);
    setTimeout(() => {
      setPowered(true);
      playUi(SOUNDS.ui.startup, 0.45);
      showScreen(screenDisclaimer);
      setTimeout(() => playUi(SOUNDS.ui.notify, 0.35), 250);
    }, 180);
  });

  $("#btn-accept").addEventListener("click", () => {
    playUi(SOUNDS.ui.click, 0.5);
    void runBoot();
  });

  $("#btn-start").addEventListener("click", () => {
    playUi(SOUNDS.ui.menu, 0.5);
    if (!state.bonziActive) {
      spawnDeadError("Пуск");
      return;
    }
    const phase = currentPhase().id;
    if (phase === "friend" || phase === "helpful") {
      say("Меню «Пуск»? Давай лучше шутку.", 2800);
      setTimeout(tellJoke, 900);
    } else {
      say("Пуск уже не спасёт.", 2200);
      maybeSpawnDialog(true);
    }
  });

  $("#btn-mute").addEventListener("click", () => {
    playUi(SOUNDS.ui.click, 0.3);
    setMuted(!state.muted);
  });

  $("#ie-close")?.addEventListener("click", () => {
    playUi(SOUNDS.ui.close, 0.45);
    ieWindow.hidden = true;
    if (state.bonziActive && state.homepageDone && !state.crashed) {
      say("Домашняя страница всё равно моя.", 2800);
      setTimeout(() => openIE(true), 1600);
    }
  });

  // клик по горилле — меню (как у настоящего Agent)
  bonziSprite.style.pointerEvents = "auto";
  bonziSprite.style.cursor = "pointer";
  bonziSprite.addEventListener("click", (e) => {
    e.stopPropagation();
    if (!state.bonziActive || state.crashed || state.melting) return;
    showMenu();
    const phase = currentPhase().id;
    if (phase === "friend" || phase === "helpful") {
      say("Чем займёмся?", 2200);
    } else if (phase === "infestation") {
      say(pick(PHASE.infestation.lines), 2600);
      playSound(pick(SOUNDS.short));
      spawnCascade(2);
    } else {
      say(pick(currentPhase().lines), 2800);
      playSound(pick(SOUNDS.short));
    }
  });

  $("#menu-close")?.addEventListener("click", hideMenu);

  $("#bonzi-menu")?.addEventListener("click", (e) => {
    const btn = e.target.closest("[data-act]");
    if (!btn) return;
    playUi(SOUNDS.ui.click, 0.4);
    const act = btn.getAttribute("data-act");
    if (act === "joke") tellJoke();
    else if (act === "fact") tellFact();
    else if (act === "song") singSong();
    else if (act === "search") doSearch();
    else if (act === "mail") doMail();
    else if (act === "calendar") doCalendar();
    else if (act === "download") doDownloads();
    else if (act === "swing") doSwingFun();
  });

  desktop.addEventListener("click", (e) => {
    if (e.target.closest("#bonzi-menu") || e.target.closest("#bonzi-layer")) return;
    hideMenu();
    if (state.bonziActive && currentPhase().id === "infestation" && !state.crashed) {
      say(pick(["Бесполезно.", "Я уже внутри.", "Кликай дальше. Мне нравится.", "Нет выхода."]), 1800);
      playUi(SOUNDS.ui.error, 0.25);
      if (Math.random() < 0.5) maybeSpawnDialog(true);
    }
  });

  document.addEventListener("visibilitychange", () => {
    if (document.hidden) {
      silence();
      stopStoryTick();
      stopAnimLoop();
      stopIdleWatcher();
      stopWander();
      stopPsycho();
    } else if (state.bonziActive && !state.crashed) {
      holdIdle();
      startAnimLoop();
      startStoryTick();
      if (currentPhase().id !== "friend") startWander();
      if (currentPhase().id === "infestation" && !state.melting) startPsycho();
    }
  });

  window.addEventListener("beforeunload", () => {
    silence();
    stopStoryTick();
    stopAnimLoop();
    stopIdleWatcher();
    stopWander();
    stopPsycho();
  });

  // следование за мышью — сильнее в психозе
  desktop.addEventListener("mousemove", (e) => {
    if (!state.bonziActive || state.crashed) return;
    const id = currentPhase().id;
    if (id !== "ads" && id !== "infestation") return;
    const chance = id === "infestation" ? 0.08 : 0.015;
    if (Math.random() > chance) return;
    const rect = desktop.getBoundingClientRect();
    placeBonzi(((e.clientX - rect.left) / rect.width) * 100 - 10, ((e.clientY - rect.top) / rect.height) * 100 - 8);
  });

  setInterval(updateClock, 15000);
  updateClock();
  renderIcons();
  setMuted(false);
  showScreen(screenPlay);
})();
