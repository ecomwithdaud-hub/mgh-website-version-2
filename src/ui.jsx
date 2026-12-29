import React from 'react';
import { Icon } from './icons.jsx';
import { IMAGES } from './images.js';
import { LISTINGS, short } from './content.js';
import { LANG, RTL, t } from './i18n/index.js';
import { Link } from './router.jsx';

export const A = (name) => `/assets/${name}.webp`;
const widths = (name) => IMAGES[name] || [[], 16, 10];

// Sends each screen the picture size it needs. sizes is how wide the picture is shown.
export function Img({ name, sizes = '(max-width: 760px) 130vw, 900px', ...rest }) {
  const [list, w, h] = widths(name);
  const full = list[list.length - 1];
  return (
    <img
      src={A(name)}
      srcSet={list.map((n) => `/assets/${name}${n === full ? '' : '-' + n}.webp ${n}w`).join(', ')}
      sizes={sizes}
      width={w}
      height={h}
      {...rest}
    />
  );
}
export const reduced = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;

export const SiteContext = React.createContext(null);
export const useSite = () => React.useContext(SiteContext);

// Urdu line beside an English heading. The Urdu and Arabic versions do not need it.
export const Ur = ({ children, className = '' }) => LANG !== 'en' ? null : (
  <p className={'ur ' + className} lang="ur" dir="rtl">
    {children}
  </p>
);

// Fades its content in the first time it is seen
export function Reveal({ as: Tag = 'div', className = '', from = 'up', delay = 0, children, ...rest }) {
  const ref = React.useRef(null);
  const [seen, setSeen] = React.useState(false);
  React.useEffect(() => {
    const obs = new IntersectionObserver(
      ([e]) => {
        // Show it too if a fast scroll already went past it
        if (!e.isIntersecting && e.boundingClientRect.top > 0) return;
        setSeen(true);
        obs.disconnect();
      },
      { threshold: 0.05 }
    );
    obs.observe(ref.current);
    return () => obs.disconnect();
  }, []);
  return (
    <Tag
      ref={ref}
      className={`rv rv-${from} ${seen ? 'in' : ''} ${className}`}
      style={{ '--delay': delay * 90 + 'ms' }}
      {...rest}
    >
      {children}
    </Tag>
  );
}

export function Section({ tone = '', title, intro, ur, more, id, children, className = '' }) {
  return (
    <div className={`tone ${tone}`} id={id}>
      <section className={className}>
        {title && (
          <Reveal className="section-head">
            <div>
              <h2>{title}</h2>
              {intro && <p>{intro}</p>}
            </div>
            {ur && <Ur>{ur}</Ur>}
            {more && (
              <Link className="more" to={more[0]}>
                {more[1]} <Icon name="arrow" size={18} />
              </Link>
            )}
          </Reveal>
        )}
        {children}
      </section>
    </div>
  );
}

export function PageHero({ title, text, ur, img, position, children }) {
  return (
    <div className="page-hero">
      <Img className="kenburns" name={img} sizes="max(100vw, 95vh)" alt="" style={{ objectPosition: position }} fetchPriority="high" />
      <div className="page-hero-text">
        <h1>{title}</h1>
        {ur && <Ur>{ur}</Ur>}
        {text && <p>{text}</p>}
        {children && <div className="actions">{children}</div>}
      </div>
    </div>
  );
}

// Swipe on phones, arrows on larger screens
export function Carousel({ label, children, className = '' }) {
  const ref = React.useRef(null);
  const [ends, setEnds] = React.useState([true, false]);
  const measure = React.useCallback(() => {
    const el = ref.current;
    if (el) setEnds([Math.abs(el.scrollLeft) < 8, Math.abs(el.scrollLeft) + el.clientWidth > el.scrollWidth - 8]);
  }, []);
  React.useEffect(() => {
    measure();
    window.addEventListener('resize', measure);
    return () => window.removeEventListener('resize', measure);
  }, [measure, children]);
  const go = (dir) =>
    ref.current.scrollBy({
      left: (RTL ? -dir : dir) * ref.current.clientWidth * 0.8,
      behavior: reduced() ? 'auto' : 'smooth',
    });
  return (
    <div className={'carousel ' + className} role="group" aria-label={label}>
      <div className="carousel-track" ref={ref} onScroll={measure}>
        {children}
      </div>
      {!(ends[0] && ends[1]) && (
        <div className="carousel-nav">
          <button type="button" aria-label="Previous" disabled={ends[0]} onClick={() => go(-1)}>
            <Icon name="chevron-left" size={22} />
          </button>
          <button type="button" aria-label="Next" disabled={ends[1]} onClick={() => go(1)}>
            <Icon name="chevron-right" size={22} />
          </button>
        </div>
      )}
    </div>
  );
}

