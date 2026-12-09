import { Flame, Filter, Factory, Sprout, Droplet, FlaskConical, Soup, Wheat, Sparkles, Utensils, type LucideProps } from 'lucide-react';

const map = { flame: Flame, filter: Filter, factory: Factory, sprout: Sprout, drop: Droplet, flask: FlaskConical, bowl: Soup, wheat: Wheat, soap: Sparkles, grill: Utensils };

export default function Icon({ name, ...p }: { name: string } & LucideProps) {
  const C = map[name as keyof typeof map] ?? Sparkles;
  return <C {...p} />;
}
