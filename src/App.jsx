import React from 'react';
import { Icon } from './icons.jsx';
import { LISTINGS, PAGES, faqs, lac, metaFor, short } from './content.js';
import { LANG, LANGS, RTL, inLang, t } from './i18n/index.js';
import { Link, usePath } from './router.jsx';
import { A, Img, SiteContext, Ur } from './ui.jsx';
import { EMPTY_FILTER } from './pages/Properties.jsx';
import { Home } from './pages/Home.jsx';
import { Properties, Property } from './pages/Properties.jsx';
import { Overseas, Visit } from './pages/More.jsx';
import { Commercial, Gallery, Guide, Lifestyle, Location, News, NotFound, Precincts, Prices } from './pages/Pages.jsx';

const ROUTES = {
  '/': Home, '/properties': Properties, '/prices': Prices, '/precincts': Precincts,
  '/commercial': Commercial, '/lifestyle': Lifestyle, '/gallery': Gallery, '/location': Location,
  '/news': News, '/guide': Guide, '/overseas': Overseas, '/visit': Visit,
};

const EXPLORE = [
  ['/precincts', 'Precincts', 'villas'],
  ['/commercial', 'Commercial', 'night'],
  ['/lifestyle', 'Lifestyle', 'boats'],
  ['/gallery', 'Gallery', 'sunset'],
  ['/location', 'Location', 'entrance'],
  ['/news', 'News', 'aerial'],
  ['/overseas', 'Overseas buyers', 'cove'],
  ['/visit', 'Visit MGH', 'gate'],
];

// Language and theme. The theme is applied before the page draws, by the small script in index.html.
function TopStrip({ path }) {
  const [dark, setDark] = React.useState(() => document.documentElement.dataset.theme === 'dark');
  const flip = () => {
    const theme = dark ? 'light' : 'dark';
    document.documentElement.dataset.theme = theme;
    try {
      localStorage.setItem('mgh-theme', theme);
    } catch {
      // Private browsing can refuse storage; the theme still changes for this visit
    }
    setDark(!dark);
  };
  return (
    <div className="strip">
      <nav aria-label="Language">
        {LANGS.map((l) => (
          <a key={l.code} href={inLang(path, l.code)} lang={l.code} hrefLang={l.code} aria-current={l.code === LANG ? 'true' : undefined}>
            {l.name}
          </a>
        ))}
      </nav>
      <button type="button" onClick={flip}>
        <Icon name={dark ? 'sun' : 'moon'} size={17} /> <span>{dark ? 'Light theme' : 'Dark theme'}</span>
      </button>
    </div>
  );
}

function Header() {
  const path = usePath();
  const [menu, setMenu] = React.useState(false);
  const [explore, setExplore] = React.useState(false);
  const [compact, setCompact] = React.useState(false);
  const ref = React.useRef(null);

  React.useEffect(() => {
    setMenu(false);
    setExplore(false);
  }, [path]);
  React.useEffect(() => {
    const onScroll = () => setCompact(window.scrollY > 40);
    const onKey = (e) => {
      if (e.key !== 'Escape') return;
      setMenu(false);
      setExplore(false);
    };
    const onDown = (e) => {
      if (!ref.current.contains(e.target)) setExplore(false);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('keydown', onKey);
    window.addEventListener('pointerdown', onDown);
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('keydown', onKey);
      window.removeEventListener('pointerdown', onDown);
    };
  }, []);
  const hover = (v) => (e) => e.pointerType === 'mouse' && setExplore(v);

  return (
    <header ref={ref} className={`top ${compact ? 'compact' : ''}`}>
      <div className="bar">
        <Link to="/" className="brand" aria-label="MGH Pakistan home">
          <img src="/assets/mgh.png" alt="MGH Pakistan" width={160} height={187} />
        </Link>
        <nav aria-label="Main" className="nav-desktop">
          <Link to="/properties">Properties</Link>
          <div className="explore" onPointerEnter={hover(true)} onPointerLeave={hover(false)}>
            <button type="button" aria-expanded={explore} onClick={(e) => setExplore((v) => (e.detail && window.matchMedia('(hover: hover)').matches ? true : !v))}>
              Explore MGH <Icon name="chevron-down" size={16} />
            </button>
            {explore && (
              <div className="mega">
                {EXPLORE.map(([to, name, img]) => (
                  <Link key={to} to={to} className="tile" onClick={() => setExplore(false)}>
                    <Img name={img} alt="" />
                    <span>{name}</span>
                  </Link>
                ))}
              </div>
            )}
          </div>
          <Link to="/prices">Prices</Link>
          <Link to="/guide">Buying guide</Link>
          <Link to="/location">Location</Link>
        </nav>
        <button type="button" className="menu-btn" aria-label={menu ? 'Close menu' : 'Open menu'} aria-expanded={menu} onClick={() => setMenu((v) => !v)}>
          <Icon name={menu ? 'close' : 'menu'} size={24} />
        </button>
      </div>
      {menu && (
        <nav aria-label="Mobile" className="nav-mobile">
          {PAGES.map(([to, name], i) => (
            <Link key={to} to={to} style={{ '--i': i }} onClick={() => setMenu(false)}>
              {name} <Icon name="chevron-right" size={18} />
            </Link>
          ))}
        </nav>
      )}
    </header>
  );
}

