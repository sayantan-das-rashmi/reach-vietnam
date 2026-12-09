import Link from 'next/link';
import { ArrowRight, Mail } from 'lucide-react';
import { company } from '@/lib/company';
import Reveal from './Reveal';

export default function CTA({ title = 'Let’s talk volumes, specs and ports.' }: { title?: string }) {
  return (
    <section className="cta">
      <div className="wrap cta-in">
        <Reveal>
          <p className="eyebrow">Request a quote</p>
          <h2>{title}</h2>
          <p className="cta-sub">Tell us what you need and where it’s going — we’ll come back with specifications, packing options and an indicative offer.</p>
          <div className="cta-btns">
            <Link href="/contact" className="btn btn-dark">Send an enquiry <ArrowRight size={16} /></Link>
            <a href={`mailto:${company.email}`} className="btn btn-ghost-dark"><Mail size={16} /> {company.email}</a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
