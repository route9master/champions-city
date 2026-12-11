# 챔피언스시티 1차 분양 안내 홈페이지

Next.js 14 (App Router, 정적 export) · TypeScript · Tailwind CSS · Pretendard / Libre Caslon Display

## 로컬 실행
```
npm install
npm run dev   # http://localhost:3000
```

## 배포 (Vercel)
정적 export(`out/`)로 빌드됩니다. Vercel에서 Framework = Next.js 그대로 두면 됩니다.

## 연락처 설정
- `lib/contact.ts` — 대표번호(1555-1729), 문자 수신번호(배열 조립, 화면 텍스트 노출 없음)

## 전환추적 (자리만 마련됨)
Vercel 환경변수에 넣으면 동작합니다. 비워두면 아무 것도 실행되지 않습니다.
- Google 태그 AW-18387110966 이 `app/layout.tsx` head에 전체 페이지 공통으로 설치됨 (`NEXT_PUBLIC_GTAG_ID`로 덮어쓰기 가능)
- `NEXT_PUBLIC_ADS_CONV_CALL` / `NEXT_PUBLIC_ADS_CONV_SMS` / `NEXT_PUBLIC_ADS_CONV_FORM` — 전환 send_to 값 (AW-XXX/라벨)
- `NEXT_PUBLIC_SITE_URL` — 커스텀 도메인 연결 시 (기본 https://champions-city-ochre.vercel.app)
  - 도메인이 바뀌면 `public/robots.txt`, `public/sitemap.xml` 주소도 같이 수정

이벤트: 전화 클릭 `cc_call`, 문자 클릭 `cc_sms`, 관심고객 폼 제출 `cc_form`

## 비노출 원칙
분양가·계약조건·견본주택 주소·분양 단계·투자/시세/반도체 호재 문구는 넣지 않음 (구글 광고 정책·표시광고법 대응)