function Ticker() {
  const items = LISTINGS.filter((l) => l.price).map((l) => (
    <Link key={l.id} to={'/properties/' + l.id} tabIndex={-1}>
      {l.title} <b>{short(l.price)}</b>
    </Link>
  ));
  return (
    <div className="ticker" aria-hidden="true">
      <div>
        {[0, 1, 2, 3].map((n) => (
          <span key={n}>
            {items}
            <Link to="/news" tabIndex={-1}>
              Balloting expected <b>February 2027</b>
            </Link>
          </span>
        ))}
      </div>
    </div>
  );
}

function Footer() {
  const list = (from, to) =>
    PAGES.slice(from, to).map(([p, name]) => (
      <li key={p}>
        <Link to={p}>{name}</Link>
      </li>
    ));
  return (
    <footer>
      <div className="footer-grid">
        <div>
          <img src="/assets/mgh.png" alt="MGH Pakistan" width={160} height={187} />
          <Ur>جہاں جھیل پہاڑوں سے ملتی ہے</Ur>
        </div>
        <ul>{list(0, 6)}</ul>
        <ul>{list(6, 12)}</ul>
      </div>
      <p>
        <small>Images include artist’s impressions of planned features. Prices are land cost only.</small>
      </p>
    </footer>
  );
}

function PhoneBar() {
  return (
    <nav className="phone-bar" aria-label="Quick links">
      <Link to="/"><Icon name="home" size={21} />Home</Link>
      <Link to="/properties"><Icon name="grid" size={21} />Properties</Link>
      <Link to="/prices"><Icon name="tag" size={21} />Prices</Link>
      <Link to="/precincts"><Icon name="compass" size={21} />Precincts</Link>
      <Link to="/location"><Icon name="pin" size={21} />Location</Link>
    </nav>
  );
}

function Dock() {
  const [open, setOpen] = React.useState(false);
  const [q, setQ] = React.useState(null);
  return (
    <div className="dock">
      {open && (
        <div className="answers">
          <strong>Quick answers</strong>
          {faqs().map(([question, answer], i) => (
            <div key={question}>
              <button type="button" aria-expanded={q === i} onClick={() => setQ(q === i ? null : i)}>{question}</button>
              {q === i && <p>{answer}</p>}
            </div>
          ))}
        </div>
      )}
      <button type="button" className="dock-btn" aria-expanded={open} aria-label={open ? 'Close quick answers' : 'Open quick answers'} onClick={() => setOpen((v) => !v)}>
        <Icon name={open ? 'close' : 'chat'} size={26} />
      </button>
    </div>
  );
}

