import React from 'react';
import { LISTINGS, NEWS, SIZES, TYPES } from '../content.js';
import { IMAGES } from '../images.js';
import { headers, readSite } from '../live.js';
import { DB_URL } from '../site.js';

const SESSION = 'mgh-admin';
const saved = () => {
  try {
    return JSON.parse(sessionStorage.getItem(SESSION));
  } catch {
    return null;
  }
};
const slug = (s) => s.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
const PICTURES = Object.keys(IMAGES).filter((n) => !n.startsWith('team-'));

function Login({ onLogin }) {
  const [error, setError] = React.useState('');
  const [busy, setBusy] = React.useState(false);
  const submit = async (e) => {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    setBusy(true);
    setError('');
    try {
      const r = await fetch(DB_URL + '/auth/v1/token?grant_type=password', {
        method: 'POST',
        headers: headers(),
        body: JSON.stringify({ email: data.get('email'), password: data.get('password') }),
      });
      if (!r.ok) throw new Error(r.status === 400 ? 'That email and password do not match.' : `Could not sign in (${r.status}). Try again in a minute.`);
      const s = await r.json();
      const session = { token: s.access_token, ends: Date.now() + s.expires_in * 1000 };
      sessionStorage.setItem(SESSION, JSON.stringify(session));
      onLogin(session);
    } catch (err) {
      setError(err.message);
      setBusy(false);
    }
  };
  return (
    <form className="enquiry admin-login" onSubmit={submit}>
      <h1>MGH Pakistan admin</h1>
      <label className="field"><span>Email</span><input name="email" type="email" autoComplete="username" required /></label>
      <label className="field"><span>Password</span><input name="password" type="password" autoComplete="current-password" required /></label>
      <button className="btn" disabled={busy}>{busy ? 'Signing in' : 'Sign in'}</button>
      {error && <p role="alert" className="admin-error">{error}</p>}
    </form>
  );
}

function Listing({ l, set }) {
  const on = (k) => (e) => set({ ...l, [k]: e.target.value });
  return (
    <details className="tool admin-item">
      <summary>
        <b>{l.title || 'New property'}</b>
        <span>{l.hidden ? 'Hidden' : l.price ? 'Rs ' + Number(l.price).toLocaleString('en-US') : 'Ask for price'}</span>
      </summary>
      <label className="field"><span>Name</span><input value={l.title} onChange={on('title')} maxLength={80} /></label>
      <div className="field-pair">
        <label className="field"><span>Price in rupees (empty shows “Ask for price”)</span><input type="number" min="0" step="1" inputMode="numeric" value={l.price ?? ''} onChange={on('price')} /></label>
        <label className="field"><span>Status (optional)</span><input value={l.note ?? ''} onChange={on('note')} maxLength={30} placeholder="Plots ready, Sold, Planned" /></label>
      </div>
      <div className="field-pair">
        <label className="field"><span>Type</span><select value={l.type} onChange={on('type')}>{TYPES.slice(1).map((x) => <option key={x}>{x}</option>)}</select></label>
        <label className="field"><span>Size</span><select value={l.size ?? ''} onChange={on('size')}><option value="">None</option>{SIZES.slice(1).map((x) => <option key={x}>{x}</option>)}</select></label>
      </div>
      <label className="field"><span>Description</span><textarea rows="2" value={l.about} onChange={on('about')} maxLength={300} /></label>
      <label className="field"><span>Picture</span><select value={l.img} onChange={on('img')}>{PICTURES.map((x) => <option key={x}>{x}</option>)}</select></label>
      <img src={`/assets/${l.img}-640.webp`} alt="" loading="lazy" />
      <label className="admin-check"><input type="checkbox" checked={Boolean(l.hidden)} onChange={(e) => set({ ...l, hidden: e.target.checked })} /> Hide from the website</label>
    </details>
  );
}

