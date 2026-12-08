// UI: стан, рендер, події. Математика кольору в color.js, токени в tokens.js.
import { normalizeHex, formatOklch, STEPS } from './color.js';
import { buildTokens, checkContrast, toCss, TOKEN_NAMES } from './tokens.js';
import { translate, translatePage, DEFAULT_LANG, LANG_KEY } from './i18n.js';

// Збігається з першим пресетом в index.html (пресети лежать у розмітці, щоб панель не росла після JS).
const DEFAULT_HEX = '#4F46E5';

const TOAST_MS = 1600;

const $ = (selector) => document.querySelector(selector);

const el = {
  box: $('#hexbox'),
  input: $('#hex-input'),
  picker: $('#hex-picker'),
  chip: $('#hex-chip'),
  error: $('#hex-error'),
  presets: $('#presets'),
  main: $('.main'),
  metaAnchor: $('#meta-anchor'),
  metaOklch: $('#meta-oklch'),
  metaOnAccent: $('#meta-on-accent'),
  brandScale: $('#brand-scale'),
  neutralScale: $('#neutral-scale'),
  tokensBody: $('#tokens-body'),
  light: $('#cmp-light'),
  dark: $('#cmp-dark'),
  css: $('#css-code'),
  copyCss: $('#copy-css'),
  share: $('#share'),
  theme: $('#theme-toggle'),
  lang: $('#lang-toggle'),
  toast: $('#toast'),
};

const THEME_KEY = 'tokens-lab-theme';

// Мову вже виставив інлайн-скрипт у head (зі збереженої або англійська).
const state = { hex: DEFAULT_HEX, css: '', lang: document.documentElement.lang };
const t = (key, values) => translate(state.lang, key, values);

// --- рендер ---

function swatches(scale, anchor) {
  return STEPS.map((step) => {
    const hex = scale[step];
    const mine = step === anchor ? `<span class="swatch__badge">${t('swatch.mine')}</span>` : '';
    const name = `${step === anchor ? `${t('swatch.mine')} ` : ''}${step} ${hex.slice(1)}, ${t('swatch.copy')}`;
    return `<button type="button" class="swatch" data-copy="${hex}" aria-label="${name}">
      <span class="swatch__chip" style="--swatch: ${hex}">${mine}</span>
      <span class="swatch__step">${step}</span>
      <span class="swatch__hex">${hex.slice(1)}</span>
    </button>`;
  }).join('');
}

function tokenCell(token, label) {
  return `<td data-label="${label}"><div class="tokens__cell">
    <span class="tokens__chip" style="--swatch: ${token.hex}"></span>
    <span class="tokens__ref">${token.ref}</span>
    <span class="tokens__hex">${token.hex}</span>
  </div></td>`;
}

function tokenRows({ light, dark }) {
  return TOKEN_NAMES.map(
    (name) => `<tr>
      <td class="tokens__name">${name}</td>
      ${tokenCell(light[name], t('theme.light'))}
      ${tokenCell(dark[name], t('theme.dark'))}
    </tr>`,
  ).join('');
}

// Тон бейджа: зелений, якщо пара досягла свого мінімуму, жовтий для тексту на рівні AA Large, червоний для Fail.
const tone = (result) => (result.level === 'Fail' ? 'fail' : result.pass ? 'ok' : 'warn');
const badge = (result, text) => `<span class="badge badge--${tone(result)}">${text}</span>`;
const note = (result) => badge(result, `${result.level} ${result.ratio.toFixed(1)}`);

function renderCompare(root, title, theme) {
  const results = checkContrast(theme);
  const byId = Object.fromEntries(results.map((result) => [result.id, result]));
  const passed = results.filter((result) => result.pass).length;

  root.style.cssText = TOKEN_NAMES.map((name) => `--pv-${name}: ${theme[name].hex}`).join('; ');
  root.innerHTML = `
    <div class="cmp__head">
      <h3 class="cmp__title">${title}</h3>
      <span class="cmp__count">${t('cmp.passed', { passed, total: results.length })}</span>
    </div>
    <div class="pv" role="img" aria-label="${t('pv.label')}">
      <div class="pv-card">
        <div class="pv-line pv-line--split">
          <span class="pv-muted">${t('pv.subscription')}</span>
          <span class="pv-status"><span class="pv-dot"></span>${t('pv.active')} ${note(byId['success-surface'])}</span>
        </div>
        <div class="pv-line"><span class="pv-title">${t('pv.plan')}</span>${note(byId['text-surface'])}</div>
        <p class="pv-desc">${t('pv.description')}</p>
        <div class="pv-field">
          <span class="pv-label">Email</span>
          <span class="pv-input">yourmail.gmail.com</span>
        </div>
        <div class="pv-line"><span class="pv-error">${t('pv.error')}</span>${note(byId['danger-surface'])}</div>
        <div class="pv-actions">
          <span class="pv-btn pv-btn--primary">${t('pv.subscribe')}</span>
          <span class="pv-btn pv-btn--primary pv-btn--hover">${t('pv.hover')}</span>
          <span class="pv-btn pv-btn--outline">${t('pv.later')}</span>
          ${note(byId['on-accent'])}
        </div>
      </div>
      <div class="pv-foot"><span class="pv-muted">${t('pv.updated')}</span>${note(byId['muted-bg'])}</div>
    </div>
    <ul class="pairs">
      ${results
        .map(
          (result) => `<li class="pair" style="--chip-bg: var(--pv-${result.bg}); --chip-fg: var(--pv-${result.fg})">
            <span class="pair__chip" aria-hidden="true">Aa</span>
            <span class="pair__name">${t(`pair.${result.id}`)} <span class="pair__ref">· ${result.fg} / ${result.bg}</span></span>
            <span class="pair__result">
              <span class="pair__ratio">${result.ratio.toFixed(2)}:1</span>
              ${badge(result, result.level)}
            </span>
          </li>`,
        )
        .join('')}
    </ul>`;
}

