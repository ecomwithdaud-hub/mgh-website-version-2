// All facts, prices and page details live here. To add a property, add a line to LISTINGS;
// its card, its own page and its place in the search all follow from that.

import { LANG, t, translate } from './i18n/index.js';

import { SITE } from './site.js';

export { SITE };
export const SITE_ADDRESS = '7 KM Mangla Gaddari Road, Mangla Cantt, Jhelum';
// The MGH Pakistan pin on Google Maps, plus code 5J9R+CR Mangla
export const MAP_PIN = '33.16856,73.64206';
export const MAP_QUERY = 'MGH Pakistan, Mangla Gaddari Road, Mangla Cantt, Jhelum';

export const TYPES = ['All', 'Plot files', 'Ready plots', 'Commercial', 'Planned homes', 'Open land'];
export const SIZES = ['Any size', '4 Marla', '5 Marla', '8 Marla', '10 Marla', '1 Kanal'];
export const BUDGETS = [
  [0, 'Any budget'],
  [1000000, 'Up to 10 Lac'],
  [2000000, 'Up to 20 Lac'],
  [3000000, 'Up to 30 Lac'],
];

// price is land cost in rupees; leave it out to show "Ask for price"
export const LISTINGS = [
  { id: '5-marla-zamindar-file', title: '5 Marla Zamindar File', type: 'Plot files', size: '5 Marla', price: 850000, img: 'cove', about: 'The lowest priced way into MGH on our list.' },
  { id: '5-marla-affidavit-file', title: '5 Marla Affidavit File', type: 'Plot files', size: '5 Marla', price: 950000, img: 'villas', about: 'A 5 Marla residential file on affidavit.' },
  { id: '10-marla-affidavit-file', title: '10 Marla Affidavit File', type: 'Plot files', size: '10 Marla', price: 1750000, img: 'sunset', about: 'Balloting for 10 Marla is expected in February 2027.' },
  { id: '1-kanal-affidavit-file', title: '1 Kanal Affidavit File', type: 'Plot files', size: '1 Kanal', price: 2760000, img: 'aerial', about: 'Balloting for 1 Kanal is expected in February 2027.' },
  { id: 'residential-plot-precinct-1', title: 'Residential plot, Precinct 1', type: 'Ready plots', img: 'street', note: 'Plots ready', about: 'Precinct 1 has residential plots ready. Confirm the exact plot number on site.' },
  { id: 'commercial-plot-4-marla', title: 'Commercial plot, 4 Marla', type: 'Commercial', size: '4 Marla', img: 'mallview', about: 'Space for retail, dining and offices. Precinct 1 has ready commercial plots.' },
  { id: 'commercial-plot-8-marla', title: 'Commercial plot, 8 Marla', type: 'Commercial', size: '8 Marla', img: 'night', about: 'Space for retail, dining and offices. Precinct 1 has ready commercial plots.' },
  { id: 'commercial-plot-1-kanal', title: 'Commercial plot, 1 Kanal', type: 'Commercial', size: '1 Kanal', img: 'boats', about: 'Space for retail, dining and offices. Precinct 1 has ready commercial plots.' },
  { id: 'luxury-apartments', title: 'Luxury apartments', type: 'Planned homes', img: 'apt', note: 'Planned', about: 'Modern amenities and wide views.' },
  { id: 'mgh-farmhouses', title: 'MGH farmhouses', type: 'Planned homes', img: 'farm', note: 'Planned', about: 'Quiet settings for rest, among green landscapes.' },
  { id: 'open-land', title: 'Open land for societies', type: 'Open land', img: 'hillside', about: 'Open land is available, including land for societies.' },
];

// pic says what the picture shows, when it is not a photo of the precinct itself
export const PRECINCTS = [
  { n: 1, title: 'Precinct 1', line: 'Serene, peaceful living with a touch of luxury.', ready: true, img: 'street' },
  { n: 2, title: 'Precinct 2', line: 'Nature and luxury, with views of Mangla Lake.', img: 'p2', pic: 'Artist’s impression' },
  { n: 3, title: 'Precinct 3', line: 'Planned smart homes with AI and remote-control features.', img: 'cove', pic: 'Lake view, precinct picture to come' },
  { n: 4, title: 'Precinct 4', line: 'A planned collection of luxury villas and modern houses.', img: 'p4a', pic: 'Artist’s impression' },
  { n: 5, title: 'Precinct 5', line: 'Planned designer farmhouses with dense plantation around them.', img: 'p5b', pic: 'Artist’s impression' },
  { n: 6, title: 'Precinct 6', line: 'Planned international-style luxury resort.', img: 'p6a', pic: 'Artist’s impression' },
];

