import type { Metadata } from 'next';
import Image from 'next/image';
import { ShieldCheck, FileCheck2, Microscope, Ship } from 'lucide-react';
import PageHero from '../components/PageHero';
import Reveal from '../components/Reveal';
import PhilippinesMap from '../components/PhilippinesMap';
import CTA from '../components/CTA';

export const metadata: Metadata = { title: 'Supply Chain', description: 'How Reach Global Impex sources, tests, packs and ships PKS charcoal and copra from the Philippines.' };

const stages = [
  { img: '/photos/pks-shells.webp', t: 'Sourcing at origin', x: 'Palm kernel shells come from oil mills in Mindanao and Palawan; copra from coconut-growing provinces across Luzon, the Visayas and Mindanao. We build long-term supply relationships rather than buying spot.' },
  { img: '/photos/sorting.webp', t: 'Processing', x: 'PKS is carbonised, cooled and screened under controlled conditions. Copra is dried to milling-grade moisture and cleaned of foreign matter.' },
  { img: '/photos/copra-bag.webp', t: 'Testing & packing', x: 'Samples are tested for moisture, ash, fixed carbon, calorific value, oil content and FFA. Passed lots are packed into labelled, moisture-proof bags.' },
  { img: '/photos/pks-loading.webp', t: 'Loading', x: 'Containers are inspected, lined and loaded under supervision. Independent surveyors are welcome at stuffing.' },
  { img: '/photos/copra-loading.webp', t: 'Shipping', x: 'Booked with major lines from Manila, Cebu and Cagayan de Oro, with documents prepared for your port and customs.' },
];

export default function SupplyChain() {
  return (
    <>
      <PageHero eyebrow="Supply chain" title={<>Every step, <em>accounted for.</em></>} sub="From the groves and mills of the Philippines to your receiving port — transparent, documented and on schedule." image="/photos/copra-loading.webp" />

      <section className="sec">
        <div className="wrap">
          <div className="timeline">
            {stages.map((s, i) => (
              <Reveal key={s.t} dir={i % 2 ? 'right' : 'left'}>
                <div className={`tl ${i % 2 ? 'rev' : ''}`}>
                  <div className="tl-img"><Image src={s.img} alt={s.t} fill sizes="(max-width:900px) 100vw, 45vw" /></div>
                  <div className="tl-body"><span className="chain-n">0{i + 1}</span><h3>{s.t}</h3><p>{s.x}</p></div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="sec sec-dark mapsec" id="map">
        <div className="wrap map-grid">
          <Reveal dir="left" className="map-copy">
            <p className="eyebrow">Origin &amp; ports</p>
            <h2>An archipelago of <span className="grad">supply.</span></h2>
            <p>Copra is grown across the country’s coconut belts, while PKS comes from the oil-palm regions of Mindanao and Palawan. Loading ports are chosen for the shortest, most reliable route to your destination.</p>
            <ul className="legend">
              <li><i className="lg lg-copra" /> Copra regions</li>
              <li><i className="lg lg-pks" /> PKS regions</li>
              <li><i className="lg lg-port" /> Export ports</li>
            </ul>
          </Reveal>
          <Reveal dir="right" className="map-wrap"><PhilippinesMap /></Reveal>
        </div>
      </section>

      <section className="sec" id="quality">
        <div className="wrap">
          <Reveal className="sec-head"><p className="eyebrow">Quality &amp; documents</p><h2>Confidence <span className="grad">in every container.</span></h2></Reveal>
          <div className="docs-grid">
            {[
              { i: Microscope, t: 'Testing', l: ['Moisture & ash content', 'Fixed carbon & calorific value (PKS)', 'Oil content & FFA (copra)', 'Foreign matter & visual grading'] },
              { i: ShieldCheck, t: 'Inspection', l: ['Pre-shipment sampling', 'Independent surveyor welcome', 'Container condition checks', 'Sealed & photographed loading'] },
              { i: FileCheck2, t: 'Documents', l: ['Certificate of analysis', 'Certificate of origin', 'Phytosanitary & fumigation (copra)', 'Bill of lading & packing list'] },
              { i: Ship, t: 'Terms', l: ['FOB · CFR · CIF', 'Sea freight in 20′ / 40′ HC', 'L/C or T/T payment options', 'Flexible shipment scheduling'] },
            ].map((c, i) => (
              <Reveal key={c.t} delay={i * 90} dir="zoom">
                <div className="doc-card"><c.i size={30} /><h3>{c.t}</h3><ul>{c.l.map((x) => (<li key={x}>{x}</li>))}</ul></div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
      <CTA title="Plan your first shipment with us." />
    </>
  );
}
