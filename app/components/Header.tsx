'use client';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useState } from 'react';
import { ChevronDown, Menu, X, ArrowRight } from 'lucide-react';
import { nav } from '@/lib/company';

const mobileLinks = [
  { href: '/', label: 'Home' },
  { href: '/products/coconut-shell-charcoal', label: 'Coconut Shell Charcoal' },
  { href: '/products/copra', label: 'Copra' },
  { href: '/supply-chain', label: 'Supply Chain' },
  { href: '/about', label: 'About' },
  { href: '/contact', label: 'Contact' },
];

function linkOn(path: string, href: string) {
  if (href === '/') return path === '/';
  return path === href || path.startsWith(`${href}/`);
}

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

  useEffect(() => { setOpen(false); }, [path]);

  useEffect(() => {
    document.documentElement.classList.toggle('nav-lock', open);
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false);
    };
    const onResize = () => {
      if (window.matchMedia('(min-width: 1101px)').matches) setOpen(false);
    };
    window.addEventListener('keydown', onKey);
    window.addEventListener('resize', onResize);
    return () => {
      document.documentElement.classList.remove('nav-lock');
      window.removeEventListener('keydown', onKey);
      window.removeEventListener('resize', onResize);
    };
  }, [open]);

  const light = solid || open;
  return (
    <header className={`hdr ${light ? 'hdr-solid' : ''} ${open ? 'hdr-open' : ''}`}>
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
        <button
          type="button"
          className="hdr-burger"
          onClick={() => setOpen((v) => !v)}
          aria-label={open ? 'Close menu' : 'Open menu'}
          aria-expanded={open}
          aria-controls="mobile-nav"
        >
          {open ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>
      <button
        type="button"
        className={`hdr-backdrop${open ? ' is-open' : ''}`}
        aria-label="Close menu"
        aria-hidden={!open}
        tabIndex={-1}
        onClick={() => setOpen(false)}
      />
      <nav id="mobile-nav" className={`hdr-mobile${open ? ' is-open' : ''}`} aria-label="Mobile" aria-hidden={!open} inert={!open}>
        {mobileLinks.map((l) => (
          <Link key={l.href} href={l.href} className={linkOn(path, l.href) ? 'on' : ''} tabIndex={open ? 0 : -1} onClick={() => setOpen(false)}>{l.label}</Link>
        ))}
        <Link href="/contact" className="btn btn-brand" tabIndex={open ? 0 : -1} onClick={() => setOpen(false)}>Request a quote <ArrowRight size={16} /></Link>
      </nav>
    </header>
  );
}
