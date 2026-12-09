'use client';
import { useState } from 'react';
import SectionHead from './SectionHead';
import Lightbox from './Lightbox';
import { unitGroups } from '@/data/units';

export const selectType = (id: string) => {
  window.dispatchEvent(new CustomEvent('cc:type', { detail: id }));
  document.getElementById('interest')?.scrollIntoView({ behavior: 'smooth' });
};

const fmt = (v: string) => Number(v).toLocaleString('ko-KR', { minimumFractionDigits: 4, maximumFractionDigits: 4 });

export default function Units() {
  const [g, setG] = useState(0);
  const [u, setU] = useState(0);
  const [lb, setLb] = useState<number | null>(null);
  const group = unitGroups[g];
  const unit = group.items[u];
  const isPent = group.key === 'PENT';
  const src = `/img/plan/${unit.id}.webp`;
  return (
    <section id="units" className="py-24 md:py-36">
      <div className="wrap">
        <div className="grid gap-8 lg:grid-cols-12 lg:items-end">
          <SectionHead
            className="lg:col-span-7"
            en="Unit Plan"
            title={
              <>
                전용 84㎡부터 펜트하우스까지,
                <br />총 24개 타입
              </>
            }
          />
          <p className="lg:col-span-4 lg:col-start-9 text-[15px] leading-[1.8] text-ink-soft rv rv-d1">
            3면 개방 설계와 교차 테라스, 순환동선형 다용도실 등 타입마다 다른 특화 설계를 확인해 보세요.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-5 border border-ink" role="tablist" aria-label="면적 선택">
          {unitGroups.map((x, i) => (
            <button
              key={x.key}
              role="tab"
              aria-selected={g === i}
              onClick={() => {
                setG(i);
                setU(0);
              }}
              className={`h-14 md:h-16 border-l border-ink first:border-l-0 text-[13px] md:text-[17px] font-bold tracking-[-0.02em] transition-colors ${
                g === i ? 'bg-maroon text-white' : 'bg-white text-ink hover:bg-paper-warm'
              }`}
            >
              {x.key === 'PENT' ? 'PENT' : `${x.key}㎡`}
              <span className={`hidden md:block text-[11px] font-medium ${g === i ? 'text-white/60' : 'text-ink-mute'}`}>{x.total.toLocaleString('ko-KR')}세대</span>
            </button>
          ))}
        </div>
        <div className="mt-4 flex flex-wrap gap-2" role="tablist" aria-label="세부 타입 선택">
          {group.items.map((x, i) => (
            <button
              key={x.id}
              role="tab"
              aria-selected={u === i}
              onClick={() => setU(i)}
              className={`h-10 min-w-[64px] px-4 text-[14px] font-semibold border transition-colors ${
                u === i ? 'border-vermilion bg-vermilion text-white' : 'border-paper-line text-ink-soft hover:border-ink'
              }`}
            >
              {x.id}
            </button>
          ))}
        </div>

        <div className="mt-10 grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-8">
            <button onClick={() => setLb(0)} className="group relative flex w-full items-center justify-center border border-paper-line bg-white p-4 md:p-8" aria-label={`${unit.id} 평면도 크게 보기`}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img key={src} src={src} alt={`${unit.id} 타입 평면도`} className={`w-full object-contain ${isPent ? 'max-h-[620px]' : 'max-h-[520px]'}`} />
              <span className="absolute right-3 top-3 bg-ink/80 px-3 py-1.5 text-[12px] text-white group-hover:bg-vermilion transition-colors">확대 +</span>
            </button>
            <p className="note mt-3">
              ※ 상기 평면도는 발코니 확장(유상옵션)이 반영된 이미지컷으로 실제와 다를 수 있으며, 상세 내용은 견본주택에서 확인하시기 바랍니다. ※ 표시 면적은 최종 실시설계 및 인허가, 소수자리 절사 등에 따라 다소 차이가 있을 수 있습니다.
            </p>
          </div>
          <div className="lg:col-span-4">
            <p className="font-serif text-[13px] tracking-[0.16em] text-vermilion">{isPent ? 'PENTHOUSE' : 'TYPE'}</p>
            <p className="mt-2 text-[56px] md:text-[64px] font-bold leading-none tracking-[-0.05em]">{unit.id}</p>
            <table className="mt-8 w-full border-t-2 border-ink text-[15px] tabular-nums">
              <tbody>
                {[
                  ['전용면적', `${fmt(unit.excl)}㎡`],
                  ['공급면적', `${fmt(unit.supply)}㎡`],
                  ['계약면적', `${fmt(unit.contract)}㎡`],
                  ...(unit.terracePy ? [['테라스면적', `약 ${unit.terracePy}평`]] : []),
                  ['세대수', isPent ? '1세대 (최상층)' : `${unit.units.toLocaleString('ko-KR')}세대`],
                ].map(([k, v]) => (
                  <tr key={k} className="border-b border-paper-line">
                    <th scope="row" className="py-4 text-left font-medium text-ink-soft">
                      {k}
                    </th>
                    <td className="py-4 text-right font-semibold">{v}</td>
                  </tr>
                ))}
              </tbody>
            </table>
            <button onClick={() => selectType(unit.id)} className="btn mt-8 w-full bg-maroon text-white hover:bg-maroon-2">
              {unit.id} 타입 관심고객 등록
            </button>
          </div>
        </div>
      </div>
      <Lightbox light images={[{ src, alt: `${unit.id} 타입 평면도`, caption: `${unit.id} · 전용 ${fmt(unit.excl)}㎡` }]} index={lb} onClose={() => setLb(null)} />
    </section>
  );
}
