import { Boxes, Factory, Filter, Flame, FlaskConical, Gem, Soup, Sparkles, Wheat } from 'lucide-react';

type GlyphProps = { size: number; strokeWidth: number };

function OilDrop({ size, strokeWidth }: GlyphProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={strokeWidth} strokeLinecap="round" aria-hidden="true">
      <path className="industry-droplet" d="M12 2c-1.2 2.4-3.2 4.1-3.2 6.2a3.2 3.2 0 0 0 6.4 0C15.2 6.1 13.2 4.4 12 2Z" />
      <path d="M2.5 19h19" />
      <ellipse className="industry-ripple" cx="12" cy="19" rx="7" ry="1.8" />
    </svg>
  );
}

function CrossedCutlery({ size, strokeWidth }: GlyphProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path className="industry-fork" d="M5 3v4a2.5 2.5 0 0 0 5 0V3M7.5 3v18" />
      <path className="industry-knife" d="M16 21V3c-3 1.5-4 4.3-4 7.7V12h4" />
    </svg>
  );
}

function GrowingStalk({ size, strokeWidth }: GlyphProps) {
  return (
    <span className="industry-stalk">
      <Wheat size={size} strokeWidth={strokeWidth} />
      <svg className="industry-shoots" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.45" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path pathLength="1" d="M5 19C3 15 2 11 2 7m0 0c3 1 4 3 3 6" />
        <path pathLength="1" d="M7 17c4 3 8 4 14 4m0 0c-1-3-4-4-7-3" />
      </svg>
    </span>
  );
}

const icons = {
  bowl: Soup,
  drop: OilDrop,
  factory: Factory,
  filter: Filter,
  flame: Flame,
  flask: FlaskConical,
  gem: Gem,
  grill: CrossedCutlery,
  layers: Boxes,
  soap: Sparkles,
  wheat: GrowingStalk,
};

const effects: Partial<Record<keyof typeof icons, string>> = {
  factory: 'exhaust',
  filter: 'filtered-drop',
  flask: 'bubbles',
  gem: 'glint',
};

export default function Icon({ name, size, large = false }: { name: string; size: number; large?: boolean }) {
  const key = name as keyof typeof icons;
  const Glyph = icons[key] ?? Sparkles;
  const effect = effects[key];

  return (
    <span className={large ? 'use-ic big' : 'use-ic'} data-industry-icon={name} aria-hidden="true">
      <Glyph size={size} strokeWidth={1.8} />
      {effect && (
        <span className="industry-effect" data-effect={effect}>
          <i /><i />
        </span>
      )}
    </span>
  );
}
