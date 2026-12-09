import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: '개인정보처리방침 | 챔피언스시티 1차 분양 안내',
  robots: { index: false, follow: true },
  alternates: { canonical: '/privacy/' },
};

const SECTIONS: [string, string[]][] = [
  ['1. 수집하는 개인정보 항목', ['필수: 성함, 휴대폰 번호, 관심타입, 방문 희망일시', '서비스 이용 과정에서 접속 기록, 쿠키 등이 자동으로 생성·수집될 수 있습니다.']],
  ['2. 수집 및 이용 목적', ['챔피언스시티 1차 분양 관련 상담, 방문 예약 및 분양 정보 안내']],
  ['3. 수집 방법', ['관심고객 등록 양식 작성 후 이용자의 휴대폰 문자(SMS) 앱을 통해 상담 번호로 전송된 내용, 전화 상담']],
  ['4. 보유 및 이용 기간', ['수집·이용 목적 달성 시 지체 없이 파기하며, 최대 1년간 보관합니다. 관계 법령에 따라 보존할 필요가 있는 경우 해당 기간 동안 보관합니다.']],
  ['5. 제3자 제공', ['이용자의 동의 없이 개인정보를 제3자에게 제공하지 않습니다. 다만 법령에 따른 요청이 있는 경우는 예외로 합니다.']],
  ['6. 파기 절차 및 방법', ['전자적 파일은 복구할 수 없는 방법으로 삭제하며, 출력물은 분쇄 또는 소각합니다.']],
  ['7. 이용자의 권리', ['이용자는 언제든지 자신의 개인정보 열람, 정정, 삭제, 처리정지를 요구할 수 있으며, 아래 연락처로 요청하실 수 있습니다.']],
  ['8. 개인정보 보호책임자 및 처리자', ['대한미디어그룹 | 서울특별시 금천구 디지털로9길 99, 스타밸리 1304-B호 | 02-2088-4840']],
  ['9. 동의 거부 권리', ['이용자는 개인정보 수집·이용에 동의하지 않을 수 있으며, 이 경우 관심고객 등록이 제한될 수 있습니다.']],
];

export default function Privacy() {
  return (
    <main className="mx-auto max-w-[760px] px-5 py-20 md:py-28">
      <a href="/" className="text-[14px] text-ink-mute underline underline-offset-4">
        ← 챔피언스시티 1차 분양 안내로 돌아가기
      </a>
      <h1 className="mt-8 text-[28px] md:text-[34px] font-bold tracking-[-0.035em]">개인정보처리방침</h1>
      <p className="mt-4 text-[15px] leading-[1.8] text-ink-soft">
        대한미디어그룹(이하 “회사”)은 챔피언스시티 1차 분양 안내 홈페이지를 통해 수집하는 개인정보를 「개인정보 보호법」 등 관련 법령에 따라 안전하게 처리합니다.
      </p>
      <div className="mt-10 border-t-2 border-ink">
        {SECTIONS.map(([h, ps]) => (
          <section key={h} className="border-b border-paper-line py-6">
            <h2 className="text-[16px] font-bold">{h}</h2>
            {ps.map((p) => (
              <p key={p} className="mt-2 text-[15px] leading-[1.8] text-ink-soft">
                {p}
              </p>
            ))}
          </section>
        ))}
      </div>
      <p className="mt-8 text-[14px] text-ink-mute">시행일: 2026년 12월 9일</p>
    </main>
  );
}
