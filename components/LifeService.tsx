'use client';
import { useState } from 'react';
import SectionHead from './SectionHead';

type Fac = { t: string; d: string; tag?: string };
type Tab = { key: string; ko: string; title: string; imgs: [string, string][]; facs: Fac[]; note: string };

const TABS: Tab[] = [
  {
    key: 'PREMIUM LIFE',
    ko: '프리미엄',
    title: '품격은 특별한 순간이 아닌, 매일의 일상이 됩니다',
    imgs: [
      ['/img/dining.webp', '다이닝라운지'],
      ['/img/pool-2.webp', '실내수영장'],
      ['/img/dropoff.webp', '호텔식 드롭오프'],
      ['/img/sauna.webp', '사우나'],
    ],
    facs: [
      { t: '실내수영장', d: '25m 4레인, 천장고 약 4m 규모의 실내수영장과 키즈풀. 계절과 날씨에 관계없이 수영을 즐깁니다.' },
      { t: '사우나', d: '온탕, 열탕, 냉탕과 건식 사우나를 갖춘 남·여 사우나.' },
      { t: '다이닝라운지', d: '선큰정원의 푸르름을 마주한 공간에서 세심한 식단으로 건강한 생활을 더합니다.' },
      { t: '호텔식 드롭오프(B1F) & 로비라운지(1F)', d: '차량 승하차와 동 출입 동선에 품격과 편리함을 더합니다.' },
    ],
    note: '※ 다이닝 서비스는 구체적인 운영계획이 결정되지 않았으며, 현장 운영 상황에 따라 서비스 내용이 일부 변동될 수 있습니다.',
  },
  {
    key: 'SKY LIFE',
    ko: '스카이',
    title: '44층, 하늘에서 여유로운 시간을 보냅니다',
    imgs: [
      ['/img/sky-lounge.webp', '44F 스카이라운지'],
      ['/img/sky-library.webp', '스카이라운지 북 큐레이션'],
      ['/img/guesthouse.webp', '44F 스카이 게스트하우스'],
    ],
    facs: [
      { t: '44F 스카이라운지', d: '무등산 조망과 함께 차 한 잔의 여유, 영풍문고의 북 큐레이션 콘텐츠를 즐기는 라운지.' },
      { t: '44F 스카이 게스트하우스', d: '무등산과 도시 조망, 호텔급 인테리어로 특별한 휴식을 제공하는 프라이빗 게스트하우스 6실.' },
    ],
    note: '※ 스카이 커뮤니티는 전용 엘리베이터로 연결되며, 세부 운영 방식은 입주 후 관리주체에 따라 달라질 수 있습니다.',
  },
  {
    key: 'ACTIVE LIFE',
    ko: '스포츠',
    title: '건강하고 활력 있는 일상을 즐깁니다',
    imgs: [
      ['/img/gym.webp', '실내체육관'],
      ['/img/fitness.webp', '피트니스'],
      ['/img/golf.webp', '골프 커뮤니티'],
      ['/img/approach.webp', '어프로치 타석'],
    ],
    facs: [
      { t: '피트니스', d: '약 227평 규모. 전문 트레이너의 맞춤형 지도와 프로그램으로 목적에 맞는 운동을.' },
      { t: '골프 커뮤니티', d: '전 타석 GDR 골프존 시스템으로 볼 스피드, 탄도, 방향, 스핀 등 샷 데이터를 분석합니다.' },
      { t: '어프로치 타석', tag: '광주 최초', d: '20m 어프로치 연습장(4타석)에서 거리 감각과 숏게임을 연습합니다.' },
      { t: '레이저 퍼팅존', d: '레이저 라인으로 퍼팅의 방향과 거리감을 익힙니다.' },
      { t: '실내체육관', d: '약 7m 높이의 천장고. 날씨에 구애받지 않고 다양한 운동을 즐깁니다.' },
    ],
    note: '※ 커뮤니티 시설의 운영 방식 및 유·무상 여부는 입주 후 관리주체 및 입주자대표회의 결정에 따라 달라질 수 있습니다.',
  },
  {
    key: 'EDU LIFE',
    ko: '교육',
    title: '교육, 독서, 문화가 하나로 연결됩니다',
    imgs: [
      ['/img/bookstore.webp', '영풍문고 (챔피언스몰)'],
      ['/img/greenlamp.webp', 'GREENLAMP 자기주도학습 공간'],
    ],
    facs: [
      { t: '영풍문고', tag: '챔피언스몰', d: '서점과 문구, 카페가 어우러진 복합문화공간 입점 예정. 스카이라운지와 북카페에서도 북 큐레이션을 만납니다.' },
      { t: 'YBM NET Cham’s Club', tag: '부대시설', d: '유아·초등 입주민 자녀 대상 전문 영어교육 프로그램. 2년간 무상 클래스 운영 예정(수강정원 180명, 3개월 단위 모집).' },
      { t: 'GREENLAMP Cham’s Club', tag: '부대시설', d: '학습 계획과 출결, 계획 이행까지 관리하는 자기주도학습 공간.' },
      { t: '종로엠스쿨', tag: '챔피언스몰', d: '연령별 전문 교육 프로그램 입점 예정. 입주민 자녀 2년간 수강료 50% 할인 혜택 예정.' },
    ],
    note: '※ 교육 서비스의 내용, 혜택, 지원기간, 입점 여부 등은 제휴사 사정에 따라 변경 또는 취소될 수 있으며, 세부사항은 추후 안내됩니다.',
  },
  {
    key: 'HEALTHY LIFE',
    ko: '헬스케어',
    title: '단지 내에서 건강을 체계적으로 관리합니다',
    imgs: [
      ['/img/soldoc.webp', '솔닥 헬스케어 라운지'],
      ['/img/telemed.webp', '솔닥 비대면 진료'],
    ],
    facs: [
      { t: '응급 케어 서비스', d: '대학병원·종합병원과의 MOU를 바탕으로 응급 지원 인력이 단지 내 상주하며 응급상황 시 병원 이송을 지원합니다.' },
      { t: '솔닥 헬스케어 라운지', d: 'AI가 건강 측정 데이터를 분석해 이상 징후를 알려주고, 비대면 진료 의료진의 맞춤 상담을 돕습니다.' },
      { t: '솔닥 비대면 진료', d: '앱으로 진료 예약부터 처방, 결제, 서류 발급까지. AI 복약 지도와 생활 건강 정보도 확인합니다.' },
    ],
    note: '※ 헬스케어 서비스 이용에 따른 비용은 입주자 부담을 원칙으로 하며, 제휴업체 사정 및 운영정책에 따라 서비스 내용이 변경·축소·중단될 수 있습니다. ※ 응급 케어 서비스는 추후 비용으로 지원될 수 있습니다.',
  },
];

