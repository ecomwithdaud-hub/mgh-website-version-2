import React from 'react';
import { FACILITIES, GALLERY, LISTINGS, NEWS, PRECINCTS, SITE_ADDRESS, STEPS, faqs, full, lacs } from '../content.js';
import { t as say } from '../i18n/index.js';
import { Icon } from '../icons.jsx';
import { Link } from '../router.jsx';
import { Tools } from '../tools.jsx';
import { A, Clip, CountUp, Countdown, Faqs, FlipCard, Img, PageHero, Picture, PlotCard, Reveal, Section, useSite } from '../ui.jsx';
import { PrecinctMap, SatelliteMap, mapsUrl } from '../maps.jsx';
import { REELS } from './Home.jsx';

const ofType = (t) => LISTINGS.filter((l) => l.type === t);

export function Prices() {
  return (
    <>
      <PageHero title="Prices" ur="قیمتیں" img="sunset" text="Land cost for every file we list. Development, transfer and other charges are separate." />
      <Section>
        <div className="price-board">
          {ofType('Plot files').map((l, i) => (
            <Reveal key={l.id} delay={i}>
              <FlipCard
                label={l.title}
                front={<div className="price-front"><span>{l.title}</span><b>{lacs(l.price)}</b><small>{full(l.price)}</small></div>}
                back={
                  <div className="price-back">
                    <h3>{l.title}</h3>
                    <p>{l.about}</p>
                    <Link className="btn" to={'/properties/' + l.id}>See details</Link>
                  </div>
                }
              />
            </Reveal>
          ))}
        </div>
        <p>Ready plots, commercial plots and open land are priced on request.</p>
        <Link className="btn" to="/properties">See all properties</Link>
      </Section>
      <Section tone="sand" title="Work out the numbers"><Tools /></Section>
    </>
  );
}

export function Precincts() {
  return (
    <>
      <PageHero title="Six precincts" ur="ایک جھیل، چھ علاقے" img="villas" text="Precinct 1 has residential and commercial plots ready. Precincts 2 to 6 are under development." />
      <Section title="Tap a precinct" intro="A sketch to help you choose. It does not show true positions or boundaries."><PrecinctMap /></Section>
      <Section tone="sand" title="What each one offers">
        <div className="precinct-cards">
          {PRECINCTS.map((p, i) => (
            <Reveal key={p.n} delay={i % 3}>
              <FlipCard
                label={p.title}
                front={
                  <div className="tile">
                    <Img name={p.img} alt="" loading="lazy" />
                    <span><b>{p.title}</b>{p.ready ? 'Plots ready' : 'Under development'}</span>
                  </div>
                }
                back={
                  <div className="price-back">
                    <h3>{p.title}</h3>
                    <p>{p.line}</p>
                    {p.pic && <small>{say('Picture: {0}', say(p.pic))}</small>}
                  </div>
                }
              />
            </Reveal>
          ))}
        </div>
        <p><small>Precincts 2 to 6 show artist’s impressions or area views, not finished buildings.</small></p>
      </Section>
      <Section tone="lake" className="split">
        <Reveal from="left" className="arch arch-wide"><Img name={'street'} alt="Road through the villas at MGH" loading="lazy" /></Reveal>
        <Reveal from="right">
          <h2>Want a plot you can see today?</h2>
          <p>Precinct 1 has residential and commercial plots ready. Confirm the exact plot number on site.</p>
          <div className="actions">
            <Link className="btn" to="/properties/residential-plot-precinct-1">See Precinct 1 plots</Link>
            <Link className="btn btn-glass" to="/visit">Visit MGH</Link>
          </div>
        </Reveal>
      </Section>
    </>
  );
}

const Split = ({ flip, media, children }) => (
  <div className={`split ${flip ? 'split-flip' : ''}`}>
    <Reveal from={flip ? 'right' : 'left'}>{media}</Reveal>
    <Reveal from={flip ? 'left' : 'right'}>{children}</Reveal>
  </div>
);

export function Commercial() {
  return (
    <>
      <PageHero title="Commercial at MGH" ur="کاروبار کے لیے جگہ" img="night" text="Space for retail, dining and offices in 4 Marla, 8 Marla and 1 Kanal, with ready plots in Precinct 1." />
      <Section title="Commercial plots">
        <div className="plots">{ofType('Commercial').map((l, i) => <PlotCard key={l.id} l={l} i={i} />)}</div>
      </Section>
      <Section tone="sand" title="What is planned" className="splits">
        <Split media={<Picture name="mallview" alt="MGH Mall vision" />}>
          <h3>MGH Mall</h3><p>A planned mall for shopping brands.</p>
        </Split>
        <Split flip media={<Picture name="sh1" alt="Commercial building vision" />}>
          <h3>High Street Commercial</h3><p>Planned shops and offices along a high street.</p>
        </Split>
        <Split media={<Picture name="boats" alt="Lakeside in the evening, from our video" />}>
          <h3>Business Bay</h3><p>A planned business address by the water. Signature hotels are part of the vision.</p>
        </Split>
      </Section>
    </>
  );
}

