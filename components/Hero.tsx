import Wordmark from './Wordmark';
import { TEL, TEL_HREF } from '@/lib/contact';

const STATS = [
  ['49', 'F', '지상 최고층'],
  ['12', '개동', '지하 3층~'],
  ['3,216', '세대', '1차 공급'],
  ['84~214', '㎡', '전용면적'],
];

export default function Hero() {
  return (
    <section id="top" className="relative bg-maroon pt-16 md:pt-0 text-white md:h-[100svh] md:min-h-[760px]">
      <div className="relative h-[58svh] min-h-[380px] md:absolute md:inset-0 md:top-[72px] md:h-auto overflow-hidden">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/img/hero.webp" alt="광주천 너머로 바라본 챔피언스시티 1차 야경 투시 CG" className="kb h-full w-full object-cover object-[30%_50%]" fetchPriority="high" />
        <span className="absolute left-4 bottom-3 md:bottom-5 md:left-6 text-[10px] text-white/80">
          ※ 상기 이미지는 소비자의 이해를 돕기 위한 CG로 실제와 다를 수 있습니다.
        </span>
      </div>
      <div className="relative md:absolute md:right-0 md:top-[72px] md:bottom-0 md:w-[40%] lg:w-[36%] bg-maroon flex flex-col justify-end px-6 pt-10 pb-12 md:px-12 md:pb-14">
        <Wordmark size="lg" className="text-champagne" />
        <p className="mt-8 md:mt-10 text-[13px] tracking-[0.16em] text-champagne/80">광주 북구 임동 · 챔피언스시티 1차</p>
        <h1 className="mt-3 text-[30px] md:text-[38px] font-bold leading-[1.3] tracking-[-0.04em]">
          광주의 중심에
          <br />
          도시의 미래를 짓다
        </h1>
        <p className="mt-4 text-[15px] leading-[1.7] text-white/70">
          주거·교육·상업·업무·문화가 하나로 이어지는
          <br className="hidden md:block" /> 광주 최초 복합용도개발(MXD)
        </p>
        <dl className="mt-9 grid grid-cols-4 border-t border-white/15 pt-5">
          {STATS.map(([n, u, l]) => (
            <div key={l} className="pr-2">
              <dt className="sr-only">{l}</dt>
              <dd className="whitespace-nowrap">
                <span className="text-[19px] md:text-[22px] font-bold tabular-nums tracking-[-0.03em]">{n}</span>
                <span className="ml-0.5 text-[11px] text-white/70">{u}</span>
              </dd>
              <dd className="mt-1 text-[11px] text-white/55">{l}</dd>
            </div>
          ))}
        </dl>
        <div className="mt-9 grid grid-cols-2 gap-2">
          <a href="#interest" className="btn bg-vermilion text-white hover:bg-[#b33412]">
            관심고객 등록
          </a>
          <a href={TEL_HREF} className="btn border border-champagne/60 text-champagne tabular-nums hover:bg-champagne hover:text-maroon">
            {TEL}
          </a>
        </div>
      </div>
    </section>
  );
}
