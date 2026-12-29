import React from 'react';
import { CURRENCIES, LISTINGS, RATES, full } from './content.js';
import { t } from './i18n/index.js';
import { Link } from './router.jsx';

// Free daily rates, no key needed: github.com/fawazahmed0/exchange-api
const RATES_URL = 'https://cdn.jsdelivr.net/npm/@fawazahmed0/currency-api@latest/v1/currencies/pkr.min.json';

let today; // asked for once per visit
function useRates() {
  const [rates, setRates] = React.useState(RATES);
  React.useEffect(() => {
    let live = true;
    today ||= fetch(RATES_URL).then((r) => (r.ok ? r.json() : Promise.reject(r.status)));
    today
      .then(({ date, pkr }) => {
        const next = { date };
        for (const [code] of CURRENCIES) next[code] = 1 / pkr[code];
        if (live && CURRENCIES.every(([code]) => next[code] > 0 && next[code] < Infinity)) setRates(next);
      })
      .catch(() => {}); // keep the saved rates; their date is shown beside the prices
    return () => (live = false);
  }, []);
  return rates;
}

export function AbroadPrices() {
  const priced = LISTINGS.filter((l) => l.price);
  const rates = useRates();
  const [code, setCode] = React.useState('gbp');
  const [amount, setAmount] = React.useState('5000');
  const [, , sign] = CURRENCIES.find(([c]) => c === code);
  const own = (rupees) => sign + ' ' + Math.round(rupees / rates[code]).toLocaleString('en-US');
  return (
    <div className="abroad">
      <div className="search-tabs gallery-tabs" role="group" aria-label="Currency">
        {CURRENCIES.map(([c, name]) => <button key={c} type="button" aria-pressed={c === code} onClick={() => setCode(c)}>{name}</button>)}
      </div>
      <div className="abroad-grid">
        {priced.map((l) => (
          <Link key={l.id} to={'/properties/' + l.id} className="abroad-card">
            <span>{l.title}</span>
            <b><bdi dir="ltr">{own(l.price)}</bdi></b>
            <small>{full(l.price)}</small>
          </Link>
        ))}
      </div>
      <div className="abroad-convert">
        <label className="field">
          <span>{t('Your amount in {0}', sign)}</span>
          <input type="number" min="0" inputMode="decimal" value={amount} onChange={(e) => setAmount(e.target.value)} />
        </label>
        <p aria-live="polite"><b>{full(Math.max(0, Number(amount) || 0) * rates[code])}</b></p>
      </div>
      <p>
        <small>{t('Land cost only, at about {0} rupees to 1 {1} on {2}. Your bank’s rate will differ.', rates[code].toFixed(2), sign, '\u2066' + rates.date + '\u2069')}</small>
      </p>
    </div>
  );
}
