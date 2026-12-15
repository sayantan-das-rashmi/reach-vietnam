'use client';

import Image from 'next/image';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import { useId, useRef, useState } from 'react';

type GalleryPhoto = { src: string; caption: string };

export default function OperationGallery({ photos }: { photos: GalleryPhoto[] }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const titleId = useId();
  const [selected, setSelected] = useState<number | null>(null);
  const photo = selected === null ? undefined : photos[selected];

  function openPhoto(index: number) {
    setSelected(index);
    dialog.current?.showModal();
  }

  function stepPhoto(step: number) {
    setSelected((current) => current === null ? null : (current + step + photos.length) % photos.length);
  }

  return (
    <>
      <div className="mosaic">
        {photos.map(({ src, caption }, index) => (
          <button key={src} className="gallery-thumbnail" type="button" aria-haspopup="dialog" onClick={() => openPhoto(index)}>
            <Image src={src} alt="" fill sizes="(max-width:400px) 100vw, 50vw" />
            <span className="gallery-caption">{caption}</span>
          </button>
        ))}
      </div>
      <dialog
        ref={dialog}
        className="gallery-dialog"
        aria-labelledby={titleId}
        onClose={() => setSelected(null)}
        onClick={(event) => {
          if (event.target === event.currentTarget) dialog.current?.close();
        }}
        onKeyDown={(event) => {
          if (event.key !== 'ArrowLeft' && event.key !== 'ArrowRight') return;
          event.preventDefault();
          stepPhoto(event.key === 'ArrowLeft' ? -1 : 1);
        }}
      >
        <div className="gallery-panel">
          <header className="gallery-toolbar">
            <h3 id={titleId}>Processing, packing and loading</h3>
            <button type="button" className="gallery-control" aria-label="Close photo viewer" onClick={() => dialog.current?.close()}>
              <X aria-hidden="true" size={22} />
            </button>
          </header>
          <div className="gallery-stage">
            {photo && <Image key={photo.src} src={photo.src} alt={photo.caption} fill loading="eager" sizes="(max-width: 1000px) 100vw, 960px" />}
          </div>
          <footer className="gallery-toolbar gallery-navigation">
            <button type="button" className="gallery-control" aria-label="Previous photo" onClick={() => stepPhoto(-1)}>
              <ChevronLeft aria-hidden="true" size={22} />
            </button>
            {photo && selected !== null && (
              <p className="gallery-counter" aria-live="polite" aria-atomic="true">
                {photo.caption} <span>{selected + 1} / {photos.length}</span>
              </p>
            )}
            <button type="button" className="gallery-control" aria-label="Next photo" onClick={() => stepPhoto(1)}>
              <ChevronRight aria-hidden="true" size={22} />
            </button>
          </footer>
        </div>
      </dialog>
    </>
  );
}
