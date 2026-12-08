import { test, describe } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { MESSAGES, DEFAULT_LANG, translate, translatePage } from '../public/i18n.js';
import { CONTRAST_PAIRS } from '../public/tokens.js';

const read = (path) => readFileSync(new URL(`../${path}`, import.meta.url), 'utf8');
const pages = { 'index.html': read('public/index.html'), '404.html': read('public/404.html') };
const app = read('public/app.js');
const keys = Object.keys(MESSAGES.en);
const placeholders = (text) => [...text.matchAll(/\{(\w+)\}/g)].map((m) => m[1]).sort();
const tags = (html) => html.match(/<[a-z][^>]*>/g);
const attribute = (tag, name) => new RegExp(`\\s${name}="([^"]*)"`).exec(tag)?.[1];

describe('словник', () => {
  test('обидві мови мають ті самі ключі і підстановки', () => {
    assert.deepEqual(Object.keys(MESSAGES.uk).sort(), [...keys].sort());
    for (const key of keys) assert.deepEqual(placeholders(MESSAGES.uk[key]), placeholders(MESSAGES.en[key]), key);
  });

  test('немає порожніх рядків і довгих тире, в англійській немає кирилиці', () => {
    for (const [lang, messages] of Object.entries(MESSAGES)) {
      for (const [key, text] of Object.entries(messages)) {
        assert.ok(text.trim(), `${lang} ${key}`);
        assert.doesNotMatch(text, /[–—]/, `${lang} ${key}`);
      }
    }
    for (const [key, text] of Object.entries(MESSAGES.en)) assert.doesNotMatch(text, /[Ѐ-ӿ]/, key);
  });

  test('translate підставляє значення', () => {
    assert.equal(translate('en', 'cmp.passed', { passed: 0, total: 7 }), '0/7 passed');
    assert.equal(translate('uk', 'cmp.passed', { passed: 6, total: 7 }), '6/7 пройдено');
  });

  test('кожна пара контрасту і кожен t() з app.js мають переклад', () => {
    for (const { id } of CONTRAST_PAIRS) assert.ok(keys.includes(`pair.${id}`), id);
    for (const [, key] of app.matchAll(/\bt\('([^']+)'/g)) assert.ok(keys.includes(key), key);
    for (const [, key] of app.matchAll(/'((?:toast|theme)\.[A-Za-z]+)'/g)) assert.ok(keys.includes(key), key);
  });
});

describe('розмітка і мова за замовчуванням', () => {
  test('сторінки відкриваються англійською', () => {
    assert.equal(DEFAULT_LANG, 'en');
    for (const [name, html] of Object.entries(pages)) assert.match(html, /<html lang="en"/, name);
  });

  test('перемикач мови має дві опції, вибрана мова за замовчуванням', () => {
    const options = [...pages['index.html'].matchAll(/class="lang__option" data-code="([a-z]+)" aria-pressed="(true|false)"/g)];
    assert.deepEqual(options.map((m) => m[1]), Object.keys(MESSAGES).reverse());
    assert.deepEqual(options.filter((m) => m[2] === 'true').map((m) => m[1]), [DEFAULT_LANG]);
  });

  test('текст у розмітці збігається з англійським словником', () => {
    for (const [name, html] of Object.entries(pages)) {
      for (const [, key, text] of html.matchAll(/\sdata-i18n="([^"]+)"[^>]*>([^<]*)</g)) {
        assert.equal(text, MESSAGES.en[key], `${name} ${key}`);
      }
      for (const tag of tags(html)) {
        for (const target of ['aria-label', 'title', 'content']) {
          const key = attribute(tag, `data-i18n-${target}`);
          if (key) assert.equal(attribute(tag, target), MESSAGES.en[key], `${name} ${key}`);
        }
      }
    }
  });

  test('поза скриптом і коментарями в розмітці немає кирилиці', () => {
    for (const [name, html] of Object.entries(pages)) {
      const markup = html.replace(/<script[\s\S]*?<\/script>|<!--[\s\S]*?-->/g, '');
      assert.doesNotMatch(markup, /[Ѐ-ӿ]/, name);
    }
  });

  test('в app.js не лишилося українських рядків поза коментарями', () => {
    assert.doesNotMatch(app.replace(/\/\/.*$/gm, ''), /[Ѐ-ӿ]/);
  });

  test('translatePage пише текст і атрибути', () => {
    const node = (attributes) => ({
      attributes,
      textContent: '',
      getAttribute(name) { return this.attributes[name]; },
      setAttribute(name, value) { this.attributes[name] = value; },
    });
    const label = node({ 'data-i18n': 'share' });
    const nav = node({ 'data-i18n-aria-label': 'nav.label' });
    const root = { querySelectorAll: (selector) => [label, nav].filter((n) => selector.slice(1, -1) in n.attributes) };
    translatePage(root, 'uk');
    assert.equal(label.textContent, 'Поділитися');
    assert.equal(nav.attributes['aria-label'], 'Розділи');
  });
});
