import CountUp from './CountUp';
import SectionHead from './SectionHead';

const ROWS: [string, React.ReactNode][] = [
  ['단지명', '챔피언스시티 1차'],
  ['사업위치', '광주 북구 임동 100-1번지 일원'],
  ['지역/지구', '일반상업지역, 지구단위계획구역'],
  ['규모', '지하 3층 ~ 지상 49층, 12개동'],
  ['대지면적', '97,730.70㎡'],
  ['건축면적', '32,487.2965㎡'],
  ['연면적', '643,240.5912㎡'],
  ['건폐율', '33.24% (법정 60% 이하)'],
  ['용적률', '공동주택 399.99% · 합계 439.52% (법정 600% 이하)'],
  ['주차대수', '5,354대 (공동주택 4,825대, 세대당 1.5대)'],
  ['시행', '(주)챔피언스시티복합개발피에프브이'],
  ['시공', '우미건설(주), (주)신영씨앤디'],
];

const MIX = [
  ['84㎡', 2534, '78.79%'],
  ['103㎡', 453, '14.09%'],
  ['112㎡', 131, '4.07%'],
  ['128㎡', 92, '2.86%'],
  ['200~214㎡', 6, '0.19%'],
] as const;

export default function Overview() {
  return (
    <section id="overview" className="py-24 md:py-36">
      <div className="wrap grid gap-14 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <SectionHead
            en="Overview"
            title={
              <>
                광주 최대 규모의 복합도시,
                <br />그 시작을 여는 1차 3,216세대
              </>
            }
            desc="총 4,315세대로 계획된 챔피언스시티의 첫 번째 단지. 지상 49층 12개동 스카이라인으로 광주 도심의 새 풍경을 만듭니다."
          />
          <div className="mt-12 grid grid-cols-2 gap-x-6 gap-y-9 rv rv-d1">
            {[
              [3216, '세대', '1차 공급 세대수'],
              [49, '층', '지상 최고층'],
              [29563, '평', '대지면적(약)'],
              [5354, '대', '주차대수'],
            ].map(([n, u, l]) => (
              <div key={l as string} className="border-t border-ink pt-4">
                <p className="text-[34px] md:text-[44px] font-bold tracking-[-0.04em] tabular-nums leading-none">
                  <CountUp to={n as number} />
                  <span className="ml-1 text-[15px] font-semibold text-ink-soft">{u}</span>
                </p>
                <p className="mt-2 text-[13px] text-ink-mute">{l}</p>
              </div>
            ))}
          </div>
          <figure className="mt-14 rv rv-d2">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/img/overview.webp" alt="챔피언스시티 1차 단지 투시 CG" loading="lazy" className="w-full aspect-[3/2] object-cover" />
            <figcaption className="note mt-2">※ 상기 이미지는 소비자의 이해를 돕기 위한 CG로 실제와 다를 수 있습니다.</figcaption>
          </figure>
        </div>
        <div className="lg:col-span-6 lg:col-start-7 rv rv-d1">
          <table className="w-full border-t-2 border-ink text-[14px] md:text-[15px]">
            <caption className="sr-only">챔피언스시티 1차 사업개요</caption>
            <tbody>
              {ROWS.map(([k, v]) => (
                <tr key={k} className="border-b border-paper-line">
                  <th scope="row" className="w-[96px] md:w-[120px] py-4 pr-4 text-left align-top font-semibold text-ink-soft">
                    {k}
                  </th>
                  <td className="py-4 leading-[1.6]">{v}</td>
                </tr>
              ))}
            </tbody>
          </table>
          <h3 className="mt-14 text-[13px] font-semibold tracking-[0.12em] text-ink-soft">세대 구성 (전용면적 기준)</h3>
          <table className="mt-4 w-full border-t-2 border-ink text-[14px] md:text-[15px] tabular-nums">
            <thead>
              <tr className="border-b border-paper-line text-left text-[12px] text-ink-mute">
                <th className="py-3 font-medium">타입</th>
                <th className="py-3 font-medium text-right">세대수</th>
                <th className="py-3 font-medium text-right">비율</th>
                <th className="py-3 pl-6 font-medium w-[38%] hidden sm:table-cell">
                  <span className="sr-only">비율 막대</span>
                </th>
              </tr>
            </thead>
            <tbody>
              {MIX.map(([t, n, r]) => (
                <tr key={t} className="border-b border-paper-line">
                  <td className="py-4 font-semibold">{t}</td>
                  <td className="py-4 text-right">{n.toLocaleString('ko-KR')}</td>
                  <td className="py-4 text-right text-ink-soft">{r}</td>
                  <td className="py-4 pl-6 hidden sm:table-cell">
                    <span className="block h-[6px] bg-vermilion" style={{ width: `${Math.max(1.5, parseFloat(r))}%` }} />
                  </td>
                </tr>
              ))}
              <tr>
                <td className="py-4 font-bold">합계</td>
                <td className="py-4 text-right font-bold">3,216</td>
                <td className="py-4 text-right text-ink-soft">100%</td>
                <td className="hidden sm:table-cell" />
              </tr>
            </tbody>
          </table>
          <p className="note mt-4">※ 상기 내용은 인허가 및 설계 변경 등에 따라 변경될 수 있으며, 최종 내용은 입주자모집공고를 기준으로 합니다.</p>
        </div>
      </div>
    </section>
  );
}
