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

전화번호 클릭 전환(AW-18387110966/jNgzCN_078kdELaY1L9E): 상단·히어로·관심고객 섹션·푸터·모바일 메뉴·모바일 하단 고정바 등 모든 tel: 링크 클릭 시 실행. 클릭을 가로채지 않아 통화 연결 지연 없음.

관심고객 등록 완료 전환(AW-18387110966/5SPGCLiX78kdELaY1L9E): 모바일에서 성함·연락처·관심타입·방문일·개인정보 동의 검증을 모두 통과해 문자 앱으로 넘어가는 시점에만 페이지당 1회 실행. 페이지 접속·버튼 클릭만·입력 오류·PC(문자 불가)에서는 실행 안 됨. (SMS 방식이라 실제 문자 전송 여부는 확인 불가)

## 비노출 원칙
분양가·계약조건·견본주택 주소·분양 단계·투자/시세/반도체 호재 문구는 넣지 않음 (구글 광고 정책·표시광고법 대응)
