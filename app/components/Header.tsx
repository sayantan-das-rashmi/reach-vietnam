'use client';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useState } from 'react';
import { ChevronDown, Menu, X, ArrowRight } from 'lucide-react';
import { nav } from '@/lib/company';

export default function Header() {
  const path = usePathname();
  const [solid, setSolid] = useState(false);
  const [open, setOpen] = useState(false);
  useEffect(() => {
    const f = () => setSolid(window.scrollY > 30);
    f();
    window.addEventListener('scroll', f, { passive: true });
    return () => window.removeEventListener('scroll', f);
  }, []);
  useEffect(() => { document.body.style.overflow = open ? 'hidden' : ''; }, [open]);
  const light = solid || open;
  return (
    <header className={`hdr ${light ? 'hdr-solid' : ''}`}>
      <div className="hdr-in">
        <Link href="/" className="hdr-logo" aria-label="Reach Global Impex Inc. — home">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={light ? '/logo.png' : '/logo-light.png'} alt="Reach Global Impex Inc." width={1329} height={283} />
        </Link>
        <nav className="hdr-nav" aria-label="Main">
          {nav.map((n) =>
            'children' in n ? (
              <div className="hdr-drop" key={n.href}>
                <Link href={n.href} className={path.startsWith('/products') ? 'on' : ''}>{n.label} <ChevronDown size={14} /></Link>
                <div className="hdr-menu">
                  {n.children.map((c) => (<Link key={c.href} href={c.href}>{c.label}</Link>))}
                </div>
              </div>
            ) : (
              <Link key={n.href} href={n.href} className={path === n.href ? 'on' : ''}>{n.label}</Link>
            ),
          )}
        </nav>
        <Link href="/contact" className="btn btn-brand hdr-cta">Request a quote <ArrowRight size={16} /></Link>
        <button className="hdr-burger" onClick={() => setOpen(!open)} aria-label={open ? 'Close menu' : 'Open menu'} aria-expanded={open}>
          {open ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>
      {open && (
        <div className="hdr-mobile">
          {[{ href: '/', label: 'Home' }, { href: '/products/pks-charcoal', label: 'PKS Charcoal' }, { href: '/products/copra', label: 'Copra' }, { href: '/supply-chain', label: 'Supply Chain' }, { href: '/about', label: 'About' }, { href: '/contact', label: 'Contact' }].map((l) => (
            <Link key={l.href} href={l.href} onClick={() => setOpen(false)}>{l.label}</Link>
          ))}
          <Link href="/contact" className="btn btn-brand" onClick={() => setOpen(false)}>Request a quote <ArrowRight size={16} /></Link>
        </div>
      )}
    </header>
  );
}
