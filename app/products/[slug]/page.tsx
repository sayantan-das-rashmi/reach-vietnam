import type { Metadata } from 'next';
import Link from 'next/link';
import Image from 'next/image';
import { notFound } from 'next/navigation';
import { ArrowRight, Package, Download } from 'lucide-react';
import { products, getProduct } from '@/lib/products';
import Reveal from '../../components/Reveal';
import Embers from '../../components/Embers';
import Icon from '../../components/Icon';
import CTA from '../../components/CTA';

export function generateStaticParams() { return products.map((p) => ({ slug: p.slug })); }

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const p = getProduct((await params).slug);
  return p ? { title: p.name, description: p.summary } : {};
}

export default async function ProductPage({ params }: { params: Promise<{ slug: string }> }) {
  const p = getProduct((await params).slug);
  if (!p) notFound();
  const other = products.find((x) => x.slug !== p.slug)!;
  const isCopra = p.slug === 'copra';

  return (
    <>
      <section className={`phero prod-hero ${isCopra ? 'is-copra' : 'is-pks'}`}>
        <div className="phero-bg" style={{ backgroundImage: `url(${isCopra ? '/photos/copra-loading.webp' : '/photos/coconut_shell_charcoal.png'})` }} />
        <div className="phero-shade" />
        {!isCopra && <Embers n={20} />}
        <div className="wrap prod-hero-in">
          <div>
            <p className="eyebrow">{p.kicker}</p>
            <h1>{p.name}</h1>
            <p className="phero-sub">{p.short}. {p.summary}</p>
            <div className="hero-btns">
              <Link href={`/contact?product=${encodeURIComponent(p.name)}`} className="btn btn-brand">Request a quote <ArrowRight size={16} /></Link>
              <a href="#specs" className="btn btn-ghost">View specifications</a>
            </div>
          </div>
          <div className="prod-visual">
            <div className="prod-photo"><Image src={p.photo} alt={p.name} fill priority sizes="(max-width:900px) 90vw, 40vw" /></div>
          </div>
        </div>
        <div className="brand-bar" />
      </section>

      <section className="factbar">
        <div className="wrap factbar-in">
          {p.facts.map((f, i) => (
            <Reveal key={f.label} delay={i * 80} className="fact"><strong>{f.value}</strong><span>{f.label}</span></Reveal>
          ))}
        </div>
      </section>

      <section className="sec">
        <div className="wrap split">
          <Reveal dir="left">
            <p className="eyebrow">Overview</p>
            <h2>{isCopra ? 'Oil-rich kernel, dried right.' : 'Hard, dense, clean-burning carbon.'}</h2>
            <p className="lead">{p.lead}</p>
          </Reveal>
          <Reveal dir="right" delay={100}>
            <div className="forms">
              {p.forms.map((f, i) => (
                <div className="form-card" key={f.title}><span>0{i + 1}</span><div><h4>{f.title}</h4><p>{f.text}</p></div></div>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      <section className="sec sec-sand" id="specs">
        <div className="wrap">
          <Reveal className="sec-head">
            <p className="eyebrow">Specification</p>
            <h2>Typical <span className="grad">specification</span></h2>
          </Reveal>
          <Reveal>
            <dl className="spec-table">
              {p.specs.map(([k, v]) => (<div key={k}><dt>{k}</dt><dd>{v}</dd></div>))}
            </dl>
            <p className="fine"><Download size={13} /> Values are typical ranges. A certificate of analysis is issued per shipment, and specifications can be tailored to your requirement.</p>
          </Reveal>
        </div>
      </section>

      <section className="sec">
        <div className="wrap">
          <Reveal className="sec-head">
            <p className="eyebrow">How it’s made</p>
            <h2>From {isCopra ? 'the grove' : 'the shell'} to <span className="grad">your container.</span></h2>
          </Reveal>
          <ol className="steps">
            {p.steps.map((s, i) => (
              <Reveal key={s.title} delay={i * 90} className="step">
                <li><span className="step-n">{i + 1}</span><h4>{s.title}</h4><p>{s.text}</p></li>
              </Reveal>
            ))}
          </ol>
        </div>
      </section>

      <section className="sec sec-dark">
        <div className="wrap">
          <Reveal className="sec-head">
            <p className="eyebrow">Applications</p>
            <h2>Where {p.name} <span className="grad">is used.</span></h2>
          </Reveal>
          <div className="use-grid">
            {p.uses.map((u, i) => (
              <Reveal key={u.title} delay={i * 80} dir="zoom">
                <div className="use-card"><span className="use-ic big"><Icon name={u.icon} size={26} /></span><h4>{u.title}</h4><p>{u.text}</p></div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="sec">
        <div className="wrap">
          <Reveal className="sec-head">
            <p className="eyebrow">Packing &amp; loading</p>
            <h2>Packed for the <span className="grad">long voyage.</span></h2>
          </Reveal>
          <div className="pack-grid">
            {p.packing.map((k, i) => (
              <Reveal key={k.title} delay={i * 80}>
                <div className="pack"><Package size={24} /><h4>{k.title}</h4><p>{k.text}</p></div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="sec sec-sand">
        <div className="wrap other">
          <Reveal dir="left"><p className="eyebrow">Also from us</p><h2>{other.name}</h2><p className="lead">{other.summary}</p>
            <Link href={`/products/${other.slug}`} className="btn btn-dark">View {other.name} <ArrowRight size={16} /></Link></Reveal>
          <Reveal dir="right"><div className="other-visual"><Image src={other.photo} alt={other.name} fill sizes="(max-width:900px) 90vw, 40vw" /></div></Reveal>
        </div>
      </section>

      <CTA title={`Ready to order ${p.name}?`} />
    </>
  );
}
