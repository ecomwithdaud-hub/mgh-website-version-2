import React from 'react';
import { SITE_ADDRESS } from '../content.js';
import { SatelliteMap, mapsUrl } from '../maps.jsx';
import { AbroadPrices } from '../overseas.jsx';
import { Img, PageHero, Reveal, Section } from '../ui.jsx';

export function Visit() {
  return (
    <>
      <PageHero title="Visit MGH" ur="خود آ کر دیکھیں" img="gate" position="50% 42%" text="See the gate, the roads and Mangla Lake for yourself." />
      <Section className="split contact">
        <Reveal from="left">
          <h2>Before you come</h2>
          <ul>
            <li>Bring your CNIC or passport in case the gate asks for it.</li>
            <li>Check the precinct and plot type you want to see beforehand.</li>
            <li>Verify any file or plot number directly with the MGH office.</li>
          </ul>
        </Reveal>
        <Reveal from="right">
          <h2>The site</h2>
          <p>{SITE_ADDRESS}</p>
          <a className="btn" href={mapsUrl} target="_blank" rel="noopener">Open in Google Maps</a>
        </Reveal>
      </Section>
      <Section tone="lake" title="See MGH from above"><SatelliteMap /></Section>
    </>
  );
}

const ABROAD_STEPS = [
  ['Choose', 'Pick a file or plot here and save it to your shortlist.', 'villas'],
  ['Review', 'Compare file prices in your own currency.', 'street'],
  ['Verify', 'Check the file or plot number with the MGH office before you pay.', 'gate'],
  ['Sign', 'Travel to sign, or give someone you trust a power of attorney attested at your Pakistani embassy or consulate.', 'sunset'],
];
const PAPERS = [
  ['CNIC, NICOP or POC', 'Your Pakistani identity card, front and back.'],
  ['Passport', 'A copy of the page with your photo.'],
  ['Power of attorney', 'Only if someone in Pakistan will sign for you. Ask your embassy or consulate for its rules and fees.'],
  ['Bank record', 'Pay through a bank and keep the receipt for every transfer.'],
];

export function Overseas() {
  return (
    <>
      <PageHero title="Buy from abroad" ur="بیرونِ ملک پاکستانیوں کے لیے" img="cove" text="For Pakistanis in the UK, UAE, USA and everywhere else who want a place by the lake back home." />
      <Section title="Prices in your money"><AbroadPrices /></Section>
      <Section tone="sand" title="Four steps from anywhere">
        <ol className="guide">
          {ABROAD_STEPS.map(([name, d, img], i) => (
            <Reveal as="li" key={name} from={i % 2 ? 'right' : 'left'}><Img name={img} alt="" loading="lazy" /><div><h2>{name}</h2><p>{d}</p></div></Reveal>
          ))}
        </ol>
      </Section>
      <Section tone="lake" title="Papers to have ready" intro="Confirm the full list with the MGH office before you pay.">
        <dl className="papers">{PAPERS.map(([name, d]) => <div key={name}><dt>{name}</dt><dd>{d}</dd></div>)}</dl>
      </Section>
    </>
  );
}
