import type { ReactNode } from 'react';

export default function Reveal({ children, className = '' }: {
  children: ReactNode;
  className?: string;
}) {
  return <div className={`section-block ${className}`}>{children}</div>;
}
