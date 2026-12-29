// The site's own address. Change it here when the site moves to its own domain name.
export const SITE = 'https://mgh-website-v2.vercel.app';

// The Supabase project behind the /admin page. Both values are public by design; the rules in
// admin/setup.sql decide who may write. Leave them empty to use only what is in content.js.
export const DB_URL = import.meta.env?.VITE_DB_URL || '';
export const DB_KEY = import.meta.env?.VITE_DB_KEY || '';