export default function LifeService() {
  const [t, setT] = useState(0);
  const [img, setImg] = useState(0);
  const tab = TABS[t];
  return (
    <section id="community" className="py-24 md:py-36">
      <div className="wrap">
        <SectionHead
          en="Life Service"
          title={
            <>
              다이닝부터 교육, 메디컬까지
              <br />
              삶의 품격을 높이는 일상
            </>
          }
        />
        <div className="mt-12 -mx-5 md:mx-0 overflow-x-auto no-scrollbar border-b border-paper-line" role="tablist" aria-label="라이프 서비스 분류">
          <div className="flex min-w-max px-5 md:px-0">
            {TABS.map((x, i) => (
              <button
                key={x.key}
                role="tab"
                aria-selected={t === i}
                onClick={() => {
                  setT(i);
                  setImg(0);
                }}
                className={`relative mr-7 md:mr-10 pb-4 pt-1 text-left transition-colors ${t === i ? 'text-ink' : 'text-ink-mute hover:text-ink'}`}
              >
                <span className="block font-serif text-[12px] tracking-[0.14em]">{x.key}</span>
                <span className="mt-1 block text-[16px] font-bold">{x.ko}</span>
                {t === i && <span className="absolute inset-x-0 -bottom-px h-[2px] bg-vermilion" />}
              </button>
            ))}
          </div>
        </div>

        <div className="mt-10 grid gap-10 lg:grid-cols-12" role="tabpanel">
          <div className="lg:col-span-7">
            <figure className="relative bg-paper-warm">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img key={tab.imgs[img][0]} src={tab.imgs[img][0]} alt={`${tab.imgs[img][1]} 이미지컷`} className="w-full aspect-[16/10] object-cover" />
              <figcaption className="absolute left-0 bottom-0 bg-maroon px-4 py-2 text-[13px] font-semibold text-white">{tab.imgs[img][1]}</figcaption>
            </figure>
            {tab.imgs.length > 1 && (
              <div className="mt-3 grid grid-cols-4 gap-3">
                {tab.imgs.map(([src, cap], i) => (
                  <button
                    key={src}
                    onClick={() => setImg(i)}
                    aria-label={`${cap} 보기`}
                    className={`relative aspect-[4/3] overflow-hidden outline-offset-0 ${img === i ? 'outline outline-2 outline-vermilion' : 'opacity-70 hover:opacity-100'}`}
                  >
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={src} alt="" loading="lazy" className="h-full w-full object-cover" />
                  </button>
                ))}
              </div>
            )}
            <p className="note mt-3">※ 상기 이미지는 소비자의 이해를 돕기 위한 CG 및 이미지컷으로 실제와 다를 수 있습니다.</p>
          </div>
          <div className="lg:col-span-5">
            <h3 className="text-[22px] md:text-[26px] font-bold leading-[1.4] tracking-[-0.035em]">{tab.title}</h3>
            <ul className="mt-8 border-t-2 border-ink">
              {tab.facs.map((f) => (
                <li key={f.t} className="border-b border-paper-line py-5">
                  <p className="flex flex-wrap items-center gap-2 text-[16px] font-bold tracking-[-0.02em]">
                    {f.t}
                    {f.tag && <span className="border border-vermilion/50 px-1.5 py-0.5 text-[11px] font-medium text-vermilion">{f.tag}</span>}
                  </p>
                  <p className="mt-2 text-[14px] leading-[1.75] text-ink-soft">{f.d}</p>
                </li>
              ))}
            </ul>
            <p className="note mt-4">{tab.note}</p>
          </div>
        </div>
      </div>
    </section>
  );
}