export const FACILITIES = [
  ['Parasailing', 'wind'], ['Jet ski', 'wave'], ['Golf club', 'flag'], ['Boating', 'anchor'],
  ['Fishing', 'fish'], ['Horse riding', 'compass'], ['Hospital', 'heart'], ['School', 'book'],
  ['Supermarket', 'bag'], ['Smart homes', 'cpu'], ['Power backup', 'bolt'],
];

export const STEPS = [
  ['Choose', 'Pick a file or plot here and save it to your shortlist.', 'villas'],
  ['Visit', 'See the site at Mangla and the exact plot, if it is ready.', 'gate'],
  ['Verify', 'Check the file or plot number with the MGH office.', 'street'],
  ['Transfer', 'Get price, charges and terms in writing, then pay and transfer.', 'sunset'],
];

// Any of these can be hidden from the /admin page
const pricesAnswer = () => {
  const found = ['5-marla-zamindar-file', '10-marla-affidavit-file', '1-kanal-affidavit-file'].map((id) => LISTINGS.find((l) => l.id === id)?.price);
  return found.every(Boolean)
    ? t('5 Marla files start at {0}, 10 Marla is {1} and 1 Kanal is {2}. This is land cost only. Ask about development, transfer and other charges.', ...found.map(full))
    : 'The Prices page shows the current land cost. Ask about development, transfer and other charges.';
};
export const faqs = () => [
  ['Which plots are ready?', 'Residential and commercial plots in Precinct 1. Confirm the exact plot number on site. Precincts 2 to 6 are under development.'],
  ['What files are available?', 'Zamindar file in 5 Marla. Affidavit files in 5 Marla, 10 Marla and 1 Kanal.'],
  ['What are the prices?', pricesAnswer()],
  ['What should I check before paying?', 'Verify the file or plot with the MGH office, and get price, charges and transfer terms in writing before paying.'],
  ['Where is MGH?', t(SITE_ADDRESS) + t('. ') + t('It is about 100 km from Islamabad and 200 km from Lahore.')],
  ['When is the balloting?', 'Balloting and location for 10 Marla and 1 Kanal are expected to be revealed in February 2027.'],
];

// News posts from the /admin page: { title, text, date }
export const NEWS = [];

export const GALLERY = [
  ['lake', 'Villas overlooking Mangla Lake', 'Lake'],
  ['villas', 'Rows of villas with terracotta roofs', 'Homes'],
  ['entrance', 'The domed entrance gate, from our video', 'Entrance'],
  ['sunset', 'Villas at sunset', 'Homes'],
  ['cove', 'Homes above the water', 'Lake'],
  ['gate', 'MGH entrance gate', 'Entrance'],
  ['night', 'Lakeside at night, artist’s impression', 'Vision'],
  ['aerial', 'MGH homes between green hills and the lake', 'Homes'],
  ['boats', 'Evening on the water, from our video', 'Vision'],
  ['hillside', 'Villas on the hillside', 'Homes'],
  ['street', 'Road through the villas', 'Homes'],
  ['farm', 'Farmhouse vision', 'Vision'],
  ['apt', 'Apartment vision', 'Vision'],
  ['dam', 'Mangla Dam', 'Lake'],
  ['p4a', 'Villa vision, Precinct 4', 'Vision'],
  ['p4b', 'Modern houses vision, Precinct 4', 'Vision'],
  ['p5a', 'Farmhouse vision, Precinct 5', 'Vision'],
  ['p5b', 'Farmhouse pool vision, Precinct 5', 'Vision'],
  ['p6a', 'Resort vision, Precinct 6', 'Vision'],
];

// Rupees per unit of money. These are used until the day's rates load (see useRates in overseas.jsx).
export const RATES = { date: '2026-12-29', gbp: 353.02, aed: 75.26, usd: 276.39, sar: 73.7, eur: 294.79 };
export const CURRENCIES = [
  ['gbp', 'UK pound', 'GBP'], ['aed', 'UAE dirham', 'AED'], ['usd', 'US dollar', 'USD'], ['sar', 'Saudi riyal', 'SAR'], ['eur', 'Euro', 'EUR'],
];

