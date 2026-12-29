import React from 'react';
import { LISTINGS, PRECINCTS, STEPS, faqs, lacs } from '../content.js';
import { t as say } from '../i18n/index.js';
import { Icon } from '../icons.jsx';
import { Link, navigate } from '../router.jsx';
import { Carousel, Clip, CountUp, Countdown, Faqs, Img, Picture, PlotCard, Reveal, Section, Ur, reduced, useSite } from '../ui.jsx';
import { AbroadPrices } from '../overseas.jsx';
import { SatelliteMap } from '../maps.jsx';
import { FilterBar, matches } from './Properties.jsx';

const SLIDES = [
  ['lake', 'Wake up to Mangla Lake', 'جہاں جھیل پہاڑوں سے ملتی ہے'],
  ['villas', 'Build the home your family deserves', 'اپنے خاندان کے لیے اپنا گھر'],
  ['sunset', 'Evenings above the water', 'سکون بھری شامیں'],
  ['night', 'A city in the making', 'ایک نیا شہر بن رہا ہے'],
];

const HEX = [
  ['/properties', 'Plots and files', 'grid'],
  ['/commercial', 'Commercial', 'bag'],
  ['/lifestyle', 'Lifestyle', 'wave'],
  ['/location', 'Location', 'pin'],
  ['/guide', 'How to buy', 'book'],
  ['/prices', 'Prices', 'tag'],
];

const lowest = () => Math.min(...LISTINGS.filter((l) => l.price).map((l) => l.price));

function Hero() {
  const [n, setN] = React.useState(0);
  const [paused, setPaused] = React.useState(reduced);
  // Later pictures start loading once the page has settled
  const [ready, setReady] = React.useState(false);
  React.useEffect(() => {
    const t = setTimeout(() => setReady(true), 2000);
    return () => clearTimeout(t);
  }, []);
  React.useEffect(() => {
    if (paused) return;
    const t = setInterval(() => !document.hidden && setN((v) => (v + 1) % SLIDES.length), 6500);
    return () => clearInterval(t);
  }, [paused, n]);
  const { filter } = useSite();
  const count = LISTINGS.filter((l) => matches(l, filter)).length;
  return (
    <div className="hero">
      {SLIDES.map(([img], i) => (i === 0 || ready) && (
        <Img key={img} name={img} sizes="max(100vw, 150vh)" alt="" className={`slide ${n === i ? 'on' : ''}`} fetchPriority={i ? 'low' : 'high'} />
      ))}
      <div className="hero-in">
        <div className="hero-text">
          <div key={n} className="hero-words">
            <h1>{SLIDES[n][1]}</h1>
            <Ur>{SLIDES[n][2]}</Ur>
          </div>
          <p>Residential and commercial property at MGH Pakistan. Plots ready in Precinct 1. {lowest() < Infinity && say(' Files from Rs {0}.', lacs(lowest()))}</p>
          <div className="actions">
            <Link className="btn" to="/prices">Get prices</Link>
            <Link className="btn btn-glass" to="/properties">See properties</Link>
          </div>
          <div className="dots">
            {SLIDES.map(([img, t], i) => (
              <button key={img} type="button" aria-label={say('Show: {0}', say(t))} aria-current={n === i} onClick={() => { setN(i); setPaused(true); }} />
            ))}
            <button type="button" className="pause" onClick={() => setPaused((v) => !v)}>{paused ? 'Play' : 'Pause'}</button>
          </div>
        </div>
        <nav className="hexes" aria-label="Explore">
          <span className="hex hex-mid"><img src="/assets/mgh.png" alt="MGH Pakistan" width={160} height={187} /></span>
          {HEX.map(([to, t, icon], i) => (
            <Link key={to} to={to} className={`hex hex-${i}`} style={{ '--i': i }}><Icon name={icon} size={26} />{t}</Link>
          ))}
        </nav>
      </div>
      <div className="hero-search">
        <FilterBar>
          <button type="button" className="btn" onClick={() => navigate('/properties')}>
            {count ? say(count === 1 ? 'Show 1 match' : 'Show {0} matches', count) : 'No exact match'}
          </button>
        </FilterBar>
      </div>
    </div>
  );
}

const PATHS = [
  ['Build a home', 'Residential plots, ready in Precinct 1.', 'villas', '/properties/residential-plot-precinct-1', 'See ready plots'],
  ['Buy a file', '5 Marla, 10 Marla and 1 Kanal files.', 'cove', '/prices', 'See file prices'],
  ['Open a business', '4 Marla, 8 Marla and 1 Kanal commercial.', 'night', '/commercial', 'See commercial'],
];

