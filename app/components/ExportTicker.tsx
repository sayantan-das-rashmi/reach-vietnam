'use client';

import { useState } from 'react';
import { Pause, Play } from 'lucide-react';

const highlights = [
  'Philippine origin',
  'Coconut shell charcoal',
  'Milling-grade copra',
  'Lot testing',
  'Export documentation',
  'FOB, CFR and CIF',
];

export default function ExportTicker() {
  const [paused, setPaused] = useState(false);

  return (
    <section className="export-ticker" aria-label="Export highlights">
      <div className="export-ticker-window">
        <div className="export-ticker-track" data-paused={paused}>
          {[false, true].map((duplicate) => (
            <ul className="export-ticker-list" key={String(duplicate)} aria-hidden={duplicate || undefined}>
              {highlights.map((highlight) => <li key={highlight}>{highlight}</li>)}
            </ul>
          ))}
        </div>
      </div>
      <button
        type="button"
        className="export-ticker-toggle"
        onClick={() => setPaused((value) => !value)}
        aria-label={paused ? 'Play export highlights' : 'Pause export highlights'}
      >
        {paused ? <Play size={16} aria-hidden="true" /> : <Pause size={16} aria-hidden="true" />}
      </button>
    </section>
  );
}
