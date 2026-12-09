'use client';
import { useState } from 'react';
import SectionHead from './SectionHead';
import Lightbox, { type LbImage } from './Lightbox';

const LANDMARK = [
  ['광주 최고층 49층 스카이라인', '도시 어디서나 시선을 사로잡는 높이와 존재감으로 광주의 새로운 스카이라인을 그립니다.'],
  ['야간 경관 디자인', '라이팅박스, 라인조명 등 다양한 조명으로 도시를 대표하는 야경을 연출합니다.'],
  ['랜드마크 입면 디자인', '정면, 측면, 후면 어느 방향에서도 완성도 높은 360도 파노라마 경관을 형성합니다.'],
  ['웰컴 게이트', '메인문주에서 보행문주, 동 출입구까지 하나의 디자인으로 이어집니다.'],
];

const GREEN: [string, string, string, string][] = [
  ['/img/central-park.webp', 'Central Park', '센트럴파크', '단지 중앙에 길게 뻗은 자연 공간으로, 쾌적한 산책길을 선사합니다.'],
  ['/img/sky-garden.webp', 'Sky Garden', '하늘정원', '상업시설과 연계된 옥상조경 공간에서 일상 속 자연을 즐깁니다.'],
  ['/img/plaza-street.webp', 'Green Plaza', '그린프라자(공개공지)', '문화공원과 연계되어 휴식과 다양한 문화를 접하는 공간입니다.'],
];

const SPACE = [
  ['3면 발코니', '일부 세대', '3면 발코니로 실사용 면적을 넓히고 탁 트인 개방감을 확보합니다.'],
  ['전 세대 파노라마 뷰', '', '막힘 없는 전망을 고려한 파노라마 뷰 설계를 적용합니다.'],
  ['조망형 창호', '', '유리 난간과 조망형 창호로 시야 가림을 줄였습니다.'],
  ['교차 테라스', '일부 세대', '오픈형 테라스부터 포켓 테라스까지, 집에서도 열린 공간을 누립니다.'],
];

const PLANS: LbImage[] = [
  { src: '/img/siteplan.webp', alt: '챔피언스시티 1차 단지 배치도', caption: '단지 배치도 (이미지컷)' },
  { src: '/img/landscape-plan.webp', alt: '챔피언스시티 1차 조경 계획도', caption: '조경 계획도 (이미지컷)' },
];

