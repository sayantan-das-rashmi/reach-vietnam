'use client';
import { useEffect, useRef, type ReactNode, type CSSProperties } from 'react';

export default function Reveal({
  children,
  delay = 0,
  className = '',
  dir = 'up',
}: {
  children: ReactNode;
  delay?: number;
  className?: string;
  dir?: 'up' | 'left' | 'right' | 'zoom';
}) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (!('IntersectionObserver' in window)) return;
    if (el.getBoundingClientRect().top < window.innerHeight * 0.92) return; // already on screen: leave visible
    el.classList.add('armed');
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } }),
      { threshold: 0.12, rootMargin: '0px 0px -6% 0px' },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return (
    <div ref={ref} className={`reveal reveal-${dir} ${className}`} style={{ '--d': `${delay}ms` } as CSSProperties}>
      {children}
    </div>
  );
}
