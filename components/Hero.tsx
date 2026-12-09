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
        <span className="absolute left-4 bottom-3 md:bottom-5 md:left-6 text-[11px] text-white/80">
          ※ 상기 이미지는 소비자의 이해를 돕기 위한 CG로 실제와 다를 수 있습니다.
        </span>
      </div>
      <div className="relative md:absolute md:right-0 md:top-[72px] md:bottom-0 md:w-[40%] lg:w-[36%] bg-maroon flex flex-col justify-end px-6 pt-10 pb-12 md:px-12 md:pb-14">
        <Wordmark size="lg" className="text-champagne" />
        <h1 className="mt-9 md:mt-11 text-[30px] md:text-[38px] font-bold leading-[1.3] tracking-[-0.025em]">
          광주의 중심에
          <br />
          도시의 미래를 짓다
        </h1>
        <p className="mt-5 text-[17px] leading-[1.7] text-white/75">
          주거·교육·상업·업무·문화가 하나로 이어지는
          <br className="hidden md:block" /> 광주 최초 복합용도개발(MXD)
        </p>
        <dl className="mt-9 grid grid-cols-2 gap-x-6 gap-y-6 border-t border-white/15 pt-7">
          {STATS.map(([n, u, l]) => (
            <div key={l}>
              <dt className="sr-only">{l}</dt>
              <dd className="whitespace-nowrap">
                <span className="text-[30px] md:text-[36px] font-extrabold tabular-nums tracking-[-0.03em] leading-none">{n}</span>
                <span className="ml-1 text-[16px] font-bold text-white/75">{u}</span>
              </dd>
              <dd className="mt-2 text-[15px] text-white/65">{l}</dd>
            </div>
          ))}
        </dl>
        <div className="mt-9 grid grid-cols-2 gap-2">
          <a href="#interest" className="btn bg-vermilion text-white hover:bg-[#b33412]">
            관심고객 등록
          </a>
          <a href={TEL_HREF} className="btn bg-white/[0.08] font-num text-[20px] font-extrabold tracking-[-0.02em] text-white tabular-nums hover:bg-white/[0.14]">
            {TEL}
          </a>
        </div>
      </div>
    </section>
  );
}
