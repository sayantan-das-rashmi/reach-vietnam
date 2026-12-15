import type { ReactNode } from 'react';

const legend = [
  { kind: 'copra', swatch: 'lg-copra', label: 'Copra regions' },
  { kind: 'charcoal', swatch: 'lg-pks', label: 'Coconut Shell Charcoal regions' },
  { kind: 'port', swatch: 'lg-port', label: 'Export ports' },
] as const;

export default function MapGrid({ children, diagram, footer }: {
  children: ReactNode;
  diagram: ReactNode;
  footer?: ReactNode;
}) {
  return (
    <div className="wrap map-grid">
      <div className="map-copy">
        {children}
        <ul className="legend" aria-label="Map legend">
          {legend.map(({ kind, swatch, label }) => (
            <li key={kind}>
              <span className="map-legend-item" data-map-kind={kind} tabIndex={0}>
                <i className={`lg ${swatch}`} aria-hidden="true" /> {label}
              </span>
            </li>
          ))}
        </ul>
        <p className="map-guide">Hover over a product in the legend or on the map to see its connected sourcing regions.</p>
        {footer}
      </div>
      <figure className="map-wrap">
        {diagram}
      </figure>
    </div>
  );
}
