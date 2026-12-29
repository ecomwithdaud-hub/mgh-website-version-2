import React from 'react';
import { LISTINGS, MAP_PIN, MAP_QUERY, PRECINCTS } from './content.js';
import { LANG, t } from './i18n/index.js';
import { Link } from './router.jsx';
import { Img } from './ui.jsx';

export const mapsUrl = 'https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent(MAP_QUERY);
const directionsUrl = 'https://www.google.com/maps/dir/?api=1&destination=' + MAP_PIN;

// label, Google map type (h is satellite with road names, m is the road map), zoom
const VIEWS = [
  ['MGH up close', 'h', 16],
  ['MGH and the shore', 'h', 14],
  ['The whole lake', 'h', 11],
  ['Road map', 'm', 14],
];

export function SatelliteMap() {
  const [view, setView] = React.useState(0);
  const [, type, zoom] = VIEWS[view];
  return (
    <div className="satellite">
      <div className="search-tabs gallery-tabs" role="group" aria-label="Map view">
        {VIEWS.map(([name], i) => (
          <button key={name} type="button" aria-pressed={view === i} onClick={() => setView(i)}>{name}</button>
        ))}
      </div>
      <iframe key={view} className="live-map" title="Google satellite map of MGH Pakistan, Mangla" loading="lazy" allowFullScreen referrerPolicy="no-referrer-when-downgrade"
        src={`https://www.google.com/maps?output=embed&hl=${LANG}&q=${MAP_PIN}&t=${type}&z=${zoom}`} />
      <div className="actions">
        <a className="btn" href={directionsUrl} target="_blank" rel="noopener">Directions to MGH</a>
        <a className="more" href={mapsUrl} target="_blank" rel="noopener">Open in Google Maps</a>
      </div>
    </div>
  );
}

// A sketch: zone shape, then where its number sits. These are not surveyed boundaries.
const ZONES = [
  ['M150 190Q220 95 335 92L322 306 112 330Q95 250 150 190Z', 222, 222],
  ['M335 92Q450 50 565 82L560 300 322 306Z', 445, 200],
  ['M565 82Q700 90 765 180 815 240 800 325L560 300Z', 682, 212],
  ['M112 330L322 306 368 548Q250 560 182 498 110 425 112 330Z', 236, 430],
  ['M322 306L560 300 572 535Q470 575 368 548Z', 456, 432],
  ['M560 300L800 325Q800 430 735 490 670 545 572 535Z', 676, 420],
];

export function PrecinctMap() {
  const [n, setN] = React.useState(1);
  const p = PRECINCTS[n - 1];
  const offers = p.ready ? LISTINGS.filter((l) => l.type === 'Ready plots' || l.type === 'Commercial') : [];
  return (
    <div className="pmap">
      <div>
        <svg viewBox="0 0 900 620" aria-hidden="true">
          <rect className="pmap-lake" width="900" height="620" rx="18" />
          <path className="pmap-waves" d="M20 60q20-12 40 0t40 0M800 70q20-12 40 0t40 0M30 560q20-12 40 0t40 0M790 570q20-12 40 0t40 0M20 440q15-10 30 0t30 0M830 400q15-10 30 0t30 0M430 600q20-12 40 0t40 0" />
          <path className="pmap-shore" d="M120 170Q220 60 340 62 460 22 580 52 725 60 795 165 850 240 830 340 830 450 755 520 680 580 575 565 470 605 360 578 230 590 155 520 75 440 82 325 65 235 120 170Z" />
          {ZONES.map(([d, x, y], i) => (
            <g key={d} className={`pmap-zone ${n === i + 1 ? 'on' : ''} ${PRECINCTS[i].ready ? 'ready' : ''}`} onClick={() => setN(i + 1)}>
              <path d={d} />
              <text x={x} y={y + 22}>{i + 1}</text>
            </g>
          ))}
        </svg>
        <div className="pmap-tabs" role="group" aria-label="Precincts">
          {PRECINCTS.map((x) => <button key={x.n} type="button" aria-pressed={x.n === n} aria-label={x.title} onClick={() => setN(x.n)}>{x.n}</button>)}
        </div>
      </div>
      <div className="pmap-card" key={n} aria-live="polite">
        <Img name={p.img} alt="" loading="lazy" />
        <div>
          <span className={`pill ${p.ready ? 'pill-ready' : ''}`}>{p.ready ? 'Plots ready' : 'Under development'}</span>
          <h3>{p.title}</h3>
          <p>{p.line}</p>
          {p.pic && <p><small>{t('Picture: {0}', t(p.pic))}</small></p>}
          {offers.length > 0 ? (
            <ul>{offers.map((l) => <li key={l.id}><Link to={'/properties/' + l.id}>{l.title}</Link></li>)}</ul>
          ) : (
            <p>Plot numbers are not listed yet. Locations for 10 Marla and 1 Kanal files are expected in February 2027.</p>
          )}
          <Link className="btn" to="/properties">See properties</Link>
        </div>
      </div>
    </div>
  );
}
