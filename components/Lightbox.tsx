'use client';
import { useCallback, useEffect, useState } from 'react';
import { createPortal } from 'react-dom';

export type LbImage = { src: string; alt: string; caption?: string };

export default function Lightbox({
  images,
  index,
  onClose,
  light = false,
}: {
  images: LbImage[];
  index: number | null;
  onClose: () => void;
  light?: boolean;
}) {
  const [i, setI] = useState(index ?? 0);
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);
  useEffect(() => {
    if (index !== null) setI(index);
  }, [index]);
  const go = useCallback((d: number) => setI((x) => (x + d + images.length) % images.length), [images.length]);
  useEffect(() => {
    if (index === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowRight') go(1);
      if (e.key === 'ArrowLeft') go(-1);
    };
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener('keydown', onKey);
    };
  }, [index, onClose, go]);
  if (!mounted || index === null) return null;
  const img = images[i];
  return createPortal(
    <div
      role="dialog"
      aria-modal="true"
      aria-label={img.alt}
      className={`fixed inset-0 z-[100] flex flex-col ${light ? 'bg-white' : 'bg-[#120400]/95'}`}
      onClick={onClose}
    >
      <div className={`flex h-14 items-center justify-between px-5 text-[13px] ${light ? 'text-ink' : 'text-white/80'}`}>
        <span className="tabular-nums">
          {String(i + 1).padStart(2, '0')} / {String(images.length).padStart(2, '0')}
        </span>
        <button onClick={onClose} className="h-10 px-3 text-[13px] tracking-[0.18em]" aria-label="닫기">
          CLOSE ✕
        </button>
      </div>
      <div className="relative flex flex-1 items-center justify-center px-4 pb-4 md:px-20" onClick={(e) => e.stopPropagation()}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={img.src} alt={img.alt} className="max-h-[78vh] max-w-full object-contain" />
        {images.length > 1 && (
          <>
            <button
              onClick={() => go(-1)}
              aria-label="이전"
              className={`absolute left-0 top-1/2 h-16 w-12 -translate-y-1/2 text-2xl md:left-4 ${light ? 'text-ink' : 'text-white'}`}
            >
              ‹
            </button>
            <button
              onClick={() => go(1)}
              aria-label="다음"
              className={`absolute right-0 top-1/2 h-16 w-12 -translate-y-1/2 text-2xl md:right-4 ${light ? 'text-ink' : 'text-white'}`}
            >
              ›
            </button>
          </>
        )}
      </div>
      {img.caption && (
        <p className={`px-5 pb-6 text-center text-[13px] ${light ? 'text-ink-soft' : 'text-white/70'}`} onClick={(e) => e.stopPropagation()}>
          {img.caption}
        </p>
      )}
    </div>,
    document.body,
  );
}