// lac and rs are English, for WhatsApp messages to the office. lacs and full are what visitors read.
export const lac = (n) => (n / 100000).toLocaleString('en-US', { maximumFractionDigits: 2 }) + ' Lac';
export const rs = (n) => 'Rs ' + Math.round(n).toLocaleString('en-US');
export const lacs = (n) => (LANG === 'ur' ? lac(n).replace(' Lac', ' لاکھ') : LANG === 'ar' ? Math.round(n).toLocaleString('en-US') : lac(n));
export const full = (n) => ({ en: 'Rs ', ur: '', ar: '' })[LANG] + Math.round(n).toLocaleString('en-US') + { en: '', ur: ' روپے', ar: ' روبية' }[LANG];
export const short = (n) => ({ en: 'Rs ', ur: '', ar: '' })[LANG] + lacs(n) + { en: '', ur: ' روپے', ar: ' روبية' }[LANG];

// path, menu name, page title, description, share picture
export const PAGES = [
  ['/', 'Home', 'MGH Pakistan, Mangla Lake', 'Plots, files and commercial property at MGH Pakistan, Mangla Lake. 5 Marla from Rs 850,000 land cost.', 'cover.jpg'],
  ['/properties', 'Properties', 'Plots and files at MGH Pakistan', 'Search 5 Marla, 10 Marla and 1 Kanal files, ready plots and commercial plots at MGH Pakistan.'],
  ['/prices', 'Prices', 'MGH file prices and land calculator', 'Land cost for every MGH file, with a cost calculator and a marla to square feet converter.'],
  ['/precincts', 'Precincts', 'The six precincts of MGH Pakistan', 'Precinct 1 has plots ready. See what is planned for Precincts 2 to 6 beside Mangla Lake.'],
  ['/commercial', 'Commercial', 'Commercial plots at MGH Pakistan', 'Commercial plots in 4 Marla, 8 Marla and 1 Kanal, with ready plots in Precinct 1.'],
  ['/lifestyle', 'Lifestyle', 'Life beside Mangla Lake', 'Boating, golf, horse riding, schools and planned homes at MGH Pakistan.'],
  ['/gallery', 'Gallery', 'MGH Pakistan pictures and video', 'Pictures and video of MGH Pakistan at Mangla Lake.'],
  ['/location', 'Location', 'Where is MGH Pakistan?', 'Mangla Gaddari Road, Mangla Cantt, Jhelum. About 100 km from Islamabad and 200 km from Lahore.'],
  ['/news', 'News', 'February 2027 balloting', 'Balloting and location for 10 Marla and 1 Kanal are expected in February 2027.'],
  ['/guide', 'Buying guide', 'How to buy at MGH Pakistan', 'Four steps to buy a file or plot at MGH, and what to check before you pay.'],
  ['/overseas', 'Overseas buyers', 'Buy at MGH Pakistan from abroad', 'MGH file prices in pounds, dirhams and dollars, and the steps to buy from the UK, UAE or USA.'],
  ['/visit', 'Visit MGH', 'Visit MGH Pakistan at Mangla Lake', 'Plan a visit to see MGH Pakistan at Mangla Lake.'],
];

export function metaFor(path, lang = LANG) {
  const tr = (s) => translate(lang, s);
  const page = PAGES.find((p) => p[0] === path);
  if (page) return { title: tr(page[2]), description: tr(page[3]), image: page[4] || 'cover.jpg' };
  const l = LISTINGS.find((x) => path === '/properties/' + x.id);
  if (l)
    return {
      title: `${tr(l.title)} | ${tr('MGH Pakistan, Mangla Lake')}`,
      description: `${l.price ? translate(lang, 'Rs {0} land cost.', l.price.toLocaleString('en-US')) + ' ' : ''}${tr(l.about)}`,
      image: 'cover.jpg',
    };
  return { title: tr('Page not found | MGH Pakistan'), description: '', image: 'cover.jpg' };
}
export const PATHS = [...PAGES.map((p) => p[0]), ...LISTINGS.map((l) => '/properties/' + l.id)];