export const REELS = [
  ['hero-mobile', 'clip-lake', 'The lake'],
  ['clip-gate', 'clip-gate', 'The entrance'],
  ['clip-boats', 'clip-boats', 'Evenings by the water'],
];

export function PrecinctTiles() {
  return (
    <div className="precinct-tiles">
      {PRECINCTS.map((p, i) => (
        <Reveal key={p.n} delay={i % 3} from="zoom">
          <Link to="/precincts" className="tile">
            <Img name={p.img} alt="" loading="lazy" />
            <span><b>{p.title}</b>{p.ready ? 'Plots ready' : 'Under development'}</span>
          </Link>
        </Reveal>
      ))}
    </div>
  );
}

export function Home() {
  return (
    <>
      <Hero />
      <Section title="What brings you to Mangla?" ur="آپ کیا تلاش کر رہے ہیں؟">
        <div className="paths">
          {PATHS.map(([t, d, img, to, go], i) => (
            <Reveal key={t} delay={i}>
              <Link to={to} className="path">
                <span className="arch"><Img name={img} alt="" loading="lazy" /></span>
                <h3>{t}</h3>
                <p>{d}</p>
                <span className="more">{go} <Icon name="arrow" size={18} /></span>
              </Link>
            </Reveal>
          ))}
        </div>
      </Section>

      <Section tone="sand" title="Plots and files on offer" more={['/properties', 'All properties']}>
        <Carousel label="Plots and files">{LISTINGS.slice(0, 8).map((l) => <PlotCard key={l.id} l={l} />)}</Carousel>
      </Section>

      <Section tone="lake" title="Six precincts, one lake" intro="Precinct 1 has plots ready. The rest is under development." ur="ایک جھیل، چھ علاقے" more={['/precincts', 'See every precinct']}>
        <PrecinctTiles />
      </Section>

      <Section title="See it move" intro="Short clips from our MGH video." more={['/gallery', 'Full video and pictures']}>
        <div className="reels">
          {REELS.map(([src, poster, t], i) => (
            <Reveal key={t} delay={i} className="reel"><Clip src={src} poster={poster} /><span>{t}</span></Reveal>
          ))}
        </div>
      </Section>

      <div className="stack">
        {STEPS.map(([t, d, img], i) => (
          <div className={`stack-card stack-${i}`} key={t} style={{ '--i': i }}>
            <div>
              <b className="stack-no">{i + 1}</b>
              <h2>{t}</h2>
              <p>{d}</p>
              {i === 3 && <Link className="btn btn-glass" to="/guide">Read the buying guide</Link>}
            </div>
            <Img className="stack-pic" name={img} alt="" loading="lazy" />
          </div>
        ))}
      </div>

      <Section tone="night" className="split">
        <Reveal from="left">
          <h2>February 2027</h2>
          <Ur>قرعہ اندازی فروری 2027 میں متوقع ہے</Ur>
          <p>Balloting and location for 10 Marla and 1 Kanal are expected to be revealed.</p>
          <Countdown />
          <Link className="btn" to="/news">See balloting details</Link>
        </Reveal>
        <Reveal from="right" className="poster"><Picture name="poster" alt="Announcement for 10 Marla and 1 Kanal, February 2027" /></Reveal>
      </Section>

      <Section className="split">
        <Reveal from="left" className="arch arch-wide"><Img name={'entrance'} alt="The domed entrance gate at MGH" loading="lazy" /></Reveal>
        <Reveal from="right">
          <h2>Close to both cities</h2>
          <div className="numbers">
            <p><CountUp value={100} suffix=" km" /> from Islamabad</p>
            <p><CountUp value={200} suffix=" km" /> from Lahore</p>
          </div>
          <p>35 minutes to Islamabad is projected once the Kharian–Islamabad Motorway opens.</p>
          <div className="actions"><Link className="btn" to="/visit">Visit MGH</Link><Link className="btn btn-line" to="/location">See the route</Link></div>
        </Reveal>
      </Section>

      <Section tone="lake" title="See MGH from above" intro="Live satellite view. Zoom in to follow the roads and the shoreline." more={['/location', 'How to reach us']}>
        <SatelliteMap />
      </Section>

      <Section title="Living abroad?" intro="See file prices in your money." more={['/overseas', 'Buy from abroad']}>
        <AbroadPrices />
      </Section>

      <Section title="Before you buy" className="narrow" more={['/guide', 'Buying guide']}><Faqs items={faqs().slice(0, 4)} /></Section>
    </>
  );
}
