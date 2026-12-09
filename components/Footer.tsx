import { TEL, TEL_HREF } from '@/lib/contact';

export default function Footer() {
  return (
    <footer className="bg-maroon-deep pb-24 pt-14 text-white/60 md:pb-14">
      <div className="wrap">
        <div className="flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/logo-champagne.png" alt="ALL NEW CHAMPIONS CITY" width={738} height={192} loading="lazy" className="h-12 md:h-14 w-auto self-start" />
          <div className="md:text-right">
            <p className="text-[14px]">대표번호</p>
            <a href={TEL_HREF} data-where="footer" className="font-num text-[30px] font-extrabold tracking-[-0.02em] text-white tabular-nums">
              {TEL}
            </a>
          </div>
        </div>
        <p className="mt-10 border-t border-white/10 pt-6 text-[13px] leading-[1.7] text-white/45">
          ※ 본 홈페이지에 사용된 CG 및 이미지는 소비자의 이해를 돕기 위한 것으로 실제와 다를 수 있습니다. ※ 본 홈페이지의 내용은 편집 과정상 오류가 있을 수 있으며, 최종 내용은 입주자모집공고 및 견본주택을 통해 확인하시기 바랍니다.
        </p>
        <details className="group mt-4 text-[13px] leading-[1.7] text-white/45">
          <summary className="inline-flex cursor-pointer list-none items-center gap-1.5 text-white/55 hover:text-white/80 [&::-webkit-details-marker]:hidden">
            사업자 정보 및 유의사항
            <span className="transition-transform group-open:rotate-180">⌄</span>
          </summary>
          <div className="mt-3 space-y-1.5">
            <p>시행: (주)챔피언스시티복합개발피에프브이 | 시공: 우미건설(주), (주)신영씨앤디</p>
            <p>
              홈페이지 운영·광고대행: 대한미디어그룹 | 사업자등록번호 707-25-02102 | 서울특별시 금천구 디지털로9길 99, 스타밸리 1304-B호 | 02-2088-4840
            </p>
            <p>본 홈페이지는 광고대행사가 운영하는 분양 안내 페이지이며, 시행사·시공사의 공식 홈페이지가 아닙니다.</p>
            <p>
              ※ 마감재, 조경, 단지 시설 등은 인허가, 설계, 법규 등의 변경에 따라 실제 시공 시 달라질 수 있습니다. ※ 사업지 외 개발계획은 관계기관 및 개발주체의 사정에 따라 변경·취소될 수 있으며 당사와 무관합니다. ※ 본 홈페이지의 CG 및 이미지의 저작권은 해당 권리자에게 있습니다.
            </p>
            <p>
              <a href="/privacy/" className="underline underline-offset-2 hover:text-white/80">
                개인정보처리방침
              </a>
            </p>
          </div>
        </details>
        <p className="mt-8 text-[13px] text-white/35">© CHAMPIONS CITY 1차 분양 안내</p>
      </div>
    </footer>
  );
}
