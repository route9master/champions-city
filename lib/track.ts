// 전환추적 자리 — 구글 태그(NEXT_PUBLIC_GTAG_ID) 및 전환 라벨 환경변수가 있을 때만 동작
type Params = Record<string, string | number | undefined>;

declare global {
  interface Window {
    gtag?: (...args: unknown[]) => void;
    dataLayer?: unknown[];
  }
}

const SEND_TO: Record<string, string | undefined> = {
  // 전화번호 클릭 전환 — 모든 tel: 링크 클릭 시 (ClickTracker), 통화 연결은 막지 않음
  call: process.env.NEXT_PUBLIC_ADS_CONV_CALL || 'AW-18387110966/jNgzCN_078kdELaY1L9E',
  sms: process.env.NEXT_PUBLIC_ADS_CONV_SMS,
  form: undefined, // 관심고객 등록 전환은 trackLeadConversion에서만 실행
};

export function track(kind: 'call' | 'sms' | 'form', params: Params = {}) {
  if (typeof window === 'undefined') return;
  window.dataLayer?.push({ event: `cc_${kind}`, ...params });
  if (!window.gtag) return;
  window.gtag('event', `cc_${kind}`, params);
  const sendTo = SEND_TO[kind];
  if (sendTo) window.gtag('event', 'conversion', { send_to: sendTo, transport_type: 'beacon' });
}

// 관심고객 등록 완료 전환 — 입력 검증을 모두 통과하고 문자 앱으로 등록 내용이 넘어가는 시점에만, 페이지당 1회
const LEAD_SEND_TO = process.env.NEXT_PUBLIC_ADS_CONV_FORM || 'AW-18387110966/5SPGCLiX78kdELaY1L9E';
let leadFired = false;

export function trackLeadConversion(next: () => void) {
  if (typeof window === 'undefined' || leadFired || !window.gtag) {
    next();
    return;
  }
  leadFired = true;
  let done = false;
  const go = () => {
    if (done) return;
    done = true;
    next();
  };
  window.gtag('event', 'conversion', { send_to: LEAD_SEND_TO, event_callback: go });
  setTimeout(go, 600);
}
