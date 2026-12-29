// Prices, plots and news saved from the /admin page. They replace the lists in content.js.
import { LISTINGS, NEWS, SIZES, TYPES } from './content.js';
import { IMAGES } from './images.js';
import { DB_KEY, DB_URL } from './site.js';

export const headers = (token) => ({
  apikey: DB_KEY,
  'Content-Type': 'application/json',
  ...(token && { Authorization: 'Bearer ' + token }),
});

export async function readSite() {
  const r = await fetch(DB_URL + '/rest/v1/site?select=key,value', { headers: headers(), cache: 'no-store' });
  if (!r.ok) throw new Error('Could not read the saved prices (' + r.status + ')');
  return Object.fromEntries((await r.json()).map((row) => [row.key, row.value]));
}

const text = (v) => (typeof v === 'string' ? v : '');
// Keeps one bad entry from breaking the whole site
export const goodListing = (l) => /^[a-z0-9-]+$/.test(l?.id) && text(l.title) && TYPES.includes(l.type) && l.type !== 'All' && IMAGES[l.img];

export function applySite({ listings, news }) {
  if (Array.isArray(listings)) {
    const clean = listings.filter((l) => goodListing(l) && !l.hidden).map((l) => ({
      ...l,
      about: text(l.about),
      price: l.price > 0 ? Number(l.price) : undefined,
      size: SIZES.includes(l.size) ? l.size : undefined,
    }));
    if (clean.length) LISTINGS.splice(0, LISTINGS.length, ...clean);
  }
  if (Array.isArray(news)) NEWS.splice(0, NEWS.length, ...news.filter((n) => text(n?.title)));
}

// Waits briefly for the saved lists; a slow or missing database never holds the site back for long
export async function loadLive() {
  if (!DB_URL) return;
  const KEY = 'mgh-live';
  try {
    const site = await Promise.race([readSite(), new Promise((_, no) => setTimeout(() => no(new Error('slow')), 2500))]);
    applySite(site);
    localStorage.setItem(KEY, JSON.stringify(site));
  } catch {
    try {
      applySite(JSON.parse(localStorage.getItem(KEY)) || {});
    } catch {
      // Nothing saved on this device; the lists in content.js are used
    }
  }
}
