// Сторінка 404 статична: тут лише переклад, якщо збережена українська.
import { DEFAULT_LANG, translatePage } from './i18n.js';

const root = document.documentElement;
if (root.lang !== DEFAULT_LANG) translatePage(document, root.lang);
delete root.dataset.translating;
