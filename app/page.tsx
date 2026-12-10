import Link from 'next/link';
import Image from 'next/image';
import { ArrowRight, ArrowUpRight, ShieldCheck, FileCheck2, Microscope, Truck, Ship, Leaf, Globe, Sun, Scale } from 'lucide-react';
import { products } from '@/lib/products';
import Reveal from './components/Reveal';
import CountUp from './components/CountUp';
import Embers from './components/Embers';
import PhilippinesMap from './components/PhilippinesMap';
import Icon from './components/Icon';
import CTA from './components/CTA';

const marquee = ['Coconut Shell Charcoal', 'Copra', 'Philippine origin', 'Graded to spec', 'Inspected pre-shipment', 'FOB · CFR · CIF', 'Shipped worldwide'];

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
      {/* HERO */}
      <section className="hero">
        <div className="hero-bg"><Image src="/photos/sorting.png" alt="" fill priority sizes="100vw" /></div>
        <div className="hero-shade" />
        <Embers />
        <div className="wrap hero-in">
          <div className="hero-copy">
            <p className="eyebrow hero-eyebrow"><span className="dot" /> Philippines · Export-ready</p>
            <h1>From Philippine <em>groves</em> and mills to the world’s <em>furnaces</em> and presses.</h1>
            <p className="hero-sub">Reach Global Impex Inc. exports two commodities and does them exceptionally well — <strong>Coconut Shell Charcoal</strong> and <strong>copra</strong> — graded to specification and shipped to buyers worldwide.</p>
            <div className="hero-btns">
              <Link href="/contact" className="btn btn-brand">Request a quote <ArrowRight size={16} /></Link>
              <Link href="/products" className="btn btn-ghost">Explore products</Link>
            </div>
          </div>
          <div className="hero-cards">
            {products.map((p, i) => (
              <Link key={p.slug} href={`/products/${p.slug}`} className="hero-card" style={{ ['--i' as string]: i }}>
                <span className="hero-card-k">{p.kicker}</span>
                <strong>{p.name}</strong>
                <span className="hero-card-go">View specs <ArrowUpRight size={15} /></span>
              </Link>
            ))}
          </div>
        </div>
        <div className="scroll-cue" aria-hidden="true"><span /></div>
      </section>

      {/* MARQUEE */}
      <div className="marquee" aria-hidden="true">
        <div className="marquee-track">
          {[...marquee, ...marquee, ...marquee].map((m, i) => (<span key={i}>{m}<i /></span>))}
        </div>
      </div>

      {/* TWO PRODUCTS */}
      <section className="sec">
        <div className="wrap">
          <Reveal className="sec-head">
            <p className="eyebrow">Our products</p>
            <h2>Two products. <span className="grad">One obsession</span> with quality.</h2>
            <p>We don’t spread thin. Specialising in just Coconut Shell Charcoal and copra lets us control the whole chain — from origin to container.</p>
          </Reveal>
          <div className="duo">
            <Reveal dir="left">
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
            <Reveal dir="right" delay={120}>
              <Link href="/products/copra" className="duo-card duo-copra">
                <div className="duo-img"><Image src="/photos/copra-bag.webp" alt="Copra" fill sizes="(max-width:900px) 100vw, 50vw" /></div>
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

      {/* STATS */}
      <section className="stats">
        <div className="wrap stats-in">
          {[
            { n: 7641, s: '', l: 'islands of origin' },
            { n: 2, s: '', l: 'specialist products' },
            { n: 100, s: '%', l: 'Philippine-origin' },
            { n: 24, s: 'h', l: 'quote turnaround', p: '≤ ' },
          ].map((x, i) => (
            <Reveal key={x.l} delay={i * 90} className="stat">
              <strong><CountUp to={x.n} suffix={x.s} prefix={x.p} /></strong>
              <span>{x.l}</span>
            </Reveal>
          ))}
        </div>
      </section>

      {/* CHAIN */}
      <section className="sec sec-sand">
        <div className="wrap">
          <Reveal className="sec-head">
            <p className="eyebrow">How we work</p>
            <h2>From source to ship, <span className="grad">fully in hand.</span></h2>
          </Reveal>
          <ol className="chain">
            {chain.map((c, i) => (
              <Reveal key={c.title} delay={i * 100} className="chain-i">
                <li>
                  <span className="chain-n">0{i + 1}</span>
                  <span className="chain-ic"><c.icon size={26} /></span>
                  <h3>{c.title}</h3>
                  <p>{c.text}</p>
                </li>
              </Reveal>
            ))}
          </ol>
        </div>
      </section>

      {/* MAP */}
      <section className="sec sec-dark mapsec" id="map">
        <div className="wrap map-grid">
          <Reveal dir="left" className="map-copy">
            <p className="eyebrow">Made in the Philippines</p>
            <h2>The world’s coconut country, <span className="grad">on your supply list.</span></h2>
            <p>The Philippines is one of the world’s largest coconut producers and a leading exporter of copra and coconut products. The shells from that harvest are the raw material behind our Coconut Shell Charcoal. We work across both.</p>
            <ul className="legend">
              <li><i className="lg lg-copra" /> Copra regions</li>
              <li><i className="lg lg-pks" /> Coconut Shell Charcoal regions</li>
              <li><i className="lg lg-port" /> Export ports</li>
            </ul>
            <p className="fine">Indicative production belts and ports. Origin and loading port are confirmed per order.</p>
            <Link href="/supply-chain" className="btn btn-brand">See our supply chain <ArrowRight size={16} /></Link>
          </Reveal>
          <Reveal dir="right" className="map-wrap"><PhilippinesMap /></Reveal>
        </div>
      </section>

      {/* USES */}
      <section className="sec">
        <div className="wrap">
          <Reveal className="sec-head">
            <p className="eyebrow">Where it goes</p>
            <h2>Built into industries <span className="grad">around the globe.</span></h2>
          </Reveal>
          <div className="uses-two">
            {products.map((p, k) => (
              <Reveal key={p.slug} delay={k * 120}>
                <div className="uses-col">
                  <h3><span style={{ background: p.accent }} />{p.name}</h3>
                  <ul>
                    {p.uses.map((u) => (
                      <li key={u.title}><span className="use-ic"><Icon name={u.icon} size={20} /></span><div><strong>{u.title}</strong><p>{u.text}</p></div></li>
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
            <h2>Processing, packing and <span className="grad">port-side loading.</span></h2>
          </Reveal>
          <div className="mosaic">
            {[
              ['/photos/sorting.png', 'Sorting & grading', 'm-a'],
              ['/photos/coconut_shell_charcoal.png', 'Coconut Shell Charcoal', 'm-b'],
              ['/photos/copra-bag.webp', 'Dried copra', 'm-c'],
              ['/photos/coconut_shell_charcoal_loading.png', 'Coconut Shell Charcoal loading', 'm-d'],
              ['/photos/copra-loading.webp', 'Copra container loading', 'm-e'],
            ].map(([src, cap, cls], i) => (
              <Reveal key={src} delay={i * 70} dir="zoom" className={`m ${cls}`}>
                <figure><Image src={src} alt={cap} fill sizes="(max-width:900px) 100vw, 33vw" /><figcaption>{cap}</figcaption></figure>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* QUALITY */}
      <section className="sec">
        <div className="wrap q-grid">
          <Reveal dir="left">
            <p className="eyebrow">Quality &amp; compliance</p>
            <h2>Every lot tested. <span className="grad">Every shipment documented.</span></h2>
            <p className="lead">Buyers should never have to guess what’s in the container. We sample, test and document every lot, and welcome independent inspection at loading.</p>
            <Link href="/supply-chain#quality" className="btn btn-dark">Quality &amp; documents <ArrowRight size={16} /></Link>
          </Reveal>
          <div className="q-cards">
            {[
              { i: Scale, t: 'Lot testing', x: 'Moisture, ash, fixed carbon, CV, oil content and FFA.' },
              { i: ShieldCheck, t: 'Independent inspection', x: 'Third-party surveyor of the buyer’s choice at loading.' },
              { i: FileCheck2, t: 'Full documents', x: 'COA, origin, phytosanitary, fumigation, B/L, packing list.' },
              { i: Globe, t: 'Global shipping', x: 'FOB, CFR and CIF to ports worldwide.' },
            ].map((c, i) => (
              <Reveal key={c.t} delay={i * 90} dir="zoom">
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
