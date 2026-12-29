import React from 'react';
import { BUDGETS, LISTINGS, SITE_ADDRESS, SIZES, STEPS, TYPES, full, short } from '../content.js';
import { t } from '../i18n/index.js';
import { Icon } from '../icons.jsx';
import { Link } from '../router.jsx';
import { Select, Tools } from '../tools.jsx';
import { Carousel, PageHero, Picture, PlotCard, Reveal, Section, useSite } from '../ui.jsx';

export const EMPTY_FILTER = { type: 'All', size: SIZES[0], budget: 0 };
export const matches = (l, f) =>
  (f.type === 'All' || l.type === f.type) &&
  (f.size === SIZES[0] || l.size === f.size) &&
  (!f.budget || (l.price && l.price <= f.budget));

export function FilterBar({ children }) {
  const { filter, setFilter } = useSite();
  const set = (k) => (v) => setFilter((f) => ({ ...f, [k]: k === 'budget' ? Number(v) : v }));
  return (
    <div className="search">
      <div className="search-tabs" role="group" aria-label="Property type">
        {TYPES.map((type) => (
          <button key={type} type="button" aria-pressed={filter.type === type} onClick={() => set('type')(type)}>{type}</button>
        ))}
      </div>
      <div className="search-row">
        <Select label="Size" value={filter.size} onChange={set('size')} options={SIZES.map((s) => [s, s])} />
        <Select label="Budget" value={filter.budget} onChange={set('budget')} options={BUDGETS} />
        {children}
      </div>
    </div>
  );
}

export function Properties() {
  const { filter, setFilter } = useSite();
  const shown = LISTINGS.filter((l) => matches(l, filter));
  return (
    <>
      <PageHero title="Properties at MGH" ur="اپنا پلاٹ تلاش کریں" img="aerial" text="Tap the heart to build a shortlist of plots and files." />
      <Section className="pull-up">
        <FilterBar>
          <p className="search-count" aria-live="polite"><b>{shown.length}</b> {shown.length === 1 ? 'match' : 'matches'}</p>
        </FilterBar>
        {shown.length === 0 && (
          <div className="empty">
            <p>Nothing listed matches all three. Try another size, or ask us directly.</p>
            <button type="button" className="btn" onClick={() => setFilter(EMPTY_FILTER)}>Clear filters</button>
          </div>
        )}
        <div className="plots">{shown.map((l, i) => <PlotCard key={l.id} l={l} i={i} />)}</div>
        <p><small>Land cost only as listed. Ask about development, transfer and other charges before paying.</small></p>
      </Section>
    </>
  );
}

export function Property({ listing: l }) {
  const { saved, toggleSaved } = useSite();
  const others = LISTINGS.filter((x) => x.id !== l.id).sort((a, b) => (b.type === l.type) - (a.type === l.type));
  return (
    <>
      <Section className="property">
        <p className="crumbs"><Link to="/properties">Properties</Link> / {l.type}</p>
        <div className="property-grid">
          <Reveal from="left"><Picture name={l.img} alt={t('Picture for {0}', t(l.title))} className="property-pic" /></Reveal>
          <Reveal from="right" className="property-info">
            <h1>{l.title}</h1>
            <p>{l.about}</p>
            <p className="property-price">
              <b>{l.price ? short(l.price) : 'Ask for price'}</b>
              {l.price && <span>{full(l.price)}<br />Land cost only</span>}
            </p>
            <dl className="facts">
              <div><dt>Type</dt><dd>{l.type}</dd></div>
              {l.size && <div><dt>Size</dt><dd>{l.size}</dd></div>}
              {l.note && <div><dt>Status</dt><dd>{l.note}</dd></div>}
              <div><dt>Location</dt><dd>{SITE_ADDRESS}</dd></div>
            </dl>
            <div className="actions">
              <button type="button" className="btn" aria-pressed={saved.includes(l.id)} onClick={() => toggleSaved(l.id)}>
                {saved.includes(l.id) ? 'Saved to shortlist' : 'Save to shortlist'}
              </button>
            </div>
          </Reveal>
        </div>
      </Section>
      {l.price && <Section tone="sand" title="Work out the numbers"><Tools initial={l.id} /></Section>}
      <Section tone="lake" title="What happens next">
        <ol className="steps">
          {STEPS.map(([step, d], i) => <Reveal as="li" key={step} delay={i}><h3>{step}</h3><p>{d}</p></Reveal>)}
        </ol>
      </Section>
      <Section tone="sand" title="You may also like">
        <Carousel label="More properties">{others.slice(0, 6).map((x) => <PlotCard key={x.id} l={x} />)}</Carousel>
      </Section>
    </>
  );
}
