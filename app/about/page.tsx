import type { Metadata } from 'next';
import Image from 'next/image';
import { Target, Handshake, Leaf, ShieldCheck } from 'lucide-react';
import PageHero from '../components/PageHero';
import Reveal from '../components/Reveal';
import CTA from '../components/CTA';

export const metadata: Metadata = { title: 'About', description: 'Reach Global Impex Inc. — a Philippines-based exporter focused on Coconut Shell Charcoal and copra.' };

export default function About() {
  return (
    <>
      <PageHero eyebrow="About us" title={<>Focused on <em>two</em> products. Reaching the <em>whole world.</em></>} sub="Reach Global Impex Inc. is a Philippines-based exporter built around Coconut Shell Charcoal and copra." image="/photos/sorting.png" />

      <section className="sec">
        <div className="wrap split">
          <Reveal dir="left">
            <p className="eyebrow">Our story</p>
            <h2>Specialists, <span className="grad">not generalists.</span></h2>
            <p className="lead">We chose to do two things well. Coconut Shell Charcoal and copra are both rooted in Philippine agriculture, both in steady global demand, and both reward a supplier that knows exactly what’s in every bag.</p>
            <p>That focus lets us build deep relationships at origin, tune our processing and grading to each product, and give buyers the consistency they need to plan production months ahead.</p>
          </Reveal>
          <Reveal dir="right"><div className="about-visual"><div className="av-a"><Image src="/photos/coconut_shell_charcoal.png" alt="Coconut Shell Charcoal" fill sizes="30vw" /></div><div className="av-b"><Image src="/photos/copra-bag.webp" alt="Dried copra" fill sizes="30vw" /></div></div></Reveal>
        </div>
      </section>

      <section className="sec sec-sand">
        <div className="wrap">
          <Reveal className="sec-head"><p className="eyebrow">What we stand for</p><h2>Our <span className="grad">principles.</span></h2></Reveal>
          <div className="vals">
            {[
              { i: Target, t: 'Consistency', x: 'Specifications you can plan around, lot after lot.' },
              { i: ShieldCheck, t: 'Transparency', x: 'Test results and documents shared before you commit.' },
              { i: Handshake, t: 'Partnership', x: 'Long-term relationships with growers, mills and buyers.' },
              { i: Leaf, t: 'Responsibility', x: 'Turning agricultural by-products into valuable, sustainable products.' },
            ].map((v, i) => (
              <Reveal key={v.t} delay={i * 90} dir="zoom"><div className="val"><v.i size={30} /><h3>{v.t}</h3><p>{v.x}</p></div></Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="sec">
        <div className="wrap split">
          <Reveal dir="left"><div className="wide-photo"><Image src="/photos/coconut_shell_charcoal_loading.png" alt="Container loading" fill sizes="50vw" /></div></Reveal>
          <Reveal dir="right">
            <p className="eyebrow">Why Reach</p>
            <h2>A partner who <span className="grad">delivers.</span></h2>
            <ul className="ticks">
              <li>Direct origin sourcing in the Philippines</li>
              <li>Lot-by-lot testing and certificates of analysis</li>
              <li>Flexible packing — from 25 kg bags to 1 MT jumbo bags</li>
              <li>Complete export documentation, handled for you</li>
              <li>Responsive, straightforward communication</li>
            </ul>
          </Reveal>
        </div>
      </section>
      <CTA />
    </>
  );
}
