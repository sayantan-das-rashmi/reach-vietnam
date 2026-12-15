import Link from 'next/link';
import type { ReactNode } from 'react';
import { ArrowRight, Mail } from 'lucide-react';
import { company } from '@/lib/company';
import Reveal from './Reveal';

export default function CTA({ title = <>Let’s talk <span className="grad">volumes, specs and ports</span>.</> }: { title?: ReactNode }) {
  return (
    <section className="cta">
      <div className="wrap cta-in">
        <Reveal>
          <p className="eyebrow">Request a quote</p>
          <h2>{title}</h2>
          <p className="cta-sub">Tell us what you need and where it’s going — we’ll come back with specifications, packing options and an indicative offer.</p>
          <div className="cta-btns">
            <Link href="/contact" className="btn btn-brand">Send an enquiry <ArrowRight size={16} /></Link>
            <a href={`mailto:${company.email}`} className="btn btn-ghost"><Mail size={16} /> {company.email}</a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
