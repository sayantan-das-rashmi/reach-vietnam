import Link from 'next/link';
import Image from 'next/image';
import { ArrowRight, MapPin, ShieldCheck, FileCheck2, Microscope, Truck, Ship, Leaf, Globe, Sun, Scale } from 'lucide-react';
import { copraDryingPhoto, products } from '@/lib/products';
import Reveal from './components/Reveal';
import CountUp from './components/CountUp';
import PhilippinesMap from './components/PhilippinesMap';
import MapGrid from './components/MapGrid';
import Icon from './components/Icon';
import CTA from './components/CTA';
import ExportTicker from './components/ExportTicker';
import OperationGallery from './components/OperationGallery';

const chain = [
  { icon: Leaf, title: 'Source at origin', text: 'Direct relationships with coconut processors and coconut-growing communities across the islands.' },
  { icon: Sun, title: 'Process & dry', text: 'Carbonising coconut shells and drying copra under controlled conditions for consistent quality.' },
  { icon: Microscope, title: 'Test & grade', text: 'Moisture, ash, oil, FFA and calorific value checked lot by lot against your spec.' },
  { icon: Truck, title: 'Pack & load', text: 'Labelled, moisture-proof bags, palletised or bulk, loaded and sealed under inspection.' },
  { icon: Ship, title: 'Ship worldwide', text: 'Full export documents and freight support to your destination port.' },
];

