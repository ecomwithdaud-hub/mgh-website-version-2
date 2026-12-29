# MGH Pakistan website, Ravi Estate

    npm install
    npm run dev

- `src/content.js`: prices, properties, precincts, questions, page titles, and the SAMPLE reviews and documents. Adding a line to `LISTINGS` creates the card and its page.
- `src/pages/`: the pages. A new page also needs a line in `PAGES` (content.js) and `ROUTES` (App.jsx).
- `src/ui.jsx`: shared cards, carousel, turning cards, clips and form.
- `src/i18n/`: Urdu (`ur.js`) and Arabic (`ar.js`). Each line is the English sentence and its translation. If you change an English sentence, change its line there too, or it shows in English. The language comes from the address: `/ur/...`, `/ar/...`.
- `src/site.js`: the site's address. Change it when the site gets its own domain name.
- `src/maps.jsx`, `src/overseas.jsx`: satellite map, precinct sketch and prices in other currencies.
- `src/style.css`: colours and layout.
- `public/assets`: pictures and video. Pictures are WebP.

## Admin page

`/admin` changes prices, plots and news. It needs a Supabase project:

1. In Supabase, add a login under Authentication > Users > Add user.
2. Run `admin/setup.sql` in the SQL Editor.
3. Put the project URL and the publishable key in `src/site.js` (`DB_URL`, `DB_KEY`). Never put the secret key there.

Until then the site uses `src/content.js`. Once connected, the saved lists replace it. Search result descriptions keep the prices from `content.js` until those are changed too.

`npm run build` also writes one HTML file per page (`scripts/pages.mjs`) for search and link previews.
Pushing to `main` publishes the site on Vercel.

Icons: Font Awesome Free (CC BY 4.0).
