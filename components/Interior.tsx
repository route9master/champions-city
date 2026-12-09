'use client';
import { useState } from 'react';
import SectionHead from './SectionHead';

const INT = [
  ['84A', 'ESSENCE', '생활의 본질을 담는 실용적이고 생기 있는 공간', 'int-84a'],
  ['84D', 'MODERN', '세련되고 혁신적인 감각으로 완성한 현대적 라이프스타일', 'int-84d'],
  ['103A3', 'GRACE', '은은하고 부드러운 결로 드러나는 공간의 품격', 'int-103a3'],
  ['128A2', 'PRESTIGE', '선과 결이 축적되어 완성되는 강렬한 존재감', 'int-128a2'],
];

const PREMIUM = [
  ['프리미엄 평면 특화', '일부 세대', '3면 개방 설계와 특화 설계로 서비스면적을 넓게 확보'],
  ['광폭 테라스 특화', '일부 세대', '휴식과 소통, 프라이빗 라이프를 위한 테라스 설계'],
  ['사용자 위주 설계', '', '순환동선형 다용도실, 초대형 현관창고, 대형 드레스룸 등 수납 극대화'],
  ['다이닝 & 마스터룸 조망 특화', '', '2면 조망형 다이닝과 발코니를 확장한 마스터룸 특화 설계'],
  ['라이프핏 가변 특화', '유상', '생애주기 맞춤형 자녀방 가변, 마스터룸·알파룸 확장 옵션'],
  ['스타일업 옵션 특화', '유상', '인테리어·주방·조명·욕실·현관 스타일업으로 감도 높은 공간 연출'],
];

export default function Interior() {
  const [i, setI] = useState(0);
  const [, en, d, img] = INT[i];
  return (
    <section className="bg-paper-warm py-24 md:py-36">
      <div className="wrap">
        <SectionHead
          en="Interior"
          title={
            <>
              세련된 인테리어와 편리한 동선,
              <br />
              주거의 품격을 높이는 설계
            </>
          }
        />
        <div className="mt-12 flex flex-wrap gap-x-8 gap-y-3 border-b border-ink/15" role="tablist" aria-label="인테리어 타입">
          {INT.map(([id, e], k) => (
            <button
              key={id}
              role="tab"
              aria-selected={i === k}
              onClick={() => setI(k)}
              className={`relative pb-4 text-[15px] md:text-[17px] font-bold transition-colors ${i === k ? 'text-ink' : 'text-ink-mute hover:text-ink'}`}
            >
              {id} <span className="font-serif font-normal text-[13px] tracking-[0.12em]">| {e}</span>
              {i === k && <span className="absolute inset-x-0 -bottom-px h-[2px] bg-vermilion" />}
            </button>
          ))}
        </div>
        <p className="mt-8 text-[18px] md:text-[20px] font-semibold tracking-[-0.02em]">
          <span className="font-serif font-normal text-vermilion mr-3">{en}</span>
          {d}
        </p>
        <div className="mt-6 grid gap-3 md:grid-cols-[1.45fr_1fr]">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img key={img} src={`/img/${img}.webp`} alt={`${INT[i][0]} 거실 이미지컷`} className="w-full aspect-[10/9] object-cover" />
          <div className="relative aspect-[3/2] md:aspect-auto">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img key={img + 'k'} src={`/img/${img}-k.webp`} alt={`${INT[i][0]} 주방 이미지컷`} className="absolute inset-0 h-full w-full object-cover" />
          </div>
        </div>
        <p className="note mt-3">※ 상기 이미지는 전시품목 및 유상옵션(발코니 확장 등)이 적용된 이미지컷입니다. 마감재의 색상, 디자인, 재질 등은 실제 시공 시 일부 변경될 수 있습니다.</p>

        <div className="mt-24 grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-4 rv">
            <p className="kicker text-vermilion">Unit Premium 6</p>
            <h3 className="mt-4 text-[24px] md:text-[30px] font-bold leading-[1.3] tracking-[-0.035em]">
              주거의 편리함과 자부심을
              <br />
              높이는 특화 설계
            </h3>
          </div>
          <ol className="lg:col-span-8 grid gap-x-10 md:grid-cols-2">
            {PREMIUM.map(([t, tag, d], k) => (
              <li key={t} className={`rv rv-d${k % 2} grid grid-cols-[36px_1fr] border-t border-ink/20 py-5`}>
                <span className="font-serif text-[16px] text-vermilion tabular-nums">{String(k + 1).padStart(2, '0')}</span>
                <div>
                  <h4 className="flex items-center gap-2 text-[16px] font-bold tracking-[-0.02em]">
                    {t}
                    {tag && <span className="border border-ink/25 px-1.5 py-0.5 text-[11px] font-medium text-ink-soft">{tag}</span>}
                  </h4>
                  <p className="mt-1.5 text-[14px] leading-[1.7] text-ink-soft">{d}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