function render() {
  const tokens = buildTokens(state.hex);

  el.chip.style.background = state.hex;
  el.picker.value = state.hex.toLowerCase();
  for (const button of el.presets.children) {
    button.setAttribute('aria-pressed', String(button.dataset.hex === state.hex));
  }

  el.metaAnchor.textContent = `brand-${tokens.anchor}`;
  el.metaOklch.textContent = formatOklch(state.hex);
  el.metaOnAccent.textContent = `on-accent ${tokens.themes.light['on-accent'].ref === 'white' ? 'white' : 'dark'}`;

  el.brandScale.innerHTML = swatches(tokens.scales.brand, tokens.anchor);
  el.neutralScale.innerHTML = swatches(tokens.scales.neutral);
  el.tokensBody.innerHTML = tokenRows(tokens.themes);
  renderCompare(el.light, t('cmp.light'), tokens.themes.light);
  renderCompare(el.dark, t('cmp.dark'), tokens.themes.dark);

  state.css = toCss(tokens);
  el.css.textContent = state.css;
}

// --- поле hex ---

function showError(message) {
  el.error.textContent = message;
  el.error.hidden = false;
  el.box.dataset.invalid = 'true';
  el.input.setAttribute('aria-invalid', 'true');
}

function clearError() {
  el.error.hidden = true;
  el.box.dataset.invalid = 'false';
  el.input.setAttribute('aria-invalid', 'false');
}

// Адресу /p/:id скидаємо на /, щойно колір змінився: інакше можна скопіювати посилання на стару палітру.
function resetUrl() {
  if (location.pathname !== '/') history.replaceState(null, '', '/');
}

// keepUrl: палітру відкрито за посиланням, адреса лишається.
function setHex(hex, { keepUrl = false } = {}) {
  clearError();
  el.input.value = hex.slice(1);
  if (hex !== state.hex || !el.brandScale.children.length) {
    state.hex = hex;
    render();
    if (!keepUrl) resetUrl();
  }
}

// Поки користувач друкує: 6 символів застосовуємо одразу, символ не з hex або більше шести
// символів одразу помилка, неповний ввід (4-5 символів) мовчки чекає, а 3 символи
// приймаємо на blur або Enter.
function onInput() {
  const text = el.input.value.replace(/^#/, '').replace(/\s/g, '').toUpperCase();
  if (el.input.value !== text) el.input.value = text;

  if (/[^0-9A-F]/.test(text) || text.length > 6) return showError(t('hex.error'));
  if (text.length === 6) return setHex(`#${text}`);
  clearError();
}

function commit() {
  const text = el.input.value;
  if (!text) return setHex(state.hex);
  const hex = normalizeHex(text);
  if (hex) setHex(hex);
  else showError(t('hex.error'));
}

el.input.addEventListener('input', onInput);
// Виділяємо все при фокусі: нове значення замінює старе, а не дописується в кінець.
el.input.addEventListener('focus', () => setTimeout(() => el.input.select(), 0));
el.input.addEventListener('blur', commit);
el.input.addEventListener('keydown', (event) => {
  if (event.key === 'Enter') commit();
});
el.picker.addEventListener('input', () => setHex(normalizeHex(el.picker.value)));

for (const button of el.presets.children) {
  button.addEventListener('click', () => setHex(button.dataset.hex));
}

// --- копіювання і тост ---

let toastTimer;

function showToast(message) {
  el.toast.textContent = message;
  el.toast.classList.add('is-visible');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => el.toast.classList.remove('is-visible'), TOAST_MS);
}

function legacyCopy(text) {
  const area = document.createElement('textarea');
  area.value = text;
  area.setAttribute('readonly', '');
  area.style.cssText = 'position: fixed; opacity: 0';
  document.body.append(area);
  area.select();
  const ok = document.execCommand('copy');
  area.remove();
  return ok;
}

async function copyText(text) {
  let ok = false;
  try {
    await navigator.clipboard.writeText(text);
    ok = true;
  } catch {
    ok = legacyCopy(text);
  }
  showToast(t(ok ? 'toast.copied' : 'toast.copyFailed'));
}