function Editor({ session, signOut }) {
  const [listings, setListings] = React.useState(null);
  const [news, setNews] = React.useState([]);
  const [status, setStatus] = React.useState('');
  const [dirty, setDirty] = React.useState(false);

  React.useEffect(() => {
    readSite()
      .then((site) => {
        setListings(site.listings || LISTINGS.map((l) => ({ ...l })));
        setNews(site.news || NEWS.map((n) => ({ ...n })));
      })
      .catch((e) => setStatus(e.message + '. Reload the page to try again.'));
  }, []);
  React.useEffect(() => {
    const warn = (e) => dirty && e.preventDefault();
    window.addEventListener('beforeunload', warn);
    return () => window.removeEventListener('beforeunload', warn);
  }, [dirty]);

  const change = (setter) => (i, v) => {
    setter((list) => (v === null ? list.filter((_, n) => n !== i) : list.map((x, n) => (n === i ? v : x))));
    setDirty(true);
    setStatus('');
  };
  const setListing = change(setListings);
  const setPost = change(setNews);

  const save = async () => {
    if (listings.some((l) => !l.title.trim()) || news.some((n) => !n.title.trim())) return setStatus('Every property and news item needs a name before you save.');
    if (listings.every((l) => l.hidden)) return setStatus('Leave at least one property showing.');
    setStatus('Saving');
    // A new property gets its page address from its name, once
    const taken = new Set(listings.map((l) => l.id).filter(Boolean));
    const ready = listings.map((l) => {
      let id = l.id;
      if (!id) {
        const base = slug(l.title) || 'property';
        for (let n = 1; !id || taken.has(id); n++) id = n === 1 ? base : `${base}-${n}`;
        taken.add(id);
      }
      return { ...l, id, title: l.title.trim(), price: Number(l.price) > 0 ? Math.round(Number(l.price)) : null };
    });
    const now = new Date().toISOString();
    try {
      const r = await fetch(DB_URL + '/rest/v1/site?on_conflict=key', {
        method: 'POST',
        headers: { ...headers(session.token), Prefer: 'resolution=merge-duplicates,return=minimal' },
        body: JSON.stringify([{ key: 'listings', value: ready, updated_at: now }, { key: 'news', value: news, updated_at: now }]),
      });
      if (r.status === 401) throw new Error('Your sign-in has ended. Copy anything you need, then sign in again.');
      if (r.status === 403) throw new Error('This login is not allowed to change the website.');
      if (!r.ok) throw new Error(`Not saved (${r.status}). Try again.`);
      setListings(ready);
      setDirty(false);
      setStatus('Saved. The website shows it now.');
    } catch (e) {
      setStatus(e instanceof TypeError ? 'Not saved. Check your internet and try again.' : e.message);
    }
  };

  if (!listings) return <p role="status">{status || 'Loading'}</p>;
  return (
    <>
      <div className="admin-bar">
        <h1>Website admin</h1>
        <a href="/" target="_blank" rel="noopener">See the website</a>
        <button type="button" onClick={signOut}>Sign out</button>
      </div>
      <h2>Prices and plots</h2>
      <p>Tap a property to change it. New names and descriptions show in the words you type, in every language.</p>
      {listings.map((l, i) => <Listing key={l.id || 'new' + i} l={l} set={(v) => setListing(i, v)} />)}
      <button type="button" className="btn btn-line" onClick={() => { setListings((x) => [...x, { title: '', type: 'Ready plots', img: 'street', about: '' }]); setDirty(true); }}>Add a property</button>
      <h2>News</h2>
      {news.map((n, i) => (
        <div className="tool admin-item" key={i}>
          <div className="field-pair">
            <label className="field"><span>Headline</span><input value={n.title} onChange={(e) => setPost(i, { ...n, title: e.target.value })} maxLength={100} /></label>
            <label className="field"><span>Date</span><input type="date" value={n.date} onChange={(e) => setPost(i, { ...n, date: e.target.value })} /></label>
          </div>
          <label className="field"><span>Text</span><textarea rows="3" value={n.text} onChange={(e) => setPost(i, { ...n, text: e.target.value })} maxLength={1000} /></label>
          <button type="button" className="admin-remove" onClick={() => setPost(i, null)}>Remove this news</button>
        </div>
      ))}
      <button type="button" className="btn btn-line" onClick={() => { setNews((x) => [{ title: '', text: '', date: new Date().toLocaleDateString('en-CA') }, ...x]); setDirty(true); }}>Add news</button>
      <div className="admin-save">
        <button type="button" className="btn btn-wa" disabled={!dirty || status === 'Saving'} onClick={save}>Save to the website</button>
        <p role="status">{status || (dirty ? 'You have changes that are not saved.' : '')}</p>
      </div>
    </>
  );
}

export default function Admin() {
  const [session, setSession] = React.useState(() => {
    const s = saved();
    return s && s.ends > Date.now() ? s : null;
  });
  const signOut = () => {
    sessionStorage.removeItem(SESSION);
    setSession(null);
  };
  return (
    <main className="admin">
      {!DB_URL ? (
        <><h1>MGH Pakistan admin</h1><p>This page is built but not connected to a database yet.</p></>
      ) : session ? (
        <Editor session={session} signOut={signOut} />
      ) : (
        <Login onLogin={setSession} />
      )}
    </main>
  );
}
