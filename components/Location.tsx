'use client';
import { useState } from 'react';
import SectionHead from './SectionHead';
import Lightbox from './Lightbox';

const POINTS = [
  ['최중심 입지', '광주의 주요 거점을 차량 약 15분 이내로 잇는 도심 한가운데 입지'],
  ['최중심 교통', '서광주IC, 죽봉대로, 무진대로 등으로 광주 시내외 이동이 편리한 교통망'],
  ['최중심 생활', '상업·교육·의료·공원·행정 등 이미 갖춰진 도시기반시설을 가까이 누리는 생활권'],
  ['최중심 비전', '광천동 재개발(예정), 광천 터미널 개발사업(예정), 상무광천선(예정) 등 주변 개발계획'],
];

export default function Location() {
  const [lb, setLb] = useState<number | null>(null);
  return (
    <section id="location" className="bg-paper-warm py-24 md:py-36">
      <div className="wrap">
        <div className="grid gap-10 lg:grid-cols-12 lg:items-end">
          <SectionHead
            className="lg:col-span-6"
            en="Location"
            title={
              <>
                교통·상업·문화가 만나는
                <br />
                광주의 최중심
              </>
            }
          />
          <p className="lg:col-span-5 lg:col-start-8 text-[15px] md:text-[16px] leading-[1.8] text-ink-soft rv rv-d1">
            광주기아챔피언스필드와 광주천 사이, 북구 임동. 광주 시내 어디로든 빠르게 닿는 도심의 중심에서 새 랜드마크가 시작됩니다.
          </p>
        </div>
        <div className="mt-14 grid gap-10 lg:grid-cols-12">
          <figure className="lg:col-span-8 rv">
            <button onClick={() => setLb(0)} className="group relative block w-full bg-white" aria-label="광역 입지도 크게 보기">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="/img/map.webp" alt="챔피언스시티 1차 광역 입지도" loading="lazy" className="w-full" />
              <span className="absolute right-3 top-3 bg-ink/80 px-3 py-1.5 text-[12px] text-white group-hover:bg-vermilion transition-colors">확대 +</span>
            </button>
            <figcaption className="note mt-3">
              ※ 상기 지역도는 소비자의 이해를 돕기 위한 것으로 실제와 차이가 있을 수 있습니다. ※ 사업지 인근 개발사업은 예정된 계획으로 각 지자체 및 관계기관의 사정에 따라 변경될 수 있으며 당사와 무관합니다.
              ※ 상무광천선(예정)은 예비타당성 조사 등 진행 과정에서 노선 및 역사 계획이 변경·취소될 수 있습니다.
            </figcaption>
          </figure>
          <ol className="lg:col-span-4 flex flex-col">
            {POINTS.map(([t, d], i) => (
              <li key={t} className={`rv rv-d${Math.min(i, 3)} border-t border-ink/80 py-6 last:border-b`}>
                <div className="flex items-baseline gap-4">
                  <span className="font-serif text-[22px] text-vermilion tabular-nums">{String(i + 1).padStart(2, '0')}</span>
                  <div>
                    <h3 className="text-[18px] font-bold tracking-[-0.02em]">{t}</h3>
                    <p className="mt-2 text-[14px] leading-[1.75] text-ink-soft">{d}</p>
                  </div>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </div>
      <Lightbox light images={[{ src: '/img/map.webp', alt: '챔피언스시티 1차 광역 입지도' }]} index={lb} onClose={() => setLb(null)} />
    </section>
  );
}
