// The language comes from the address: /ur/... is Urdu, /ar/... is Arabic, anything else is English.
export const LANGS = [
  { code: 'en', name: 'English', dir: 'ltr' },
  { code: 'ur', name: 'اردو', dir: 'rtl' },
  { code: 'ar', name: 'العربية', dir: 'rtl' },
];

const first = typeof window === 'undefined' ? '' : window.location.pathname.split('/')[1];
export const LANG = LANGS.some((l) => l.code === first) ? first : 'en';
export const RTL = LANG !== 'en';
const prefix = (lang) => (lang === 'en' ? '' : '/' + lang);

// '/ur/prices/' -> '/prices'
export const bare = (path) => {
  const p = path.replace(/^\/(ur|ar)(?=\/|$)/, '').replace(/\/+$/, '');
  return p || '/';
};
// '/prices' -> '/ur/prices'
export const inLang = (path, lang = LANG) => prefix(lang) + (path === '/' && lang !== 'en' ? '' : path);

const words = { en: {}, ur: {}, ar: {} };
export const setWords = (lang, list) => (words[lang] = list);

const missing = new Set();
const known = new Set();
const LATIN_OK = /^[\d\s.,:%+\-–/|()•&]*$/;

// Looks an English sentence up. {0}, {1} are filled from the other arguments.
export function translate(lang, text, ...values) {
  const key = text.trim();
  let out = words[lang][key];
  if (out === undefined) {
    if (lang !== 'en' && !LATIN_OK.test(key) && !known.has(key)) missing.add(key);
    out = key;
  }
  out = text.slice(0, text.length - text.trimStart().length) + out + text.slice(text.trimEnd().length);
  out = out.replace(/\{(\d)\}/g, (_, i) => values[i]);
  if (lang !== 'en') known.add(out.trim());
  return out;
}
export const t = (text, ...values) => translate(LANG, text, ...values);

// Tests read this to find sentences with no translation
if (typeof window !== 'undefined') window.untranslated = missing;
