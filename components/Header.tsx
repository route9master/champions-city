'use client';
import { useEffect, useState } from 'react';
import { TEL, TEL_HREF } from '@/lib/contact';

const NAV = [
  ['사업개요', '#overview'],
  ['입지', '#location'],
  ['마스터플랜', '#masterplan'],
  ['단지', '#landmark'],
  ['커뮤니티', '#community'],
  ['평면', '#units'],
];

export default function Header() {
  const [solid, setSolid] = useState(false);
  const [open, setOpen] = useState(false);
  useEffect(() => {
    const on = () => setSolid(window.scrollY > 40);
    on();
    window.addEventListener('scroll', on, { passive: true });
    return () => window.removeEventListener('scroll', on);
  }, []);
  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : '';
  }, [open]);
  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 bg-maroon transition-colors duration-300 ${solid ? 'border-b border-white/10' : 'border-b border-transparent'}`}
      >
        <div className="mx-auto flex h-16 md:h-[72px] max-w-[1440px] items-center justify-between px-5 md:px-10">
          <a href="#top" aria-label="챔피언스시티 1차 처음으로" className="shrink-0">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/logo-champagne.png" alt="ALL NEW CHAMPIONS CITY" width={738} height={192} className="h-9 md:h-10 w-auto" />
          </a>
          <nav className="hidden lg:flex items-center gap-9 text-[15px] font-medium text-white/85" aria-label="주요 메뉴">
            {NAV.map(([l, h]) => (
              <a key={h} href={h} className="hover:text-white transition-colors">
                {l}
              </a>
            ))}
          </nav>
          <div className="flex items-center gap-2">
            <a
              href={TEL_HREF}
              className="hidden md:inline-flex h-10 items-center gap-2.5 pr-3 text-white hover:text-champagne transition-colors"
            >
              <span className="text-[14px] font-bold text-champagne">대표번호</span>
              <span className="font-num text-[23px] font-extrabold tracking-[-0.02em] tabular-nums">{TEL}</span>
            </a>
            <a href="#interest" className="hidden md:inline-flex h-10 items-center bg-vermilion px-4 text-[15px] font-semibold text-white hover:bg-[#b33412] transition-colors">
              관심고객 등록
            </a>
            <button
              className="lg:hidden h-10 w-10 flex flex-col items-center justify-center gap-[6px]"
              aria-label={open ? '메뉴 닫기' : '메뉴 열기'}
              aria-expanded={open}
              onClick={() => setOpen((o) => !o)}
            >
              <span className={`block h-[1.5px] w-6 bg-white transition-transform ${open ? 'translate-y-[7.5px] rotate-45' : ''}`} />
              <span className={`block h-[1.5px] w-6 bg-white transition-opacity ${open ? 'opacity-0' : ''}`} />
              <span className={`block h-[1.5px] w-6 bg-white transition-transform ${open ? '-translate-y-[7.5px] -rotate-45' : ''}`} />
            </button>
          </div>
        </div>
      </header>
      <div
        className={`lg:hidden fixed inset-0 z-40 bg-maroon pt-20 transition-opacity duration-300 ${open ? 'opacity-100' : 'pointer-events-none opacity-0'}`}
      >
        <nav className="px-6" aria-label="모바일 메뉴">
          {NAV.map(([l, h], i) => (
            <a
              key={h}
              href={h}
              onClick={() => setOpen(false)}
              className="flex items-baseline justify-between border-b border-white/10 py-5 text-[22px] font-semibold text-white"
            >
              {l}
              <span className="font-serif text-[15px] text-champagne">{String(i + 1).padStart(2, '0')}</span>
            </a>
          ))}
          <a href="#interest" onClick={() => setOpen(false)} className="btn mt-8 w-full bg-vermilion text-white">
            관심고객 등록
          </a>
          <a href={TEL_HREF} className="mt-6 flex items-baseline justify-center gap-2.5 text-white">
            <span className="text-[15px] font-bold text-champagne">대표번호</span>
            <span className="font-num text-[28px] font-extrabold tracking-[-0.02em] tabular-nums">{TEL}</span>
          </a>
        </nav>
      </div>
    </>
  );
}
