// Translates every piece of text as it is put on the page, so pages are written in plain English.
// Text built from parts must go through t('... {0} ...', value) instead.
import { Fragment, jsx as reactJsx, jsxs as reactJsxs } from 'react/jsx-runtime';
import { LANG, t } from './index.js';

export { Fragment };
const TEXT_PROPS = ['alt', 'aria-label', 'title', 'placeholder'];
const word = (v) => (typeof v === 'string' && v.trim() ? t(v) : v);

function translated(type, props) {
  if (LANG === 'en' || !props || (typeof type !== 'string' && type !== Fragment)) return props;
  const out = { ...props };
  if (Array.isArray(out.children)) out.children = out.children.map(word);
  else out.children = word(out.children);
  for (const p of TEXT_PROPS) if (out[p]) out[p] = word(out[p]);
  if (props.children === undefined) delete out.children;
  return out;
}
export const jsx = (type, props, key) => reactJsx(type, translated(type, props), key);
export const jsxs = (type, props, key) => reactJsxs(type, translated(type, props), key);
