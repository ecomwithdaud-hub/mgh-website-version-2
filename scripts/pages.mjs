// After the build, write one HTML file per page and language, so each has its own title and link preview.
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { PATHS, SITE, metaFor } from '../src/content.js';
import { LANGS, inLang, setWords } from '../src/i18n/index.js';
import ur from '../src/i18n/ur.js';
import ar from '../src/i18n/ar.js';

setWords('ur', ur);
setWords('ar', ar);

const html = readFileSync('dist/index.html', 'utf8');
const esc = (s) => s.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;');
const address = (path, lang) => SITE + (inLang(path, lang) || '/');

const page = (path, { code, dir }) => {
  const m = metaFor(path, code);
  const links = path
    ? `<meta property="og:url" content="${address(path, code)}">
<link rel="canonical" href="${address(path, code)}">
${LANGS.map((l) => `<link rel="alternate" hreflang="${l.code}" href="${address(path, l.code)}">`).join('\n')}
<link rel="alternate" hreflang="x-default" href="${address(path, 'en')}">`
    : '<meta name="robots" content="noindex">';
  return html
    .replace('<html lang="en" dir="ltr">', `<html lang="${code}" dir="${dir}">`)
    .replace(/<!--meta-->[\s\S]*<!--\/meta-->/, `<title>${esc(m.title)}</title>
<meta name="description" content="${esc(m.description)}">
<meta property="og:type" content="website">
<meta property="og:title" content="${esc(m.title)}">
<meta property="og:description" content="${esc(m.description)}">
<meta property="og:image" content="${SITE}/assets/${m.image}">
<meta name="twitter:card" content="summary_large_image">
${links}`);
};

const urls = [];
for (const lang of LANGS)
  for (const path of PATHS) {
    const folder = 'dist' + inLang(path === '/' && lang.code === 'en' ? '' : path, lang.code);
    mkdirSync(folder, { recursive: true });
    writeFileSync(`${folder}/index.html`, page(path, lang));
    urls.push(address(path, lang.code));
  }
writeFileSync('dist/404.html', page('', LANGS[0]));
// The private page: a real address, kept out of search
mkdirSync('dist/admin', { recursive: true });
writeFileSync('dist/admin/index.html', page('', LANGS[0]).replace(/<title>.*<\/title>/, '<title>MGH Pakistan admin</title>'));
writeFileSync('dist/robots.txt', `User-agent: *\nAllow: /\nSitemap: ${SITE}/sitemap.xml\n`);
writeFileSync(
  'dist/sitemap.xml',
  `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.map((u) => `<url><loc>${u}</loc></url>`).join('\n')}\n</urlset>\n`
);
console.log(`${urls.length} pages written`);
