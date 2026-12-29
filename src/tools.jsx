import React from 'react';
import { LISTINGS, full } from './content.js';
import { t } from './i18n/index.js';

export function Select({ label, value, onChange, options }) {
  return (
    <label className="field">
      <span>{label}</span>
      <select value={value} onChange={(e) => onChange(e.target.value)}>
        {options.map(([v, text]) => (
          <option key={v} value={v}>
            {text}
          </option>
        ))}
      </select>
    </label>
  );
}

function Range({ label, value, set, min, max, step, show }) {
  return (
    <label className="range">
      <span>
        {label} <b>{show(value)}</b>
      </span>
      <input
        type="range"
        min={min}
        max={max}
        step={step}
        value={value}
        onChange={(e) => set(Number(e.target.value))}
      />
    </label>
  );
}

export function Tools({ initial }) {
  const PRICED = LISTINGS.filter((l) => l.price);
  const [id, setId] = React.useState(initial || PRICED[0]?.id);
  const [down, setDown] = React.useState(30);
  const [months, setMonths] = React.useState(12);
  const [qty, setQty] = React.useState('5');
  const [unit, setUnit] = React.useState('marla');
  const [perMarla, setPerMarla] = React.useState('272.25');
  const item = PRICED.find((l) => l.id === id);
  if (!item) return null;
  const first = (item.price * down) / 100;
  const monthly = (item.price - first) / months;
  const marla = Math.max(0, Number(qty) || 0) * (unit === 'kanal' ? 20 : 1);
  const sqft = marla * Number(perMarla);
  const f = (n) => n.toLocaleString('en-US', { maximumFractionDigits: 2 });

  return (
    <div className="tools">
      <div className="tool">
        <h3>Split the cost</h3>
        <Select label="File" value={id} onChange={setId} options={PRICED.map((l) => [l.id, l.title])} />
        <Range label="First payment" value={down} set={setDown} min={10} max={90} step={5} show={(v) => v + '%'} />
        <Range label="Spread over" value={months} set={setMonths} min={3} max={36} step={3} show={(v) => t('{0} months', v)} />
        <div className="result" aria-live="polite">
          <span>
            Pay first <b>{full(first)}</b>
          </span>
          <span>
            Then each month <b>{full(monthly)}</b>
          </span>
        </div>
        <p>
          <small>
            This only divides the land cost. It is not an offer. Ask whether instalments are
            available, and on what terms.
          </small>
        </p>
      </div>
      <div className="tool">
        <h3>Convert land size</h3>
        <div className="convert">
          <label className="field">
            <span>Amount</span>
            <input type="number" min="0" step="any" inputMode="decimal" value={qty} onChange={(e) => setQty(e.target.value)} />
          </label>
          <Select label="Unit" value={unit} onChange={setUnit} options={[['marla', 'Marla'], ['kanal', 'Kanal']]} />
        </div>
        <Select
          label="Marla standard"
          value={perMarla}
          onChange={setPerMarla}
          options={[['272.25', '272.25 sq ft'], ['250', '250 sq ft'], ['225', '225 sq ft']]}
        />
        <div className="result" aria-live="polite">
          <span>
            Square feet <b>{f(sqft)}</b>
          </span>
          <span>
            Square yards <b>{f(sqft / 9)}</b>
          </span>
          <span>
            Kanal <b>{f(marla / 20)}</b>
          </span>
        </div>
        <p>
          <small>Societies use different marla sizes. Ask which one applies to your file.</small>
        </p>
      </div>
    </div>
  );
}