export function Lifestyle() {
  return (
    <>
      <PageHero title="Life beside the lake" ur="جھیل کنارے زندگی" img="boats" text="Homes, parks, community centres and a wide road network in the hills around Mangla Lake." />
      <Section title="Things to do and use" intro="Ask which facilities are open today and which are planned.">
        <ul className="facilities">
          {FACILITIES.map(([t, icon], i) => <Reveal as="li" from="zoom" key={t} delay={i % 6}><Icon name={icon} size={30} />{t}</Reveal>)}
        </ul>
      </Section>
      <Section tone="lake" title="Planned homes" ur="خوابوں کا گھر" className="splits">
        <Split media={<Picture name="apt" alt="Apartment vision" />}>
          <h3>Luxury apartments</h3><p>Modern amenities and wide views.</p>
          <Link className="btn" to="/properties/luxury-apartments">See apartments</Link>
        </Split>
        <Split flip media={<Picture name="farm" alt="Farmhouse vision" />}>
          <h3>MGH farmhouses</h3><p>Quiet settings for rest, among green landscapes.</p>
          <Link className="btn" to="/properties/mgh-farmhouses">See farmhouses</Link>
        </Split>
        <Split media={<Picture name="p4b" alt="Modern houses vision" />}>
          <h3>Smart homes</h3><p>Planned homes with AI and remote-control features, in Precinct 3.</p>
          <Link className="btn" to="/precincts">See the precincts</Link>
        </Split>
      </Section>
    </>
  );
}

export function Gallery() {
  const { openImages } = useSite();
  const groups = ['All', ...new Set(GALLERY.map((g) => g[2]))];
  const [group, setGroup] = React.useState('All');
  const shown = GALLERY.filter((g) => group === 'All' || g[2] === group);
  return (
    <>
      <PageHero title="Gallery" ur="تصویروں میں" img="cove" text="Tap any picture to enlarge it." />
      <Section>
        <div className="search-tabs gallery-tabs" role="group" aria-label="Picture type">
          {groups.map((g) => <button key={g} type="button" aria-pressed={g === group} onClick={() => setGroup(g)}>{g}</button>)}
        </div>
        <div className="gal" key={group}>
          {shown.map(([name, alt], i) => (
            <button type="button" key={name} style={{ '--i': i }} aria-label={say('Enlarge: {0}', say(alt))} onClick={() => openImages(shown, i)}>
              <Img name={name} alt={alt} loading="lazy" /><span>{alt}</span>
            </button>
          ))}
        </div>
      </Section>
      <Section tone="lake" title="Watch the film">
        <div className="film">
          <video src="/assets/video.mp4" controls playsInline preload="none" poster={A('clip-lake')} />
          <div className="reels">{REELS.slice(1).map(([src, poster, t]) => <div className="reel" key={t}><Clip src={src} poster={poster} /><span>{t}</span></div>)}</div>
        </div>
      </Section>
    </>
  );
}

export function Location() {
  return (
    <>
      <PageHero title="Location" ur="راستہ" img="entrance" text={SITE_ADDRESS}>
        <a className="btn" href={mapsUrl} target="_blank" rel="noopener">Open in Google Maps</a>
      </PageHero>
      <Section tone="sand" title="See MGH from above" intro="Live satellite view. Zoom in to follow the roads and the shoreline."><SatelliteMap /></Section>
      <Section>
        <ol className="route">
          <Reveal as="li"><CountUp value={200} suffix=" km" /><span>from Lahore</span></Reveal>
          <Reveal as="li" delay={1}><CountUp value={100} suffix=" km" /><span>from Islamabad</span></Reveal>
          <Reveal as="li" delay={2}><CountUp value={35} suffix=" min" /><span>to Islamabad, projected once the Kharian–Islamabad Motorway opens</span></Reveal>
        </ol>
      </Section>
      <Section tone="lake" title="The route by GT Road">
        <Picture name="map" alt="Location map of MGH" className="map-pic" />
      </Section>
    </>
  );
}

export function News() {
  return (
    <>
      <PageHero title="February 2027" ur="قرعہ اندازی فروری 2027 میں متوقع ہے" img="aerial" text="Balloting and location for 10 Marla and 1 Kanal are expected to be revealed." />
      <Section className="split">
        <Reveal from="left" className="poster"><Picture name="poster" alt="Announcement for 10 Marla and 1 Kanal, February 2027" /></Reveal>
        <Reveal from="right">
          <Countdown />
        </Reveal>
      </Section>
      {NEWS.length > 0 && (
        <Section title="Latest news" className="narrow">
          {NEWS.map((n) => <article key={n.title + n.date} className="post"><small><bdi dir="ltr">{n.date}</bdi></small><h3>{n.title}</h3><p>{n.text}</p></article>)}
        </Section>
      )}
      <Section tone="sand" title="Files in this balloting">
        <div className="plots">{LISTINGS.filter((l) => l.price && l.size !== '5 Marla').map((l, i) => <PlotCard key={l.id} l={l} i={i} />)}</div>
      </Section>
    </>
  );
}

export function Guide() {
  return (
    <>
      <PageHero title="How to buy" ur="خریدنے کا طریقہ" img="hillside" text="Four steps, and what to check before you pay." />
      <Section>
        <ol className="guide">
          {STEPS.map(([t, d, img], i) => (
            <Reveal as="li" key={t} from={i % 2 ? 'right' : 'left'}><Img name={img} alt="" loading="lazy" /><div><h2>{t}</h2><p>{d}</p></div></Reveal>
          ))}
        </ol>
      </Section>
      <Section tone="sand" title="Before you buy" className="narrow"><Faqs items={faqs()} /></Section>
    </>
  );
}

export function NotFound() {
  return (
    <Section className="narrow not-found" title="We could not find that page">
      <div className="actions"><Link className="btn" to="/">Go to the home page</Link><Link className="btn btn-line" to="/properties">See properties</Link></div>
    </Section>
  );
}
