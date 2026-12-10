import type { MetadataRoute } from 'next';
import { site } from '@/lib/company';

export default function sitemap(): MetadataRoute.Sitemap {
  return ['', '/products', '/products/coconut-shell-charcoal', '/products/copra', '/supply-chain', '/about', '/contact'].map((p) => ({
    url: `${site.url}${p}`,
    changeFrequency: 'monthly',
    priority: p === '' ? 1 : 0.7,
  }));
}
