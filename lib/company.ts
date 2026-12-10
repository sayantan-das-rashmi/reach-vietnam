// TODO(owner): replace the placeholder contact details below with the real ones.
export const company = {
  name: 'Reach Global Impex Inc.',
  short: 'Reach Global Impex',
  tagline: 'Philippine-origin Coconut Shell Charcoal and copra, exported worldwide.',
  email: 'info@reachglobalimpex.com', // placeholder
  phone: { display: '+63 000 000 0000', dial: '+630000000000' }, // placeholder
  whatsapp: 'https://wa.me/630000000000', // placeholder
  address: 'Metro Manila, Philippines', // placeholder — add full office address
} as const;

export const nav = [
  { href: '/', label: 'Home' },
  {
    href: '/products',
    label: 'Products',
    children: [
      { href: '/products/coconut-shell-charcoal', label: 'Coconut Shell Charcoal' },
      { href: '/products/copra', label: 'Copra' },
    ],
  },
  { href: '/supply-chain', label: 'Supply Chain' },
  { href: '/about', label: 'About' },
  { href: '/contact', label: 'Contact' },
] as const;

// Public site URL (used for SEO, sitemap). Set NEXT_PUBLIC_SITE_URL in Vercel once the domain is known.
export const site = { url: process.env.NEXT_PUBLIC_SITE_URL || 'https://reachglobalimpex.com' };