export default function Home() {
  return (
    <>
      <section className="hero">
        <div className="hero-copy">
          <p className="eyebrow hero-origin"><MapPin size={16} aria-hidden="true" /> Philippine-origin commodities</p>
          <h1><span className="grad">Coconut shell charcoal and copra</span> for global buyers</h1>
          <p className="hero-sub">Source both products from Reach Global Impex Inc. We grade each lot to your specification and arrange shipment to your destination port.</p>
          <div className="hero-btns">
            <Link href="/contact" className="btn btn-brand">Request a quote <ArrowRight size={16} /></Link>
            <Link href="/products" className="btn btn-ghost-dark">View products</Link>
          </div>
        </div>
        <figure className="hero-photo">
          <Image src="/photos/sorting.png" alt="" fill preload sizes="100vw" />
          <figcaption>Sorting and grading in the Philippines</figcaption>
        </figure>
      </section>

      <ExportTicker />

      <ul className="wrap trade-strip" aria-label="Export services">
        <li><Microscope size={22} aria-hidden="true" /><span><strong>Lot testing</strong><small>Graded to buyer specifications</small></span></li>
        <li><FileCheck2 size={22} aria-hidden="true" /><span><strong>Export documentation</strong><small>Inspection available at loading</small></span></li>
        <li><Ship size={22} aria-hidden="true" /><span><strong>International shipping</strong><small>FOB, CFR and CIF options</small></span></li>
      </ul>

      {/* TWO PRODUCTS */}
      <section className="sec">
        <div className="wrap">
          <Reveal className="sec-head">
            <p className="eyebrow">Our products</p>
            <h2>Products and <span className="grad">specifications</span></h2>
            <p className="product-quality-line">One obsession with quality.</p>
            <p>Review typical grades and applications before requesting a quote for your shipment.</p>
          </Reveal>
          <div className="duo">
            <Reveal>
              <Link href="/products/coconut-shell-charcoal" className="duo-card duo-pks">
                <div className="duo-img"><Image src="/photos/coconut_shell_charcoal.png" alt="Coconut Shell Charcoal" fill sizes="(max-width:900px) 100vw, 50vw" /></div>
                <div className="duo-body">
                  <span className="tag">Natural carbon</span>
                  <h3>Coconut Shell Charcoal</h3>
                  <p>High-carbon charcoal from mature coconut shells for activated carbon, industrial energy and premium charcoal products.</p>
                  <ul><li>7,000+ kcal/kg</li><li>≤ 2% ash</li><li>≥ 75% carbon</li></ul>
                  <span className="more">Specifications <ArrowRight size={16} /></span>
                </div>
              </Link>
            </Reveal>
            <Reveal>
              <Link href="/products/copra" className="duo-card duo-copra">
                <div className="duo-img"><Image src={copraDryingPhoto.src} alt={copraDryingPhoto.alt} fill sizes="(max-width:900px) 100vw, 50vw" /></div>
                <div className="duo-body">
                  <span className="tag">Agri-commodity</span>
                  <h3>Copra</h3>
                  <p>Milling-grade dried coconut kernel — the oil-rich base for coconut oil, oleochemicals and foods.</p>
                  <ul><li>62%+ oil</li><li>≤ 6% moisture</li><li>Low FFA</li></ul>
                  <span className="more">Specifications <ArrowRight size={16} /></span>
                </div>
              </Link>
            </Reveal>
          </div>
        </div>
      </section>

      <section className="origin-stats" aria-label="Reach Global Impex at a glance">
        <dl className="wrap origin-stats-grid">
          <div><dt>Islands of origin</dt><dd><CountUp to={7641} /></dd></div>
          <div><dt>Specialized products</dt><dd><CountUp to={2} /></dd></div>
          <div><dt>Philippine-origin</dt><dd><CountUp to={100} suffix="%" /></dd></div>
          <div><dt>Quote turnaround</dt><dd><CountUp to={24} prefix="≤ " suffix="h" /></dd></div>
        </dl>
      </section>

      {/* CHAIN */}
      <section className="sec sec-sand">
        <div className="wrap">
          <Reveal className="sec-head">
            <p className="eyebrow">How we work</p>
            <h2>From Philippine suppliers <span className="grad">to your port</span></h2>
          </Reveal>
          <ol className="chain">
            {chain.map((c, i) => (
              <li key={c.title} className="chain-i">

                <span className="chain-n">0{i + 1}</span>
                <span className="chain-ic"><c.icon size={26} /></span>
                <h3>{c.title}</h3>
                <p>{c.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* MAP */}
      <section className="sec sec-dark mapsec" id="map">
        <MapGrid diagram={<PhilippinesMap />} footer={(
          <>
            <p className="fine">Indicative production belts and ports. Origin and loading port are confirmed per order.</p>
            <Link href="/supply-chain" className="btn btn-brand">See our supply chain <ArrowRight size={16} /></Link>
          </>
        )}>
          <p className="eyebrow">Made in the Philippines</p>
          <h2>Sourcing regions and <span className="grad">export ports</span></h2>
          <p>The Philippines is one of the world’s largest coconut producers and a leading exporter of copra and coconut products. The shells from that harvest are the raw material behind our Coconut Shell Charcoal. We work across both.</p>
        </MapGrid>
      </section>

      {/* USES */}
      <section className="sec">
        <div className="wrap">
          <Reveal className="sec-head">
            <p className="eyebrow">Where it goes</p>
            <h2>Industrial <span className="grad">applications</span></h2>
          </Reveal>
          <div className="uses-two">
            {products.map((p) => (
              <Reveal key={p.slug}>
                <div className="uses-col">
                  <h3><span style={{ background: p.accent }} />{p.name}</h3>
                  <ul>
                    {p.uses.map((u) => (
                      <li key={u.title} className="industry-use" tabIndex={0}><Icon name={u.icon} size={22} /><div><strong>{u.title}</strong><p>{u.text}</p></div></li>
                    ))}
                  </ul>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* GALLERY */}
      <section className="sec sec-sand">
        <div className="wrap">
          <Reveal className="sec-head">
            <p className="eyebrow">Inside the operation</p>
            <h2>Processing, <span className="grad">packing and loading</span></h2>
          </Reveal>
          <OperationGallery photos={[
            { src: '/photos/sorting.png', caption: 'Sorting & grading' },
            { src: '/photos/coconut_shell_charcoal.png', caption: 'Coconut Shell Charcoal' },
            { src: copraDryingPhoto.src, caption: 'Copra drying' },
            { src: '/photos/coconut_shell_charcoal_loading.png', caption: 'Coconut Shell Charcoal loading' },
          ]} />
        </div>
      </section>

      {/* QUALITY */}
      <section className="sec">
        <div className="wrap q-grid">
          <Reveal>
            <p className="eyebrow">Quality &amp; compliance</p>
            <h2><span className="grad">Quality checks</span> and shipment documents</h2>
            <p className="lead">Buyers should never have to guess what’s in the container. We sample, test and document every lot, and welcome independent inspection at loading.</p>
            <Link href="/supply-chain#quality" className="btn btn-dark">Quality &amp; documents <ArrowRight size={16} /></Link>
          </Reveal>
          <div className="q-cards">
            {[
              { i: Scale, t: 'Lot testing', x: 'Moisture, ash, fixed carbon, CV, oil content and FFA.' },
              { i: ShieldCheck, t: 'Independent inspection', x: 'Third-party surveyor of the buyer’s choice at loading.' },
              { i: FileCheck2, t: 'Full documents', x: 'COA, origin, phytosanitary, fumigation, B/L, packing list.' },
              { i: Globe, t: 'Global shipping', x: 'FOB, CFR and CIF to ports worldwide.' },
            ].map((c) => (
              <Reveal key={c.t}>
                <div className="q-card"><c.i size={28} /><h4>{c.t}</h4><p>{c.x}</p></div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <CTA />
    </>
  );
}
