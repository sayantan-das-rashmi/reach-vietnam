import type { ReactNode } from 'react';
import Embers from './Embers';

export default function PageHero({ eyebrow, title, sub, image }: { eyebrow: string; title: ReactNode; sub: string; image: string }) {
  return (
    <section className="phero">
      <div className="phero-bg" style={{ backgroundImage: `url(${image})` }} />
      <div className="phero-shade" />
      <Embers n={12} />
      <div className="wrap phero-in">
        <p className="eyebrow">{eyebrow}</p>
        <h1>{title}</h1>
        <p className="phero-sub">{sub}</p>
      </div>
      <div className="brand-bar" />
    </section>
  );
}
