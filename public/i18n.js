// Тексти інтерфейсу двома мовами. Англійська за замовчуванням: вона ж лежить у розмітці,
// tests/i18n.test.js стежить, щоб розмітка і словник не розійшлися.

export const DEFAULT_LANG = 'en';
export const LANG_KEY = 'tokens-lab-lang';

export const MESSAGES = {
  en: {
    'meta.description': 'Enter your brand hex to get a 50-950 scale, light and dark theme tokens and a WCAG contrast check.',
    'skip': 'Skip to results',
    'nav.label': 'Sections',
    'nav.scale': 'Scale',
    'nav.tokens': 'Tokens',
    'nav.contrast': 'Contrast',
    'nav.export': 'Export',
    'lang.switch': 'UA EN, English interface',
    'share': 'Share',
    'panel.label': 'Brand color',
    'panel.eyebrow': '01 / Brand color',
    'intro.title': 'One color. A whole token system.',
    'intro.text': 'Enter your brand hex to get a 50-950 scale, light and dark theme tokens and a WCAG contrast check.',
    'picker.title': 'Pick a color',
    'picker.label': 'Open the color picker',
    'presets.label': 'Try',
    'preset.indigo': 'Indigo',
    'preset.yellow': 'Yellow',
    'preset.teal': 'Teal',
    'preset.terracotta': 'Terracotta',
    'meta.anchor': 'Your color',
    'meta.button': 'Button, light theme',
    'hex.error': 'Use 3 or 6 characters: digits 0-9 and letters A-F.',

    'scale.eyebrow': '02 / Scale',
    'scale.title': 'Tonal scale',
    'scale.note': 'Click a swatch to copy its hex',
    'swatch.mine': 'yours',
    'swatch.copy': 'copy hex',

    'tokens.eyebrow': '03 / Tokens',
    'tokens.title': 'Semantic tokens',
    'tokens.note': 'Components use only these, not the primitives',
    'tokens.column': 'Token',
    'theme.light': 'Light',
    'theme.dark': 'Dark',
    'theme.toggle': '{label}, switch theme',

    'contrast.eyebrow': '04 / Contrast',
    'contrast.title': 'Checked on a live UI',
    'contrast.note': 'WCAG 2.2: text 4.5:1, UI elements 3:1',
    'cmp.light': 'Light theme',
    'cmp.dark': 'Dark theme',
    'cmp.passed': '{passed}/{total} passed',
    'pv.label': 'Sample card, field and buttons using the tokens of this theme',
    'pv.subscription': 'Subscription',
    'pv.active': 'Active',
    'pv.plan': 'Pro for designers',
    'pv.description': 'Unlimited palettes, Figma export and shared access for your team.',
    'pv.error': 'The address is missing @',
    'pv.subscribe': 'Subscribe',
    'pv.hover': 'Hover',
    'pv.later': 'Later',
    'pv.updated': 'Updated 2 min ago',
    'pair.text-bg': 'Text on background',
    'pair.muted-bg': 'Secondary text',
    'pair.text-surface': 'Text in a card',
    'pair.on-accent': 'Button label',
    'pair.accent-bg': 'Button on background',
    'pair.danger-surface': 'Error',
    'pair.success-surface': 'Success',

    'export.eyebrow': '05 / Export',
    'export.title': 'Take it to your project',
    'export.format': 'Export format',
    'export.soon': 'Coming soon',
    'export.code': 'CSS code of the tokens',
    'copy': 'Copy',

    'toast.copied': 'Copied',
    'toast.copyFailed': 'Could not copy',
    'toast.linkCopied': 'Link copied',
    'toast.linkInAddressBar': 'Could not copy, the link is in the address bar',
    'toast.saveFailed': 'Could not save the palette',
    'toast.notFound': 'Palette not found',
    'toast.loadFailed': 'Could not load the palette',

    'notfound.documentTitle': 'Page not found - Tokens Lab',
    'notfound.title': 'Page not found',
    'notfound.text': 'There is no such address. The palette link may be incomplete or out of date.',
    'notfound.home': 'Back to home',
  },
  uk: {
    'meta.description': 'Введи hex бренду - отримаєш шкалу 50-950, токени для світлої і темної теми та перевірку контрасту WCAG.',
    'skip': 'До результатів',
    'nav.label': 'Розділи',
    'nav.scale': 'Шкала',
    'nav.tokens': 'Токени',
    'nav.contrast': 'Контраст',
    'nav.export': 'Експорт',
    'lang.switch': 'UA EN, англійський інтерфейс',
    'share': 'Поділитися',
    'panel.label': 'Бренд-колір',
    'panel.eyebrow': '01 / Бренд-колір',
    'intro.title': 'Один колір. Уся система токенів.',
    'intro.text': 'Введи hex бренду - отримаєш шкалу 50-950, токени для світлої і темної теми та перевірку контрасту WCAG.',
    'picker.title': 'Обрати колір',
    'picker.label': 'Обрати колір у пікері',
    'presets.label': 'Спробуй',
    'preset.indigo': 'Індиго',
    'preset.yellow': 'Жовтий',
    'preset.teal': 'Бірюза',
    'preset.terracotta': 'Теракота',
    'meta.anchor': 'Твій колір',
    'meta.button': 'Кнопка, світла',
    'hex.error': 'Потрібно 3 або 6 символів: цифри 0-9 і літери A-F.',

    'scale.eyebrow': '02 / Шкала',
    'scale.title': 'Тональна шкала',
    'scale.note': 'Клік по свотчу копіює hex',
    'swatch.mine': 'твій',
    'swatch.copy': 'копіювати hex',

    'tokens.eyebrow': '03 / Токени',
    'tokens.title': 'Семантичні токени',
    'tokens.note': 'Компоненти беруть тільки їх, не примітиви',
    'tokens.column': 'Токен',
    'theme.light': 'Світла',
    'theme.dark': 'Темна',
    'theme.toggle': '{label}, перемкнути тему',

    'contrast.eyebrow': '04 / Контраст',
    'contrast.title': 'Перевірка на живому UI',
    'contrast.note': 'WCAG 2.2: текст 4.5:1, UI-елементи 3:1',
    'cmp.light': 'Світла тема',
    'cmp.dark': 'Темна тема',
    'cmp.passed': '{passed}/{total} пройдено',
    'pv.label': 'Приклад картки, поля і кнопок з токенами цієї теми',
    'pv.subscription': 'Підписка',
    'pv.active': 'Активна',
    'pv.plan': 'Pro для дизайнерів',
    'pv.description': 'Безлімітні палітри, експорт у Figma і спільний доступ для команди.',
    'pv.error': 'Бракує @ в адресі',
    'pv.subscribe': 'Оформити',
    'pv.hover': 'Наведення',
    'pv.later': 'Пізніше',
    'pv.updated': 'Оновлено 2 хв тому',
    'pair.text-bg': 'Текст на фоні',
    'pair.muted-bg': 'Другорядний текст',
    'pair.text-surface': 'Текст у картці',
    'pair.on-accent': 'Підпис кнопки',
    'pair.accent-bg': 'Кнопка на фоні',
    'pair.danger-surface': 'Помилка',
    'pair.success-surface': 'Успіх',

    'export.eyebrow': '05 / Експорт',
    'export.title': 'Забирай у проєкт',
    'export.format': 'Формат експорту',
    'export.soon': 'Буде в наступному кроці',
    'export.code': 'CSS-код токенів',
    'copy': 'Копіювати',

    'toast.copied': 'Скопійовано',
    'toast.copyFailed': 'Не вдалося скопіювати',
    'toast.linkCopied': 'Посилання скопійовано',
    'toast.linkInAddressBar': 'Не вдалося скопіювати, посилання в адресному рядку',
    'toast.saveFailed': 'Не вдалося зберегти палітру',
    'toast.notFound': 'Палітру не знайдено',
    'toast.loadFailed': 'Не вдалося завантажити палітру',

    'notfound.documentTitle': 'Сторінку не знайдено - Tokens Lab',
    'notfound.title': 'Сторінку не знайдено',
    'notfound.text': 'Такої адреси немає. Можливо, посилання на палітру неповне або застаріло.',
    'notfound.home': 'На головну',
  },
};

/** Текст за ключем із підстановкою {name}. Невідомий ключ повертається як є. */
export function translate(lang, key, values = {}) {
  const text = (MESSAGES[lang] ?? MESSAGES[DEFAULT_LANG])[key] ?? key;
  return text.replace(/\{(\w+)\}/g, (match, name) => values[name] ?? match);
}

// Атрибут у розмітці -> куди писати переклад.
const TARGETS = {
  'data-i18n': (node, text) => {
    node.textContent = text;
  },
  'data-i18n-aria-label': (node, text) => node.setAttribute('aria-label', text),
  'data-i18n-title': (node, text) => node.setAttribute('title', text),
  'data-i18n-content': (node, text) => node.setAttribute('content', text),
};

/** Перекладає всю статичну розмітку всередині root. */
export function translatePage(root, lang) {
  for (const [attribute, write] of Object.entries(TARGETS)) {
    for (const node of root.querySelectorAll(`[${attribute}]`)) {
      write(node, translate(lang, node.getAttribute(attribute)));
    }
  }
}
