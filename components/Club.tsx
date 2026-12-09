import SectionHead from './SectionHead';

const SECTIONS: [string, string, string, string][] = [
  ['/img/sports.webp', 'Sports Section', '다양한 운동시설을 갖춘 스포츠 섹션', '어프로치 타석을 갖춘 골프 공간부터 실내수영장, 실내체육관, 피트니스까지.'],
  ['/img/culture.webp', 'Culture Section', 'F&B, 문화, 교육을 위한 컬쳐 섹션', '다이닝라운지와 스카이라운지, 그린램프 라이브러리, 다목적실까지 다채로운 경험.'],
  ['/img/life.webp', 'Life Section', '단지의 일상을 케어하는 라이프 섹션', '44F 스카이라운지와 게스트하우스, 조경과 어우러진 펫가든까지 세심하게 배려합니다.'],
];

const FLOORS: [string, string, string[]][] = [
  ['B1F', "CHAM'S CLUB", ['로비라운지', '북카페', '다이닝라운지', '피트니스', 'GX · 필라테스', '골프연습장', '어프로치 타석', '실내체육관', '실내수영장', '사우나 · 락카룸', '에듀라운지', '그린램프 라이브러리', 'YBM NET 영어교실', '솔닥 헬스케어 라운지', '선큰정원']],
  ['44F', 'SKY 139', ['스카이라운지 (영풍문고 큐레이션)', '게스트하우스 디럭스 2실', '게스트하우스 그랜드 디럭스 2실', '게스트하우스 패밀리 스위트 2실', '스카이 커뮤니티 전용 엘리베이터']],
];

const SMART: [string, string, string][] = [
  ['/img/homeniq.webp', '삼성물산 주거생활 플랫폼 홈닉', '앱 하나로 홈 IoT 제어, 커뮤니티 예약, 관리비 조회까지.'],
  ['/img/ai-switch.webp', '홈 AI 인공지능 스위치 · 생활정보기', '조명·난방 환경과 택배, 주차 위치 등 생활 정보를 제공합니다.'],
  ['/img/porter.webp', '포터 로봇', '지하 주차장에서 세대 앞까지 자율주행으로 짐을 운반합니다.'],
  ['/img/cleaner.webp', '건습식 청소 로봇', '커뮤니티 공용공간을 자율주행으로 청소합니다.'],
  ['/img/food-waste.webp', '음식물 쓰레기 자동이송 시스템', '주동 전 층 특별피난계단 전실의 공용 투입구로 배출합니다.'],
  ['/img/wallpad.webp', '음성인식 월패드', '방문자 확인부터 공동현관 문 열림까지 음성으로 제어합니다.'],
];

export default function Club() {
  return (
    <>
      <section className="py-24 md:py-36">
        <div className="wrap">
          <div className="grid gap-10 lg:grid-cols-12 lg:items-end">
            <SectionHead
              className="lg:col-span-7"
              en="Cham's Club · Sky 139"
              title={
                <>
                  규모부터 시설까지
                  <br />
                  스케일이 다른 커뮤니티
                </>
              }
            />
            <p className="lg:col-span-4 lg:col-start-9 text-[15px] leading-[1.8] text-ink-soft rv rv-d1">
              사람과 공간의 관계를 고려한 신경건축학 기반 설계. 운동, 문화, 교육을 아우르는 광주 최대 규모 리조트형 커뮤니티입니다.
            </p>
          </div>
          <div className="mt-14 grid gap-8 md:grid-cols-3">
            {SECTIONS.map(([src, en, ko, d], i) => (
              <figure key={en} className={`rv rv-d${i}`}>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={src} alt={`${ko} 이미지컷`} loading="lazy" className="w-full aspect-[9/7] object-cover" />
                <figcaption className="mt-5">
                  <p className="font-serif text-[12px] tracking-[0.14em] uppercase text-vermilion">{en}</p>
                  <p className="mt-2 text-[17px] font-bold tracking-[-0.02em]">{ko}</p>
                  <p className="mt-2 text-[14px] leading-[1.7] text-ink-soft">{d}</p>
                </figcaption>
              </figure>
            ))}
          </div>
          <div className="mt-16 grid gap-px bg-paper-line md:grid-cols-[1.6fr_1fr] border border-paper-line">
            {FLOORS.map(([f, name, list]) => (
              <div key={f} className="bg-white p-7 md:p-10 rv">
                <div className="flex items-baseline gap-4">
                  <span className="font-serif text-[40px] md:text-[52px] leading-none text-maroon">{f}</span>
                  <span className="text-[13px] font-semibold tracking-[0.16em] text-ink-mute">{name}</span>
                </div>
                <ul className={`mt-7 grid gap-x-6 gap-y-2.5 text-[14px] text-ink-soft ${list.length > 8 ? 'sm:grid-cols-2' : ''}`}>
                  {list.map((x) => (
                    <li key={x} className="flex gap-2.5">
                      <span className="mt-[9px] h-px w-3 shrink-0 bg-vermilion" />
                      {x}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
          <p className="note mt-3">
            ※ 단지 내 독서실은 그린램프 관리형 독서실로, 다목적실은 YBM NET 영어교실로, 필라테스 공간 일부는 솔닥 헬스케어 라운지로 변경·개선 예정입니다. ※ 커뮤니티 시설 구성은 인허가 및 설계 변경에 따라 달라질 수 있습니다.
          </p>
        </div>
      </section>

      <section className="bg-paper-warm py-24 md:py-32">
        <div className="wrap">
          <SectionHead
            en="Smart System"
            title={
              <>
                기술로 편리함을 만드는
                <br />
                스마트 리빙
              </>
            }
          />
          <ul className="mt-12 grid gap-x-10 md:grid-cols-2">
            {SMART.map(([src, t, d], i) => (
              <li key={t} className={`rv rv-d${i % 2} grid grid-cols-[92px_1fr] md:grid-cols-[112px_1fr] items-center gap-5 border-t border-ink/15 py-5`}>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={src} alt={`${t} 이미지컷`} loading="lazy" className="aspect-square w-full object-cover bg-white" />
                <div>
                  <h3 className="text-[16px] font-bold tracking-[-0.02em]">{t}</h3>
                  <p className="mt-1.5 text-[14px] leading-[1.7] text-ink-soft">{d}</p>
                </div>
              </li>
            ))}
          </ul>
          <p className="note mt-4">※ 상기 이미지는 소비자의 이해를 돕기 위한 이미지컷으로, 시스템 사양 및 적용 범위는 실제 시공 시 달라질 수 있습니다.</p>
        </div>
      </section>
    </>
  );
}
