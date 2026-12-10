import type { Metadata } from 'next';
import Link from 'next/link';
import Image from 'next/image';
import { ArrowRight } from 'lucide-react';
import { products } from '@/lib/products';
import PageHero from '../components/PageHero';
import Reveal from '../components/Reveal';
import CTA from '../components/CTA';

export const metadata: Metadata = { title: 'Products', description: 'Coconut Shell Charcoal and copra — Philippine-origin commodities exported by Reach Global Impex Inc.' };

export default function Products() {
  return (
    <>
      <PageHero eyebrow="Products" title={<>Two products, <em>mastered.</em></>} sub="Coconut Shell Charcoal and copra — each graded to specification and shipped to buyers around the world." image="/photos/sorting.png" />
      <section className="sec">
        <div className="wrap prod-list">
          {products.map((p, i) => (
            <Reveal key={p.slug} dir={i % 2 ? 'right' : 'left'}>
              <article className={`prod-row ${i % 2 ? 'rev' : ''}`}>
                <Link href={`/products/${p.slug}`} className="prod-row-img">
                  <Image src={p.photo} alt={p.name} fill sizes="(max-width:900px) 100vw, 50vw" />
                </Link>
                <div>
                  <span className="tag">{p.kicker}</span>
                  <h2>{p.name}</h2>
                  <p className="lead">{p.summary}</p>
                  <div className="mini-facts">{p.facts.map((f) => (<div key={f.label}><strong>{f.value}</strong><span>{f.label}</span></div>))}</div>
                  <Link href={`/products/${p.slug}`} className="btn btn-dark">View {p.name} <ArrowRight size={16} /></Link>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </section>
      <CTA />
    </>
  );
}