// Turns over on hover, or with its button on touch screens and keyboards
export function FlipCard({ front, back, label }) {
  const [on, setOn] = React.useState(false);
  const hover = (v) => (e) => e.pointerType === 'mouse' && setOn(v);
  return (
    <div className={`flip ${on ? 'on' : ''}`} onPointerEnter={hover(true)} onPointerLeave={hover(false)}>
      <div className="flip-inner">
        <div className="flip-face" inert={on ? '' : undefined}>{front}</div>
        <div className="flip-face flip-back" inert={on ? undefined : ''}>{back}</div>
      </div>
      <button type="button" className="flip-btn" aria-pressed={on} aria-label={t('Turn over: {0}', t(label))} onClick={() => setOn((v) => !v)}>
        <Icon name="turn" size={18} />
      </button>
    </div>
  );
}

export function CountUp({ value, suffix = '' }) {
  const ref = React.useRef(null);
  const [n, setN] = React.useState(0);
  React.useEffect(() => {
    let raf;
    const obs = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) return;
      obs.disconnect();
      if (reduced()) return setN(value);
      const start = performance.now();
      const step = (now) => {
        const p = Math.min((now - start) / 1300, 1);
        setN(Math.round(value * (1 - (1 - p) ** 3)));
        if (p < 1) raf = requestAnimationFrame(step);
      };
      raf = requestAnimationFrame(step);
    });
    obs.observe(ref.current);
    return () => {
      obs.disconnect();
      cancelAnimationFrame(raf);
    };
  }, [value]);
  return (
    <b ref={ref} className="count">
      {n}
      {t(suffix)}
    </b>
  );
}

// Silent looping clip that loads and plays only while it is on screen
export function Clip({ src, poster, className = '' }) {
  const ref = React.useRef(null);
  React.useEffect(() => {
    if (reduced() || navigator.connection?.saveData) return;
    const v = ref.current;
    // React does not write the muted attribute, which phones need for autoplay
    v.muted = true;
    const obs = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) {
        if (!v.src) v.src = `/assets/${src}.mp4`;
        v.play().catch(() => {});
      } else v.pause();
    });
    obs.observe(v);
    return () => obs.disconnect();
  }, [src]);
  return (
    <video ref={ref} className={className} poster={A(poster)} muted loop playsInline preload="none" aria-hidden="true" tabIndex={-1} />
  );
}

export function PlotCard({ l, i = 0 }) {
  const { saved, toggleSaved } = useSite();
  const isSaved = saved.includes(l.id);
  return (
    <article className="plot" style={{ '--i': i }}>
      <div className="plot-media">
        <Link to={'/properties/' + l.id} tabIndex={-1} aria-hidden="true">
          <Img name={l.img} alt="" loading="lazy" />
        </Link>
        <span className={`pill ${l.type === 'Ready plots' ? 'pill-ready' : ''}`}>{l.note || l.type}</span>
        <button
          type="button"
          className="save"
          aria-pressed={isSaved}
          aria-label={t(isSaved ? 'Remove from shortlist: {0}' : 'Add to shortlist: {0}', t(l.title))}
          onClick={() => toggleSaved(l.id)}
        >
          <svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true">
            <path d="M12 20.5C5 15.5 2.5 12 2.5 8.6 2.5 5.9 4.6 4 7 4c2 0 3.8 1 5 3 1.2-2 3-3 5-3 2.4 0 4.5 1.9 4.5 4.6 0 3.4-2.5 6.9-9.5 11.9z" />
          </svg>
        </button>
      </div>
      <div className="plot-body">
        <b className="price">{l.price ? short(l.price) : 'Ask for price'}</b>
        <h3>
          <Link to={'/properties/' + l.id}>{l.title}</Link>
        </h3>
        <p className="plot-facts">
          <span><Icon name="pin" size={15} /> Mangla Lake</span>
          {l.size && <span><Icon name="grid" size={15} /> {l.size}</span>}
        </p>
        <div className="plot-actions">
          <Link className="mini" to={'/properties/' + l.id}>Details</Link>
        </div>
      </div>
    </article>
  );
}

export function Faqs({ items }) {
  const [open, setOpen] = React.useState(0);
  return (
    <div className="faq-list">
      {items.map(([q, a], i) => (
        <div className={`faq-item ${open === i ? 'open' : ''}`} key={q}>
          <button type="button" aria-expanded={open === i} onClick={() => setOpen(open === i ? null : i)}>
            <span>{q}</span>
            <Icon name="chevron-right" size={18} />
          </button>
          <div className="faq-panel" inert={open === i ? undefined : ''}>
            <div><p>{a}</p></div>
          </div>
        </div>
      ))}
    </div>
  );
}

export function Countdown() {
  // Midnight on 1 February 2027 in Pakistan
  const days = Math.ceil((Date.parse('2027-02-01T00:00:00+05:00') - Date.now()) / 86400000);
  if (days <= 0) return null;
  return (
    <p className="countdown">
      <CountUp value={days} /> {days === 1 ? 'day until February 2027' : 'days until February 2027'}
    </p>
  );
}

export function Picture({ name, alt, sizes, className = '' }) {
  const { openImages } = useSite();
  return (
    <button type="button" className={'picture ' + className} aria-label={t('Enlarge: {0}', t(alt))} onClick={() => openImages([[name, alt]], 0)}>
      <Img name={name} alt={alt} sizes={sizes} loading="lazy" />
    </button>
  );
}
