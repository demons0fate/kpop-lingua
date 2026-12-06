/* ====== K-POP LINGUA 2.0 (v38): ПОСЛОЙНЫЙ 2D-АВАТАР 500x500 (10 ЦВЕТОВ ВОЛОС + 12 ПРИЧЁСОК) ====== */
(function () {
  /* ====== 1. ГЕРОИ LUNA4, СЮЖЕТНАЯ СОЦСЕТЬ, УРОВНИ И ЛИГИ ====== */
  const HEROES = [
    { id: 'mina', name: 'Мина', role: 'Лидер • LUNA4', color: '#D97742', bg: '#FDE8D8', hair: '#4A352C', outfit: '#3D312A', img: 'img/chars/mina.webp', initial: 'М', away: '☕ Мина зашла за айс-латте • скоро напишет' },
    { id: 'yuna', name: 'Юна',  role: 'Макнэ • LUNA4', color: '#52A368', bg: '#E3F3E8', hair: '#2B211E', outfit: '#52A368', img: 'img/chars/yuna.webp', initial: 'Ю', away: '💃 Юна в танцевальном зале • скоро напишет' },
    { id: 'kai',  name: 'Кай',  role: 'Продюсер • LUNA4', color: '#5B7C99', bg: '#E3EDF5', hair: '#3B2F2F', outfit: '#5B7C99', img: 'img/chars/kai.webp', initial: 'К', away: '🎧 Кай сводит новый бит • скоро напишет' },
    { id: 'sora', name: 'Сора', role: 'Вокал • LUNA4', color: '#B56576', bg: '#F7E4E8', hair: '#5C3A42', outfit: '#B56576', img: 'img/chars/sora.webp', initial: 'С', away: '🎙️ Сора сейчас на распевке • скоро напишет' }
  ];

  /* Сюжетные сторис: открываются по мере прохождения уроков */
  const FALLBACK_STORIES = [
    { id: 'st-mina-1', charId: 'mina', unlockLesson: 0, tag: 'Сонсу-дон • Утро', bg: 'linear-gradient(160deg,#4A352C,#261B16)', title: 'Добро пожаловать в LUNA4!', text: 'Привет! В Корее при встрече с друзьями говорят короткое 안녕, а в конце вежливых фраз почти всегда звучит 요.', phraseKr: '안녕! 화이팅!', phraseTr: '[ан-нён! файтин!]', phraseRu: 'Привет! Вперёд!', file: 'audio/annyeong.mp3' },
    { id: 'st-yuna-1', charId: 'yuna', unlockLesson: 0, tag: 'Хондэ • Кофейня', bg: 'linear-gradient(160deg,#35523D,#1D2E22)', title: 'Айс-американо даже зимой', text: 'В Сеуле шутят «얼죽아» — «замёрзну, но буду пить холодный американо». Кофе здесь главный спутник репетиций!', phraseKr: '커피 최고!', phraseTr: '[кхо-пхи чхве-го!]', phraseRu: 'Кофе — супер!', file: 'audio/keopi.mp3' },
    { id: 'st-kai-1',  charId: 'kai',  unlockLesson: 1, tag: 'Ночная студия', bg: 'linear-gradient(160deg,#2F4156,#19232E)', title: 'Что кричат, когда трек удался?', text: 'Когда на записи получается идеальный дубль, вся студия в один голос кричит 대박! Запомни это слово.', phraseKr: '대박!', phraseTr: '[тэ-бак!]', phraseRu: 'Вау / Супер!', file: 'audio/daebak.mp3' },
    { id: 'st-sora-1', charId: 'sora', unlockLesson: 2, tag: 'Закулисье шоу', bg: 'linear-gradient(160deg,#5C3340,#2B171E)', title: 'Главная фраза фансайнов', text: 'После концертов мы всегда говорим фанатам 고마워 — тёплое дружеское «спасибо».', phraseKr: '고마워!', phraseTr: '[ко-ма-во!]', phraseRu: 'Спасибо!', file: 'audio/gomawo.mp3' },
    { id: 'st-mina-2', charId: 'mina', unlockLesson: 4, tag: 'Репетиционный зал', bg: 'linear-gradient(160deg,#5E3A24,#2B1A10)', title: 'Секрет беглого чтения', text: 'Ты уже прошёл половину первого блока! Скоро разберём патчим — и ты сможешь читать названия всех K-pop песен.', phraseKr: '노래 최고!', phraseTr: '[но-рэ чхве-го!]', phraseRu: 'Песня — супер!', file: 'audio/norae.mp3' }
  ];

  /* Посты в ленте */
  const SOCIAL_POSTS = [
    {
      id: 'post-news-1', charId: 'mina', unlockLesson: 0, isNews: true,
      place: 'Сеул • Офис LUNA4', time: 'Новость', badge: 'ОБНОВЛЕНИЕ 2.0',
      polaroidTitle: 'K-POP LINGUA 2.0', polaroidSub: 'SEONGSU LATTE EDITION', polaroidIcon: '☕', polaroidBg: '#F2E8DC',
      text: 'Добро пожаловать в обновлённый K-Pop Lingua! Новая кофейная палитра, полноэкранные уроки, живые сторис и большой редактор образа. Скоро выйдет Блок 2 (TOPIK I)!',
      kr: '최고!', tr: '[чхве-го]', ru: 'Лучший / Высший класс!', file: 'audio/choego.mp3'
    },
    {
      id: 'post-yuna-1', charId: 'yuna', unlockLesson: 0,
      place: 'Сонсу-дон, Сеул', time: '12 мин назад', badge: 'ЗАКУЛИСЬЕ',
      polaroidTitle: 'SEONGSU CAFE', polaroidSub: 'ICE AMERICANO • L4', polaroidIcon: '🧋', polaroidBg: '#E9F2EA',
      text: 'Заскочили после репетиции в любимую кофейню. Потренируй слово «Кофе» — бариста в Сеуле сразу улыбнётся!',
      kr: '커피', tr: '[кхо-пхи]', ru: 'Кофе', file: 'audio/keopi.mp3'
    },
    {
      id: 'post-kai-1', charId: 'kai', unlockLesson: 2,
      place: 'Студия записи, Каннам', time: '2ч назад', badge: 'СЛЕНГ',
      polaroidTitle: 'MIDNIGHT STUDIO', polaroidSub: 'NEW BEAT • TRACK 02', polaroidIcon: '🎧', polaroidBg: '#E6EEF5',
      text: 'Если в дораме или на шоу кто-то удивляется и переспрашивает — ты точно услышишь это слово:',
      kr: '진짜?', tr: '[чин-чча?]', ru: 'Правда? / Реально?', file: 'audio/jinjja.mp3'
    },
    {
      id: 'post-sora-1', charId: 'sora', unlockLesson: 5,
      place: 'Крыша агентства, Сеул', time: 'Вчера', badge: 'ЛИРИКА',
      polaroidTitle: 'SEOUL NIGHT', polaroidSub: 'ACOUSTIC SESSION', polaroidIcon: '🌙', polaroidBg: '#F4E6EA',
      text: 'Записала акустическую версию новой баллады. Два самых частых слова в K-pop песнях — любовь и звезда:',
      kr: '사랑', tr: '[са-ран]', ru: 'Любовь', file: 'audio/sarang.mp3'
    }
  ];

  /* Личка Bubble */
  const CHAT_SCRIPTS = {
    mina: {
      unlockLesson: 0,
      msgs: [
        '안녕! Как здорово, что ты с нами в LUNA4 🤍',
        'Я буду подсказывать тебе правила и следить за твоим стриком. Попробуй ответить мне на корейском ниже!'
      ],
      replies: [
        { kr: '안녕! 고마워!', tr: '[ан-нён! ко-ма-во!]', ru: 'Привет! Спасибо!', file: 'audio/gomawo.mp3', answer: 'У тебя отлично получается! Жду тебя на следующем треке курса 💪' },
        { kr: '화이팅!', tr: '[файтин!]', ru: 'Вперёд! Удачи!', file: 'audio/fighting.mp3', answer: 'Вот это настрой! Вместе мы быстро разберём весь Хангыль ✨' }
      ]
    },
    yuna: {
      unlockLesson: 0,
      msgs: ['Хей! Я только с репетиции, взяла себе айс-латте ☕ А ты уже знаешь слово 커피?'],
      replies: [
        { kr: '최고!', tr: '[чхве-го!]', ru: 'Супер / Высший класс!', file: 'audio/choego.mp3', answer: 'Обожаю! После урока обязательно попробуй прописи в блокноте ✍️' },
        { kr: '진짜?', tr: '[чин-чча?]', ru: 'Правда?', file: 'audio/jinjja.mp3', answer: 'Ага, в Сеуле без кофе никуда! Удачи в учёбе 🌿' }
      ]
    },
    kai: {
      unlockLesson: 1,
      msgs: ['Йоу! Свожу новый бит в студии. Кстати, помнишь, как по-корейски «Музыка»?'],
      replies: [
        { kr: '음악!', tr: '[ы-мак!]', ru: 'Музыка!', file: 'audio/eumak.mp3', answer: 'Точно! И помни про перенос звука: читается слитно [ы-мак] 🎧' },
        { kr: '대박!', tr: '[тэ-бак!]', ru: 'Вау / Круто!', file: 'audio/daebak.mp3', answer: 'Рад, что зашло! Не сбавляй темп в Лиге 🔥' }
      ]
    },
    sora: {
      unlockLesson: 2,
      msgs: ['Привет ✨ Готовлю новую балладу. Какое корейское слово тебе нравится больше?'],
      replies: [
        { kr: '사랑', tr: '[са-ран]', ru: 'Любовь', file: 'audio/sarang.mp3', answer: 'Классика K-pop! Очень красивое и мягкое слово 💛' },
        { kr: '별', tr: '[пёль]', ru: 'Звезда', file: 'audio/byeol.mp3', answer: 'Очень поэтично! Ты сам сияешь как звезда ⭐' }
      ]
    }
  };

  /* 50 уровней профиля (5 эпох) */
  const EPOCHS = ['Репетиционный зал', 'Инди-лейбл', 'Продюсерский центр', 'Топ-агентство Сеула', 'Мировой стадион'];
  function getStudioLevel(xp) {
    const safeXp = Math.max(0, Number(xp) || 0);
    let lvl = 1;
    for (let L = 2; L <= 50; L++) {
      const need = 120 * (L - 1) + 25 * (L - 1) * (L - 1);
      if (safeXp >= need) lvl = L; else break;
    }
    const curNeed = 120 * (lvl - 1) + 25 * (lvl - 1) * (lvl - 1);
    const nextNeed = lvl < 50 ? 120 * lvl + 25 * lvl * lvl : curNeed;
    const epoch = EPOCHS[Math.min(EPOCHS.length - 1, Math.floor((lvl - 1) / 10))];
    return { lvl, epoch, curNeed, nextNeed, pct: lvl >= 50 ? 100 : Math.min(100, Math.round(((safeXp - curNeed) / Math.max(1, nextNeed - curNeed)) * 100)) };
  }
  window.getStudioLevel = getStudioLevel;

  /* ====== 2. ПОСЛОЙНЫЙ РЕДАКТОР АВАТАРА 500x500 (РЕАЛЬНЫЕ PNG КОЖИ И 12 ПРИЧЁСОК) ====== */
  const AVATAR_OPTS = {
    skin: [
      { id: 'porcelain', label: 'Фарфор', color: '#FDE8D7', price: 0 },
      { id: 'warm',      label: 'Тёплый', color: '#F7D2B8', price: 0 },
      { id: 'peach',     label: 'Персик', color: '#F0BC9A', price: 0 },
      { id: 'honey',     label: 'Мёд',    color: '#D89A72', price: 0 },
      { id: 'espresso',  label: 'Мокко',  color: '#A96F4B', price: 0 }
    ],
    eyes: [
      { id: 'classic', label: 'Классика', price: 0 },
      { id: 'happy',   label: 'Улыбка',   price: 0 },
      { id: 'wink',    label: 'Подмиг',   price: 0 },
      { id: 'sparkle', label: 'Звёзды',   price: 60 }
    ],
   hair: [
      // Двухслойные (front + back)
      { id: 'curly',         label: 'Кудри',         front: 'man_vawes_short_front.svg',    back: 'man_vawes_short_back.svg',    price: 0 },
      { id: 'long_waves',    label: 'Длинные волны', front: 'long_hair_front.svg',          back: 'long_hair_back.svg',          price: 0 },
      { id: 'bob',           label: 'Каре',          front: 'short_hair_front.svg',         back: 'short_hair_back.svg',         price: 0 },
      { id: 'halfup_bun',    label: 'Пучок сверху',  front: 'hair_halfup_bun_front.svg',    back: 'hair_halfup_bun_back.svg',    price: 60 },
      { id: 'medium_parted', label: 'Шторки',        front: 'hair_medium_parted_front.svg', back: 'hair_medium_parted_back.svg', price: 60 },
      { id: 'ponytail',      label: 'Высокий хвост', front: 'long_braid_front.svg',         back: 'long_braid_back.svg',         price: 80 },

      // Однослойные (back: null)
      { id: 'double_buns',   label: 'Два пучка',     front: 'short_bun.svg',                back: null,                          price: 80 },
      { id: 'short_fringe',  label: 'Кроп',          front: 'hair_short_fringe.svg',        back: null,                          price: 0 },
      { id: 'brushed_back',  label: 'Зачёс назад',   front: 'brushed_back_man.svg',         back: null,                          price: 60 },
      { id: 'man_waves',     label: 'Волны',         front: 'man_vawes.svg',                back: null,                          price: 0 },
      { id: 'comma',         label: 'Запятая',       front: 'short_man.svg',                back: null,                          price: 60 },
      { id: 'messy',         label: 'Растрёпанные',  front: 'waves_front.svg',              back: null,                          price: 0 },
    ],
    hairColor: [
      { id: 'hc_espresso', label: 'Эспрессо', color: '#332622', price: 0 },
      { id: 'hc_chestnut', label: 'Каштан',   color: '#6B4433', price: 0 },
      { id: 'hc_caramel',  label: 'Карамель', color: '#B07246', price: 0 },
      { id: 'hc_blonde',   label: 'Блонд',    color: '#E6C280', price: 0 },
      { id: 'hc_ash',      label: 'Пепел',    color: '#8D939E', price: 0 },
      { id: 'hc_cherry',   label: 'Вишня',    color: '#A63446', price: 50 },
      { id: 'hc_sakura',   label: 'Сакура',   color: '#E892A5', price: 60 },
      { id: 'hc_lavender', label: 'Лаванда',  color: '#9B86C4', price: 60 },
      { id: 'hc_mint',     label: 'Мята',     color: '#6BB5A2', price: 60 },
      { id: 'hc_cobalt',   label: 'Кобальт',  color: '#4F72A8', price: 60 }
    ],
    bg: [
      { id: 'latte',  label: 'Латте',       color: '#F2E5D7', price: 0 },
      { id: 'matcha', label: 'Матча',       color: '#DCEEE0', price: 0 },
      { id: 'peach',  label: 'Персик',      color: '#FCE2D2', price: 0 },
      { id: 'sky',    label: 'Сеул Утро',   color: '#DCEAF5', price: 0 },
      { id: 'seoul',  label: 'Ночной Сеул', color: '#2F2D4A', price: 60 }
    ],
    outfit: [
      { id: 'hoodie',   label: 'Худи',        color: '#D97742', price: 0 },
      { id: 'cardigan', label: 'Кардиган',    color: '#52A368', price: 0 },
      { id: 'sweater',  label: 'Свитер',      color: '#5B7C99', price: 0 },
      { id: 'jacket',   label: 'Жакет сцены', color: '#3D312A', price: 120 },
      { id: 'varsity',  label: 'Бомбер L4',   color: '#B56576', price: 140 }
    ],
    acc: [
      { id: 'none',    label: 'Нет',         price: 0 },
      { id: 'clip',    label: 'Заколка',     price: 0 },
      { id: 'glasses', label: 'Очки айдола', price: 80 },
      { id: 'headset', label: 'Гарнитура',   price: 100 },
      { id: 'scarf',   label: 'Шарф Сеула',  price: 90 }
    ]
  };

  function normalizeAvatar(av) {
    return {
      skin: (av && av.skin) || 'porcelain',
      eyes: (av && av.eyes) || 'classic',
      hair: (av && av.hair) || 'waves',
      hairColor: (av && av.hairColor) || 'hc_espresso',
      bg: (av && av.bg) || 'latte',
      outfit: (av && av.outfit) || 'hoodie',
      acc: (av && av.acc) || 'none'
    };
  }

  /* Послойный 2D-рендер 500x500: реальные PNG кожи и причёсок + SVG-слои глаз/одежды/аксессуаров до отрисовки их в PNG */
  function renderAvatarSvg(av, size = 56, isStage = false) {
    const a = normalizeAvatar(av);
    const skin = AVATAR_OPTS.skin.find(x => x.id === a.skin) || AVATAR_OPTS.skin[0];
    const hair = AVATAR_OPTS.hair.find(x => x.id === a.hair) || AVATAR_OPTS.hair[0];
    const bg   = AVATAR_OPTS.bg.find(x => x.id === a.bg) || AVATAR_OPTS.bg[0];
    const out  = AVATAR_OPTS.outfit.find(x => x.id === a.outfit) || AVATAR_OPTS.outfit[0];

    /* Глаза + брови + улыбка в координатах 500x500 (центр лица x=250, глаза y=242, рот y=300) */
    let eyesSvg = `
      <path d="M196 218 Q212 211 228 217" fill="none" stroke="#4A352C" stroke-width="5" stroke-linecap="round"/>
      <path d="M272 217 Q288 211 304 218" fill="none" stroke="#4A352C" stroke-width="5" stroke-linecap="round"/>
      <ellipse cx="212" cy="244" rx="11" ry="13" fill="#3D312A"/>
      <circle cx="208" cy="239" r="3.6" fill="#FFFFFF"/>
      <ellipse cx="288" cy="244" rx="11" ry="13" fill="#3D312A"/>
      <circle cx="284" cy="239" r="3.6" fill="#FFFFFF"/>`;
    if (a.eyes === 'happy') {
      eyesSvg = `
        <path d="M195 216 Q212 208 229 215" fill="none" stroke="#4A352C" stroke-width="5" stroke-linecap="round"/>
        <path d="M271 215 Q288 208 305 216" fill="none" stroke="#4A352C" stroke-width="5" stroke-linecap="round"/>
        <path d="M194 248 Q212 228 230 248" fill="none" stroke="#3D312A" stroke-width="7.5" stroke-linecap="round"/>
        <path d="M270 248 Q288 228 306 248" fill="none" stroke="#3D312A" stroke-width="7.5" stroke-linecap="round"/>`;
    } else if (a.eyes === 'wink') {
      eyesSvg = `
        <path d="M196 218 Q212 211 228 217" fill="none" stroke="#4A352C" stroke-width="5" stroke-linecap="round"/>
        <path d="M271 215 Q288 208 305 216" fill="none" stroke="#4A352C" stroke-width="5" stroke-linecap="round"/>
        <ellipse cx="212" cy="244" rx="11" ry="13" fill="#3D312A"/>
        <circle cx="208" cy="239" r="3.6" fill="#FFFFFF"/>
        <path d="M270 246 Q288 231 306 246" fill="none" stroke="#3D312A" stroke-width="7.5" stroke-linecap="round"/>`;
    } else if (a.eyes === 'sparkle') {
      eyesSvg = `
        <path d="M196 216 Q212 209 228 215" fill="none" stroke="#4A352C" stroke-width="5" stroke-linecap="round"/>
        <path d="M272 215 Q288 209 304 216" fill="none" stroke="#4A352C" stroke-width="5" stroke-linecap="round"/>
        <ellipse cx="212" cy="244" rx="13" ry="15" fill="#3D312A"/>
        <circle cx="207" cy="238" r="4.5" fill="#FFFFFF"/><circle cx="217" cy="249" r="2.2" fill="#FFFFFF"/>
        <ellipse cx="288" cy="244" rx="13" ry="15" fill="#3D312A"/>
        <circle cx="283" cy="238" r="4.5" fill="#FFFFFF"/><circle cx="293" cy="249" r="2.2" fill="#FFFFFF"/>`;
    }
    const mouthSvg = `<path d="M232 296 Q250 313 268 296" fill="none" stroke="#B36A5E" stroke-width="6" stroke-linecap="round"/>`;

    /* Одежда поверх плеч 500x500 (шея заканчивается на y=385, плечи x=82..418, y=395..500) */
    const outfitSvg = `
      <path d="M80 500 C88 430 132 404 196 390 Q250 424 304 390 C368 404 412 430 420 500 Z" fill="${out.color}"/>
      <path d="M196 390 Q250 434 304 390 Q250 416 196 390 Z" fill="rgba(255,255,255,0.28)"/>
      <path d="M206 436 L206 500 M294 436 L294 500" stroke="rgba(255,255,255,0.16)" stroke-width="4" stroke-linecap="round"/>`;

    /* Аксессуары в координатах 500x500 */
    let accSvg = '';
    if (a.acc === 'glasses') {
      accSvg = `
        <rect x="172" y="220" width="68" height="48" rx="18" fill="rgba(255,255,255,0.18)" stroke="#3D312A" stroke-width="6.5"/>
        <rect x="260" y="220" width="68" height="48" rx="18" fill="rgba(255,255,255,0.18)" stroke="#3D312A" stroke-width="6.5"/>
        <line x1="240" y1="242" x2="260" y2="242" stroke="#3D312A" stroke-width="6.5"/>`;
    } else if (a.acc === 'clip') {
      accSvg = `<rect x="304" y="156" width="44" height="14" rx="7" fill="#D49A3A" transform="rotate(18 326 163)"/>`;
    } else if (a.acc === 'headset') {
      accSvg = `
        <path d="M138 238 A112 112 0 0 1 362 238" fill="none" stroke="#3D312A" stroke-width="11"/>
        <rect x="122" y="222" width="24" height="56" rx="11" fill="#D97742"/>
        <rect x="354" y="222" width="24" height="56" rx="11" fill="#D97742"/>
        <path d="M136 276 Q158 314 226 304" fill="none" stroke="#3D312A" stroke-width="6.5" stroke-linecap="round"/>
        <circle cx="230" cy="304" r="7.5" fill="#3D312A"/>`;
    } else if (a.acc === 'scarf') {
      accSvg = `
        <path d="M188 378 Q250 408 312 378 L322 424 Q250 450 178 424 Z" fill="#D97742"/>
        <rect x="274" y="408" width="38" height="82" rx="12" fill="#C46230"/>`;
    }

    const wrapStyle = isStage
      ? 'position:relative;height:96%;aspect-ratio:1/1;max-width:100%;overflow:hidden;flex-shrink:0'
      : `position:relative;width:${size}px;height:${size}px;border-radius:50%;overflow:hidden;flex-shrink:0;border:2px solid var(--border);background:${bg.color}`;

    const hc = AVATAR_OPTS.hairColor.find(x => x.id === a.hairColor) || AVATAR_OPTS.hairColor[0];
    const hairLayer = (file) => {
      if (!file) return '';
      const url = `img/avatar/hair/${file}?v=3`;
      return `<div class="av-layer av-hair-tint" style="background:${hc.color};-webkit-mask-image:url('${url}');mask-image:url('${url}')"><img src="${url}" alt="" class="av-layer" onerror="this.parentElement.style.display='none'"></div>`;
    };
    const backLayer = hairLayer(hair.back);
    const frontLayer = hairLayer(hair.front);

    return `<div class="av-stack" style="${wrapStyle}">
      ${backLayer}
      <img src="img/avatar/skin/${skin.id}.svg" alt="" class="av-layer" onerror="this.style.display='none'">
      <svg viewBox="0 0 500 500" class="av-layer">${outfitSvg}${eyesSvg}${mouthSvg}</svg>
      ${frontLayer}
      ${accSvg ? `<svg viewBox="0 0 500 500" class="av-layer">${accSvg}</svg>` : ''}
    </div>`;
  }

  /* Лиги и Кубки месяца */
  const WEEKLY_LEAGUES = [
    { name: 'Трейни', short: 'Трейни', icon: '🎧', color: '#B07D56', promoteCoins: 150, midCoins: 40 },
    { name: 'Инди', short: 'Инди', icon: '🎸', color: '#78909C', promoteCoins: 200, midCoins: 40 },
    { name: 'Восходящая группа', short: 'Восходящая', icon: '💿', color: '#5B7C99', promoteCoins: 280, midCoins: 40 },
    { name: 'Топ-лейбл', short: 'Топ-лейбл', icon: '👑', color: '#D49A3A', promoteCoins: 340, midCoins: 40 },
    { name: 'Мировой чарт', short: 'Мировой', icon: '💎', color: '#D97742', promoteCoins: 400, midCoins: 40 }
  ];
  const WEEKLY_SIZE = 30, ZONE_PROMOTE = 7, ZONE_DROP_FROM = 23;
  const STREAK_FREEZE_MAX = 2, STREAK_FREEZE_PRICE = 250;
  const XP_BOOST_PRICE = 120, XP_BOOST_MS = 24 * 60 * 60 * 1000;
  const MONTHLY_GOAL = 50;
  const MONTHS = [
    { m: 0, name: 'Янв', full: 'Январский кубок', theme: 'Зимний Сеул', icon: '❄️' },
    { m: 1, name: 'Фев', full: 'Февральский кубок', theme: 'Неон Хондэ', icon: '💜' },
    { m: 2, name: 'Мар', full: 'Мартовский кубок', theme: 'Цветущая сакура', icon: '🌸' },
    { m: 3, name: 'Апр', full: 'Апрельский кубок', theme: 'Весенний дебют', icon: '🎧' },
    { m: 4, name: 'Май', full: 'Майский кубок', theme: 'Фестиваль сцены', icon: '⚡' },
    { m: 5, name: 'Июн', full: 'Июньский кубок', theme: 'Летний камбэк', icon: '🌟' },
    { m: 6, name: 'Июл', full: 'Июльский кубок', theme: 'Бриз Пусана', icon: '🌊' },
    { m: 7, name: 'Авг', full: 'Августовский кубок', theme: 'Жаркий тур', icon: '🔥' },
    { m: 8, name: 'Сен', full: 'Сентябрьский кубок', theme: 'Акустика крыш', icon: '🎙️' },
    { m: 9, name: 'Окт', full: 'Октябрьский кубок', theme: 'Клёны Намсана', icon: '🍁' },
    { m: 10, name: 'Ноя', full: 'Ноябрьский кубок', theme: 'Осенний Сеул', icon: '💿' },
    { m: 11, name: 'Дек', full: 'Декабрьский кубок', theme: 'Зимний финал', icon: '👑' }
  ];

  let socialSubTab = 'feed';   // 'feed' | 'chat'
  let profileSubTab = 'quests'; // 'quests' | 'achievements'
  let activeChatHeroId = null;
  let typingHeroId = null;
  let lessonComboRun = 0, lessonMaxCombo = 0, comboTrackedLessonId = null;
  let pendingFreezeToast = false, pendingStreakReward = 0, pendingWeeklyResult = false, weeklyTickTimer = null;

  /* ====== 3. СТИЛИ ====== */
  const css = document.createElement('style');
  css.textContent = `
    .av-stack { position: relative; display: block; }
    .av-layer { position: absolute; inset: 0; width: 100%; height: 100%; object-fit: contain; pointer-events: none; display: block; }
    .av-hair-tint {
      isolation: isolate;
      -webkit-mask-size: contain; mask-size: contain;
      -webkit-mask-repeat: no-repeat; mask-repeat: no-repeat;
      -webkit-mask-position: center; mask-position: center;
      -webkit-mask-mode: alpha; mask-mode: alpha;
    }
    .av-hair-tint > img { mix-blend-mode: multiply; }
    .ed-hcolors { display: flex; gap: 8px; overflow-x: auto; padding: 2px 2px 12px; margin-bottom: 10px; border-bottom: 1px solid var(--border); scrollbar-width: none; }
    .ed-hcolors::-webkit-scrollbar { display: none; }
    .ed-hdot { width: 34px; height: 34px; border-radius: 50%; border: 2.5px solid var(--border); cursor: pointer; flex-shrink: 0; position: relative; padding: 0; transition: transform 0.12s; }
    .ed-hdot:active { transform: scale(0.92); }
    .ed-hdot.active { border-color: var(--accent); box-shadow: 0 0 0 2px var(--accent-soft); }
    .ed-hprice { position: absolute; bottom: -5px; right: -4px; font-size: 8.5px; font-weight: 900; color: var(--accent); background: var(--surface); padding: 1px 4px; border-radius: 5px; border: 1px solid var(--border); line-height: 1.1; }
    .app-toast {
      position: fixed; left: 50%; bottom: 84px; transform: translateX(-50%) translateY(16px);
      background: #3D312A; color: #FAF6F1; font-size: 13px; font-weight: 700; text-align: center;
      padding: 11px 16px; border-radius: 14px; max-width: calc(100vw - 32px); width: max-content;
      z-index: 9999; opacity: 0; pointer-events: none; transition: 0.22s ease; white-space: pre-line;
      box-shadow: 0 8px 24px rgba(61,49,42,0.22);
    }
    .app-toast.show { opacity: 1; transform: translateX(-50%) translateY(0); pointer-events: auto; }

    .soc-dot { width: 7px; height: 7px; border-radius: 50%; background: var(--accent); display: inline-block; }
    .soc-cnt { font-size: 10px; font-weight: 900; background: var(--accent); color: #FFF; padding: 1px 6px; border-radius: 99px; }

    /* Сторис кружочки + Полноэкранный Instagram-просмотр */
    .stories-strip { display: flex; gap: 14px; overflow-x: auto; padding: 4px 2px 14px; scrollbar-width: none; }
    .stories-strip::-webkit-scrollbar { display: none; }
    .story-item { display: flex; flex-direction: column; align-items: center; gap: 5px; cursor: pointer; flex-shrink: 0; width: 68px; }
    .story-ring { width: 64px; height: 64px; border-radius: 50%; padding: 3px; border: 2.5px solid var(--border); display: flex; align-items: center; justify-content: center; transition: transform 0.15s; }
    .story-ring.unread { border-color: var(--accent); }
    .story-item:active .story-ring { transform: scale(0.92); }
    .story-name { font-size: 11px; font-weight: 800; color: var(--text); }

    .st-full { width: 100%; height: 100%; display: flex; flex-direction: column; color: #FFFFFF; padding: 14px 16px 24px; position: relative; overflow: hidden; cursor: pointer; }
    .st-bars { display: flex; gap: 5px; margin-bottom: 12px; z-index: 5; pointer-events: none; }
    .st-bar { flex: 1; height: 3px; border-radius: 3px; background: rgba(255,255,255,0.28); overflow: hidden; }
    .st-bar-in { height: 100%; background: #FFFFFF; width: 0%; transition: width 0.2s; }
    .st-bar.done .st-bar-in, .st-bar.active .st-bar-in { width: 100%; }
    .st-head { display: flex; align-items: center; gap: 10px; z-index: 6; }
    .st-body { flex: 1; display: flex; flex-direction: column; justify-content: center; gap: 14px; z-index: 5; padding: 10px 0; }
    .st-card { background: rgba(255,255,255,0.12); backdrop-filter: blur(14px); -webkit-backdrop-filter: blur(14px); border: 1px solid rgba(255,255,255,0.2); border-radius: 22px; padding: 18px; }
    .st-phrase { display: flex; align-items: center; justify-content: space-between; gap: 10px; background: rgba(250,246,241,0.96); color: var(--text); border-radius: 16px; padding: 12px 14px; cursor: pointer; z-index: 6; }
    .st-reacts { display: flex; align-items: center; justify-content: space-between; gap: 8px; background: rgba(0,0,0,0.28); border: 1px solid rgba(255,255,255,0.18); border-radius: 18px; padding: 10px 14px; z-index: 6; }
    .st-emoji-btn { font-size: 24px; background: rgba(255,255,255,0.14); border: none; width: 44px; height: 44px; border-radius: 50%; cursor: pointer; transition: transform 0.14s; }
    .st-emoji-btn:active { transform: scale(1.2); }
    .float-emoji { position: fixed; font-size: 28px; pointer-events: none; z-index: 9999; animation: floatUp 1.1s ease-out forwards; }
    @keyframes floatUp { 0% { opacity: 1; transform: translateY(0) scale(0.8); } 100% { opacity: 0; transform: translateY(-160px) scale(1.3); } }

    /* Лента Polaroid */
    .req-card { display: flex; align-items: center; gap: 10px; background: var(--surface); border: 1px solid var(--border); border-radius: 16px; padding: 10px 12px; margin-bottom: 8px; }
    .post-card { background: var(--surface); border: 1px solid var(--border); border-radius: 20px; padding: 14px; margin-bottom: 14px; box-shadow: var(--shadow); }
    .post-head { display: flex; align-items: center; gap: 10px; margin-bottom: 10px; }
    .v-check { display: inline-flex; align-items: center; justify-content: center; width: 15px; height: 15px; border-radius: 50%; background: var(--success); color: #FFF; font-size: 9px; font-weight: 900; margin-left: 4px; vertical-align: middle; }
    .post-badge { font-size: 9px; font-weight: 900; color: var(--accent); background: var(--accent-soft); padding: 3px 7px; border-radius: 6px; margin-left: auto; }
    .polaroid { border-radius: 14px; padding: 24px 16px; text-align: center; margin-bottom: 11px; border: 1px solid var(--border); }
    .polaroid-ico { font-size: 40px; margin-bottom: 6px; }
    .polaroid-t { font-size: 13px; font-weight: 900; letter-spacing: 1px; color: var(--text); }
    .polaroid-s { font-size: 10px; font-weight: 800; letter-spacing: 0.8px; color: var(--muted); margin-top: 3px; }
    .post-phrase { display: flex; align-items: center; justify-content: space-between; gap: 10px; background: var(--bg); border: 1px solid var(--border); border-radius: 12px; padding: 10px 12px; margin: 10px 0; cursor: pointer; }
    .post-act-btn { border: 1px solid var(--border); background: var(--surface-2); color: var(--text); border-radius: 10px; padding: 6px 12px; font-size: 12px; font-weight: 800; cursor: pointer; }
    .post-act-btn.liked { background: var(--accent-soft); border-color: var(--accent); color: var(--accent); }

    /* Личка Bubble */
    .chat-row { display: flex; align-items: center; gap: 12px; background: var(--surface); border: 1px solid var(--border); border-radius: 16px; padding: 12px; margin-bottom: 9px; cursor: pointer; }
    .chat-full { display: flex; flex-direction: column; min-height: calc(100vh - 36px); }
    .chat-top { display: flex; align-items: center; gap: 10px; padding-bottom: 12px; border-bottom: 1px solid var(--border); margin-bottom: 14px; }
    .chat-msgs { flex: 1; display: flex; flex-direction: column; gap: 10px; padding-bottom: 14px; }
    .chat-bubble { background: var(--surface); border: 1px solid var(--border); border-radius: 18px 18px 18px 4px; padding: 12px 14px; font-size: 13.5px; line-height: 1.48; max-width: 86%; box-shadow: 0 2px 6px rgba(61,49,42,0.03); }
    .chat-bubble.me { background: var(--accent); color: #FFFFFF; border-color: var(--accent); border-radius: 18px 18px 4px 18px; align-self: flex-end; }
    .chat-time { font-size: 10px; color: var(--muted); margin-top: 5px; font-weight: 700; }
    .chat-bubble.me .chat-time { color: rgba(255,255,255,0.75); text-align: right; }
    .typing-dots span { display: inline-block; width: 6px; height: 6px; border-radius: 50%; background: var(--muted); margin: 0 2px; animation: tBounce 1.1s infinite ease-in-out; }
    .typing-dots span:nth-child(2) { animation-delay: 0.16s; }
    .typing-dots span:nth-child(3) { animation-delay: 0.32s; }
    @keyframes tBounce { 0%,80%,100% { transform: translateY(0); opacity: 0.4; } 40% { transform: translateY(-4px); opacity: 1; } }
    .chat-dock { border-top: 1px solid var(--border); padding-top: 12px; margin-top: auto; }
    .chat-reply-btn { display: block; width: 100%; text-align: left; background: #FFF7F0; border: 1.5px solid rgba(217,119,66,0.35); border-radius: 14px; padding: 11px 14px; margin-bottom: 8px; cursor: pointer; transition: transform 0.12s; }
    .chat-reply-btn:active { transform: scale(0.98); }
    .chat-away-bar { display: flex; align-items: center; gap: 10px; background: var(--surface); border: 1px solid var(--border); border-radius: 18px; padding: 9px 10px 9px 14px; }
    .chat-away-txt { flex: 1; font-size: 12.5px; font-weight: 700; color: var(--muted); }
    .chat-heart-btn { width: 36px; height: 36px; border-radius: 50%; border: none; background: var(--accent-soft); color: var(--accent); font-size: 16px; cursor: pointer; display: flex; align-items: center; justify-content: center; flex-shrink: 0; transition: transform 0.12s; }
    .chat-heart-btn:active { transform: scale(1.18); }

    /* Полноэкранный Редактор образа (крупный подиум как в Duolingo) */
    .ed-wrap { width: 100%; height: 100%; display: flex; flex-direction: column; background: var(--bg); }
    .ed-head { display: flex; align-items: center; justify-content: space-between; padding: 12px 16px; background: var(--surface); border-bottom: 1px solid var(--border); z-index: 2; }
    .ed-stage { flex: 0 0 46%; display: flex; align-items: flex-end; justify-content: center; position: relative; overflow: hidden; transition: background 0.25s; }
    .ed-rand { position: absolute; right: 14px; bottom: 14px; width: 42px; height: 42px; border-radius: 50%; background: rgba(255,255,255,0.92); border: 1px solid var(--border); font-size: 19px; cursor: pointer; box-shadow: 0 4px 12px rgba(0,0,0,0.08); }
    .ed-panel { flex: 1; display: flex; flex-direction: column; background: var(--surface); border-top: 1px solid var(--border); overflow: hidden; }
    .ed-tabs { display: flex; border-bottom: 1px solid var(--border); }
    .ed-tab { flex: 1; border: none; background: transparent; padding: 12px 8px; font-size: 12px; font-weight: 900; text-transform: uppercase; letter-spacing: 0.6px; color: var(--muted); cursor: pointer; border-bottom: 2.5px solid transparent; }
    .ed-tab.active { color: var(--accent); border-bottom-color: var(--accent); }
    .ed-cats { display: flex; justify-content: space-around; padding: 10px 8px; border-bottom: 1px solid var(--border); background: var(--bg); }
    .ed-cat { border: none; background: transparent; color: var(--muted); padding: 6px 12px; border-radius: 10px; font-size: 12px; font-weight: 800; cursor: pointer; display: flex; align-items: center; gap: 5px; }
    .ed-cat.active { background: var(--surface); color: var(--accent); box-shadow: 0 2px 6px rgba(61,49,42,0.06); }
    .ed-grid-wrap { flex: 1; overflow-y: auto; padding: 14px 16px 24px; }
    .ed-grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 10px; }
    .ed-grid.swatches { grid-template-columns: repeat(5, 1fr); }
    .ed-item { border: 2px solid var(--border); background: var(--bg); border-radius: 14px; padding: 10px 6px; display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 5px; cursor: pointer; position: relative; min-height: 78px; transition: transform 0.12s, border-color 0.18s; }
    .ed-item:active { transform: scale(0.95); }
    .ed-item.active { border-color: var(--accent); background: var(--accent-soft); }
    .ed-swatch { height: 48px; min-height: 48px; border-radius: 12px; border: 2.5px solid var(--border); cursor: pointer; position: relative; }
    .ed-swatch.active { border-color: var(--accent); box-shadow: 0 0 0 2px var(--accent-soft); }
    .ed-price { font-size: 10px; font-weight: 900; color: var(--accent); background: var(--surface); padding: 2px 6px; border-radius: 6px; border: 1px solid var(--border); }

    /* Чистая Лига (с круглыми аватарами, как в Duolingo) */
    .lg-top { display: flex; align-items: center; justify-content: space-between; margin-bottom: 12px; }
    .lg-title { font-size: 22px; font-weight: 900; color: var(--text); line-height: 1.15; }
    .lg-timer { font-size: 12px; font-weight: 800; color: var(--muted); margin-top: 3px; }
    .lg-info-btn { width: 34px; height: 34px; border-radius: 50%; border: 1px solid var(--border); background: var(--surface); color: var(--muted); font-size: 15px; font-weight: 900; cursor: pointer; }
    .lg-carousel { display: flex; gap: 12px; overflow-x: auto; padding: 6px 2px 14px; scroll-snap-type: x mandatory; scrollbar-width: none; }
    .lg-carousel::-webkit-scrollbar { display: none; }
    .lg-node { flex-shrink: 0; scroll-snap-align: center; display: flex; flex-direction: column; align-items: center; gap: 5px; opacity: 0.4; filter: grayscale(0.8); }
    .lg-node.past, .lg-node.cur { opacity: 1; filter: none; }
    .lg-circle { width: 64px; height: 64px; border-radius: 50%; background: var(--surface); border: 2px solid var(--border); display: flex; align-items: center; justify-content: center; font-size: 26px; }
    .lg-node.cur .lg-circle { width: 78px; height: 78px; font-size: 32px; border-width: 3px; border-color: var(--c); box-shadow: 0 6px 18px rgba(61,49,42,0.08); }
    .lg-nm { font-size: 10px; font-weight: 800; color: var(--muted); }
    .lg-node.cur .lg-nm { color: var(--text); }

    .wr-row { display: flex; align-items: center; gap: 12px; padding: 10px 8px; border-bottom: 1px solid var(--border); }
    .wr-row.me { background: var(--accent-soft); border-radius: 16px; border-bottom-color: transparent; padding: 10px 12px; margin: 4px -4px; }
    .wr-pos { width: 28px; height: 28px; border-radius: 50%; display: flex; align-items: center; justify-content: center; font-size: 12px; font-weight: 900; color: var(--muted); flex-shrink: 0; }
    .wr-pos.p1 { background: #FDE68A; color: #92400E; }
    .wr-pos.p2 { background: #E5E7EB; color: #374151; }
    .wr-pos.p3 { background: #FED7AA; color: #9A3412; }
    .wr-name { flex: 1; min-width: 0; font-size: 14.5px; font-weight: 800; color: var(--text); white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
    .wr-score { font-size: 13.5px; font-weight: 900; color: var(--accent); white-space: nowrap; }
    .zone-line { height: 2px; border-radius: 2px; margin: 4px 0; }
    .zone-line.up { background: var(--success); }
    .zone-line.down { background: var(--danger); }

    /* Профиль, Квесты и Вкладка «Ачивки» */
    .prof-card { background: var(--surface); border: 1px solid var(--border); border-radius: 20px; padding: 16px; margin-bottom: 14px; box-shadow: var(--shadow); }
    .prof-top { display: flex; align-items: center; gap: 14px; margin-bottom: 12px; }
    .prof-name { font-size: 18px; font-weight: 900; color: var(--text); }
    .prof-lvl { font-size: 12px; font-weight: 800; color: var(--accent); margin-top: 2px; }
    .prof-stats { display: flex; flex-wrap: wrap; gap: 8px; margin-top: 10px; font-size: 11.5px; font-weight: 700; color: var(--muted); }
    .prof-actions { display: flex; gap: 8px; margin-top: 12px; }
    .prof-actions .btn { flex: 1; padding: 10px 12px; font-size: 12.5px; }

    .quest-sec { font-size: 11px; font-weight: 800; text-transform: uppercase; letter-spacing: 0.6px; color: var(--muted); margin: 16px 0 8px; display: flex; justify-content: space-between; }
    .q-row { background: var(--surface); border: 1px solid var(--border); border-radius: 14px; padding: 11px 13px; margin-bottom: 8px; display: flex; justify-content: space-between; align-items: center; gap: 10px; }
    .q-row.done { border-color: var(--success); background: var(--success-soft); }

    .trophy-hero { background: linear-gradient(135deg, #FFFBF5, #F8EDE0); border: 1.5px solid rgba(212,154,58,0.45); border-radius: 20px; padding: 16px; margin-bottom: 12px; box-shadow: var(--shadow); }
    .th-top { display: flex; align-items: center; gap: 14px; margin-bottom: 12px; }
    .th-cup { width: 56px; height: 56px; border-radius: 16px; background: var(--surface); border: 1.5px solid rgba(212,154,58,0.4); display: flex; align-items: center; justify-content: center; font-size: 28px; flex-shrink: 0; }

    .ach-card { display: flex; align-items: center; gap: 12px; background: var(--surface); border: 1px solid var(--border); border-radius: 16px; padding: 12px 14px; margin-bottom: 9px; }
    .ach-card.got { border-color: var(--gold); background: #FFFBF4; }
    .ach-ico { width: 46px; height: 46px; border-radius: 14px; background: var(--surface-2); display: flex; align-items: center; justify-content: center; font-size: 22px; flex-shrink: 0; }
    .ach-card.got .ach-ico { background: var(--gold-soft); }
    .shelf-grid { display: grid; grid-template-columns: repeat(4, 1fr); gap: 8px; }
    .shelf-slot { background: var(--surface); border: 1px solid var(--border); border-radius: 14px; padding: 10px 4px; text-align: center; opacity: 0.42; }
    .shelf-slot.cur { opacity: 0.95; border-style: dashed; border-color: var(--accent); }
    .shelf-slot.got { opacity: 1; border-color: var(--gold); background: #FFFBF4; box-shadow: 0 3px 10px rgba(212,154,58,0.12); }

    /* Шторка Магазина */
    .shop-card { display: flex; align-items: center; gap: 12px; background: var(--surface); border: 1px solid var(--border); border-radius: 16px; padding: 12px 14px; margin-bottom: 10px; }
    .shop-ico { width: 42px; height: 42px; border-radius: 12px; background: var(--surface-2); display: flex; align-items: center; justify-content: center; font-size: 20px; flex-shrink: 0; }
    .onb-input { width: 100%; background: var(--surface); border: 1.5px solid var(--border); border-radius: 12px; padding: 11px 14px; color: var(--text); font-size: 15px; font-weight: 800; outline: none; margin: 8px 0 12px; }
    .onb-input:focus { border-color: var(--accent); }
  `;
  document.head.appendChild(css);

  /* ====== 4. ТОСТЫ И СОСТОЯНИЕ ====== */
  let toastTimer = null;
  const toastEl = document.createElement('div');
  toastEl.className = 'app-toast';
  toastEl.onclick = () => toastEl.classList.remove('show');
  document.body.appendChild(toastEl);
  function showToast(msg, ms = 2600) {
    toastEl.textContent = String(msg);
    toastEl.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toastEl.classList.remove('show'), ms);
  }
  window.alert = function (msg) { showToast(msg); if (typeof haptic === 'function') haptic('light'); };

  function todayKey() { const d = new Date(); return `${d.getFullYear()}-${d.getMonth() + 1}-${d.getDate()}`; }
  function weekKey() { const d = new Date(), s = new Date(d.getFullYear(), 0, 1); return `${d.getFullYear()}-W${Math.ceil((((d - s) / 86400000) + s.getDay() + 1) / 7)}`; }
  function monthKey() { const d = new Date(); return `${d.getFullYear()}-${d.getMonth()}`; }
  function dayDiff(fromKey, toKey) {
    const a = String(fromKey).split('-').map(Number), b = String(toKey).split('-').map(Number);
    if (!a[0] || !b[0]) return 1;
    return Math.round((Date.UTC(b[0], b[1] - 1, b[2]) - Date.UTC(a[0], a[1] - 1, a[2])) / 86400000);
  }

  function initStudioState() {
    if (!st.agencyName) st.agencyName = 'Трейни';
    if (!Array.isArray(st.done)) st.done = [];
    if (!Array.isArray(st.monthlyBadges)) st.monthlyBadges = [];
    if (!Array.isArray(st.readEpisodes)) st.readEpisodes = [];
    if (!Array.isArray(st.friends)) st.friends = ['mina'];
    if (!Array.isArray(st.likedPosts)) st.likedPosts = [];
    if (!st.chatReplies || typeof st.chatReplies !== 'object') st.chatReplies = {};
    if (!Array.isArray(st.ownedItems)) st.ownedItems = [];
    st.avatar = normalizeAvatar(st.avatar);

    const today = todayKey(), wk = weekKey(), mk = monthKey();
    if (typeof st.streakFreeze !== 'number' || !isFinite(st.streakFreeze)) st.streakFreeze = 0;
    st.streakFreeze = Math.max(0, Math.min(STREAK_FREEZE_MAX, Math.floor(st.streakFreeze)));

    if (!st.streak || typeof st.streak !== 'object') st.streak = { count: 1, lastDate: today };
    if (st.streak.lastDate !== today) {
      const gap = dayDiff(st.streak.lastDate, today);
      if (gap === 1) st.streak.count += 1;
      else if (gap === 2 && st.streakFreeze > 0) { st.streakFreeze -= 1; pendingFreezeToast = true; }
      else st.streak.count = 1;
      st.streak.lastDate = today;
    }

    if (typeof st.lastStreakRewardDay !== 'number') st.lastStreakRewardDay = 0;
    if (st.streak.count % 5 === 0 && st.lastStreakRewardDay !== st.streak.count) {
      st.lastStreakRewardDay = st.streak.count;
      st.coins = (Number(st.coins) || 0) + 30;
      pendingStreakReward = st.streak.count;
    }

    if (!st.daily || st.daily.date !== today) {
      st.daily = { date: today, lessons: 0, dict: 0, cards: 0, combo: 0, dictSeen: [], cardSeen: [], p1: false, p2: false, p3: false, p4: false, p5: false, claimed: false };
    }
    if (!st.weekly || st.weekly.week !== wk) st.weekly = { week: wk, days: [], claimed: false };
    if (!st.monthly || st.monthly.key !== mk) st.monthly = { key: mk, pts: 0, claimed: false };

    if (typeof st.weeklyLeague !== 'number' || !isFinite(st.weeklyLeague)) st.weeklyLeague = 0;
    st.weeklyLeague = Math.max(0, Math.min(WEEKLY_LEAGUES.length - 1, Math.floor(st.weeklyLeague)));
    if (typeof st.weeklyXp !== 'number' || !isFinite(st.weeklyXp)) st.weeklyXp = 0;
    if (!st.lastWeekKey) st.lastWeekKey = weekKeyOf(Date.now());
    ensureWeeklyRoom();
    settleWeeklyLeague();
    save(false);
  }

  /* ====== 5. ПОРТРЕТЫ ГЕРОЕВ, ОНБОРДИНГ И КРУПНЫЙ РЕДАКТОР ОБРАЗА ====== */
  function heroFallbackSvg(h) {
    const hairShape = h.id === 'yuna'
      ? `<circle cx="17" cy="21" r="8.5" fill="${h.hair}"/><circle cx="47" cy="21" r="8.5" fill="${h.hair}"/><path d="M16 32 C16 14 48 14 48 32 Z" fill="${h.hair}"/>`
      : (h.id === 'kai'
        ? `<path d="M16 31 C16 14 48 14 48 31 Z" fill="${h.hair}"/><rect x="18" y="16" width="28" height="6" rx="3" fill="#3D312A"/>`
        : `<path d="M13 48 C13 12 51 12 51 48 L48 56 L16 56 Z" fill="${h.hair}"/>`);
    return `<svg viewBox="0 0 64 64" width="100%" height="100%" style="background:${h.bg}">
      ${hairShape}
      <path d="M14 64 C14 49 50 49 50 64 Z" fill="${h.outfit}"/>
      <rect x="28" y="42" width="8" height="9" rx="3" fill="#F6D5BE"/>
      <circle cx="32" cy="32" r="14" fill="#FDE4D2"/>
      <path d="M17.5 28 C20 15 44 15 46.5 28 C42 22.5 22 22.5 17.5 28 Z" fill="${h.hair}"/>
      <circle cx="26.5" cy="33" r="1.9" fill="#3D312A"/><circle cx="37.5" cy="33" r="1.9" fill="#3D312A"/>
      <circle cx="23" cy="36.5" r="2.1" fill="#F4A59C" opacity="0.5"/><circle cx="41" cy="36.5" r="2.1" fill="#F4A59C" opacity="0.5"/>
      <path d="M29 38.5 Q32 41 35 38.5" fill="none" stroke="#3D312A" stroke-width="1.8" stroke-linecap="round"/>
    </svg>`;
  }

  function heroAvaHtml(h, size = 44) {
    return `<div style="width:${size}px;height:${size}px;border-radius:50%;background:${h.bg};overflow:hidden;flex-shrink:0;border:1.5px solid var(--border);display:flex;align-items:center;justify-content:center">
      <img src="${h.img}" alt="${h.name}" style="width:100%;height:100%;object-fit:cover" onerror="this.style.display='none';this.nextElementSibling.style.display='block'">
      <div style="display:none;width:100%;height:100%">${heroFallbackSvg(h)}</div>
    </div>`;
  }

  function openOnboarding() {
    const modal = document.getElementById('pack-modal');
    if (!modal) return;
    modal.classList.add('open');
    const renderStep1 = () => {
      modal.innerHTML = `
        <div class="card-box" style="width:100%;max-width:350px;margin:0;text-align:center">
          <div style="font-size:11px;font-weight:900;color:var(--accent);letter-spacing:0.8px;margin-bottom:6px">ДОБРО ПОЖАЛОВАТЬ</div>
          <h3 style="margin:0 0 12px;font-size:20px">Создай свой образ</h3>
          <div style="display:flex;justify-content:center;margin-bottom:10px">${renderAvatarSvg(st.avatar, 86)}</div>
          <input id="onb-name" class="onb-input" maxlength="20" placeholder="Твоё имя" value="${escapeHtml(st.agencyName === 'Трейни' ? '' : st.agencyName)}">
          <div style="display:flex;gap:8px;justify-content:center;margin-bottom:12px">
            ${AVATAR_OPTS.skin.map(s => `<div style="width:30px;height:30px;border-radius:50%;background:${s.color};border:2.5px solid ${st.avatar.skin === s.id ? 'var(--accent)' : 'var(--border)'};cursor:pointer" data-sk="${s.id}"></div>`).join('')}
          </div>
          <button class="btn full" id="onb-next">Продолжить →</button>
        </div>`;
      modal.querySelectorAll('[data-sk]').forEach(el => el.onclick = () => { st.avatar.skin = el.dataset.sk; renderStep1(); });
      document.getElementById('onb-next').onclick = () => {
        const val = document.getElementById('onb-name').value.trim();
        if (val) st.agencyName = val.slice(0, 20);
        save(); haptic('ok'); renderStep2();
      };
    };
    const renderStep2 = () => {
      const mina = HEROES[0];
      modal.innerHTML = `
        <div class="card-box" style="width:100%;max-width:350px;margin:0;text-align:center">
          <div style="font-size:11px;font-weight:900;color:var(--accent);letter-spacing:0.8px;margin-bottom:10px">ВХОДЯЩИЙ ЗАПРОС В ДРУЗЬЯ</div>
          <div style="display:flex;justify-content:center;margin-bottom:10px">${heroAvaHtml(mina, 76)}</div>
          <h3 style="margin:0 0 4px;font-size:20px">${mina.name} • LUNA4</h3>
          <p style="font-size:13px;color:var(--muted);line-height:1.45;margin:8px 0 16px">«Привет, <b>${escapeHtml(st.agencyName)}</b>! Я Мина из LUNA4. Мы с ребятами будем помогать тебе с корейским, делиться сторис из Сеула и писать в личку!»</p>
          <button class="btn full" id="onb-accept">Принять и открыть Соцсеть</button>
        </div>`;
      document.getElementById('onb-accept').onclick = () => {
        st.onboarded = true;
        if (!st.friends.includes('mina')) st.friends.push('mina');
        save(); haptic('ok'); sfx('win');
        closePackModal();
        updateSocialBadge();
        switchTab('social');
      };
    };
    renderStep1();
  }

  /* Большой полноэкранный редактор аватара (Duolingo-формат: крупный зум во весь подиум) */
  window.openAvatarModal = function () {
    initStudioState();
    const modal = document.getElementById('pack-modal');
    if (!modal) return;
    if (typeof setFullscreen === 'function') setFullscreen(true);
    modal.classList.remove('sheet');
    modal.classList.add('open', 'full');

    let draft = normalizeAvatar(st.avatar);
    let mainTab = 'look';
    let subCat = 'skin';

    const isOwned = (opt) => opt.price === 0 || st.ownedItems.includes(opt.id);
    const getUnpaidList = () => {
      const list = [];
      Object.keys(AVATAR_OPTS).forEach(cat => {
        const opt = AVATAR_OPTS[cat].find(x => x.id === draft[cat]);
        if (opt && !isOwned(opt)) list.push(opt);
      });
      return list;
    };

    const drawEditor = () => {
      const bgObj = AVATAR_OPTS.bg.find(x => x.id === draft.bg) || AVATAR_OPTS.bg[0];
      const unpaid = getUnpaidList();
      const totalCost = unpaid.reduce((s, x) => s + x.price, 0);

      const cats = mainTab === 'look'
        ? [{ id: 'skin', label: 'Тон' }, { id: 'eyes', label: 'Глаза' }, { id: 'hair', label: 'Волосы' }, { id: 'bg', label: 'Фон' }]
        : [{ id: 'outfit', label: 'Одежда' }, { id: 'acc', label: 'Детали' }];
      if (!cats.some(c => c.id === subCat)) subCat = cats[0].id;

      const isSwatch = (subCat === 'skin' || subCat === 'bg');
      const itemsHtml = AVATAR_OPTS[subCat].map(o => {
        const active = draft[subCat] === o.id;
        const own = isOwned(o);
        if (isSwatch) {
          return `<div class="ed-swatch ${active ? 'active' : ''}" style="background:${o.color}" data-pick="${o.id}" title="${o.label}">${own ? '' : `<span class="ed-price" style="position:absolute;bottom:-6px;right:-4px;font-size:9px">${o.price}</span>`}</div>`;
        }
        const previewAv = { ...draft, [subCat]: o.id };
        return `<div class="ed-item ${active ? 'active' : ''}" data-pick="${o.id}">
          ${renderAvatarSvg(previewAv, 48)}
          <div style="font-size:11px;font-weight:800;color:var(--text)">${o.label}</div>
          ${own ? '' : `<span class="ed-price">${o.price} 🎵</span>`}
        </div>`;
      }).join('');

      const hairColorsHtml = subCat === 'hair' ? `
        <div class="ed-hcolors">
          ${AVATAR_OPTS.hairColor.map(c => {
            const act = draft.hairColor === c.id;
            const own = isOwned(c);
            return `<button type="button" class="ed-hdot ${act ? 'active' : ''}" style="background:${c.color}" data-hcol="${c.id}" title="${c.label}">${own ? '' : `<span class="ed-hprice">${c.price}</span>`}</button>`;
          }).join('')}
        </div>` : '';

      modal.innerHTML = `
        <div class="ed-wrap">
          <div class="ed-head">
            <button class="close-btn" id="ed-close" style="width:34px;height:34px">✕</button>
            <div style="font-size:16px;font-weight:900">Редактор образа</div>
            <button class="btn" id="ed-done" style="padding:8px 14px;font-size:12px">${totalCost > 0 ? `Купить • ${totalCost} 🎵` : 'Готово'}</button>
          </div>
          <div class="ed-stage" style="background:${bgObj.color}">
            ${renderAvatarSvg(draft, 320, true)}
            <button class="ed-rand" id="ed-rand" title="Случайный образ">🎲</button>
          </div>
          <div class="ed-panel">
            <div class="ed-tabs">
              <button class="ed-tab ${mainTab === 'look' ? 'active' : ''}" id="et-look">Внешность</button>
              <button class="ed-tab ${mainTab === 'suits' ? 'active' : ''}" id="et-suits">Костюмы</button>
            </div>
            <div class="ed-cats">
              ${cats.map(c => `<button class="ed-cat ${subCat === c.id ? 'active' : ''}" data-cat="${c.id}">${c.label}</button>`).join('')}
            </div>
            <div class="ed-grid-wrap">
              ${hairColorsHtml}
              <div class="ed-grid ${isSwatch ? 'swatches' : ''}">${itemsHtml}</div>
            </div>
          </div>
        </div>`;

      document.getElementById('ed-close').onclick = () => closePackModal();
      document.getElementById('et-look').onclick = () => { haptic('light'); mainTab = 'look'; subCat = 'skin'; drawEditor(); };
      document.getElementById('et-suits').onclick = () => { haptic('light'); mainTab = 'suits'; subCat = 'outfit'; drawEditor(); };
      modal.querySelectorAll('[data-cat]').forEach(b => b.onclick = () => { haptic('light'); subCat = b.dataset.cat; drawEditor(); });
      modal.querySelectorAll('[data-pick]').forEach(el => el.onclick = () => { haptic('light'); sfx('tap'); draft[subCat] = el.dataset.pick; drawEditor(); });
      modal.querySelectorAll('[data-hcol]').forEach(el => el.onclick = () => { haptic('light'); sfx('tap'); draft.hairColor = el.dataset.hcol; drawEditor(); });
      document.getElementById('ed-rand').onclick = () => {
        haptic('light'); sfx('tap');
        Object.keys(AVATAR_OPTS).forEach(k => {
          const free = AVATAR_OPTS[k].filter(isOwned);
          draft[k] = free[Math.floor(Math.random() * free.length)].id;
        });
        drawEditor();
      };
      document.getElementById('ed-done').onclick = () => {
        if (totalCost > 0) {
          if (st.coins < totalCost) return alert(`Не хватает Нот! Нужно ${totalCost} 🎵.`);
          st.coins -= totalCost;
          unpaid.forEach(u => { if (!st.ownedItems.includes(u.id)) st.ownedItems.push(u.id); });
          sfx('win'); fireConfetti();
          showToast(`Новые вещи куплены (-${totalCost} 🎵)!`);
        } else {
          sfx('ok');
        }
        st.avatar = { ...draft };
        save(); haptic('ok');
        closePackModal();
        if (typeof window.renderBinder === 'function') window.renderBinder();
      };
    };
    drawEditor();
  };

  /* ====== 6. СОЦСЕТЬ LUNA4 (INSTAGRAM-СТОРИС + POLAROID-ЛЕНТА + ЖИВАЯ ЛИЧКА BUBBLE) ====== */
  function getUnlockedStories() {
    const doneCount = st.done.length;
    const lvl = getStudioLevel(st.xp).lvl;
    const ext = (Array.isArray(window.EPISODES) && window.EPISODES.length)
      ? window.EPISODES.filter(e => (e.unlockLevel || 1) <= lvl).map(e => ({ ...e, bg: 'linear-gradient(160deg,#4A352C,#261B16)' }))
      : [];
    const base = FALLBACK_STORIES.filter(s => (s.unlockLesson || 0) <= doneCount);
    return ext.length ? ext : base;
  }

  function getUnlockedPosts() {
    const doneCount = st.done.length;
    return SOCIAL_POSTS.filter(p => p.isNews || (p.unlockLesson || 0) <= doneCount);
  }

  /* Исправлен баг с `0`: проверяем строго `== null`, чтобы выбранный ответ #0 считался прочитанным! */
  function countUnreadChats() {
    return st.friends.filter(fid => CHAT_SCRIPTS[fid] && st.chatReplies[fid] == null).length;
  }

  function updateSocialBadge() {
    const badge = document.getElementById('social-badge');
    if (!badge) return;
    const doneCount = st.done.length;
    const unreadStories = getUnlockedStories().filter(e => !st.readEpisodes.includes(e.id)).length;
    const pendingReqs = HEROES.filter(h => !st.friends.includes(h.id) && ((CHAT_SCRIPTS[h.id]?.unlockLesson || 0) <= doneCount)).length;
    const unreadChats = countUnreadChats();
    const total = unreadStories + pendingReqs + unreadChats;
    badge.style.display = total > 0 ? 'flex' : 'none';
    badge.textContent = total > 9 ? '9+' : String(total);
  }

  function spawnFloatingEmoji(emoji) {
    for (let i = 0; i < 6; i++) {
      const el = document.createElement('div');
      el.className = 'float-emoji';
      el.textContent = emoji;
      el.style.left = (25 + Math.random() * 50) + 'vw';
      el.style.bottom = (80 + Math.random() * 40) + 'px';
      document.body.appendChild(el);
      setTimeout(() => el.remove(), 1150);
    }
  }

  /* Сторис 1-в-1 как в Instagram: тап по правой части — вперёд (и к следующему герою), тап слева — назад */
  function openStoryFullscreen(startHeroId) {
    const allStories = getUnlockedStories();
    const heroGroups = HEROES.map(h => ({
      hero: h,
      items: allStories.filter(e => e.charId === h.id)
    })).filter(g => g.items.length > 0);

    let gIdx = heroGroups.findIndex(g => g.hero.id === startHeroId);
    if (gIdx < 0) {
      const h = HEROES.find(x => x.id === startHeroId);
      showToast(`Новые сторис от ${h ? h.name : 'героя'} откроются после следующих уроков!`);
      return;
    }

    const modal = document.getElementById('pack-modal');
    if (!modal) return;
    if (typeof setFullscreen === 'function') setFullscreen(true);
    modal.classList.remove('sheet');
    modal.classList.add('open', 'full');

    let sIdx = heroGroups[gIdx].items.findIndex(e => !st.readEpisodes.includes(e.id));
    if (sIdx < 0) sIdx = 0;

    const goNext = () => {
      if (sIdx < heroGroups[gIdx].items.length - 1) { sIdx++; renderSlide(); }
      else if (gIdx < heroGroups.length - 1) { gIdx++; sIdx = 0; renderSlide(); }
      else { closePackModal(); updateSocialBadge(); window.renderSocial(); }
    };
    const goPrev = () => {
      if (sIdx > 0) { sIdx--; renderSlide(); }
      else if (gIdx > 0) { gIdx--; sIdx = heroGroups[gIdx].items.length - 1; renderSlide(); }
    };

    const renderSlide = () => {
      const h = heroGroups[gIdx].hero;
      const eps = heroGroups[gIdx].items;
      const ep = eps[sIdx];
      const isRead = st.readEpisodes.includes(ep.id);

      modal.innerHTML = `
        <div class="st-full" id="st-screen" style="background:${ep.bg || 'linear-gradient(160deg,#4A352C,#241914)'}">
          <div class="st-bars">${eps.map((_, i) => `<div class="st-bar ${i < sIdx ? 'done' : (i === sIdx ? 'active' : '')}"><div class="st-bar-in"></div></div>`).join('')}</div>
          <div class="st-head">
            ${heroAvaHtml(h, 40)}
            <div style="flex:1">
              <div style="font-weight:900;font-size:14px">${h.name}<span class="v-check">✓</span></div>
              <div style="font-size:11px;opacity:0.8">${escapeHtml(ep.tag || 'Сеул • Сторис')}</div>
            </div>
            <button class="close-btn" id="st-close" style="background:rgba(255,255,255,0.18);border-color:transparent;color:#FFF">✕</button>
          </div>
          <div class="st-body">
            <div class="st-card">
              <h3 style="margin:0 0 8px;font-size:19px;color:#FFF">${escapeHtml(ep.title)}</h3>
              <p style="margin:0;font-size:14px;line-height:1.55;color:rgba(255,255,255,0.92)">${escapeHtml(ep.text)}</p>
            </div>
            ${ep.phraseKr ? `<div class="st-phrase" id="st-audio">
              <div><div style="font-size:20px;font-weight:900">${escapeHtml(ep.phraseKr)}</div><div style="font-size:12px;color:var(--accent);font-weight:800">${escapeHtml(ep.phraseTr || '')} • ${escapeHtml(ep.phraseRu || '')}</div></div>
              <div class="ex-play">🔊</div>
            </div>` : ''}
          </div>
          <div class="st-reacts">
            <div style="font-size:12px;font-weight:800;opacity:0.9">${isRead ? '✓ Прочитано' : 'Реакция • +10 🎵'}</div>
            <div style="display:flex;gap:8px">
              ${['🔥','❤️','😍'].map(em => `<button class="st-emoji-btn" data-em="${em}">${em}</button>`).join('')}
            </div>
          </div>
        </div>`;

      const screenEl = document.getElementById('st-screen');
      screenEl.onclick = (e) => {
        if (e.target.closest('button, #st-audio, .st-reacts, .st-head')) return;
        const rect = screenEl.getBoundingClientRect();
        const x = e.clientX - rect.left;
        haptic('light');
        if (x < rect.width * 0.35) goPrev();
        else goNext();
      };

      document.getElementById('st-close').onclick = (e) => { e.stopPropagation(); closePackModal(); updateSocialBadge(); window.renderSocial(); };
      const au = document.getElementById('st-audio');
      if (au) au.onclick = (e) => { e.stopPropagation(); haptic('light'); playAudio(ep.file, ep.phraseKr); };
      modal.querySelectorAll('[data-em]').forEach(btn => {
        btn.onclick = (e) => {
          e.stopPropagation();
          spawnFloatingEmoji(btn.dataset.em);
          haptic('ok');
          if (!st.readEpisodes.includes(ep.id)) {
            st.readEpisodes.push(ep.id);
            st.coins += 10;
            save(); sfx('win');
            showToast('Реакция отправлена! +10 🎵');
          } else {
            sfx('tap');
          }
          setTimeout(goNext, 450);
        };
      });
    };
    renderSlide();
  }

  window.renderSocial = function () {
    initStudioState();
    updateSocialBadge();
    const screen = document.getElementById('screen-social');
    if (!screen) return;

    /* Полноэкранная Личка Bubble */
    if (socialSubTab === 'chat' && activeChatHeroId) {
      if (typeof setFullscreen === 'function') setFullscreen(true);
      const h = HEROES.find(x => x.id === activeChatHeroId);
      const sc = CHAT_SCRIPTS[activeChatHeroId];
      const chosenIdx = st.chatReplies[activeChatHeroId];
      const chosen = chosenIdx != null ? sc.replies[chosenIdx] : null;
      const isTyping = typingHeroId === activeChatHeroId;

      screen.innerHTML = `
        <div class="chat-full">
          <div class="chat-top">
            <button class="close-btn" id="chat-back">←</button>
            ${heroAvaHtml(h, 40)}
            <div>
              <div style="font-weight:900;font-size:15px">${h.name}<span class="v-check">✓</span></div>
              <div style="font-size:11px;color:var(--success);font-weight:800">в сети • LUNA4</div>
            </div>
          </div>
          <div class="chat-msgs">
            ${sc.msgs.map(m => `<div class="chat-bubble">${escapeHtml(m)}<div class="chat-time">только что</div></div>`).join('')}
            ${chosen ? `<div class="chat-bubble me"><b>${escapeHtml(chosen.kr)}</b><div style="font-size:11.5px;opacity:0.88">${escapeHtml(chosen.ru)}</div><div class="chat-time">только что</div></div>` : ''}
            ${isTyping ? `<div class="chat-bubble"><span style="font-size:12px;color:var(--muted);font-weight:700">${h.name} печатает</span> <span class="typing-dots"><span></span><span></span><span></span></span></div>` : ''}
            ${(chosen && !isTyping) ? `<div class="chat-bubble">${escapeHtml(chosen.answer)}<div class="chat-time">только что</div></div>` : ''}
          </div>
          <div class="chat-dock">
            ${!chosen ? `
              <div style="font-size:10.5px;font-weight:900;letter-spacing:0.6px;color:var(--muted);margin-bottom:8px">ВЫБЕРИ ОТВЕТ НА КОРЕЙСКОМ (+5 🎵)</div>
              ${sc.replies.map((r, i) => `<button class="chat-reply-btn" data-rep="${i}">
                <div style="font-size:14.5px;font-weight:900;color:var(--text)">${escapeHtml(r.kr)} <span style="font-size:12px;color:var(--accent);font-weight:700">${escapeHtml(r.tr || '')}</span></div>
                <div style="font-size:12px;color:var(--muted);margin-top:2px">${escapeHtml(r.ru)}</div>
              </button>`).join('')}
            ` : `<div class="chat-away-bar">
                <span class="chat-away-txt">${escapeHtml(h.away)}</span>
                <button class="chat-heart-btn" id="chat-cheer" aria-label="Отправить сердечко">🤍</button>
              </div>`}
          </div>
        </div>`;

      document.getElementById('chat-back').onclick = () => {
        activeChatHeroId = null; typingHeroId = null;
        if (typeof setFullscreen === 'function') setFullscreen(false);
        window.renderSocial();
      };
      const cheer = document.getElementById('chat-cheer');
      if (cheer) cheer.onclick = () => { haptic('light'); sfx('tap'); spawnFloatingEmoji('🤍'); };

      screen.querySelectorAll('[data-rep]').forEach(btn => {
        btn.onclick = () => {
          const i = Number(btn.dataset.rep);
          st.chatReplies[activeChatHeroId] = i;
          typingHeroId = activeChatHeroId;
          save(); haptic('ok'); sfx('tap');
          playAudio(sc.replies[i].file, sc.replies[i].kr);
          window.renderSocial();
          const curId = activeChatHeroId;
          setTimeout(() => {
            if (typingHeroId !== curId) return;
            typingHeroId = null;
            st.coins += 5;
            save(); sfx('ok');
            showToast('+5 🎵 за ответ на корейском!');
            updateSocialBadge();
            if (activeChatHeroId === curId) window.renderSocial();
          }, 1150);
        };
      });
      return;
    }

    if (typeof setFullscreen === 'function') setFullscreen(false);
    const doneCount = st.done.length;
    const stories = getUnlockedStories();
    const pendingReqs = HEROES.filter(h => !st.friends.includes(h.id) && ((CHAT_SCRIPTS[h.id]?.unlockLesson || 0) <= doneCount));
    const hasFeedUnread = stories.some(e => !st.readEpisodes.includes(e.id)) || pendingReqs.length > 0;
    const unreadChats = countUnreadChats();

    screen.innerHTML = `
      <div class="mode-switch">
        <button class="mode-btn ${socialSubTab === 'feed' ? 'active' : ''}" id="soc-tab-feed">Лента ${hasFeedUnread ? '<span class="soc-dot"></span>' : ''}</button>
        <button class="mode-btn ${socialSubTab === 'chat' ? 'active' : ''}" id="soc-tab-chat">Личка ${unreadChats > 0 ? `<span class="soc-cnt">${unreadChats}</span>` : ''}</button>
      </div>
      <div id="social-body"></div>`;

    document.getElementById('soc-tab-feed').onclick = () => { haptic('light'); socialSubTab = 'feed'; activeChatHeroId = null; window.renderSocial(); };
    document.getElementById('soc-tab-chat').onclick = () => { haptic('light'); socialSubTab = 'chat'; activeChatHeroId = null; window.renderSocial(); };

    const body = document.getElementById('social-body');
    if (socialSubTab === 'feed') {
      const storiesHtml = `<div class="stories-strip">${HEROES.map(h => {
        const hasUnread = stories.some(e => e.charId === h.id && !st.readEpisodes.includes(e.id));
        return `<div class="story-item" data-story="${h.id}">
          <div class="story-ring ${hasUnread ? 'unread' : ''}">${heroAvaHtml(h, 54)}</div>
          <div class="story-name">${h.name}</div>
        </div>`;
      }).join('')}</div>`;

      const reqsHtml = pendingReqs.length ? `
        <div class="quest-sec" style="margin-top:0"><span>Заявки в друзья (${pendingReqs.length})</span><span>Участники LUNA4</span></div>
        ${pendingReqs.map(h => `<div class="req-card">
          ${heroAvaHtml(h, 42)}
          <div style="flex:1;min-width:0"><div style="font-weight:900;font-size:14px">${h.name}<span class="v-check">✓</span></div><div style="font-size:11px;color:var(--muted)">Хочет добавить тебя • ${h.role}</div></div>
          <button class="btn" style="padding:8px 14px;font-size:12px" data-add="${h.id}">Принять</button>
        </div>`).join('')}` : '';

      const posts = getUnlockedPosts();
      const postsHtml = posts.map(p => {
        const h = HEROES.find(x => x.id === p.charId) || HEROES[0];
        const liked = st.likedPosts.includes(p.id);
        return `<div class="post-card">
          <div class="post-head">
            ${heroAvaHtml(h, 38)}
            <div>
              <div style="font-weight:900;font-size:14px">${h.name}<span class="v-check">✓</span></div>
              <div style="font-size:11px;color:var(--muted)">${escapeHtml(p.place)} • ${escapeHtml(p.time)}</div>
            </div>
            <div class="post-badge">${p.badge}</div>
          </div>
          <div class="polaroid" style="background:${p.polaroidBg}">
            <div class="polaroid-ico">${p.polaroidIcon}</div>
            <div class="polaroid-t">${escapeHtml(p.polaroidTitle)}</div>
            <div class="polaroid-s">${escapeHtml(p.polaroidSub)}</div>
          </div>
          <div style="font-size:13.5px;line-height:1.48">${escapeHtml(p.text)}</div>
          <div class="post-phrase" data-audio="${p.file}" data-kr="${p.kr}">
            <div><div style="font-size:18px;font-weight:900">${p.kr} <span style="font-size:12px;color:var(--accent)">${p.tr}</span></div><div style="font-size:12px;color:var(--muted)">${p.ru}</div></div>
            <div class="ex-play">🔊</div>
          </div>
          <button class="post-act-btn ${liked ? 'liked' : ''}" data-like="${p.id}">${liked ? '♥ Нравится' : '♡ Лайк'}</button>
        </div>`;
      }).join('');

      body.innerHTML = storiesHtml + reqsHtml + postsHtml;
      body.querySelectorAll('[data-story]').forEach(el => el.onclick = () => { haptic('light'); openStoryFullscreen(el.dataset.story); });
      body.querySelectorAll('[data-add]').forEach(el => el.onclick = () => {
        const h = HEROES.find(x => x.id === el.dataset.add);
        st.friends.push(el.dataset.add); save(); haptic('ok'); sfx('ok');
        showToast(`${h ? h.name : 'Участник'} теперь в друзьях!\nНовое сообщение в Личке 💬`);
        window.renderSocial();
      });
      body.querySelectorAll('[data-like]').forEach(el => el.onclick = () => {
        const id = el.dataset.like;
        if (st.likedPosts.includes(id)) st.likedPosts = st.likedPosts.filter(x => x !== id);
        else st.likedPosts.push(id);
        save(); haptic('light'); window.renderSocial();
      });
      body.querySelectorAll('[data-audio]').forEach(el => el.onclick = () => { haptic('light'); playAudio(el.dataset.audio, el.dataset.kr); });
    } else {
      const friends = HEROES.filter(h => st.friends.includes(h.id));
      body.innerHTML = friends.map(h => {
        const sc = CHAT_SCRIPTS[h.id];
        const done = st.chatReplies[h.id] != null;
        return `<div class="chat-row" data-chat="${h.id}">
          ${heroAvaHtml(h, 46)}
          <div style="flex:1;min-width:0">
            <div style="font-weight:900;font-size:14px">${h.name}<span class="v-check">✓</span></div>
            <div style="font-size:12px;color:var(--muted);white-space:nowrap;overflow:hidden;text-overflow:ellipsis">${escapeHtml(sc.msgs[0])}</div>
          </div>
          ${done ? '<span style="font-size:12px;color:var(--success);font-weight:900">✓</span>' : '<span class="soc-dot"></span>'}
        </div>`;
      }).join('');
      body.querySelectorAll('[data-chat]').forEach(el => el.onclick = () => { haptic('light'); activeChatHeroId = el.dataset.chat; window.renderSocial(); });
    }
  };

  /* ====== 7. ЧИСТАЯ ЛИГА (С ЖИВЫМИ АВАТАРАМИ И ФИКСОМ СТАРЫХ БОТОВ) ====== */
  function weekStartTs(date) {
    const d = date ? new Date(date) : new Date();
    return new Date(d.getFullYear(), d.getMonth(), d.getDate() - ((d.getDay() + 6) % 7)).getTime();
  }
  function weekKeyOf(ts) { return 'W-' + weekStartTs(new Date(ts)); }
  function fmtWeekLeft(ms) {
    const t = Math.max(0, Math.floor(ms / 60000));
    return `${Math.floor(t / 1440)}д ${Math.floor((t % 1440) / 60)}ч`;
  }
  function hash01(n) {
    let x = (Math.floor(n) ^ 0x9e3779b9) >>> 0;
    x = Math.imul(x ^ (x >>> 16), 0x21f0aaad) >>> 0;
    x = Math.imul(x ^ (x >>> 15), 0x735a2d97) >>> 0;
    return ((x ^ (x >>> 15)) >>> 0) / 4294967296;
  }
  const BOT_NAMES = ['Hana','Minji','Soo','Jiwon','Yeri','Tae','Lumi','Sora','Nabi','Bora','Haneul','Juno','Rina','Kiki','Momo','Doyeon','Seojun','Aerin','Yoon','Nari'];

  function makeBotAvatar(seed) {
    const pick = (arr, salt) => arr[Math.floor(hash01(seed + salt) * arr.length) % arr.length].id;
    return {
      skin: pick(AVATAR_OPTS.skin, 11),
      eyes: pick(AVATAR_OPTS.eyes, 23),
      hair: pick(AVATAR_OPTS.hair, 37),
      hairColor: pick(AVATAR_OPTS.hairColor, 43),
      bg: pick(AVATAR_OPTS.bg, 53),
      outfit: pick(AVATAR_OPTS.outfit, 71),
      acc: hash01(seed + 89) > 0.55 ? pick(AVATAR_OPTS.acc, 97) : 'none'
    };
  }

  function buildWeeklyBots(seed) {
    const bots = [];
    for (let i = 0; i < WEEKLY_SIZE - 1; i++) {
      const r1 = hash01(seed + i * 7 + 1), r2 = hash01(seed + i * 13 + 5);
      const name = BOT_NAMES[Math.floor(hash01(seed + i * 31 + 3) * BOT_NAMES.length) % BOT_NAMES.length] + '_' + (10 + (i * 3));
      bots.push({
        id: 'bot-' + i, name,
        avatar: makeBotAvatar(seed + i * 101),
        cap: 60 + Math.round(r1 * 980), rate: 0.45 + r2 * 1.5
      });
    }
    return bots;
  }
  function botXp(bot, weekStart) {
    const p = Math.min(1, Math.max(0, Date.now() - weekStart) / (7 * 86400000));
    return Math.round(bot.cap * Math.pow(Math.min(1, p * bot.rate), 0.9));
  }
  function ensureWeeklyRoom() {
    const wk = weekKeyOf(Date.now()), w = st.weeklyRoom;
    const seed = (w && w.seed) || st.weeklyRoomSeed || Math.floor(Math.random() * 2e9);
    if (w && w.week === wk && Array.isArray(w.bots) && w.bots.length === WEEKLY_SIZE - 1) {
      /* Миграция старых ботов из кэша (убираем `undefined` и выдаём каждому аватар!) */
      w.bots.forEach((b, i) => {
        if (!b.avatar) b.avatar = makeBotAvatar(seed + i * 101);
        else if (!b.avatar.hairColor) b.avatar.hairColor = makeBotAvatar(seed + i * 101).hairColor;
      });
      return w;
    }
    st.weeklyRoomSeed = seed;
    st.weeklyRoom = { week: wk, seed, bots: buildWeeklyBots(seed) };
    return st.weeklyRoom;
  }
  function weeklyBoard() {
    const ws = weekStartTs(), room = ensureWeeklyRoom();
    const rows = room.bots.map((b, i) => ({
      id: b.id, name: b.name,
      avatar: b.avatar || makeBotAvatar((room.seed || 1) + i * 101),
      xp: botXp(b, ws)
    }));
    rows.push({ id: 'me', me: true, name: st.agencyName || 'Трейни', avatar: st.avatar, xp: Math.max(0, Math.round(st.weeklyXp || 0)) });
    rows.sort((a, b) => (b.xp - a.xp) || (a.me ? -1 : b.me ? 1 : 0));
    rows.forEach((r, i) => { r.pos = i + 1; });
    return rows;
  }
  function settleWeeklyLeague() {
    const curKey = weekKeyOf(Date.now()), prev = st.lastWeekKey;
    st.lastWeekKey = curKey;
    if (!prev || prev === curKey) return;
    const idx = st.weeklyLeague || 0, L = WEEKLY_LEAGUES[idx];
    const bots = (st.weeklyRoom && st.weeklyRoom.bots) || buildWeeklyBots(st.weeklyRoomSeed || 1);
    const pos = 1 + bots.filter(b => b.cap > (st.weeklyXp || 0)).length;
    if (pos <= ZONE_PROMOTE) { st.weeklyLeague = Math.min(WEEKLY_LEAGUES.length - 1, idx + 1); st.coins += L.promoteCoins; pendingWeeklyResult = `🎉 Место #${pos}! Повышение и +${L.promoteCoins} 🎵`; }
    else if (pos >= ZONE_DROP_FROM && idx > 0) { st.weeklyLeague = idx - 1; st.coins += L.midCoins; pendingWeeklyResult = `Итог недели: место #${pos}. +${L.midCoins} 🎵`; }
    else { st.coins += L.midCoins; pendingWeeklyResult = `Лига сохранена (место #${pos}). +${L.midCoins} 🎵`; }
    st.weeklyXp = 0; delete st.weeklyRoom; ensureWeeklyRoom(); save(false);
  }

  window.openLeaguePrizes = function () {
    const L = WEEKLY_LEAGUES[st.weeklyLeague || 0];
    const modal = document.getElementById('pack-modal');
    if (!modal) return;
    modal.classList.add('open');
    modal.innerHTML = `
      <div class="card-box" style="width:100%;max-width:340px;margin:0">
        <h3 style="margin:0 0 6px">${L.icon} Лига «${L.name}»</h3>
        <p style="font-size:12px;color:var(--muted)">Итоги подводятся каждый понедельник в 00:00.</p>
        <div class="q-row done"><span>▲ 1–7 место (Повышение)</span><b>+${L.promoteCoins} 🎵</b></div>
        <div class="q-row"><span>8–22 место (Удержание)</span><b>+${L.midCoins} 🎵</b></div>
        ${st.weeklyLeague > 0 ? '<div class="q-row"><span>▼ 23–30 место (Понижение)</span><b>—</b></div>' : ''}
        <button class="btn full" style="margin-top:10px" onclick="closePackModal()">Понятно</button>
      </div>`;
  };

  window.renderRank = function () {
    initStudioState();
    const screen = document.getElementById('screen-rank');
    if (!screen) return;
    const idx = st.weeklyLeague || 0, L = WEEKLY_LEAGUES[idx];
    const rows = weeklyBoard();
    const left = weekStartTs() + 7 * 86400000 - Date.now();

    const carousel = WEEKLY_LEAGUES.map((lg, i) => `
      <div class="lg-node ${i === idx ? 'cur' : (i < idx ? 'past' : '')}" style="--c:${lg.color}">
        <div class="lg-circle">${lg.icon}</div>
        <div class="lg-nm">${lg.short}</div>
      </div>`).join('');

    let listHtml = '';
    rows.forEach(r => {
      const pCls = r.pos <= 3 ? 'p' + r.pos : '';
      listHtml += `<div class="wr-row ${r.me ? 'me' : ''}">
        <div class="wr-pos ${pCls}">${r.pos}</div>
        ${renderAvatarSvg(r.avatar, 42)}
        <div class="wr-name">${escapeHtml(r.name)}${r.me ? ' (ты)' : ''}</div>
        <div class="wr-score">${r.xp} XP</div>
      </div>`;
      if (r.pos === ZONE_PROMOTE) listHtml += '<div class="zone-line up"></div>';
      if (idx > 0 && r.pos === ZONE_DROP_FROM - 1) listHtml += '<div class="zone-line down"></div>';
    });

    screen.innerHTML = `
      <div class="lg-top">
        <div><div class="lg-title">${L.icon} ${L.name}</div><div class="lg-timer" id="wr-timer">⏱️ ${fmtWeekLeft(left)}</div></div>
        <button class="lg-info-btn" onclick="openLeaguePrizes()" aria-label="Награды">ⓘ</button>
      </div>
      <div class="lg-carousel">${carousel}</div>
      <div>${listHtml}</div>`;

    if (weeklyTickTimer) clearInterval(weeklyTickTimer);
    weeklyTickTimer = setInterval(() => {
      const t = document.getElementById('wr-timer');
      if (!t || !document.getElementById('screen-rank')?.classList.contains('active')) { clearInterval(weeklyTickTimer); return; }
      t.textContent = '⏱️ ' + fmtWeekLeft(weekStartTs() + 7 * 86400000 - Date.now());
    }, 30000);
  };

  /* ====== 8. ПРОФИЛЬ: ПОДВКЛАДКИ «КВЕСТЫ» И «АЧИВКИ» ====== */
  const DAILY_QUESTS = [
    { title: 'Первый шаг', desc: 'Завершить 1 урок', coins: 20, xp: 30, goal: 1, flag: 'p1', val: d => d.lessons },
    { title: 'Чистый бит', desc: 'Комбо 3+ верных ответа подряд', coins: 15, xp: 25, goal: 3, flag: 'p2', val: d => d.combo },
    { title: 'Словарный запас', desc: 'Перевернуть 5 карточек в Словаре', coins: 15, xp: 20, goal: 5, flag: 'p3', val: d => d.cards },
    { title: 'Идеальный слух', desc: 'Завершить шаг с диктантом/аудио', coins: 15, xp: 25, goal: 1, flag: 'p4', val: d => d.dict },
    { title: 'Двойной камбэк', desc: 'Завершить второй урок за день', coins: 25, xp: 40, goal: 2, flag: 'p5', val: d => d.lessons }
  ];
  function isQuestDone(q) { return !!st.daily[q.flag] || q.val(st.daily) >= q.goal; }
  function syncQuestProgress() {
    let gained = 0;
    DAILY_QUESTS.forEach(q => { if (isQuestDone(q) && !st.daily[q.flag]) { st.daily[q.flag] = true; gained++; st.coins += q.coins; addWeeklyXp(q.xp); } });
    if (gained) st.monthly.pts += gained;
    if (gained) save(false);
  }
  window.trackQuest = function (type, value) {
    initStudioState();
    const d = st.daily;
    if (type === 'lesson') { d.lessons++; const td = todayKey(); if (!st.weekly.days.includes(td)) st.weekly.days.push(td); }
    else if (type === 'dict') { if (value == null || !d.dictSeen.includes(value)) { if (value != null) d.dictSeen.push(value); d.dict++; } }
    else if (type === 'card') { if (value == null || !d.cardSeen.includes(value)) { if (value != null) d.cardSeen.push(value); d.cards++; } }
    else if (type === 'combo') { d.combo = Math.max(d.combo || 0, Number(value) || 0); }
    syncQuestProgress(); save(false);
  };

  function getAchievementsList(learnedW) {
    return [
      { id: 'ach-first',   icon: '🌱', title: 'Первый трек',       desc: 'Пройди первый урок курса', cur: Math.min(1, st.done.length), goal: 1 },
      { id: 'ach-hangul',  icon: '🎓', title: 'Код Хангыля',       desc: 'Заверши все 9 этапов Блока 1', cur: Math.min(9, st.done.length), goal: 9 },
      { id: 'ach-vocab',   icon: '📖', title: 'Словарный запас',   desc: 'Выучи 30 корейских слов', cur: Math.min(30, learnedW), goal: 30 },
      { id: 'ach-streak',  icon: '🔥', title: 'Горячий ритм',      desc: 'Держи серию 7 дней подряд', cur: Math.min(7, st.streak.count || 1), goal: 7 },
      { id: 'ach-luna',    icon: '💬', title: 'Свой в LUNA4',      desc: 'Подружись со всеми 4 участниками', cur: Math.min(4, st.friends.length), goal: 4 },
      { id: 'ach-league',  icon: '🏆', title: 'Дебют в чартах',    desc: 'Поднимись выше лиги «Трейни»', cur: st.weeklyLeague >= 1 ? 1 : 0, goal: 1 }
    ];
  }

  window.renderBinder = function () {
    initStudioState();
    syncQuestProgress();
    const screen = document.getElementById('screen-binder');
    if (!screen) return;
    const lv = getStudioLevel(st.xp);
    const vocab = Array.isArray(window.VOCAB) ? window.VOCAB : [];
    const rules = Array.isArray(window.RULES) ? window.RULES : [];
    const learnedW = vocab.filter(w => st.done.includes(w.l)).length;
    const learnedR = rules.filter(r => st.done.includes(r.l)).length;
    const dCnt = DAILY_QUESTS.filter(isQuestDone).length;
    const wCnt = Math.min(st.weekly.days.length, 5);

    const now = new Date();
    const curMoIdx = now.getMonth(), curYr = now.getFullYear();
    const curMo = MONTHS[curMoIdx];
    const moKey = `${curYr}-${curMoIdx}`;
    const moGot = st.monthlyBadges.includes(moKey);
    const moPts = Math.min(st.monthly.pts, MONTHLY_GOAL);
    const daysLeft = new Date(curYr, curMoIdx + 1, 0).getDate() - now.getDate();

    let subHtml = '';
    if (profileSubTab === 'quests') {
      subHtml = `
        <div class="quest-sec" style="margin-top:4px"><span>Ежедневные квесты</span><span>${dCnt}/5</span></div>
        ${DAILY_QUESTS.map(q => `<div class="q-row ${isQuestDone(q) ? 'done' : ''}">
          <div><div style="font-size:13px;font-weight:800">${isQuestDone(q) ? '✓ ' : ''}${q.title}</div><div style="font-size:11px;color:var(--muted)">${q.desc} • +${q.coins} 🎵</div></div>
          <div style="font-size:12px;font-weight:900;color:var(--accent)">${Math.min(q.val(st.daily), q.goal)}/${q.goal}</div>
        </div>`).join('')}
        ${dCnt === 5 && !st.daily.claimed ? '<button class="btn gold full" id="claim-daily">Забрать бонус дня (+50 🎵 • +50 XP)</button>' : ''}

        <div class="quest-sec"><span>Недельный челлендж</span><span>${wCnt}/5 дней</span></div>
        <div class="q-row ${st.weekly.claimed ? 'done' : ''}">
          <div><div style="font-size:13px;font-weight:800">5 дней с уроками → +40 🎵</div></div>
          ${wCnt >= 5 && !st.weekly.claimed ? '<button class="btn gold" style="padding:7px 12px;font-size:12px" id="claim-weekly">Забрать</button>' : `<span style="font-size:12px;font-weight:800;color:var(--muted)">${st.weekly.claimed ? '✓' : wCnt + '/5'}</span>`}
        </div>

        <div class="quest-sec"><span>Кубок месяца</span><span>Осталось ${daysLeft} дн.</span></div>
        <div class="trophy-hero">
          <div class="th-top">
            <div class="th-cup">${curMo.icon}</div>
            <div style="flex:1;min-width:0">
              <div style="font-size:16px;font-weight:900;color:var(--text)">${curMo.full}</div>
              <div style="font-size:12px;color:var(--accent);font-weight:800">${curMo.theme} • Награда +150 🎵</div>
              <div style="font-size:11px;color:var(--muted);margin-top:3px">Закрывай дейлики (+1 балл), чтобы открыть кубок во вкладке «Ачивки»</div>
            </div>
          </div>
          <div style="display:flex;justify-content:space-between;font-size:11px;font-weight:800;margin-bottom:5px">
            <span>Прогресс месяца</span><span style="color:var(--accent)">${moPts} / ${MONTHLY_GOAL}</span>
          </div>
          <div class="bar-bg"><div class="bar-fill" style="width:${Math.round((moPts / MONTHLY_GOAL) * 100)}%"></div></div>
          ${moGot ? '<div style="margin-top:10px;font-size:12px;font-weight:900;color:var(--success)">🏆 Кубок получен! Смотри во вкладке «Ачивки»</div>'
            : (moPts >= MONTHLY_GOAL ? '<button class="btn gold full" id="claim-trophy" style="margin-top:10px">Забрать кубок и +150 🎵</button>' : '')}
        </div>`;
    } else {
      const achs = getAchievementsList(learnedW);
      const gotAchs = achs.filter(a => a.cur >= a.goal).length;
      subHtml = `
        <div class="quest-sec" style="margin-top:4px"><span>Достижения</span><span>${gotAchs}/${achs.length}</span></div>
        ${achs.map(a => {
          const got = a.cur >= a.goal;
          const pct = Math.round((a.cur / Math.max(1, a.goal)) * 100);
          return `<div class="ach-card ${got ? 'got' : ''}">
            <div class="ach-ico">${a.icon}</div>
            <div style="flex:1;min-width:0">
              <div style="display:flex;justify-content:space-between;align-items:center;gap:6px">
                <div style="font-size:13.5px;font-weight:900;color:var(--text)">${a.title}</div>
                <div style="font-size:11px;font-weight:900;color:${got ? 'var(--success)' : 'var(--muted)'}">${got ? '✓ Получено' : `${a.cur}/${a.goal}`}</div>
              </div>
              <div style="font-size:11.5px;color:var(--muted);margin:2px 0 6px">${a.desc}</div>
              <div class="bar-bg"><div class="bar-fill" style="width:${pct}%"></div></div>
            </div>
          </div>`;
        }).join('')}

        <div class="quest-sec"><span>Кубки месяца ${curYr}</span><span>${st.monthlyBadges.length}/12</span></div>
        <div class="shelf-grid">${MONTHS.map(mo => {
          const got = st.monthlyBadges.includes(`${curYr}-${mo.m}`), isCur = mo.m === curMoIdx;
          return `<div class="shelf-slot ${got ? 'got' : (isCur ? 'cur' : '')}">
            <div style="font-size:22px">${(got || isCur) ? mo.icon : '🔒'}</div>
            <div style="font-size:10px;font-weight:800;margin-top:3px;color:var(--text)">${mo.name}</div>
          </div>`;
        }).join('')}</div>`;
    }

    screen.innerHTML = `
      <div class="prof-card">
        <div class="prof-top">
          ${renderAvatarSvg(st.avatar, 66)}
          <div style="flex:1;min-width:0">
            <div class="prof-name">${escapeHtml(st.agencyName)}</div>
            <div class="prof-lvl">Уровень ${lv.lvl} • ${lv.epoch}</div>
            <div class="bar-bg" style="margin-top:6px"><div class="bar-fill" style="width:${lv.pct}%"></div></div>
          </div>
        </div>
        <div class="prof-stats">
          <span>🔥 Серия: <b>${st.streak.count} дн.</b></span>
          <span>❄️ Заморозки: <b>${st.streakFreeze}/${STREAK_FREEZE_MAX}</b></span>
          <span>📖 Слов: <b>${learnedW}/${vocab.length}</b></span>
          <span>📑 Правил: <b>${learnedR}/${rules.length}</b></span>
        </div>
        <div class="prof-actions">
          <button class="btn" onclick="openAvatarModal()">Изменить образ</button>
          <button class="btn ghost" id="prof-rename">Имя</button>
        </div>
      </div>

      <div class="mode-switch">
        <button class="mode-btn ${profileSubTab === 'quests' ? 'active' : ''}" id="prof-tab-q">Квесты</button>
        <button class="mode-btn ${profileSubTab === 'achievements' ? 'active' : ''}" id="prof-tab-a">Ачивки</button>
      </div>
      ${subHtml}`;

    document.getElementById('prof-tab-q').onclick = () => { haptic('light'); profileSubTab = 'quests'; window.renderBinder(); };
    document.getElementById('prof-tab-a').onclick = () => { haptic('light'); profileSubTab = 'achievements'; window.renderBinder(); };
    document.getElementById('prof-rename').onclick = () => {
      const modal = document.getElementById('pack-modal');
      modal.classList.add('open');
      modal.innerHTML = `<div class="card-box" style="width:100%;max-width:330px;margin:0">
        <h3>Новое имя</h3>
        <input id="rn-in" class="onb-input" maxlength="20" value="${escapeHtml(st.agencyName)}">
        <button class="btn full" id="rn-ok">Сохранить</button>
      </div>`;
      document.getElementById('rn-ok').onclick = () => {
        const v = document.getElementById('rn-in').value.trim();
        if (v) { st.agencyName = v.slice(0, 20); save(); closePackModal(); window.renderBinder(); }
      };
    };
    const cd = document.getElementById('claim-daily');
    if (cd) cd.onclick = () => { st.daily.claimed = true; st.coins += 50; st.xp += 50; addWeeklyXp(50); save(); haptic('ok'); sfx('win'); fireConfetti(); showToast('+50 🎵 и +50 XP!'); window.renderBinder(); };
    const cw = document.getElementById('claim-weekly');
    if (cw) cw.onclick = () => { st.weekly.claimed = true; st.coins += 40; save(); haptic('ok'); sfx('win'); fireConfetti(); showToast('+40 🎵 за неделю!'); window.renderBinder(); };
    const ct = document.getElementById('claim-trophy');
    if (ct) ct.onclick = () => {
      if (!st.monthlyBadges.includes(moKey)) st.monthlyBadges.push(moKey);
      st.coins += 150; save(); haptic('ok'); sfx('win'); fireConfetti();
      showToast(`🏆 ${curMo.full} получен! +150 🎵`);
      window.renderBinder();
    };
  };

  /* ====== 9. ШТОРКА МАГАЗИНА ====== */
  window.showStreakInfo = function () {
    initStudioState();
    showToast(`🔥 Серия: ${st.streak.count} дн.\n❄️ Заморозки: ${st.streakFreeze}/${STREAK_FREEZE_MAX}\nЗаморозка спасает серию при пропуске 1 дня.`, 3200);
  };

  window.openShopSheet = function (toastMsg) {
    initStudioState(); syncResources();
    const modal = document.getElementById('pack-modal');
    if (!modal) return;
    const boostOn = !!(st.xpBoostUntil && Date.now() < st.xpBoostUntil);
    const waitTxt = st.energy >= MAX_ENERGY ? 'Полный заряд' : `+1 через ${fmtWait(getEnergyRegenMs() - (Date.now() - st.lastEnergyTs))}`;
    modal.classList.remove('full');
    modal.classList.add('open', 'sheet');
    modal.innerHTML = `
      <div class="sheet-box">
        <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:14px">
          <div style="font-size:18px;font-weight:900">Магазин • 🎵 ${st.coins}</div>
          <button class="close-btn" onclick="closePackModal()" style="width:32px;height:32px;font-size:14px">✕</button>
        </div>
        <div class="shop-card">
          <div class="shop-ico">👑</div>
          <div style="flex:1"><div style="font-weight:900;font-size:14px">VIP-статус</div><div style="font-size:11px;color:var(--muted)">Безлимит лайтстиков + 2 заморозки</div></div>
          <button class="btn ghost" style="padding:8px 10px;font-size:11px" onclick="alert('Оплата Telegram Stars скоро появится!')">Stars</button>
        </div>
        <div class="shop-card">
          <div class="shop-ico">⚡</div>
          <div style="flex:1"><div style="font-weight:900;font-size:14px">Удвоитель XP (24ч)</div><div style="font-size:11px;color:var(--muted)">${boostOn ? 'Уже активен!' : '×2 XP за уроки и задания'}</div></div>
          <button class="btn" style="padding:8px 12px;font-size:12px" id="sh-boost" ${boostOn ? 'disabled' : ''}>${boostOn ? 'Активен' : XP_BOOST_PRICE + ' 🎵'}</button>
        </div>
        <div class="shop-card">
          <div class="shop-ico">❄️</div>
          <div style="flex:1"><div style="font-weight:900;font-size:14px">Заморозка стрика</div><div style="font-size:11px;color:var(--muted)">В запасе ${st.streakFreeze}/${STREAK_FREEZE_MAX}</div></div>
          <button class="btn" style="padding:8px 12px;font-size:12px" id="sh-freeze" ${st.streakFreeze >= STREAK_FREEZE_MAX ? 'disabled' : ''}>${st.streakFreeze >= STREAK_FREEZE_MAX ? 'Макс.' : STREAK_FREEZE_PRICE + ' 🎵'}</button>
        </div>
        <div class="shop-card" style="flex-wrap:wrap">
          <div class="shop-ico">⚡</div>
          <div style="flex:1"><div style="font-weight:900;font-size:14px">Лайтстики • ${st.energy}/${MAX_ENERGY}</div><div style="font-size:11px;color:var(--muted)">${waitTxt}</div></div>
          <div style="display:flex;gap:8px;width:100%;margin-top:4px">
            <button class="btn ghost" style="flex:1;padding:9px;font-size:12px" onclick="buyEnergy(1,30)" ${st.energy >= MAX_ENERGY ? 'disabled' : ''}>+1 (30 🎵)</button>
            <button class="btn" style="flex:1;padding:9px;font-size:12px" onclick="buyEnergy(5,100)" ${st.energy >= MAX_ENERGY ? 'disabled' : ''}>5/5 (100 🎵)</button>
          </div>
        </div>
        <div class="shop-card" style="cursor:pointer" onclick="openAvatarModal()">
          <div class="shop-ico">✨</div>
          <div style="flex:1"><div style="font-weight:900;font-size:14px">Редактор образа</div><div style="font-size:11px;color:var(--muted)">Причёски, очки, жакет сцены, Ночной Сеул</div></div>
          <span style="font-weight:900;color:var(--accent)">Открыть ›</span>
        </div>
      </div>`;
    const bb = document.getElementById('sh-boost');
    if (bb) bb.onclick = () => {
      if (st.coins < XP_BOOST_PRICE) return alert(`Нужно ${XP_BOOST_PRICE} 🎵.`);
      st.coins -= XP_BOOST_PRICE; st.xpBoostUntil = Date.now() + XP_BOOST_MS;
      save(); haptic('ok'); sfx('win'); showToast('⚡ Бустер ×2 XP включён на 24 часа!'); window.openShopSheet();
    };
    const bf = document.getElementById('sh-freeze');
    if (bf) bf.onclick = () => {
      if (st.coins < STREAK_FREEZE_PRICE) return alert(`Нужно ${STREAK_FREEZE_PRICE} 🎵.`);
      st.coins -= STREAK_FREEZE_PRICE; st.streakFreeze++;
      save(); haptic('ok'); sfx('win'); showToast('❄️ Заморозка куплена!'); window.openShopSheet();
    };
    if (toastMsg) showToast(toastMsg);
  };
  window.openQuickShop = window.openShopSheet;

  /* ====== 10. ТРЕКИНГ УРОКОВ ДЛЯ КВЕСТОВ ====== */
  const origRenderStep = window.renderStep;
  window.renderStep = function () {
    origRenderStep();
    const body = document.getElementById('study-body'), s = queue[qIdx];
    if (body && s && (s.type === 'draw' || s.type === 'listen' || s.type === 'listen_build')) {
      body.querySelectorAll('.feedback-bar.ok').forEach(fb => {
        if (fb.dataset.dictTracked) return;
        fb.dataset.dictTracked = '1';
        if (typeof window.awardDictationStep === 'function') window.awardDictationStep();
      });
    }
    if (!body || !s || (s.type !== 'choice' && s.type !== 'listen')) return;
    const lid = curL ? curL.id : null;
    if (lid !== comboTrackedLessonId) { comboTrackedLessonId = lid; lessonComboRun = 0; lessonMaxCombo = 0; }
    body.querySelectorAll('.opt-btn').forEach((btn, idx) => {
      const orig = btn.onclick;
      btn.onclick = () => {
        if (idx === s.correct) { lessonComboRun++; if (lessonComboRun > lessonMaxCombo) lessonMaxCombo = lessonComboRun; }
        else lessonComboRun = 0;
        if (typeof orig === 'function') orig();
      };
    });
  };

  const origFinishLesson = window.finishLesson;
  window.finishLesson = function () {
    if (!curL) return origFinishLesson();
    const passed = !(curL.isExam && mistakes > 4);
    origFinishLesson();
    if (!passed) return;
    initStudioState();
    window.trackQuest('lesson');
    if (lessonMaxCombo > 0) window.trackQuest('combo', lessonMaxCombo);
    lessonComboRun = 0; lessonMaxCombo = 0; comboTrackedLessonId = null;
    syncResources(); updateSocialBadge(); save();
  };

  /* ====== 11. СТАРТ ====== */
  function bootStudio() {
    initStudioState();
    syncResources();
    updateSocialBadge();
    renderLessons();
    if (!st.onboarded) setTimeout(openOnboarding, 250);
    if (pendingFreezeToast) { pendingFreezeToast = false; showToast(`❄️ Заморозка спасла серию 🔥 ${st.streak.count} дн.!`, 3200); }
    if (pendingStreakReward) { const r = pendingStreakReward; pendingStreakReward = 0; setTimeout(() => showToast(`🔥 Серия ${r} дней! +30 🎵`, 3000), 600); }
    if (pendingWeeklyResult) { const m = pendingWeeklyResult; pendingWeeklyResult = false; setTimeout(() => showToast(m, 3500), 1200); }
  }

  if (window.AppData) window.AppData.whenReady(bootStudio);
  else bootStudio();
})();