document.addEventListener('click', (event) => {
  const target = event.target.closest('[data-copy]');
  if (target) copyText(target.dataset.copy);
});

// --- тема і мова інтерфейсу ---

const THEME_LABELS = { dark: 'theme.light', light: 'theme.dark' };
const currentTheme = () => (document.documentElement.dataset.theme === 'light' ? 'light' : 'dark');
// Як і кнопка теми, кнопка мови підписана тим, на що перемкне.
const NEXT_LANG = { en: { code: 'uk', label: 'UA' }, uk: { code: 'en', label: 'EN' } };

// Кнопка підписана тим, на що перемкне: у темній темі «Light», у світлій «Dark».
function applyTheme(theme) {
  document.documentElement.dataset.theme = theme;
  const label = t(THEME_LABELS[theme]);
  el.theme.textContent = label;
  // Доступна назва починається з видимого тексту (WCAG 2.5.3 Label in Name).
  el.theme.setAttribute('aria-label', t('theme.toggle', { label }));
}

function remember(key, value) {
  try {
    localStorage.setItem(key, value);
  } catch {
    // Приватний режим: вибір просто не збережеться.
  }
}

function applyLang(lang) {
  state.lang = lang;
  document.documentElement.lang = lang;
  translatePage(document, lang);
  const { label } = NEXT_LANG[lang];
  el.lang.textContent = label;
  el.lang.setAttribute('aria-label', t('lang.toggle', { label }));
  applyTheme(currentTheme());
  if (!el.error.hidden) el.error.textContent = t('hex.error');
  if (el.brandScale.children.length) render();
}

el.theme.addEventListener('click', () => {
  const theme = currentTheme() === 'dark' ? 'light' : 'dark';
  applyTheme(theme);
  remember(THEME_KEY, theme);
});

el.lang.addEventListener('click', () => {
  const { code } = NEXT_LANG[state.lang];
  applyLang(code);
  remember(LANG_KEY, code);
});

// Англійська вже в розмітці, тому на старті перекладаємо лише збережену українську.
if (state.lang === DEFAULT_LANG) applyTheme(currentTheme());
else applyLang(state.lang);
delete document.documentElement.dataset.translating;

el.copyCss.addEventListener('click', () => copyText(state.css));

// --- поділитися ---

const PALETTE_PATH = /^\/p\/([0-9a-z]{4,12})\/?$/;

async function savePalette(hex) {
  const response = await fetch('/api/palettes', {
    method: 'POST',
    headers: { 'content-type': 'application/json' },
    body: JSON.stringify({ hex }),
  });
  if (!response.ok) throw new Error(`HTTP ${response.status}`);
  return response.json();
}

// Копіює текст, який стане відомий після запиту. Safari дозволяє писати в буфер лише в межах
// жесту кліку, тому в ClipboardItem передаємо проміс, а не чекаємо відповіді. Не кидає помилок.
async function copyEventually(textPromise) {
  try {
    if (window.ClipboardItem && navigator.clipboard?.write) {
      const blob = textPromise.then((text) => new Blob([text], { type: 'text/plain' }));
      await navigator.clipboard.write([new ClipboardItem({ 'text/plain': blob })]);
      return true;
    }
  } catch {
    // Пробуємо звичайний шлях нижче.
  }
  try {
    const text = await textPromise;
    if (!navigator.clipboard?.writeText) return legacyCopy(text);
    await navigator.clipboard.writeText(text);
    return true;
  } catch {
    return false;
  }
}

async function share() {
  el.share.disabled = true;
  el.share.setAttribute('aria-busy', 'true');

  const saved = savePalette(state.hex);
  const copied = copyEventually(saved.then(({ url }) => url));
  try {
    const { id } = await saved;
    history.replaceState(null, '', `/p/${id}`);
    showToast(t((await copied) ? 'toast.linkCopied' : 'toast.linkInAddressBar'));
  } catch {
    showToast(t('toast.saveFailed'));
  } finally {
    el.share.disabled = false;
    el.share.removeAttribute('aria-busy');
  }
}

el.share.addEventListener('click', share);

// Повертає hex збереженої палітри або null (з тостом про причину).
async function loadSharedPalette(id) {
  try {
    const response = await fetch(`/api/palettes/${id}`);
    if (response.status === 404) {
      showToast(t('toast.notFound'));
      return null;
    }
    if (!response.ok) throw new Error(`HTTP ${response.status}`);
    const { hex } = await response.json();
    return normalizeHex(hex);
  } catch {
    showToast(t('toast.loadFailed'));
    return null;
  }
}

// main прихований, поки JS не наповнив його: інакше порожні секції малюються першими, а потім
// штовхають усе вниз (стрибок макета). finally відкриває main навіть якщо щось пішло не так.
async function start() {
  try {
    const id = PALETTE_PATH.exec(location.pathname)?.[1];
    const shared = id ? await loadSharedPalette(id) : null;
    setHex(shared ?? state.hex, { keepUrl: Boolean(shared) });
    if (id && !shared) resetUrl();
  } finally {
    el.main.removeAttribute('data-pending');
  }
}

start();
