'use client';
import { useState } from 'react';
import SectionHead from './SectionHead';
import Lightbox from './Lightbox';

const ITEMS = [
  ['15분 도시', '주요 시설을 도시 중심부에 배치해 도보 15분으로 연결하는 어반코어 설계'],
  ['더현대 광주 (예정)', '더현대 서울의 약 1.4배 규모로 계획된 복합쇼핑몰'],
  ['챔피언스몰', '광주 신세계백화점급 규모의 복합상업시설, 영풍문고·종로엠스쿨 입점 예정'],
  ['문화공원', '약 10,000평, 축구장 약 5개 규모. 산책하며 전시와 공연을 즐기는 공원'],
  ['초등학교 (신설 예정)', '차 없는 보행동선으로 이어지는 안심 통학길'],
  ['특급호텔 · 업무시설 (예정)', '약 300개 객실 규모 특급호텔과 복합업무시설 계획'],
];

const PARTNERS = [
  ['Master Plan', '어반에이전시', '덴마크 소재 글로벌 설계사무소, 7개국 8개사 국제공모설계 당선'],
  ['Architecture', '디에이건축 × 해안건축', '래미안 첼리투스, 래미안 원펜타스 등 하이엔드 주거단지 설계'],
  ['Landscape', '타운스케이프 · 동심원', '롯폰기힐스, 아자부다이힐스 등 글로벌 복합개발 조경설계'],
  ['Design Consulting', 'KAIST 정재승 교수 · 마인드브릭', '뇌·인지과학 기반 신경건축학 연구를 설계에 반영'],
  ['Branding', '리핀콧', '글로벌 기업 브랜딩 프로젝트를 수행해온 브랜딩 회사'],
  ['Smart · Management', '니드랩 · 타워피엠씨', '디지털 트윈 기반 스마트 인프라, 초고층 주상복합 관리 서비스'],
  ['Spatial Planning', '티씨비앤컴퍼니', '일상과 브랜드, 지역을 잇는 공간 기획 컨설팅'],
];

const IMGS = [
  { src: '/img/mxd-aerial.webp', alt: '챔피언스시티 복합개발 전체 조감 CG', caption: 'The Hyundai Gwangju designed by © Herzog & de Meuron · 조감 CG' },
  { src: '/img/mxd-illust.webp', alt: '챔피언스시티 복합개발 구성 일러스트', caption: '복합개발 구성 일러스트 (이미지컷)' },
  { src: '/img/thehyundai.webp', alt: '더현대 광주 투시 CG', caption: '더현대 광주(예정) 투시 CG' },
];

export default function MasterPlan() {
  const [lb, setLb] = useState<number | null>(null);
  return (
    <section id="masterplan" className="py-24 md:py-36">
      <div className="wrap">
        <SectionHead
          en="Master Plan"
          title={
            <>
              주거, 교육, 상업, 업무, 문화가
              <br />
              하나로 어우러진 광주 최초 복합용도개발
            </>
          }
          desc="아파트 단지를 넘어 하나의 도시로. 쇼핑몰과 공원, 학교와 호텔이 단지와 함께 계획된 MXD(Mixed-Use Development)입니다."
        />
      </div>
      <div className="mt-14 wrap grid gap-10 lg:grid-cols-12">
        <figure className="lg:col-span-7 rv">
          <button onClick={() => setLb(0)} className="block w-full" aria-label="조감 CG 크게 보기">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/img/mxd-aerial.webp" alt="챔피언스시티 복합개발 전체 조감 CG" loading="lazy" className="w-full aspect-[3/2] object-cover" />
          </button>
          <figcaption className="note mt-2">The Hyundai Gwangju designed by © Herzog &amp; de Meuron. ※ 상기 CG는 소비자의 이해를 돕기 위한 것으로 실제와 다를 수 있습니다.</figcaption>
        </figure>
        <ol className="lg:col-span-5">
          {ITEMS.map(([t, d], i) => (
            <li key={t} className={`rv rv-d${Math.min(i, 3)} grid grid-cols-[40px_1fr] border-t border-paper-line py-5 first:border-ink`}>
              <span className="font-serif text-[18px] text-vermilion tabular-nums">{String.fromCharCode(65 + i)}</span>
              <div>
                <h3 className="text-[17px] font-bold tracking-[-0.02em]">{t}</h3>
                <p className="mt-1.5 text-[14px] leading-[1.7] text-ink-soft">{d}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>

      <div className="wrap mt-16 grid gap-6 md:grid-cols-12">
        <button onClick={() => setLb(1)} className="md:col-span-8 bg-white rv" aria-label="복합개발 일러스트 크게 보기">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/img/mxd-illust.webp" alt="챔피언스시티 복합개발 구성 일러스트" loading="lazy" className="w-full" />
        </button>
        <div className="md:col-span-4 flex flex-col justify-end rv rv-d1">
          <button onClick={() => setLb(2)} className="block" aria-label="더현대 광주 CG 크게 보기">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/img/thehyundai.webp" alt="더현대 광주 투시 CG" loading="lazy" className="w-full aspect-[16/9] object-cover" />
          </button>
          <p className="mt-4 text-[15px] font-bold">더현대 광주 (예정)</p>
          <p className="mt-1 text-[14px] leading-[1.7] text-ink-soft">대지 약 9,700평, 연면적 약 81,900평 규모로 계획된 복합쇼핑몰입니다.</p>
          <p className="note mt-4">
            ※ 사업지 외 개발사항(더현대 광주, 특급호텔, 업무시설, 초등학교 등)은 예정 사항으로 관계기관 및 개발주체의 사정에 따라 변경·취소될 수 있습니다. ※ 사업지 외 획지와 연결된 입체보행교 등은 계획이 변경되거나 설치되지 않을 수 있습니다.
          </p>
        </div>
      </div>

      <div className="wrap mt-24 md:mt-32">
        <div className="grid gap-8 lg:grid-cols-12">
          <div className="lg:col-span-4 rv">
            <p className="kicker text-vermilion">Global Collaboration</p>
            <h3 className="mt-4 text-[24px] md:text-[30px] font-bold leading-[1.3] tracking-[-0.035em]">
              가장 완벽한 복합개발을 위한
              <br />
              글로벌 합작
            </h3>
          </div>
          <dl className="lg:col-span-8 border-t-2 border-ink">
            {PARTNERS.map(([cat, name, desc]) => (
              <div key={cat} className="grid gap-1 border-b border-paper-line py-5 md:grid-cols-[170px_220px_1fr] md:gap-6 rv">
                <dt className="font-serif text-[13px] tracking-[0.12em] uppercase text-ink-mute">{cat}</dt>
                <dd className="text-[16px] font-bold tracking-[-0.02em]">{name}</dd>
                <dd className="text-[14px] leading-[1.7] text-ink-soft">{desc}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
      <Lightbox images={IMGS} index={lb} onClose={() => setLb(null)} />
    </section>
  );
}
