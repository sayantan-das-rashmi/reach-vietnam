import Link from 'next/link';
import { Mail, Phone, MapPin, MessageCircle } from 'lucide-react';
import { company } from '@/lib/company';

export default function Footer() {
  return (
    <footer className="ftr">
      <div className="brand-bar" />
      <div className="wrap ftr-grid">
        <div>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/logo-light.png" alt="Reach Global Impex Inc." className="ftr-logo" width={1329} height={283} />
          <p className="ftr-about">{company.tagline} Two products, one focus — sourced at origin, graded to spec and shipped to your port.</p>
        </div>
        <div>
          <h4>Products</h4>
          <Link href="/products/coconut-shell-charcoal">Coconut Shell Charcoal</Link>
          <Link href="/products/copra">Copra</Link>
          <Link href="/supply-chain">Supply chain</Link>
        </div>
        <div>
          <h4>Company</h4>
          <Link href="/about">About us</Link>
          <Link href="/supply-chain#quality">Quality &amp; documents</Link>
          <Link href="/contact">Contact</Link>
        </div>
        <div>
          <h4>Get in touch</h4>
          <a href={`mailto:${company.email}`}><Mail size={15} /> {company.email}</a>
          <a href={`tel:${company.phone.dial}`}><Phone size={15} /> {company.phone.display}</a>
          <a href={company.whatsapp}><MessageCircle size={15} /> WhatsApp</a>
          <span><MapPin size={15} /> {company.address}</span>
        </div>
      </div>
      <div className="wrap ftr-bottom">
        <span>© {new Date().getFullYear()} {company.name} All rights reserved.</span>
        <span>Philippines · Export worldwide</span>
      </div>
    </footer>
  );
}