function Shortlist({ saved, clear }) {
  const [copied, setCopied] = React.useState(false);
  if (!saved.length) return null;
  const items = LISTINGS.filter((l) => saved.includes(l.id));
  const text = items.map((l) => `• ${l.title}${l.price ? ' (Rs ' + lac(l.price) + ')' : ''}`).join('\n');
  const copy = () => {
    navigator.clipboard?.writeText(text).then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }).catch(() => {});
  };
  return (
    <div className="shortlist" role="region" aria-label="Your shortlist">
      <span>{t('{0} saved', items.length)}</span>
      <button type="button" className="btn" onClick={copy}>{copied ? 'Copied' : 'Copy list'}</button>
      <button type="button" onClick={clear}>Clear</button>
    </div>
  );
}

function Lightbox({ box, setBox }) {
  const closeRef = React.useRef(null);
  const { items, index } = box;
  const move = (d) => setBox((b) => b && { ...b, index: (b.index + d + b.items.length) % b.items.length });
  React.useEffect(() => {
    const opener = document.activeElement;
    document.body.style.overflow = 'hidden';
    closeRef.current.focus({ preventScroll: true });
    const onKey = (e) => {
      if (e.key === 'Escape') setBox(null);
      if (e.key === 'ArrowRight') move(RTL ? -1 : 1);
      if (e.key === 'ArrowLeft') move(RTL ? 1 : -1);
    };
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKey);
      opener?.focus?.({ preventScroll: true });
    };
  }, []);
  const [name, alt] = items[index];
  return (
    <div className="light" role="dialog" aria-modal="true" aria-label="Picture viewer" onClick={(e) => e.target === e.currentTarget && setBox(null)}>
      <figure>
        <Img key={name} name={name} alt={alt} />
        <figcaption>{alt}{items.length > 1 && t(' ({0} of {1})', index + 1, items.length)}</figcaption>
      </figure>
      <button ref={closeRef} type="button" className="light-close" aria-label="Close" onClick={() => setBox(null)}><Icon name="close" size={24} /></button>
      {items.length > 1 && (
        <>
          <button type="button" className="light-prev" aria-label="Previous picture" onClick={() => move(-1)}><Icon name="chevron-left" size={26} /></button>
          <button type="button" className="light-next" aria-label="Next picture" onClick={() => move(1)}><Icon name="chevron-right" size={26} /></button>
        </>
      )}
    </div>
  );
}

function savedFromStorage() {
  try {
    const ids = JSON.parse(localStorage.getItem('mgh-saved') || '[]');
    return LISTINGS.map((l) => l.id).filter((id) => ids.includes(id));
  } catch {
    return [];
  }
}

export default function App() {
  const path = usePath();
  const [saved, setSaved] = React.useState(savedFromStorage);
  const [filter, setFilter] = React.useState(EMPTY_FILTER);
  const [box, setBox] = React.useState(null);

  React.useEffect(() => {
    try {
      localStorage.setItem('mgh-saved', JSON.stringify(saved));
    } catch {
      // Private browsing can refuse storage; the shortlist still works until the page closes
    }
  }, [saved]);
  React.useEffect(() => {
    document.title = metaFor(path).title;
    setBox(null);
  }, [path]);

  const listing = LISTINGS.find((l) => path === '/properties/' + l.id);
  const Page = ROUTES[path] || (listing ? Property : NotFound);
  const site = {
    saved,
    toggleSaved: (id) => setSaved((ids) => (ids.includes(id) ? ids.filter((x) => x !== id) : [...ids, id])),
    filter,
    setFilter,
    openImages: (items, index) => setBox({ items, index }),
  };

  return (
    <SiteContext.Provider value={site}>
      <a className="skip" href="#main">Skip to content</a>
      <TopStrip path={path} />
      <Header />
      <main id="main" tabIndex={-1} key={path}>
        <Page listing={listing} />
      </main>
      <Ticker />
      <Footer />
      <Shortlist saved={saved} clear={() => setSaved([])} />
      <Dock />
      <PhoneBar />
      {box && <Lightbox box={box} setBox={setBox} />}
    </SiteContext.Provider>
  );
}