export default function Landmark() {
  const [lb, setLb] = useState<number | null>(null);
  return (
    <>
      <section id="landmark" className="py-24 md:py-36">
        <div className="wrap grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5 flex flex-col">
            <SectionHead
              en="Landmark"
              title={
                <>
                  광주 어디서 바라봐도
                  <br />
                  하늘 높이 빛나는 랜드마크
                </>
              }
            />
            <ul className="mt-12 grid gap-x-8 sm:grid-cols-2">
              {LANDMARK.map(([t, d], i) => (
                <li key={t} className={`rv rv-d${i} border-t border-ink py-5`}>
                  <h3 className="text-[16px] font-bold tracking-[-0.02em]">{t}</h3>
                  <p className="mt-2 text-[14px] leading-[1.7] text-ink-soft">{d}</p>
                </li>
              ))}
            </ul>
          </div>
          <div className="lg:col-span-7 grid grid-cols-5 gap-3 rv rv-d1">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/img/skyline.webp" alt="챔피언스시티 1차 스카이라인 투시 CG" loading="lazy" className="col-span-2 h-full w-full object-cover" />
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/img/green-plaza.webp" alt="그린프라자와 문화공원 투시 CG" loading="lazy" className="col-span-3 h-full w-full object-cover" />
            <p className="note col-span-5">※ 상기 이미지는 소비자의 이해를 돕기 위한 CG로 실제와 다를 수 있습니다.</p>
          </div>
        </div>
      </section>

      <section className="bg-forest py-24 md:py-36 text-white">
        <div className="wrap">
          <div className="grid gap-10 lg:grid-cols-12 lg:items-end">
            <SectionHead
              className="lg:col-span-7"
              tone="dark"
              en="Landscape"
              title={
                <>
                  약 33,000㎡ 자연을 담은
                  <br />
                  거대한 커뮤니티 숲 단지
                </>
              }
            />
            <p className="lg:col-span-4 lg:col-start-9 text-[15px] leading-[1.8] text-white/70 rv rv-d1">
              센트럴파크, 포켓가든, 공개공지까지. 문화공원과 이어지는 녹지가 단지 전체를 감쌉니다.
            </p>
          </div>
          <div className="mt-14 grid gap-8 md:grid-cols-3">
            {GREEN.map(([src, en, ko, d], i) => (
              <figure key={en} className={`rv rv-d${i}`}>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={src} alt={`${ko} 투시 CG`} loading="lazy" className="w-full aspect-[4/5] object-cover" />
                <figcaption className="mt-5">
                  <p className="font-serif text-[13px] tracking-[0.14em] uppercase text-champagne">{en}</p>
                  <p className="mt-2 text-[18px] font-bold">{ko}</p>
                  <p className="mt-2 text-[14px] leading-[1.7] text-white/65">{d}</p>
                </figcaption>
              </figure>
            ))}
          </div>
          <div className="mt-16 grid gap-6 md:grid-cols-2">
            {PLANS.map((p, i) => (
              <button key={p.src} onClick={() => setLb(i)} className="group relative bg-white rv" aria-label={`${p.alt} 크게 보기`}>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={p.src} alt={p.alt} loading="lazy" className="w-full aspect-[4/3] object-cover" />
                <span className="absolute left-0 bottom-0 bg-forest px-4 py-2.5 text-[13px] font-semibold text-white">
                  {i === 0 ? '단지 배치도' : '조경 계획도'} <span className="ml-2 text-champagne group-hover:text-white">확대 +</span>
                </span>
              </button>
            ))}
          </div>
          <p className="mt-4 text-[11px] leading-[1.6] text-white/50">
            ※ 상기 이미지는 소비자의 이해를 돕기 위한 CG 및 이미지컷으로 실제와 다를 수 있으며, 조경·단지 시설 등은 인허가 및 설계 변경에 따라 달라질 수 있습니다.
          </p>
        </div>
      </section>

      <section className="py-24 md:py-36">
        <div className="wrap grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-7 order-2 lg:order-1 grid grid-cols-2 gap-3 rv">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/img/ldk-103.webp" alt="103타입 LDK 이미지컷" loading="lazy" className="col-span-2 w-full aspect-[16/10] object-cover" />
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/img/ldk-84a.webp" alt="84A타입 LDK 이미지컷" loading="lazy" className="w-full aspect-[4/3] object-cover" />
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/img/ldk-84d.webp" alt="84D타입 LDK 이미지컷" loading="lazy" className="w-full aspect-[4/3] object-cover" />
            <p className="note col-span-2">① 103 type LDK ② 84A type LDK ③ 84D type LDK · ※ 전시품목 및 유상옵션이 포함된 이미지컷으로 실제와 다를 수 있습니다.</p>
          </div>
          <div className="lg:col-span-4 lg:col-start-9 order-1 lg:order-2">
            <SectionHead
              en="Space"
              title={
                <>
                  조망과 개방감을
                  <br />
                  극대화한 공간 특화
                </>
              }
            />
            <ul className="mt-10">
              {SPACE.map(([t, tag, d], i) => (
                <li key={t} className={`rv rv-d${i} border-t border-paper-line py-5 first:border-ink`}>
                  <h3 className="flex items-center gap-2 text-[16px] font-bold tracking-[-0.02em]">
                    {t}
                    {tag && <span className="border border-ink/30 px-1.5 py-0.5 text-[11px] font-medium text-ink-soft">{tag}</span>}
                  </h3>
                  <p className="mt-2 text-[14px] leading-[1.7] text-ink-soft">{d}</p>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>
      <Lightbox light images={PLANS} index={lb} onClose={() => setLb(null)} />
    </>
  );
}
